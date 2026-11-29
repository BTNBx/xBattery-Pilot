# xBattery Pilot

A Home Assistant custom integration that plans the overnight grid charge of a home battery (Deye hybrid inverters) from the solar forecast, your own consumption history and time-of-use tariffs.

It answers one question every night: **how far should the battery be charged from the grid in the cheap window so that tomorrow costs the least?**

> **v0.3.** The integration calculates the plan and exposes it as sensors; it does not write to the inverter itself. To let the plan drive a Deye inverter, use the [example automation](#inverter-control-deye--solarman) below.
>
> Available in **English** and **Portuguese** (follows the Home Assistant language).

## Features

- **Consumption forecast** from Home Assistant long-term statistics of your load sensor (weighted average of the last 7 days and of the same weekday 7 and 14 days ago)
- **Automatic load calibration:** compares real vs. forecast consumption over the last 7 days and corrects the forecast (factor clamped to 0.8–1.3)
- **Solar forecast** from Forecast.Solar, Solcast or Open-Meteo Solar Forecast (any integration that feeds the Energy dashboard)
- **SOC simulation** in 30-minute steps with charge/discharge efficiency, minimum SOC and grid-charge power limits
- **Cost optimisation:** picks the target SOC (5 % steps) that minimises the cost of grid energy across off-peak / mid-peak / peak periods, built for **zero-export** systems (surplus solar is curtailed, not sold)
- **Safety margin:** keeps an extra reserve (default 1 kWh) above the minimum SOC to absorb forecast errors
- **Plain-language reason** for every decision (e.g. *"Avoids 3.1 kWh of mid-peak/peak grid"*)
- **Forecast accuracy tracking:** stores the day-ahead forecast and reports yesterday's solar and consumption deviation
- **Lovelace card** with the plan chart, actual SOC history, coloured tiles, a plain-language summary and a visual editor (English / Portuguese)

## Requirements

- Home Assistant 2024.12 or newer
- A battery SOC sensor (%) and a house load power sensor (W) with `state_class: measurement` (e.g. from the Solarman / Deye integration)
- One solar forecast integration: **Forecast.Solar**, **Solcast** or **Open-Meteo Solar Forecast**
- Optional: a daily solar production sensor (kWh) for accuracy tracking

## Installation

### HACS / Marketplace

1. HACS (Marketplace on HA 2026.11+) → ⋮ → **Custom repositories** → `https://github.com/BTNBx/xBattery-Pilot`, category **Integration**
2. Install **xBattery Pilot** and restart Home Assistant
3. **Settings → Devices & services → Add integration → xBattery Pilot**

### Manual

Copy `custom_components/xbattery_pilot` into your `config/custom_components/` folder and restart Home Assistant.

## Configuration

All options are set in the UI and can be changed later under **Configure**.

| Option | Default | Description |
|---|---|---|
| Battery SOC sensor | `sensor.deye_battery` | Battery state of charge (%) |
| House load sensor | `sensor.deye_load_l1_power` | House consumption (W), used for the forecast |
| Daily solar production sensor | `sensor.deye_today_production` | Daily PV energy (kWh), used for accuracy tracking |
| Solar forecast | | Your forecast integration |
| Solar correction factor | `1.0` | Scales the solar forecast up or down |
| Battery capacity | `10240` Wh | Usable capacity |
| Minimum SOC | `20` % | The battery is never planned below this |
| Safety margin | `1.0` kWh | Extra reserve kept above the minimum SOC when choosing the charge target, to absorb forecast errors (0 = off) |
| Charge window start / end | `04:00` / `08:00` | When grid charging is allowed |
| Grid charge power | `2000` W | Maximum charge power from the grid |
| Off-peak / mid-peak / peak price | `0.1082` / `0.1681` / `0.2584` €/kWh | Energy prices per period |

### Tariff periods

The built-in schedule is the **EDA (Azores) BTN tri-hourly weekly cycle** published by ERSE:

| Day | Winter (Nov–May) | Summer (Jun–Oct) |
|---|---|---|
| Weekdays | off-peak 00:00–07:00 · peak 18:30–21:30 · mid-peak the rest | off-peak 00:00–07:00 · peak 10:30–15:30 · mid-peak the rest |
| Saturday | mid-peak 11:30–13:30 and 18:00–23:00 · off-peak the rest | mid-peak 11:00–14:30 and 19:30–23:00 · off-peak the rest |
| Sunday | off-peak all day | off-peak all day |

Other schedules can be set by editing `tariff.py`.

## Entities

| Entity | Description |
|---|---|
| `sensor.xbattery_pilot_plan` | Decision (`Charge to X%` / `Hold X%` / `No charge`). Attributes: reason, charge window, load factor, minimum SOC, safety margin, all plan figures and the half-hourly plan (`slots`) |
| `sensor.xbattery_pilot_target_soc` | Target SOC (%), `0` when no charge is needed |
| `sensor.xbattery_pilot_grid_charge` | Energy charged from the grid (kWh) |
| `sensor.xbattery_pilot_grid_forecast` | Total grid energy forecast for the next 24 h (kWh) |
| `sensor.xbattery_pilot_cost_forecast` | Forecast grid cost for the next 24 h (€) |
| `sensor.xbattery_pilot_savings_forecast` | Savings vs. not charging (€) |
| `sensor.xbattery_pilot_solar_forecast` | Solar forecast for the next 24 h (kWh) |
| `sensor.xbattery_pilot_load_forecast` | Consumption forecast for the next 24 h (kWh) |
| `sensor.xbattery_pilot_soc_at_window_start` | Forecast SOC when the charge window opens (%) |
| `sensor.xbattery_pilot_min_soc_forecast` | Lowest forecast SOC (%) |
| `sensor.xbattery_pilot_solar_curtailed` | Solar that would be curtailed (kWh) |
| `sensor.xbattery_pilot_solar_error_yesterday` | Yesterday's solar forecast deviation (%) |
| `sensor.xbattery_pilot_load_error_yesterday` | Yesterday's consumption forecast deviation (%) |

Entity names, the plan state, the reason and the card follow the Home Assistant language: **English** by default, **Portuguese** when Home Assistant is set to Portuguese.

> Installs from before 0.3.0 keep their original (Portuguese) entity IDs, e.g. `sensor.xbattery_pilot_plano`. Nothing needs to change: the card finds either.

The 24 h figures always cover one charge window to the next (e.g. 04:00 → 04:00). The plan is recalculated every 15 minutes.

## Lovelace card

The card lives in `dist/xbattery-pilot-card.js`.

1. Add it as a dashboard resource (**Settings → Dashboards → ⋮ → Resources**), type **JavaScript module**, either:
   - `https://cdn.jsdelivr.net/gh/BTNBx/xBattery-Pilot@main/dist/xbattery-pilot-card.js`, or
   - copy the file to `config/www/` and use `/local/xbattery-pilot-card.js`
2. Add the card. Every option can be changed in the visual editor (language, entities, history, summary, version, background), or in YAML:

```yaml
type: custom:xbattery-pilot-card
```

| Option | Default | Description |
|---|---|---|
| `prefix` | `sensor.xbattery_pilot_` | Entity prefix |
| `entity` | | Plan entity, if it was renamed (e.g. `sensor.my_plan`) |
| `language` | auto | `en` or `pt` to override the Home Assistant language on this card |
| `background` | theme | Card background (any CSS value, e.g. `linear-gradient(145deg, #0f1729, #1a1f3a)`). card-mod styles also work |
| `show_story` | `true` | Plain-language summary of what the plan will do |
| `show_version` | `true` | Show the installed version next to the title |
| `history_hours` | `6` | Hours of actual SOC drawn before "now", next to the plan (0 = off) |
| `control_entity` | | The automation that applies the plan to the inverter (e.g. the [example automation](#inverter-control-deye--solarman)); the footer then shows whether control is on and when it is charging or holding |
| `title` | `xBattery Pilot` | Card title |

<p align="center"><img src="docs/card.png" alt="xBattery Pilot card" width="420"></p>

What the card shows, from top to bottom:

- **Header:** title with the installed version, the decision (*Charge to X%*, *Hold X%* or *No charge*) with its own icon and colour, the reason, the charge window and the current battery SOC.
- **Tiles:** grid forecast, cost, SOC at the start of the window, solar forecast, load forecast and minimum SOC. Each tile is tinted with the colour of its line in the chart (grid red, solar green, load blue, SOC violet, cost amber).
- **Summary:** a short plain-language text with what will happen, in time order (e.g. *"No grid charge tonight. The battery reaches 04:00 at 38%. With 7.5 kWh of solar the battery climbs to 66% around 15:30..."*).
- **Chart:** the actual SOC of the last hours on the left of "now", then the half-hourly plan with solar, load, grid bars, planned SOC, the charge window, the minimum SOC line, the safety-margin reserve band and the tariff strip below. Drag across it to see the values of each half hour.
- **Footer:** yesterday's forecast accuracy, last update and the control status.

## Inverter control (Deye / Solarman)

The integration only plans. This automation applies the plan to a Deye inverter through the Solarman integration, using the six time-of-use programmes:

- **Inside the charge window with a target above 0:** every programme gets the target SOC with grid charging (`Grid`), grid charge current 40 A (about 2 kW, match it to *Grid charge power*) and battery grid charging on. With **Hold X%** the battery is simply kept at the target.
- **Anything else:** every programme goes back to the inverter's low SOC with charging `Disabled`, and battery grid charging off.

It checks every 2 minutes and only writes what differs, so a write the inverter missed is retried. Adjust the entity IDs to your Solarman setup and turn off any other automation that writes the same programmes.

```yaml
alias: xBattery Pilot → Deye
mode: queued
max: 3
triggers:
  - trigger: state
    entity_id: sensor.xbattery_pilot_plan
  - trigger: time_pattern
    minutes: /2
  - trigger: homeassistant
    event: start
actions:
  - variables:
      ws: "{{ state_attr('sensor.xbattery_pilot_plan', 'window_start') }}"
      we: "{{ state_attr('sensor.xbattery_pilot_plan', 'window_end') }}"
      target: "{{ state_attr('sensor.xbattery_pilot_plan', 'target_soc') | int(0) }}"
  - variables:
      charge: "{{ ws is not none and we is not none and as_datetime(ws) <= now() < as_datetime(we) and target > 0 }}"
  - variables:
      soc: "{{ target if charge else states('number.deye_battery_low_soc') | int(20) }}"
      mode: "{{ 'Grid' if charge else 'Disabled' }}"
  - if:
      - condition: template
        value_template: "{{ charge and states('number.deye_battery_grid_charging_current') | int(0) != 40 }}"
    then:
      - action: number.set_value
        target:
          entity_id: number.deye_battery_grid_charging_current
        data:
          value: 40
  - repeat:
      for_each: [1, 2, 3, 4, 5, 6]
      sequence:
        - if:
            - condition: template
              value_template: "{{ states('number.deye_program_' ~ repeat.item ~ '_soc') | int(-1) != soc | int }}"
          then:
            - action: number.set_value
              target:
                entity_id: "number.deye_program_{{ repeat.item }}_soc"
              data:
                value: "{{ soc }}"
            - delay:
                seconds: 2
        - if:
            - condition: template
              value_template: "{{ states('select.deye_program_' ~ repeat.item ~ '_charging') != mode }}"
          then:
            - action: select.select_option
              target:
                entity_id: "select.deye_program_{{ repeat.item }}_charging"
              data:
                option: "{{ mode }}"
            - delay:
                seconds: 2
  - if:
      - condition: template
        value_template: "{{ charge and is_state('switch.deye_battery_grid_charging', 'off') }}"
    then:
      - action: switch.turn_on
        target:
          entity_id: switch.deye_battery_grid_charging
  - if:
      - condition: template
        value_template: "{{ not charge and is_state('switch.deye_battery_grid_charging', 'on') }}"
    then:
      - action: switch.turn_off
        target:
          entity_id: switch.deye_battery_grid_charging
```

> Installs from before 0.3.0 use `sensor.xbattery_pilot_plano` instead of `sensor.xbattery_pilot_plan`.

## How it works

1. Reads up to 22 days of hourly load statistics and builds an hourly consumption forecast, corrected by the calibration factor.
2. Reads the hourly solar forecast.
3. Simulates the battery from now until the window after next, for every target SOC from the minimum to 100 %.
4. Keeps the cheapest plan while respecting the safety margin; leftover battery energy at the end is credited so the planner does not drain the battery just to look cheaper.
5. If the battery is already above the chosen target, the plan is **Hold X%**: the battery is kept there during the window and the house runs on off-peak grid.

## Roadmap

- Built-in inverter control (today it is done with the example automation above)
- Peak shaving awareness
- Flexible loads (e.g. dehumidifiers) on solar surplus
- Configurable tariff schedules in the UI

## Changelog

See [CHANGELOG.md](CHANGELOG.md).

## Disclaimer

Use at your own risk. The integration never writes to the inverter; the example automation does, so check it against your own inverter settings before turning it on.
