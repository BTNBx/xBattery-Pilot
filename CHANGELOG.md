# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.8.0]

If you use the example Deye automation, paste [the new version](docs/deye-automation.yaml) over yours: updating the integration does not change it. If you kept the old 1 kWh safety margin, set *Extra reserve* to 0 in the options.

### Changed
- The target now allows for how wrong the solar forecast has really been. Every target is tried with the forecast error of each of the last 14 days, and the one that costs the least on average wins. This replaces the fixed 1 kWh safety margin, which bought energy at night that the sun would have given for free. The margin stays as *Extra reserve*, 0 by default; existing installs keep their value.
- Automatic solar calibration: hours with the battery at 97% or more no longer count. Without export the inverter cuts the production then, and the plan took it for less sun.
- The solar calibration belongs to the forecast in use: after changing the forecast integration it starts over, instead of applying the old correction for up to 7 days.
- The savings shown are the average over the same forecast errors.
- *Hold X%*: the reason now says what it is for, keeping the battery for the expensive hours.
- Defaults for new installs: charge window 02:00 to 07:00 (off-peak every day of the week) and the EDA prices from 1 January 2027.
- The daily solar production sensor is optional.
- Example automation: only the programmes that run during the charge window get the target. The inverter leaves the charge by itself when the window ends, even if Home Assistant or the plan stop in the middle of the night, and there are far fewer writes.
- Card: the actual SOC history is only read while the chart is open.

### Added
- House load sensors in kW.
- Plan attributes `reason_code`, `reason_value` and `solar_days`, and the length (`h`) of the half hour under way in `slots`.
- Tests of the planner, the integration and the example automation.

### Fixed
- With a house load sensor in kW the plan read next to no consumption and never charged.
- Yesterday's solar accuracy compared the real production with the forecast before the correction, not with the one the plan used.
- The reason of the weekly full charge changed to another one when the battery got close to 100%.
- Example automation: a planned charge that ended below 25% was taken for an emergency charge and went on after the window.
- Card: the kWh outside off-peak in the banner cover the same 24 hours as the cost.
- Card: false drop of solar and consumption at "now" in the chart, and unit labels over the axis values.

### Removed
- `dist/`: the card has been part of the integration since 0.4.2.

## [0.7.1]

### Changed
- The weekly full charge is skipped when the battery already reached 100% in the last 6 days (for example on a sunny day), since the BMS has just recalibrated.

## [0.7.0]

### Added
- Card: `pause_entity` option. With an `input_boolean` set, the footer shows a Pause / Resume button and "control paused" while it is on.
- Example automation: pause switch (`input_boolean.xbattery_pilot_pause`) that leaves the inverter alone while on, so manual changes are not undone.
- Example automation: emergency charge outside the window when the SOC drops below 15%, up to 25%, with a notification.

## [0.6.1]

### Changed
- Back to the 0.5.2 card look: banner colour by decision (purple charge, blue hold, green no charge), theme background and text colours, chevrons on every section, chart on by default. The Why fix and the richer timeline are kept.

## [0.6.0]

### Added
- Weekly full charge: one night a week (Sunday by default) the plan charges to 100% so the battery BMS can recalibrate its SOC reading. Choose the day or turn it off in the options (`full_charge_day`).

### Changed
- The automatic solar correction can now go down to 0.5 (was 0.7), so cloudy weeks lead to more night charging.

## [0.5.6]

### Changed
- The banner uses the purple design colours for every decision (charge, hold, no charge).
- What happens next shows more on nights without charging: using the grid now, sun starts charging, solar peak and when the battery reaches the minimum again.

## [0.5.5]

### Fixed
- The Why section stayed hidden on cards with the old `show_story: false` option. That option is now ignored; only `show_why` controls the section.

## [0.5.4]

### Changed
- Card colours, corners and texts now follow the approved design by default: navy background, softer text colours, 24 px corners and the shorter price reason. Use the `background` option or card-mod to change the background.
- Section headers show a chevron only on the Chart section; Why and What happens next still collapse with a tap.

## [0.5.3]

### Changed
- The chart is now off by default, so a new card looks like the approved design (Why, What happens next, footer). Turn it on with `show_chart: true`.

## [0.5.2]

### Changed
- The card now matches the approved design: Sora font (bundled with the integration, SIL Open Font License, no external requests) and lighter banner gradients.
- Shorter forecast accuracy text in the footer so it fits on one line.

## [0.5.1]

### Fixed
- The Why section was hidden on cards that still had the old `show_story: false` option. The new `show_why` option now takes priority.
- The lock icon no longer shows when the plan is no charge.

## [0.5.0] - 2026-12-06

### Changed
- New card layout, more compact: a banner with the decision, savings, cost and a battery ring (SOC, target, minimum), then *Why* (the reasons in one line each), *What happens next* (a short timeline of the key moments with the SOC) and the chart, closed by default. Sections open and close with a tap.
- Visual editor: options `show_why`, `show_timeline` and `show_chart` replace `show_story`; `compact` now shows the banner only.

### Removed
- Card: the six tiles and the plain-language summary paragraph (their information is now in the banner, *Why* and the timeline).

## [0.4.3] - 2026-12-06

### Changed
- Clearer reason texts, e.g. *"The energy still needed comes from the grid at off-peak price, so charging the battery does not pay off"* instead of *"All the grid needed is off-peak"*.

## [0.4.2] - 2026-12-06

### Added
- The card now ships with the integration and registers its dashboard resource automatically, so it is updated with every release. An existing resource for the card (e.g. a jsDelivr URL) is switched to the bundled one.

### Removed
- Card: the 7-day accuracy bars and the solar correction factor (the correction still works, it is just not shown).

## [0.4.1] - 2026-12-05

### Added
- Card: padlock next to the decision when the target is locked for the window.
- Card: charge progress bar during the window (current SOC, target and expected end time).
- Card: forecast accuracy in plain words (e.g. *solar 39% below the real value*) with the automatic solar factor, and bars with the solar and load error of the last 7 days.
- Card: `compact` option (also in the visual editor) that hides the tiles and the accuracy history.

## [0.4.0] - 2026-12-05

### Added
- Automatic solar calibration: the day-ahead solar forecast is compared with the real production of the last 7 days and corrected (factor 0.7 to 1.3, at least 3 days). New plan attribute `pv_factor`.
- Target lock during the charge window: the target no longer changes every 15 minutes; it only rises when a new plan asks for at least 10 points more. New plan attribute `target_locked`.
- Plan attribute `charge_power_w`.

### Changed
- Example Deye automation: does nothing while the plan is unavailable, and sets the grid charge current from the configured charge power and the battery voltage instead of a fixed 40 A.

## [0.3.2] - 2026-11-29

### Fixed
- `manifest.json` was empty in 0.3.1, so the update could not be installed. 0.3.2 contains everything listed under 0.3.1.

### Changed
- The Deye example automation moved from the README to `docs/deye-automation.yaml`.

## [0.3.1] - 2026-11-28

### Added
- Card: actual SOC of the last hours (`history_hours`, default 6) drawn before "now", next to the planned SOC.
- Card: safety-margin reserve band above the minimum SOC line (needs the new `capacity_wh` plan attribute).
- Card: `control_entity` option; the footer shows "control off", "controlling", "charging → X%" or "holding X%".
- Card: own icon and colour for **Hold X%**, **Charge to X%** and **No charge**.
- Card: installed version shown next to the title (`show_version`, default on).
- Card: plain-language summary of what the plan will do tonight and tomorrow (`show_story`, default on). The curtailed-solar warning is now part of it.
- Card: tiles tinted with the colour of their line in the chart, with centred content.
- Card: visual editor in the dashboard (language, plan and control entities, history hours, summary, version, background).
- Card: `language` option to force English or Portuguese.
- Plan attribute `capacity_wh`.

### Changed
- Reason texts no longer use dashes.
- Card: legend and tooltip rows centred; summary text justified and written in time order.

### Fixed
- Card: card-mod styles (e.g. a custom background) were lost on every update; the card element is now kept and only its content is redrawn. New `background` option.

## [0.3.0] - 2026-11-27

### Changed
- **English by default.** Entity names, the plan state, the reason text and the card now follow the Home Assistant language: English, or Portuguese when Home Assistant is set to Portuguese.
- New installs get English entity IDs (e.g. `sensor.xbattery_pilot_plan`). Existing installs keep their entity IDs, history and dashboards.
- The plan sensor now carries every plan figure as attributes; the card reads them from there, so it only needs the plan entity.
- `mode` attribute values are now `read_only` / `control`.
- Code comments and log messages in English.

### Added
- Card option `entity` to point at a renamed plan entity.

## [0.2.2] - 2026-11-27

### Added
- New option: **safety margin** (kWh, default 1.0). The charge target is chosen keeping this reserve above the minimum SOC, so a cloudier day or a higher load does not push the house onto mid-peak/peak grid. Reported figures still use the real minimum SOC.
- `safety_margin` plan attribute; reason text for charges made only for the margin.
- New decision `Manter X%`: when the battery is already above the target, it is held there during the window (house runs on off-peak grid) instead of being drained.

## [0.2.1] - 2026-11-23

### Added
- English README and this changelog.
- Card: battery icon with the current SOC in the header; icons on every tile.
- Card: "SOC at window start" tile (e.g. *SOC às 04:00*), the figure the decision is based on.

### Changed
- Card palette aligned with the rest of the dashboard: solar green, grid red, SOC violet, off-peak blue, mid-peak amber, peak rose.
- Card: solar area drawn with a vertical gradient; solar, consumption and SOC drawn as smoothed curves.
- Card: legend split into two fixed rows (series / tariffs).
- Card: charge window is subtle ("janela") when there is no charge and highlighted ("carga → X %") when there is.
- Card: chart 20 % taller.

## [0.2.0] - 2026-11-21

### Added
- Plain-language reason for each decision (`reason` attribute on `sensor.xbattery_pilot_plano`).
- `sensor.xbattery_pilot_rede_prevista`: total grid energy forecast for the next 24 h.
- Forecast accuracy tracking: the day-ahead forecast is stored and compared with the real values (`sensor.xbattery_pilot_desvio_solar_ontem`, `sensor.xbattery_pilot_desvio_consumo_ontem`).
- New option: daily solar production sensor (used for accuracy tracking).
- New plan attributes: `min_soc`, `soc_entity`, `updated_at`, `mode`.
- Card: decision reason, current SOC tile, grid forecast tile, dashed minimum SOC and target SOC lines, "now" marker, footer with yesterday's accuracy, last update and mode.

### Changed
- Card: tariff colours (off-peak blue, mid-peak orange, peak red) so they no longer clash with the SOC line; tariff legend shown as small swatches.
- Card: savings are only shown when the plan charges the battery.

## [0.1.3] - 2026-11-21

### Fixed
- Saturday tariff periods for the Azores weekly cycle, taken from ERSE (no peak on Saturdays).

## [0.1.2] - 2026-11-21

### Added
- Automatic load calibration: real vs. forecast consumption over the last 7 days (factor 0.8–1.3, `load_factor` attribute).

### Changed
- Solar, consumption and cost forecasts always cover a fixed 24 h, from one charge window to the next.
- Sunday is off-peak all day.

## [0.1.1] - 2026-11-21

### Fixed
- Config flow failed to open (number selectors without a unit and with a step below the allowed minimum).
- A setup flow could stay stuck as "already in progress".

## [0.1.0] - 2026-11-21

### Added
- First release (read-only).
- Consumption forecast from long-term statistics, solar forecast from Forecast.Solar / Solcast / Open-Meteo Solar Forecast.
- Half-hourly SOC simulation and target SOC optimisation for EDA tri-hourly tariffs with zero export.
- Sensors for the plan, target SOC, grid charge, forecast cost and savings, solar and consumption forecast, minimum SOC and curtailed solar.
- Lovelace card `custom:xbattery-pilot-card`.

[Unreleased]: https://github.com/BTNBx/xBattery-Pilot/compare/v0.8.0...HEAD
[0.8.0]: https://github.com/BTNBx/xBattery-Pilot/compare/v0.7.1...v0.8.0
[0.7.1]: https://github.com/BTNBx/xBattery-Pilot/compare/v0.7.0...v0.7.1
[0.7.0]: https://github.com/BTNBx/xBattery-Pilot/compare/v0.6.0...v0.7.0
[0.6.0]: https://github.com/BTNBx/xBattery-Pilot/compare/v0.5.6...v0.6.0
[0.5.6]: https://github.com/BTNBx/xBattery-Pilot/compare/v0.5.4...v0.5.6
[0.5.4]: https://github.com/BTNBx/xBattery-Pilot/compare/v0.5.2...v0.5.4
[0.5.2]: https://github.com/BTNBx/xBattery-Pilot/compare/v0.5.0...v0.5.2
[0.5.0]: https://github.com/BTNBx/xBattery-Pilot/compare/v0.4.3...v0.5.0
[0.4.3]: https://github.com/BTNBx/xBattery-Pilot/compare/v0.4.2...v0.4.3
[0.4.2]: https://github.com/BTNBx/xBattery-Pilot/compare/v0.4.1...v0.4.2
[0.4.1]: https://github.com/BTNBx/xBattery-Pilot/compare/v0.4.0...v0.4.1
[0.4.0]: https://github.com/BTNBx/xBattery-Pilot/compare/v0.3.2...v0.4.0
[0.3.2]: https://github.com/BTNBx/xBattery-Pilot/compare/v0.3.1...v0.3.2
[0.3.1]: https://github.com/BTNBx/xBattery-Pilot/compare/v0.3.0...v0.3.1
[0.3.0]: https://github.com/BTNBx/xBattery-Pilot/compare/v0.2.2...v0.3.0
[0.2.2]: https://github.com/BTNBx/xBattery-Pilot/compare/v0.2.1...v0.2.2
[0.2.1]: https://github.com/BTNBx/xBattery-Pilot/compare/v0.2.0...v0.2.1
[0.2.0]: https://github.com/BTNBx/xBattery-Pilot/compare/v0.1.3...v0.2.0
[0.1.3]: https://github.com/BTNBx/xBattery-Pilot/compare/v0.1.2...v0.1.3
[0.1.2]: https://github.com/BTNBx/xBattery-Pilot/compare/v0.1.1...v0.1.2
[0.1.1]: https://github.com/BTNBx/xBattery-Pilot/compare/v0.1.0...v0.1.1
[0.1.0]: https://github.com/BTNBx/xBattery-Pilot/releases/tag/v0.1.0
