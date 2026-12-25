"""xBattery Pilot coordinator."""

from __future__ import annotations

import logging
from collections.abc import Mapping
from datetime import date, datetime, time, timedelta
from functools import partial
from typing import Any

from homeassistant.components.recorder import get_instance
from homeassistant.components.recorder.statistics import statistics_during_period
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import UnitOfEnergy, UnitOfPower
from homeassistant.core import HomeAssistant
from homeassistant.helpers.storage import Store
from homeassistant.helpers.update_coordinator import DataUpdateCoordinator, UpdateFailed
from homeassistant.loader import async_get_integration
from homeassistant.util import dt as dt_util

from .const import (
    CALIBRATION_DAYS,
    CONF_CAPACITY,
    CONF_CHARGE_END,
    CONF_CHARGE_POWER,
    CONF_CHARGE_START,
    CONF_FORECAST_ENTRY,
    CONF_FULL_CHARGE_DAY,
    CONF_LOAD_SENSOR,
    CONF_MIN_SOC,
    CONF_PRICE_CHEIAS,
    CONF_PRICE_PONTA,
    CONF_PRICE_VAZIO,
    CONF_PV_ENERGY_SENSOR,
    CONF_PV_SCALING,
    CONF_SAFETY_MARGIN,
    CONF_SOC_SENSOR,
    DEFAULT_LOAD_W,
    DEFAULTS,
    DOMAIN,
    EFF_CHARGE,
    EFF_DISCHARGE,
    FULL_CHARGE_DAYS,
    FULL_CHARGE_EVERY_DAYS,
    FULL_SOC,
    HISTORY_DAYS,
    LOAD_FACTOR_MAX,
    LOAD_FACTOR_MIN,
    PV_CALIBRATION_DAYS,
    PV_CALIBRATION_MIN_DAYS,
    PV_FACTOR_MAX,
    PV_FACTOR_MIN,
    PV_FULL_SOC,
    PV_MIN_KWH,
    SCENARIO_DEFAULT,
    SCENARIO_MAX,
    SCENARIO_MIN,
    SCENARIO_MIN_DAYS,
    STORAGE_VERSION,
    TARGET_LOCK_STEP,
    TARGET_STEP,
    UPDATE_MINUTES,
)
from .planner import Battery, SimResult, Slot, choose_target, compare, simulate
from .tariff import CHEIAS, PONTA, VAZIO, period_at

_LOGGER = logging.getLogger(__name__)
SLOT = timedelta(minutes=30)

type HourKey = tuple[Any, int]


def _parse_time(value: str) -> time:
    parts = str(value).split(":")
    return time(int(parts[0]), int(parts[1]))


def _forecast_load(hist: dict[HourKey, float], t: datetime) -> float:
    """Forecast mean load (W) for the hour of t."""
    return _forecast_load_at(hist, t.date(), t.hour)


def _forecast_load_at(hist: dict[HourKey, float], d: Any, h: int) -> float:
    """Forecast mean load (W) for day d, hour h (uses previous days only)."""
    recent = [
        hist[k] for i in range(1, 8) if (k := (d - timedelta(days=i), h)) in hist
    ]
    parts: list[tuple[float, float]] = []
    if recent:
        parts.append((sum(recent) / len(recent), 0.5))
    for days, weight in ((7, 0.25), (14, 0.25)):
        k = (d - timedelta(days=days), h)
        if k in hist:
            parts.append((hist[k], weight))
    if not parts:
        return DEFAULT_LOAD_W
    return max(0.0, sum(v * w for v, w in parts) / sum(w for _, w in parts))


def _load_factor(hist: dict[HourKey, float], today: Any) -> float:
    """Correction factor: actual / forecast load over the last complete days."""
    actual = predicted = 0.0
    for i in range(1, CALIBRATION_DAYS + 1):
        d = today - timedelta(days=i)
        for h in range(24):
            if (d, h) in hist:
                actual += hist[(d, h)]
                predicted += _forecast_load_at(hist, d, h)
    if actual <= 0 or predicted <= 0:
        return 1.0
    return min(max(actual / predicted, LOAD_FACTOR_MIN), LOAD_FACTOR_MAX)


def _solar_correction(errors: Mapping[int, tuple[float, float]]) -> tuple[float, list[float], int]:
    """Solar correction from the (forecast, real) kWh of the last days, keyed by days ago.

    Returns (factor, scenarios, days): the factor corrects the forecast shown in the plan;
    the scenarios are what the forecast was worth on each of those days and decide the
    target; days is how many of them there are (0 = default spread around the factor).
    """
    usable = {i: v for i, v in errors.items() if min(v) > PV_MIN_KWH}
    week = [v for i, v in usable.items() if i <= PV_CALIBRATION_DAYS]
    factor = 1.0
    if len(week) >= PV_CALIBRATION_MIN_DAYS:
        factor = sum(real for _, real in week) / sum(forecast for forecast, _ in week)
        factor = min(max(factor, PV_FACTOR_MIN), PV_FACTOR_MAX)
    if len(usable) < SCENARIO_MIN_DAYS:
        return factor, [k * factor for k in SCENARIO_DEFAULT], 0
    scenarios = [min(max(real / forecast, SCENARIO_MIN), SCENARIO_MAX) for forecast, real in usable.values()]
    return factor, scenarios, len(scenarios)


def _deviation(pred: float | None, real: float | None) -> int | None:
    """Forecast deviation in % of the actual value (negative = under-forecast)."""
    if pred is None or real is None or real < 0.1:
        return None
    return round((pred - real) / real * 100)


def _peak_import_kwh(slots: list[Slot], rows: list[dict[str, Any]], ws: datetime, vazio: float) -> float:
    return sum(
        r["grid"] for s, r in zip(slots, rows, strict=True) if s.start >= ws and s.price > vazio + 1e-9
    ) / 1000


# Text shown in the plan state and reason. Portuguese is used when Home
# Assistant is set to Portuguese; English otherwise.
TEXTS: dict[str, dict[str, str]] = {
    "en": {
        "no_charge": "No charge",
        "hold": "Hold {target}%",
        "charge": "Charge to {target}%",
        "reason_hold": "Keeps {value}% in the battery for the expensive hours: during the window the house runs on off-peak grid",
        "reason_margin": "Safety charge: keeps {value} kWh of reserve above the minimum",
        "reason_risk": "The sun may fall short of the forecast: avoids buying up to {value} kWh at mid-peak and peak price",
        "reason_avoid": "Avoids buying {value} kWh from the grid at mid-peak and peak price",
        "reason_covered": "Solar and battery are enough for the house",
        "reason_offpeak": "The energy still needed comes from the grid at off-peak price, so charging the battery does not pay off",
        "reason_solar": "Charging does not pay off because the solar forecast fills the battery",
        "reason_full": "Weekly charge to 100% to calibrate the battery",
    },
    "pt": {
        "no_charge": "Sem carga",
        "hold": "Manter {target}%",
        "charge": "Carregar até {target}%",
        "reason_hold": "Guarda {value}% na bateria para as horas caras: na janela a casa usa a rede em vazio",
        "reason_margin": "Carga de segurança: mantém {value} kWh de reserva acima do mínimo",
        "reason_risk": "O sol pode ficar abaixo da previsão: evita comprar até {value} kWh em cheias e ponta",
        "reason_avoid": "Evita comprar {value} kWh à rede em cheias e ponta",
        "reason_covered": "O solar e a bateria chegam para a casa",
        "reason_offpeak": "A energia que falta vem toda da rede a preço de vazio, por isso não compensa carregar a bateria",
        "reason_solar": "Não compensa carregar porque o sol previsto enche a bateria",
        "reason_full": "Carga semanal a 100% para calibrar a bateria",
    },
}


def _texts(language: str | None) -> tuple[dict[str, str], str]:
    """Return (texts, decimal separator) for the Home Assistant language."""
    if (language or "").lower().startswith("pt"):
        return TEXTS["pt"], ","
    return TEXTS["en"], "."


def _decision(best: SimResult, language: str | None = None) -> str:
    t, _ = _texts(language)
    if not best.target_soc:
        return t["no_charge"]
    if best.charge_wh < 50:
        return t["hold"].format(target=best.target_soc)
    return t["charge"].format(target=best.target_soc)


def _reason(
    best: SimResult,
    base: SimResult,
    slots: list[Slot],
    ws: datetime,
    vazio: float,
    grid_kwh: float,
    risk_kwh: float = 0.0,
    margin_kwh: float = 0.0,
    full: bool = False,
) -> tuple[str, float]:
    """Why the plan was chosen: (code, figure to show with it)."""
    if full:
        return "full", 0.0
    best_peak = _peak_import_kwh(slots, best.rows, ws, vazio)
    if best.target_soc:
        if best.charge_wh < 50:
            return "hold", best.target_soc
        avoided = _peak_import_kwh(slots, base.rows, ws, vazio) - best_peak
        if avoided < 0.05 and risk_kwh >= 0.05:
            return "risk", risk_kwh
        if avoided < 0.05 and margin_kwh > 0:
            return "margin", margin_kwh
        return "avoid", avoided
    if grid_kwh < 0.05:
        return "covered", 0.0
    if best_peak < 0.05:
        return "offpeak", 0.0
    return "solar", 0.0


def _reason_text(code: str, value: float, language: str | None = None) -> str:
    t, sep = _texts(language)
    txt = f"{value:.0f}" if code == "hold" else f"{value:.1f}".replace(".", sep)
    return t[f"reason_{code}"].format(value=txt)


class XBatteryPilotCoordinator(DataUpdateCoordinator[dict[str, Any]]):
    """Computes the charge plan."""

    def __init__(self, hass: HomeAssistant, entry: ConfigEntry) -> None:
        super().__init__(
            hass,
            _LOGGER,
            config_entry=entry,
            name=DOMAIN,
            update_interval=timedelta(minutes=UPDATE_MINUTES),
        )
        self.entry = entry
        self._store: Store[dict[str, Any]] = Store(
            hass, STORAGE_VERSION, f"{DOMAIN}.{entry.entry_id}.previsoes"
        )
        self._pred: dict[str, dict[str, Any]] | None = None
        self._lock: dict[str, Any] | None = None
        self._last_full: str | None = None

    @property
    def cfg(self) -> dict[str, Any]:
        return {**DEFAULTS, **self.entry.data, **self.entry.options}

    def _window(self, now: datetime, cfg: dict[str, Any]) -> tuple[datetime, datetime]:
        s = _parse_time(cfg[CONF_CHARGE_START])
        e = _parse_time(cfg[CONF_CHARGE_END])
        ws = now.replace(hour=s.hour, minute=s.minute, second=0, microsecond=0)
        we = now.replace(hour=e.hour, minute=e.minute, second=0, microsecond=0)
        if we <= ws:
            we += timedelta(days=1)
        if ws - timedelta(days=1) <= now < we - timedelta(days=1):
            return ws - timedelta(days=1), we - timedelta(days=1)
        if now >= we:
            ws += timedelta(days=1)
            we += timedelta(days=1)
        return ws, we

    async def _pv_forecast(self, cfg: dict[str, Any]) -> dict[HourKey, float]:
        entry_id = cfg.get(CONF_FORECAST_ENTRY)
        fentry = self.hass.config_entries.async_get_entry(entry_id) if entry_id else None
        if fentry is None:
            raise UpdateFailed("Solar forecast integration not found")
        integration = await async_get_integration(self.hass, fentry.domain)
        platform = await integration.async_get_platform("energy")
        data = await platform.async_get_solar_forecast(self.hass, entry_id)
        if not data or not data.get("wh_hours"):
            raise UpdateFailed("Solar forecast is empty")
        out: dict[HourKey, float] = {}
        for ts, wh in data["wh_hours"].items():
            parsed = dt_util.parse_datetime(ts)
            if parsed is None:
                continue
            local = dt_util.as_local(parsed)
            key = (local.date(), local.hour)
            out[key] = out.get(key, 0.0) + float(wh)
        return out

    async def _hourly(
        self,
        sid: str,
        start: datetime,
        end: datetime,
        kind: str,
        units: dict[str, str] | None = None,
    ) -> dict[HourKey, float]:
        """Hourly statistics of a sensor (mean, max or change) by local day and hour."""
        stats = await get_instance(self.hass).async_add_executor_job(
            statistics_during_period, self.hass, start, end, {sid}, "hour", units, {kind}
        )
        out: dict[HourKey, float] = {}
        for row in stats.get(sid, []):
            if row.get(kind) is None:
                continue
            st = dt_util.as_local(dt_util.utc_from_timestamp(row["start"]))
            key = (st.date(), st.hour)
            out[key] = float(row[kind]) + (out.get(key, 0.0) if kind == "change" else 0.0)
        return out

    async def _load_history(self, cfg: dict[str, Any], now: datetime) -> dict[HourKey, float]:
        sid = cfg[CONF_LOAD_SENSOR]
        start = dt_util.start_of_local_day(now) - timedelta(days=CALIBRATION_DAYS + 15)
        hist = await self._hourly(sid, start, now, "mean", {"power": UnitOfPower.WATT})
        if not hist:
            raise UpdateFailed(f"No statistics for {sid}")
        return {k: max(0.0, v) for k, v in hist.items()}

    async def _load_store(self, cfg: dict[str, Any]) -> None:
        if self._pred is not None:
            return
        data = await self._store.async_load() or {}
        self._pred = data.get("pred", {})
        self._lock = data.get("lock")
        self._last_full = data.get("last_full")
        # Forecasts stored before 0.8.0 do not say which integration they came from:
        # it is the one in use now
        for entry in self._pred.values():
            entry.setdefault("src", cfg.get(CONF_FORECAST_ENTRY))

    def _stored(self) -> dict[str, Any]:
        return {"pred": self._pred, "lock": self._lock, "last_full": self._last_full}

    def _save(self) -> None:
        self._store.async_delay_save(self._stored, 60)

    async def async_flush(self) -> None:
        """Write what is waiting to be saved (the entry is being unloaded)."""
        if self._pred is not None:
            await self._store.async_save(self._stored())

    async def _last_full_seen(self, cfg: dict[str, Any], now: datetime, soc_pct: float) -> datetime | None:
        """Last time the battery reached 100%, from the store or the SOC statistics."""
        if soc_pct >= FULL_SOC:
            self._last_full = now.isoformat()
            self._save()
        if self._last_full is None:
            start = now - timedelta(days=FULL_CHARGE_EVERY_DAYS)
            hist = await self._hourly(cfg[CONF_SOC_SENSOR], start, now, "max")
            hits = [k for k, v in hist.items() if v >= FULL_SOC]
            if hits:
                day, hour = max(hits)
                self._last_full = (dt_util.start_of_local_day(day) + timedelta(hours=hour)).isoformat()
                self._save()
        return datetime.fromisoformat(self._last_full) if self._last_full else None

    async def _solar_errors(self, cfg: dict[str, Any], today: date) -> dict[int, tuple[float, float]]:
        """Day-ahead forecast and real production (kWh) of the last days, by days ago.

        Only days forecast by the integration in use now count, so changing the forecast
        starts over. Hours with the battery (almost) full are left out of both sums:
        without export the inverter cuts the production then, and a low value does not
        mean less sun than forecast.
        """
        sid = cfg.get(CONF_PV_ENERGY_SENSOR)
        if not sid or not self._pred:
            return {}
        days = {i: today - timedelta(days=i) for i in range(1, HISTORY_DAYS + 1)}
        stored = {
            i: entry
            for i, d in days.items()
            if (entry := self._pred.get(d.isoformat()))
            and entry.get("pv")
            and entry.get("src") == cfg.get(CONF_FORECAST_ENTRY)
        }
        missing = {days[i]: entry for i, entry in stored.items() if "cmp" not in entry}
        if missing:
            start = dt_util.start_of_local_day(min(missing))
            end = dt_util.start_of_local_day(max(missing) + timedelta(days=1))
            real = await self._hourly(sid, start, end, "change", {"energy": UnitOfEnergy.KILO_WATT_HOUR})
            soc = await self._hourly(cfg[CONF_SOC_SENSOR], start, end, "max")
            for d, entry in missing.items():
                if not any((d, h) in real for h in range(24)):
                    continue
                free = [h for h in range(24) if soc.get((d, h), 0.0) < PV_FULL_SOC]
                if "pv_h" in entry:
                    forecast = sum(entry["pv_h"].get(str(h), 0.0) for h in free)
                elif len(free) == 24:
                    forecast = entry["pv"]
                else:
                    # Stored before 0.8.0, without the hours: such a day cannot be compared
                    entry["cmp"] = None
                    continue
                produced = sum(max(real.get((d, h), 0.0), 0.0) for h in free)
                entry["cmp"] = [round(forecast, 3), round(produced, 3)]
            self._save()
        return {i: (entry["cmp"][0], entry["cmp"][1]) for i, entry in stored.items() if entry.get("cmp")}

    def _store_forecast(
        self,
        cfg: dict[str, Any],
        today: date,
        pv: dict[HourKey, float],
        pv_factor: float,
        load_hist: dict[HourKey, float],
        load_factor: float,
    ) -> None:
        """Keep tomorrow's forecast, to compare it with the real values later."""
        assert self._pred is not None
        tomorrow = today + timedelta(days=1)
        scaling = float(cfg[CONF_PV_SCALING])
        hours = {
            str(h): round(wh * scaling / 1000, 3) for (d, h), wh in sorted(pv.items()) if d == tomorrow and wh > 0
        }
        oldest = today - timedelta(days=HISTORY_DAYS)
        pred = {k: v for k, v in self._pred.items() if date.fromisoformat(k) >= oldest}
        if hours:
            load_wh = sum(_forecast_load_at(load_hist, tomorrow, h) for h in range(24)) * load_factor
            pred[tomorrow.isoformat()] = {
                "src": cfg.get(CONF_FORECAST_ENTRY),
                "pv": round(sum(hours.values()), 3),
                "pv_h": hours,
                "factor": round(pv_factor, 3),
                "load": round(load_wh / 1000, 3),
            }
        if pred != self._pred:
            self._pred = pred
            self._save()

    def _accuracy(
        self, today: date, errors: dict[int, tuple[float, float]], load_hist: dict[HourKey, float]
    ) -> tuple[int | None, int | None]:
        """Deviation (%) of yesterday's solar and load forecasts, as the plan used them."""
        yesterday = today - timedelta(days=1)
        entry = (self._pred or {}).get(yesterday.isoformat())
        if not entry:
            return None, None
        solar = None
        if 1 in errors:
            forecast, real = errors[1]
            solar = _deviation(forecast * entry.get("factor", 1.0), real)
        hours = [load_hist[(yesterday, h)] for h in range(24) if (yesterday, h) in load_hist]
        real_load = sum(hours) / 1000 if len(hours) >= 20 else None
        return solar, _deviation(entry["load"], real_load)

    async def _async_update_data(self) -> dict[str, Any]:
        cfg = self.cfg
        now = dt_util.now()

        state = self.hass.states.get(cfg[CONF_SOC_SENSOR])
        try:
            soc_pct = float(state.state)  # type: ignore[union-attr]
        except (AttributeError, TypeError, ValueError) as err:
            raise UpdateFailed(f"SOC unavailable: {cfg[CONF_SOC_SENSOR]}") from err

        ws, we = self._window(now, cfg)
        horizon_end = ws + timedelta(days=1)
        pv = await self._pv_forecast(cfg)
        load_hist = await self._load_history(cfg, now)
        await self._load_store(cfg)

        prices = {
            VAZIO: float(cfg[CONF_PRICE_VAZIO]),
            CHEIAS: float(cfg[CONF_PRICE_CHEIAS]),
            PONTA: float(cfg[CONF_PRICE_PONTA]),
        }
        scaling = float(cfg[CONF_PV_SCALING])
        load_factor = _load_factor(load_hist, now.date())
        errors = await self._solar_errors(cfg, now.date())
        pv_factor, scenarios, solar_days = _solar_correction(errors)

        slots: list[Slot] = []
        t = now.replace(minute=(now.minute // 30) * 30, second=0, microsecond=0)
        while t < horizon_end:
            t_end = t + SLOT
            hours = (t_end - max(t, now)).total_seconds() / 3600
            if hours > 0:
                slots.append(
                    Slot(
                        start=t,
                        hours=hours,
                        pv_wh=pv.get((t.date(), t.hour), 0.0) * hours * scaling * pv_factor,
                        load_wh=_forecast_load(load_hist, t) * load_factor * hours,
                        price=prices[period_at(t)],
                        in_window=ws <= t < we,
                    )
                )
            t = t_end

        bat = Battery(
            capacity_wh=float(cfg[CONF_CAPACITY]),
            min_soc=float(cfg[CONF_MIN_SOC]),
            charge_power_w=float(cfg[CONF_CHARGE_POWER]),
            eff_charge=EFF_CHARGE,
            eff_discharge=EFF_DISCHARGE,
        )
        cap = bat.capacity_wh
        soc_wh = soc_pct / 100 * cap
        margin_kwh = float(cfg.get(CONF_SAFETY_MARGIN, 0.0) or 0.0)
        # The slots already carry the average correction
        pv_scales = [k / pv_factor for k in scenarios]

        in_window = ws <= now < we
        lock = self._lock if in_window and self._lock and self._lock.get("ws") == ws.isoformat() else None
        # Weekly full charge: the BMS recalibrates its SOC reading at 100%. It is skipped
        # when the battery already got there (e.g. from the sun) in the last days, but a
        # charge under way goes on until the window closes.
        day = cfg.get(CONF_FULL_CHARGE_DAY, "off")
        last_full = await self._last_full_seen(cfg, now, soc_pct)
        if lock is not None and "full" in lock:
            full = lock["full"]
        else:
            full = day in FULL_CHARGE_DAYS[1:] and FULL_CHARGE_DAYS.index(day) - 1 == ws.weekday()
            if full and last_full and ws - last_full < timedelta(days=FULL_CHARGE_EVERY_DAYS):
                full = False
        target = 100
        if not full:
            target = await self.hass.async_add_executor_job(
                partial(
                    choose_target,
                    slots,
                    soc_wh,
                    bat,
                    prices[VAZIO],
                    TARGET_STEP,
                    margin_wh=margin_kwh * 1000,
                    pv_scales=pv_scales,
                )
            )
        # Lock the target during the charge window so the inverter is not rewritten
        # every 15 minutes; it only rises when a new plan asks for clearly more.
        if in_window:
            if lock is None or target >= lock["target"] + TARGET_LOCK_STEP:
                self._lock = {"ws": ws.isoformat(), "target": target, "full": full}
                self._save()
            else:
                target = lock["target"]
        elif self._lock is not None:
            self._lock = None
            self._save()

        best = simulate(slots, soc_wh, bat, target, prices[VAZIO], keep_rows=True)
        base = simulate(slots, soc_wh, bat, 0, prices[VAZIO], keep_rows=True)
        savings, risk_wh = compare(slots, soc_wh, bat, target, prices[VAZIO], pv_scales)

        acc_pv, acc_load = self._accuracy(now.date(), errors, load_hist)
        self._store_forecast(cfg, now.date(), pv, pv_factor, load_hist, load_factor)

        def pct(wh: float | None) -> float | None:
            return None if wh is None else round(wh / cap * 100, 1)

        # Reported metrics: from the next charge window to the following one (fixed 24 h)
        plan = [(s, r) for s, r in zip(slots, best.rows, strict=True) if s.start >= ws]
        grid_kwh = sum(r["grid"] for _, r in plan) / 1000
        code, value = _reason(best, base, slots, ws, prices[VAZIO], grid_kwh, risk_wh / 1000, margin_kwh, full)

        return {
            "decision": _decision(best, self.hass.config.language),
            "target_soc": best.target_soc,
            "grid_charge": round(best.charge_wh / 1000, 2),
            "cost": round(sum(r["grid"] / 1000 * s.price for s, r in plan), 2),
            "savings": round(max(savings, 0.0), 2),
            "pv_forecast": round(sum(s.pv_wh for s, _ in plan) / 1000, 2),
            "load_forecast": round(sum(s.load_wh for s, _ in plan) / 1000, 2),
            "load_factor": round(load_factor, 3),
            "pv_factor": round(pv_factor, 3),
            "solar_days": solar_days,
            "target_locked": bool(in_window and self._lock),
            "charge_power_w": float(cfg[CONF_CHARGE_POWER]),
            "soc_window_start": pct(best.soc_window_start_wh),
            "soc_min": pct(best.soc_min_wh),
            "curtailed": round(best.curtailed_wh / 1000, 2),
            "window_start": ws.isoformat(),
            "window_end": we.isoformat(),
            "horizon_end": horizon_end.isoformat(),
            "grid_forecast": round(grid_kwh, 2),
            "reason": _reason_text(code, value, self.hass.config.language),
            "reason_code": code,
            "reason_value": round(value, 1),
            "full_charge": full,
            "safety_margin": margin_kwh,
            "acc_pv": acc_pv,
            "acc_load": acc_load,
            "min_soc": float(cfg[CONF_MIN_SOC]),
            "capacity_wh": float(cfg[CONF_CAPACITY]),
            "soc_entity": cfg[CONF_SOC_SENSOR],
            "updated_at": now.isoformat(),
            "mode": "read_only",
            "rows": best.rows,
        }
