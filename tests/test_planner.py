"""Planner on its own: battery simulation and choice of the target."""

from datetime import datetime, timedelta

from custom_components.xbattery_pilot.planner import Battery, Slot, choose_target, compare, scale_pv, simulate

BATTERY = Battery(capacity_wh=10240, min_soc=20, charge_power_w=2000, eff_charge=0.95, eff_discharge=0.95)
OFF, MID, PEAK = 0.1176, 0.1734, 0.2730


def winter_day(pv_kwh, load_w=460):
    """From the 02:00 to 07:00 window to the next one, on a weekday."""
    slots, t = [], datetime(2026, 12, 23, 2)
    while t < datetime(2026, 12, 24, 2):
        price = OFF if t.hour < 7 else PEAK if (18, 30) <= (t.hour, t.minute) < (21, 30) else MID
        sun = pv_kwh * 1000 / 16 if 9 <= t.hour < 17 else 0.0
        slots.append(Slot(t, 0.5, sun, load_w / 2, price, t.day == 23 and 2 <= t.hour < 7))
        t += timedelta(minutes=30)
    return slots


def test_energy_balance():
    """What comes in and out of the battery, the house and the grid adds up."""
    slots = winter_day(9)
    r = simulate(slots, 4000, BATTERY, 70, OFF)
    load, sun = sum(s.load_wh for s in slots), sum(s.pv_wh for s in slots)
    losses = r.import_wh + sun - r.curtailed_wh - load - (r.soc_end_wh - 4000)
    assert 0 < losses < 0.11 * (r.charge_wh + sun)


def test_no_sun_charges_and_plenty_of_sun_does_not():
    assert choose_target(winter_day(0.5), 2500, BATTERY, OFF) >= 90
    assert choose_target(winter_day(25), 7000, BATTERY, OFF) == 0


def test_scenarios_charge_for_the_days_that_go_wrong():
    """The same forecast asks for more charge when recent forecasts missed by a lot."""
    slots, scales = winter_day(8), [0.2, 0.3, 0.4, 1.0, 1.2]

    def average(target):
        return sum(simulate(scale_pv(slots, k), 2500, BATTERY, target, OFF).score for k in scales) / len(scales)

    target = choose_target(slots, 2500, BATTERY, OFF, pv_scales=scales)
    assert target > choose_target(slots, 2500, BATTERY, OFF)
    # no other target is cheaper on average over those days
    assert average(target) <= min(average(t) for t in (0, *range(20, 101, 5))) + 0.005


def test_compare_averages_the_scenarios():
    slots = winter_day(8)
    saving, most = compare(slots, 2500, BATTERY, 80, OFF, [0.4, 1.6])
    one = [simulate(scale_pv(slots, k), 2500, BATTERY, 0, OFF).score - simulate(scale_pv(slots, k), 2500, BATTERY, 80, OFF).score for k in (0.4, 1.6)]
    assert abs(saving - sum(one) / 2) < 1e-9
    assert most > 1000
    assert compare(slots, 2500, BATTERY, 0, OFF, [0.4, 1.6]) == (0.0, 0.0)


def test_reserve_raises_the_target():
    slots = winter_day(8)
    assert choose_target(slots, 2500, BATTERY, OFF, margin_wh=1000) > choose_target(slots, 2500, BATTERY, OFF)


def test_short_first_slot_carries_its_length():
    slots = winter_day(8)
    slots[0].hours, slots[0].load_wh = 0.1, 46.0
    rows = simulate(slots, 2500, BATTERY, 0, OFF, keep_rows=True).rows
    assert rows[0]["h"] == 0.1 and rows[0]["load"] / rows[0]["h"] == 460
    assert "h" not in rows[1]
