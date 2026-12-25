"""Test setup: a Home Assistant with the integration, a stand-in solar forecast and statistics."""

from __future__ import annotations

import logging
from datetime import date, datetime, timedelta
from pathlib import Path
from types import SimpleNamespace
from zoneinfo import ZoneInfo

import pytest
from custom_components.xbattery_pilot.const import DEFAULTS
from homeassistant.components.recorder import get_instance
from homeassistant.components.recorder.models import StatisticMeanType
from homeassistant.components.recorder.statistics import async_import_statistics
from homeassistant.setup import async_setup_component
from homeassistant.util import dt as dt_util
from pytest_homeassistant.common import MockConfigEntry, MockModule, mock_integration, mock_platform

REPO = Path(__file__).parent.parent
TZ = ZoneInfo("Atlantic/Azores")
FORECAST = "open_meteo_solar_forecast"

# House load (W) and share of the solar production of the day, by hour
LOAD = [250, 230, 220, 220, 220, 240, 300, 450, 500, 420, 400, 450, 600, 550, 420, 400, 420, 520, 750, 900, 800, 600, 450, 320]
SUN = {8: 0.03, 9: 0.08, 10: 0.13, 11: 0.16, 12: 0.17, 13: 0.16, 14: 0.13, 15: 0.09, 16: 0.05}


@pytest.fixture(autouse=True)
def _environment(recorder_mock, enable_custom_integrations):
    logging.getLogger("sqlalchemy.engine").setLevel(logging.WARNING)
    yield


def sunny(day: date, kwh: float) -> dict[str, float]:
    """Hourly forecast (Wh) of a day, in the format of the energy platform."""
    return {datetime(day.year, day.month, day.day, h, tzinfo=TZ).isoformat(): kwh * 1000 * f for h, f in SUN.items()}


def _add(hass, sid, unit, unit_class, kind, values):
    has_sum = kind == "sum"
    async_import_statistics(
        hass,
        {
            "mean_type": StatisticMeanType.NONE if has_sum else StatisticMeanType.ARITHMETIC,
            "has_sum": has_sum,
            "name": None,
            "source": "recorder",
            "statistic_id": sid,
            "unit_class": unit_class,
            "unit_of_measurement": unit,
        },
        [
            {"start": t.astimezone(dt_util.UTC), **({"sum": v, "state": v} if has_sum else {"mean": v, "min": v, "max": v})}
            for t, v in values
        ],
    )


class House:
    """What the integration sees: sensors, statistics and forecasts."""

    def __init__(self, hass, freezer):
        self.hass, self.freezer = hass, freezer

    async def start(self, now, soc, forecast, *, load_unit="W", produced=None, full_hours=None, stored=None, storage=None, **options):
        """Set up the integration at a given time.

        forecast: kWh by day offset; produced: {day: {hour: kWh}}; full_hours: {day: hours at 100%}.
        """
        hass = self.hass
        self.freezer.move_to(now)
        await hass.config.async_set_time_zone(str(TZ))
        for component in ("http", "lovelace"):
            assert await async_setup_component(hass, component, {})
        today = now.date()
        scale = 0.001 if load_unit == "kW" else 1
        hours = [
            datetime(d.year, d.month, d.day, h, tzinfo=TZ)
            for d in (today - timedelta(days=i) for i in range(24, -1, -1))
            for h in range(24)
        ]
        hours = [t for t in hours if t + timedelta(hours=1) <= now]
        _add(hass, "sensor.deye_load_l1_power", load_unit, "power", "mean", [(t, LOAD[t.hour] * scale) for t in hours])
        if produced:
            total, rows = 0.0, []
            for t in hours:
                total += produced.get(t.date(), {}).get(t.hour, 0.0)
                rows.append((t, total))
            _add(hass, "sensor.deye_today_production", "kWh", "energy", "sum", rows)
        full_hours = full_hours or {}
        _add(hass, "sensor.deye_battery", "%", None, "mean", [(t, 100 if t.hour in full_hours.get(t.date(), ()) else 60) for t in hours])
        await get_instance(hass).async_block_till_done()
        self.soc(soc)
        week = {}
        for offset, kwh in forecast.items():
            week |= sunny(today + timedelta(days=offset), kwh)
        self.forecasts = {"best": week}

        async def solar_forecast(hass, entry_id):
            return {"wh_hours": self.forecasts[entry_id]}

        async def loaded(hass, entry):
            return True

        mock_integration(hass, MockModule(FORECAST, async_setup_entry=loaded, async_unload_entry=loaded))
        mock_platform(hass, f"{FORECAST}.energy", SimpleNamespace(async_get_solar_forecast=solar_forecast))
        await self.add_forecast("best")
        if stored is not None:
            storage["xbattery_pilot.pilot.previsoes"] = {"version": 1, "minor_version": 1, "key": "xbattery_pilot.pilot.previsoes", "data": stored}
        data = {**DEFAULTS, "pv_energy_sensor": "sensor.deye_today_production", "forecast_entry": "best", **options}
        self.entry = MockConfigEntry(domain="xbattery_pilot", title="xBattery Pilot", data=data, entry_id="pilot", unique_id="xbattery_pilot")
        self.entry.add_to_hass(hass)
        await hass.config_entries.async_setup(self.entry.entry_id)
        await hass.async_block_till_done()
        return self.plan

    async def add_forecast(self, entry_id):
        entry = MockConfigEntry(domain=FORECAST, title=entry_id, entry_id=entry_id)
        entry.add_to_hass(self.hass)
        await self.hass.config_entries.async_setup(entry_id)

    def soc(self, value):
        self.hass.states.async_set("sensor.deye_battery", str(value), {"unit_of_measurement": "%", "state_class": "measurement"})

    async def at(self, now, soc=None):
        """Move the clock, set the SOC and recalculate the plan."""
        self.freezer.move_to(now)
        if soc is not None:
            self.soc(soc)
        await self.entry.runtime_data.async_refresh()
        await self.hass.async_block_till_done()
        return self.plan

    @property
    def plan(self):
        return self.hass.states.get("sensor.xbattery_pilot_plan")


@pytest.fixture
def house(hass, freezer):
    return House(hass, freezer)
