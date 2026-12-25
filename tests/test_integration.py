"""The integration inside Home Assistant."""

from datetime import datetime, timedelta

import pytest
from conftest import SUN, TZ
from custom_components.xbattery_pilot.coordinator import _reason, _reason_text, _solar_correction
from custom_components.xbattery_pilot.planner import simulate
from test_planner import BATTERY, OFF, winter_day

EVENING = datetime(2026, 12, 23, 20, 10, tzinfo=TZ)  # Wednesday


def past(now, forecast, days=14, **extra):
    """Stored day-ahead forecasts of the last days, as 0.8.0 keeps them."""
    out = {}
    for i in range(1, days + 1):
        out[(now.date() - timedelta(days=i)).isoformat()] = {
            "src": "best", "pv": forecast, "pv_h": {str(h): round(forecast * f, 3) for h, f in SUN.items()}, "factor": 1.0, "load": 10.6, **extra,
        }
    return {"pred": out, "lock": None, "last_full": None}


def real(now, kwh, days=14):
    return {now.date() - timedelta(days=i): {h: kwh * f for h, f in SUN.items()} for i in range(1, days + 1)}


async def test_plan_and_texts(house):
    plan = await house.start(EVENING, 45, {0: 3, 1: 3, 2: 3})
    a = plan.attributes
    assert plan.state == f"Charge to {a['target_soc']}%"
    assert a["reason_code"] == "avoid" and a["reason"].startswith("Avoids buying")
    assert a["window_start"] == "2026-12-24T02:00:00-01:00" and a["window_end"] == "2026-12-24T07:00:00-01:00"
    assert a["pv_forecast"] == 3.0 and a["solar_days"] == 0


async def test_load_sensor_in_kw(house):
    plan = await house.start(EVENING, 45, {0: 3, 1: 3}, load_unit="kW")
    assert plan.attributes["load_forecast"] == pytest.approx(10.63, abs=0.05)
    assert plan.attributes["target_soc"] > 0


async def test_full_battery_does_not_look_like_less_sun(house, hass_storage):
    """The forecast is right, but from 13:00 on the battery is full and the inverter cuts the sun."""
    now = datetime(2026, 5, 20, 20, 10, tzinfo=TZ)
    produced = {d: {h: v if h < 13 else min(v, 0.45) for h, v in hours.items()} for d, hours in real(now, 14).items()}
    plan = await house.start(
        now, 95, {0: 14, 1: 14}, produced=produced, full_hours={d: range(13, 18) for d in produced}, stored=past(now, 14), storage=hass_storage
    )
    a = plan.attributes
    assert a["pv_factor"] == pytest.approx(1.0, abs=0.01)
    assert a["acc_pv"] == 0 and a["solar_days"] == 14


async def test_correction_and_yesterday(house, hass_storage):
    """The sun is always 78% of the forecast: the plan corrects it, and yesterday was right on target."""
    plan = await house.start(EVENING, 45, {0: 10, 1: 10}, produced=real(EVENING, 7.8), stored=past(EVENING, 10, factor=0.78), storage=hass_storage)
    a = plan.attributes
    assert a["pv_factor"] == pytest.approx(0.78, abs=0.005) and a["pv_forecast"] == pytest.approx(7.8, abs=0.05)
    assert a["acc_pv"] == 0


async def test_changing_the_forecast_starts_over(house, hass, hass_storage):
    """The correction learnt with one forecast is not applied to another."""
    plan = await house.start(EVENING, 45, {0: 7, 1: 7}, produced=real(EVENING, 9), stored=past(EVENING, 7), storage=hass_storage)
    assert plan.attributes["pv_factor"] == pytest.approx(1.286, abs=0.005)
    house.forecasts["other"] = {k: v * 9 / 7 for k, v in house.forecasts["best"].items()}
    await house.add_forecast("other")
    hass.config_entries.async_update_entry(house.entry, options={**house.entry.data, "forecast_entry": "other"})
    await hass.async_block_till_done()
    a = house.plan.attributes
    assert a["pv_factor"] == 1.0 and a["pv_forecast"] == pytest.approx(9, abs=0.05)
    # and going back finds the old history again
    hass.config_entries.async_update_entry(house.entry, options={**house.entry.data, "forecast_entry": "best"})
    await hass.async_block_till_done()
    assert house.plan.attributes["pv_factor"] == pytest.approx(1.286, abs=0.005)


async def test_forecasts_stored_before_080(house, hass_storage):
    """Old entries have no hours: they count, except on days when the battery got full."""
    stored = {"pred": {(EVENING.date() - timedelta(days=i)).isoformat(): {"pv": 10.0, "load": 10.6, "pv_real": 7.8} for i in range(1, 11)}, "lock": None}
    produced = real(EVENING, 7.8, 10)
    sunny = [EVENING.date() - timedelta(days=i) for i in (2, 5)]
    for d in sunny:
        produced[d] = {h: 3 * f for h, f in SUN.items()}
    plan = await house.start(EVENING, 45, {0: 10, 1: 10}, produced=produced, full_hours={d: [13, 14] for d in sunny}, stored=stored, storage=hass_storage)
    a = plan.attributes
    assert a["pv_factor"] == pytest.approx(0.78, abs=0.005) and a["solar_days"] == 8


async def test_weekly_charge_keeps_its_reason(house):
    sunday = datetime(2026, 12, 27, 2, 5, tzinfo=TZ)
    plan = await house.start(sunday, 60, {0: 9, 1: 9})
    assert plan.attributes["full_charge"] and plan.attributes["target_soc"] == 100
    for minutes, soc in ((60, 75), (150, 99), (180, 100)):
        a = (await house.at(sunday + timedelta(minutes=minutes), soc)).attributes
        assert a["full_charge"] and a["target_soc"] == 100 and a["reason_code"] == "full", (soc, a["reason"])
    # the next one is skipped: the battery has just been full
    a = (await house.at(sunday + timedelta(days=5, hours=18), 50)).attributes
    assert not a["full_charge"]


async def test_target_is_locked_in_the_window(house):
    night = datetime(2026, 12, 24, 2, 1, tzinfo=TZ)
    first = (await house.start(night, 25, {0: 5, 1: 5})).attributes["target_soc"]
    data = house.forecasts["best"]
    house.forecasts["best"] = {k: v * 1.8 for k, v in data.items()}  # more sun: the target stays
    assert (await house.at(night + timedelta(minutes=30), 34)).attributes["target_soc"] == first
    house.forecasts["best"] = {k: 0.0 for k in data} | {next(iter(data)): 1.0}  # no sun at all: it rises
    a = (await house.at(night + timedelta(minutes=45), 38)).attributes
    assert a["target_soc"] >= first + 10 and a["target_locked"]


def test_reasons():
    """The reason says what the charge is for, in the language of Home Assistant."""
    slots, ws = winter_day(25), datetime(2026, 12, 23, 2)
    base, charge = (simulate(slots, 7000, BATTERY, t, OFF, keep_rows=True) for t in (0, 80))
    # with the forecast sun the house needs nothing outside off-peak: the charge is for the risk
    assert _reason(charge, base, slots, ws, OFF, 1.0, risk_kwh=1.24) == ("risk", 1.24)
    assert _reason(charge, base, slots, ws, OFF, 1.0, margin_kwh=0.5) == ("margin", 0.5)
    assert _reason(charge, base, slots, ws, OFF, 1.0, full=True)[0] == "full"
    dark = winter_day(0.5)
    base, charge = (simulate(dark, 2500, BATTERY, t, OFF, keep_rows=True) for t in (0, 80))
    code, value = _reason(charge, base, dark, ws, OFF, 9.0, risk_kwh=9.0)
    assert code == "avoid" and value > 4
    assert _reason_text("risk", 1.24, "pt-PT").endswith("evita comprar até 1,2 kWh em cheias e ponta")
    assert _reason_text("hold", 35, "en").startswith("Keeps 35% in the battery")


async def test_solar_sensor_is_optional(house, hass):
    """An emptied solar production field is accepted and stays empty."""
    await house.start(EVENING, 45, {0: 3, 1: 3})
    flow = await hass.config_entries.options.async_init("pilot")
    data = {k: v for k, v in house.entry.data.items() if k != "pv_energy_sensor"}
    result = await hass.config_entries.options.async_configure(flow["flow_id"], data)
    await hass.async_block_till_done()
    assert result["type"] == "create_entry"
    assert house.entry.options["pv_energy_sensor"] is None
    assert house.plan.state != "unavailable" and house.plan.attributes["pv_factor"] == 1.0


def test_solar_correction_limits():
    assert _solar_correction({}) == (1.0, [0.6, 0.85, 1.0, 1.2, 1.5], 0)
    factor, scenarios, days = _solar_correction({i: (10.0, 1.0) for i in range(1, 8)})
    assert factor == 0.5 and days == 7 and set(scenarios) == {0.2}
    # days with next to no sun say nothing
    assert _solar_correction({i: (0.1, 0.1) for i in range(1, 8)})[2] == 0
