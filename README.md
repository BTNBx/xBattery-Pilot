# xBattery Pilot

A Home Assistant custom integration that plans the overnight grid charge of a home battery (Deye hybrid inverters) from the solar forecast, your own consumption history and time-of-use tariffs.

It answers one question every night: **how far should the battery be charged from the grid in the cheap window so that tomorrow costs the least?**

> **v0.4.** The integration calculates the plan and exposes it as sensors; it does not write to the inverter itself. To let the plan drive a Deye inverter, use the [example automation](#inverter-control-deye--solarman) below.

<p align="center"><img src="docs/card.png" alt="xBattery Pilot card" width="420"></p>

## Features

- **Consumption forecast** from Home Assistant long-term statistics of your load sensor (weighted average of the last 7 days and of the same weekday 7 and 14 days ago)
- **Automatic load calibration:** compares real vs. forecast consumption over the last 7 days and corrects the forecast (factor clamped to 0.8 to 1.3)
- **Automatic solar calibration:** compares the day-ahead solar forecast with the real production over the last 7 days and corrects the forecast (factor clamped to 0.5 to 1.3, needs at least 3 days)
- **Stable target during the charge window:** once the window opens the target is locked; it only rises if a new plan asks for at least 10 points more, and never drops
- **Solar forecast** from Forecast.Solar, Solcast or Open-Meteo Solar Forecast (any integration that feeds the Energy dashboard)
- **SOC simulation** in 30-minute steps with charge/discharge efficiency, minimum SOC and grid-charge power limits
- **Cost optimisation:** picks the target SOC (5 % steps) that minimises the cost of grid energy across off-peak / mid-peak / peak periods, built for **zero-export** systems (surplus solar is curtailed, not sold)
- **Safety margin:** keeps an extra reserve (default 1 kWh) above the minimum SOC to absorb forecast errors
- **Weekly full charge:** one night a week (Sunday by default) charges to 100% so the BMS recalibrates its SOC reading (skipped if the battery already reached 100% in the last 6 days)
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
| Solar correction factor | `1.0` | Manual scale for the solar forecast, applied before the automatic calibration |
| Battery capacity | `10240` Wh | Usable capacity |
| Minimum SOC | `20` % | The battery is never planned below this |
| Safety margin | `1.0` kWh | Extra reserve kept above the minimum SOC when choosing the charge target, to absorb forecast errors (0 = off) |
| Weekly full charge | Sunday | Night (the day the charge window starts) when the plan charges to 100% to recalibrate the battery; Off disables it |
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
| `sensor.xbattery_pilot_plan` | Decision (`Charge to X%` / `Hold X%` / `No charge`). Attributes: reason, charge window, load factor, solar factor (`pv_factor`), target lock (`target_locked`), charge power, minimum SOC, safety margin, all plan figures and the half-hourly plan (`slots`) |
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

The card ships with the integration and is registered as a dashboard resource automatically (`/xbattery_pilot/xbattery-pilot-card.js`), so it is updated together with the integration. Nothing to add by hand.

1. Install the integration and restart Home Assistant. If an older resource for the card exists (for example a jsDelivr URL), it is switched to the bundled one.
   - With dashboard resources in YAML mode, add `/xbattery_pilot/xbattery-pilot-card.js` as a JavaScript module yourself.
2. Add the card. Every option can be changed in the visual editor (language, entities, sections, history, version, background), or in YAML:

```yaml
type: custom:xbattery-pilot-card
```

| Option | Default | Description |
|---|---|---|
| `prefix` | `sensor.xbattery_pilot_` | Entity prefix |
| `entity` | | Plan entity, if it was renamed (e.g. `sensor.my_plan`) |
| `language` | auto | `en` or `pt` to override the Home Assistant language on this card |
| `background` | theme | Card background (any CSS value, e.g. `linear-gradient(145deg, #0f1729, #1a1f3a)`). card-mod styles also work |
| `compact` | `false` | Compact mode: banner and footer only |
| `show_why` | `true` | Show the *Why* section |
| `show_timeline` | `true` | Show the *What happens next* section |
| `show_chart` | `true` | Show the *Chart* section (closed by default) |
| `show_version` | `true` | Show the installed version next to the title |
| `history_hours` | `6` | Chart: hours of actual SOC drawn before "now", next to the plan (0 = off) |
| `control_entity` | | The automation that applies the plan to the inverter (e.g. the [example automation](#inverter-control-deye--solarman)); the footer then shows whether control is on and when it is charging or holding |
| `pause_entity` | | An `input_boolean` (or switch) that pauses the control automation; the footer then shows a Pause / Resume button |
| `title` | `xBattery Pilot` | Card title |


What the card shows, from top to bottom:

- **Banner:** tonight's decision (*Charge to X%*, *Hold X%* or *No charge*), when it starts or ends, the forecast savings and cost, and a ring with the battery SOC, the target and the minimum. Its colour follows the decision (purple: charge, blue: hold, green: no charge). A padlock shows when the target is locked for the window.
- **Why:** the reasons behind the decision, in one line each (solar against consumption, tariff prices, and the planner's own reason).
- **What happens next:** a short timeline with the key moments and the SOC at each one (charging now, target reached, solar peak, peak tariff, minimum), coloured by tariff period.
- **Chart:** the half-hourly plan with the actual SOC of the last hours. Closed by default; tap the title to open it and drag across it to see the values.
- **Footer:** yesterday's forecast accuracy in plain words, last update and the control status.

Each section opens and closes with a tap, and the card remembers it on that browser.

## Inverter control (Deye / Solarman)

The integration only plans. This automation applies the plan to a Deye inverter through the Solarman integration, using the six time-of-use programmes:

- **Inside the charge window with a target above 0:** every programme gets the target SOC with grid charging (`Grid`), grid charge current calculated from *Grid charge power* and the battery voltage and battery grid charging on. With **Hold X%** the battery is simply kept at the target.
- **Anything else:** every programme goes back to the inverter's low SOC with charging `Disabled`, and battery grid charging off.

It checks every 2 minutes and only writes what differs, so a write the inverter missed is retried. While the plan sensor is unavailable (for example during a restart) it does nothing, so the inverter keeps its settings. Adjust the entity IDs to your Solarman setup and turn off any other automation that writes the same programmes.

Two safety extras:

- **Pause**: while `input_boolean.xbattery_pilot_pause` is on, the automation leaves the inverter alone, so you can change it by hand. Create the helper under **Settings → Devices & services → Helpers → Toggle** and set it as `pause_entity` on the card to get a Pause button.
- **Emergency charge**: outside the charge window, if the SOC drops below 15% (for example after the BMS corrects a drifted SOC), it charges from the grid up to 25% and posts a notification.

The automation is in [docs/deye-automation.yaml](docs/deye-automation.yaml). Paste it in **Settings → Automations → Create → ⋮ → Edit in YAML**.

> Installs from before 0.3.0 use `sensor.xbattery_pilot_plano` instead of `sensor.xbattery_pilot_plan`.

## How it works

1. Reads up to 22 days of hourly load statistics and builds an hourly consumption forecast, corrected by the calibration factor.
2. Reads the hourly solar forecast and corrects it with the automatic solar factor.
3. Simulates the battery from now until the window after next, for every target SOC from the minimum to 100 %.
4. Keeps the cheapest plan while respecting the safety margin; leftover battery energy at the end is credited so the planner does not drain the battery just to look cheaper.
5. Inside the charge window the target is locked (it can only rise by 10 points or more).
6. If the battery is already above the chosen target, the plan is **Hold X%**: the battery is kept there during the window and the house runs on off-peak grid.

## Roadmap

- Built-in inverter control (today it is done with the example automation above)
- Peak shaving awareness
- Flexible loads (e.g. dehumidifiers) on solar surplus
- Configurable tariff schedules in the UI

## Changelog

See [CHANGELOG.md](CHANGELOG.md).

## Disclaimer

Use at your own risk. The integration never writes to the inverter; the example automation does, so check it against your own inverter settings before turning it on.
