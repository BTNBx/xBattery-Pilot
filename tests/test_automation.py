"""The example automation (docs/deye-automation.yaml) against a simulated Deye."""

from datetime import datetime, timedelta

import pytest
import yaml
from conftest import REPO, TZ
from homeassistant.setup import async_setup_component
from pytest_homeassistant.common import async_fire_time_changed

DAY = datetime(2026, 12, 23, tzinfo=TZ)
TIMES = ("00:00", "07:00", "09:00", "13:00", "17:00", "21:00")
RANGE = range(1, 7)


def _without_delays(node):
    if isinstance(node, list):
        return [_without_delays(x) for x in node if not (isinstance(x, dict) and "delay" in x)]
    if isinstance(node, dict):
        return {k: _without_delays(v) for k, v in node.items()}
    return node


class Deye:
    """Registers of the inverter as Home Assistant entities."""

    def __init__(self, hass, freezer, times=TIMES, soc=60):
        self.hass, self.freezer, self.writes = hass, freezer, 0
        put = hass.states.async_set
        for i, t in zip(RANGE, times, strict=True):
            put(f"time.deye_program_{i}_time", t if t == "unavailable" else f"{t}:00")
            put(f"number.deye_program_{i}_soc", "20")
            put(f"select.deye_program_{i}_charging", "Disabled")
        put("number.deye_battery_low_soc", "20")
        put("number.deye_battery_grid_charging_current", "38")
        put("switch.deye_battery_grid_charging", "off")
        put("sensor.deye_battery_voltage", "52")
        put("sensor.deye_battery", str(soc))
        put("input_boolean.xbattery_pilot_pause", "off")

        async def write(call):
            value = call.data.get("value", call.data.get("option", call.service.removeprefix("turn_")))
            for entity in call.data["entity_id"]:
                self.writes += 1
                put(entity, str(value))

        async def ignore(call):
            """Notifications."""

        for domain, service in (("number", "set_value"), ("select", "select_option"), ("switch", "turn_on"), ("switch", "turn_off")):
            hass.services.async_register(domain, service, write)
        hass.services.async_register("persistent_notification", "create", ignore)

    def plan(self, target, start=2, end=7, day=DAY):
        ws, we = day.replace(hour=start), day.replace(hour=end)
        if we <= ws:
            ws -= timedelta(days=1)
        self.hass.states.async_set(
            "sensor.xbattery_pilot_plan", "x",
            {"window_start": ws.isoformat(), "window_end": we.isoformat(), "target_soc": target, "soc_entity": "sensor.deye_battery", "charge_power_w": 2000.0},
        )

    async def start(self):
        config = _without_delays(yaml.safe_load((REPO / "docs" / "deye-automation.yaml").read_text()))
        assert await async_setup_component(self.hass, "automation", {"automation": [config]})
        await self.hass.async_block_till_done()

    async def at(self, hour, minute=0):
        self.freezer.move_to(DAY.replace(hour=hour, minute=minute) + timedelta(milliseconds=600))
        async_fire_time_changed(self.hass)
        await self.hass.async_block_till_done()

    async def stop(self):
        """Stop the clock trigger, so no timer outlives the test."""
        await self.hass.services.async_call("automation", "turn_off", {"entity_id": "all"}, blocking=True)

    def state(self, entity):
        return self.hass.states.get(entity).state

    @property
    def programmes(self):
        return [(int(self.state(f"number.deye_program_{i}_soc")), self.state(f"select.deye_program_{i}_charging")) for i in RANGE]

    def running(self, hour):
        """Programme the inverter follows on its own at an hour."""
        times = [self.state(f"time.deye_program_{i}_time")[:5] for i in RANGE]
        now = f"{hour:02d}:05"
        return self.programmes[times.index(max([t for t in times if t <= now] or times))]


IDLE = [(20, "Disabled")] * 6


@pytest.fixture
async def deye(hass, freezer):
    await hass.config.async_set_time_zone(str(TZ))
    freezer.move_to(DAY.replace(hour=1, minute=57))
    inverter = Deye(hass, freezer)
    yield inverter
    await inverter.stop()


async def test_a_normal_night(deye):
    deye.plan(80)
    await deye.start()
    await deye.at(1, 58)
    assert deye.programmes == IDLE and deye.writes == 0
    await deye.at(2)
    assert deye.programmes == [(80, "Grid"), *IDLE[1:]] and deye.state("switch.deye_battery_grid_charging") == "on"
    writes = deye.writes
    await deye.at(4)
    assert deye.writes == writes == 3
    await deye.at(7)
    assert deye.programmes == IDLE and deye.state("switch.deye_battery_grid_charging") == "off"


async def test_the_inverter_leaves_the_charge_by_itself(deye, hass):
    """Home Assistant or the plan stop at 04:00 and never come back."""
    deye.plan(80)
    await deye.start()
    await deye.at(2)
    hass.states.async_set("sensor.xbattery_pilot_plan", "unavailable")
    await deye.at(19)
    assert deye.running(6) == (80, "Grid")
    for hour in (7, 12, 19, 23):
        assert deye.running(hour) == (20, "Disabled")


@pytest.mark.parametrize(("times", "start", "end", "used"), [
    (TIMES, 2, 7, {1}),
    (("01:00", "05:00", "09:00", "13:00", "17:00", "21:00"), 2, 7, {1, 2}),
    (("00:00", "02:00", "07:00", "12:00", "17:00", "21:30"), 2, 7, {2}),
    (TIMES, 23, 7, {1, 6}),
    (("01:00", "05:00", "09:00", "13:00", "17:00", "21:00"), 0, 3, {1, 6}),
    (("unavailable",) * 6, 2, 7, set(RANGE)),
])
async def test_programmes_of_the_window(hass, freezer, times, start, end, used):
    await hass.config.async_set_time_zone(str(TZ))
    freezer.move_to(DAY.replace(hour=2, minute=29))
    deye = Deye(hass, freezer, times)
    deye.plan(80, start, end)
    await deye.start()
    await deye.at(2, 30)
    assert {i for i, p in zip(RANGE, deye.programmes, strict=True) if p == (80, "Grid")} == used
    assert all(p == (20, "Disabled") for i, p in zip(RANGE, deye.programmes, strict=True) if i not in used)
    await deye.stop()


@pytest.mark.parametrize("soc", [20, 22, 24])
async def test_a_low_battery_at_the_end_is_not_an_emergency(deye, hass, soc):
    hass.states.async_set("sensor.deye_battery", str(soc))
    deye.plan(25)
    await deye.start()
    await deye.at(6, 58)
    await deye.at(7)
    assert deye.programmes == IDLE


async def test_emergency_and_pause(deye, hass):
    deye.plan(80, day=DAY + timedelta(days=1))
    await deye.start()
    hass.states.async_set("sensor.deye_battery", "14")
    await deye.at(19)
    for minute, soc in ((10, 16), (20, 24)):
        hass.states.async_set("sensor.deye_battery", str(soc))
        await deye.at(19, minute)
        assert deye.programmes == [(25, "Grid")] * 6
    hass.states.async_set("sensor.deye_battery", "25")
    await deye.at(19, 30)
    assert deye.programmes == IDLE
    hass.states.async_set("input_boolean.xbattery_pilot_pause", "on")
    hass.states.async_set("sensor.deye_battery", "9")
    writes = deye.writes
    await deye.at(20)
    assert deye.writes == writes
