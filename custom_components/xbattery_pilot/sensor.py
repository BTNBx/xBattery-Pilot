"""xBattery Pilot sensors."""

from __future__ import annotations

from collections.abc import Callable
from dataclasses import dataclass
from typing import Any

from homeassistant.components.sensor import (
    SensorDeviceClass,
    SensorEntity,
    SensorEntityDescription,
)
from homeassistant.const import PERCENTAGE, UnitOfEnergy
from homeassistant.core import HomeAssistant
from homeassistant.helpers.device_registry import DeviceEntryType, DeviceInfo
from homeassistant.helpers.entity_platform import AddEntitiesCallback
from homeassistant.helpers.update_coordinator import CoordinatorEntity

from . import XBatteryPilotConfigEntry
from .const import DOMAIN
from .coordinator import XBatteryPilotCoordinator


@dataclass(frozen=True, kw_only=True)
class PlannerSensorDescription(SensorEntityDescription):
    value_fn: Callable[[dict[str, Any]], Any]
    attr_fn: Callable[[dict[str, Any]], dict[str, Any]] | None = None


SENSORS: tuple[PlannerSensorDescription, ...] = (
    PlannerSensorDescription(
        key="plano",
        translation_key="plan",
        icon="mdi:battery-clock",
        value_fn=lambda d: d["decision"],
        attr_fn=lambda d: {
            "window_start": d["window_start"],
            "window_end": d["window_end"],
            "horizon_end": d["horizon_end"],
            "load_factor": d["load_factor"],
            "reason": d["reason"],
            "reason_code": d["reason_code"],
            "reason_value": d["reason_value"],
            "min_soc": d["min_soc"],
            "safety_margin": d.get("safety_margin"),
            "capacity_wh": d.get("capacity_wh"),
            "pv_factor": d.get("pv_factor"),
            "solar_days": d.get("solar_days"),
            "target_locked": d.get("target_locked"),
            "full_charge": d.get("full_charge"),
            "charge_power_w": d.get("charge_power_w"),
            "soc_entity": d["soc_entity"],
            "updated_at": d["updated_at"],
            "mode": d["mode"],
            "target_soc": d["target_soc"],
            "grid_charge": d["grid_charge"],
            "grid_forecast": d["grid_forecast"],
            "cost": d["cost"],
            "savings": d["savings"],
            "pv_forecast": d["pv_forecast"],
            "load_forecast": d["load_forecast"],
            "soc_window_start": d["soc_window_start"],
            "soc_min": d["soc_min"],
            "curtailed": d["curtailed"],
            "acc_pv": d["acc_pv"],
            "acc_load": d["acc_load"],
            "slots": d["rows"],
        },
    ),
    PlannerSensorDescription(
        key="soc_alvo",
        translation_key="target_soc",
        icon="mdi:battery-charging-high",
        native_unit_of_measurement=PERCENTAGE,
        value_fn=lambda d: d["target_soc"],
    ),
    PlannerSensorDescription(
        key="carga_rede",
        translation_key="grid_charge",
        icon="mdi:transmission-tower-import",
        device_class=SensorDeviceClass.ENERGY,
        native_unit_of_measurement=UnitOfEnergy.KILO_WATT_HOUR,
        value_fn=lambda d: d["grid_charge"],
    ),
    PlannerSensorDescription(
        key="rede_prevista",
        translation_key="grid_forecast",
        icon="mdi:transmission-tower",
        device_class=SensorDeviceClass.ENERGY,
        native_unit_of_measurement=UnitOfEnergy.KILO_WATT_HOUR,
        value_fn=lambda d: d["grid_forecast"],
    ),
    PlannerSensorDescription(
        key="desvio_solar_ontem",
        translation_key="solar_error_yesterday",
        icon="mdi:solar-power-variant",
        native_unit_of_measurement=PERCENTAGE,
        value_fn=lambda d: d["acc_pv"],
    ),
    PlannerSensorDescription(
        key="desvio_consumo_ontem",
        translation_key="load_error_yesterday",
        icon="mdi:home-lightning-bolt-outline",
        native_unit_of_measurement=PERCENTAGE,
        value_fn=lambda d: d["acc_load"],
    ),
    PlannerSensorDescription(
        key="custo_previsto",
        translation_key="cost_forecast",
        device_class=SensorDeviceClass.MONETARY,
        native_unit_of_measurement="EUR",
        value_fn=lambda d: d["cost"],
    ),
    PlannerSensorDescription(
        key="poupanca_prevista",
        translation_key="savings_forecast",
        icon="mdi:piggy-bank-outline",
        device_class=SensorDeviceClass.MONETARY,
        native_unit_of_measurement="EUR",
        value_fn=lambda d: d["savings"],
    ),
    PlannerSensorDescription(
        key="solar_previsto",
        translation_key="solar_forecast",
        icon="mdi:solar-power-variant",
        device_class=SensorDeviceClass.ENERGY,
        native_unit_of_measurement=UnitOfEnergy.KILO_WATT_HOUR,
        value_fn=lambda d: d["pv_forecast"],
    ),
    PlannerSensorDescription(
        key="consumo_previsto",
        translation_key="load_forecast",
        icon="mdi:home-lightning-bolt-outline",
        device_class=SensorDeviceClass.ENERGY,
        native_unit_of_measurement=UnitOfEnergy.KILO_WATT_HOUR,
        value_fn=lambda d: d["load_forecast"],
    ),
    PlannerSensorDescription(
        key="soc_inicio_carga",
        translation_key="soc_at_window_start",
        icon="mdi:battery-arrow-down-outline",
        native_unit_of_measurement=PERCENTAGE,
        value_fn=lambda d: d["soc_window_start"],
    ),
    PlannerSensorDescription(
        key="soc_minimo_previsto",
        translation_key="min_soc_forecast",
        icon="mdi:battery-low",
        native_unit_of_measurement=PERCENTAGE,
        value_fn=lambda d: d["soc_min"],
    ),
    PlannerSensorDescription(
        key="solar_desperdicado",
        translation_key="solar_curtailed",
        icon="mdi:solar-power-variant-outline",
        device_class=SensorDeviceClass.ENERGY,
        native_unit_of_measurement=UnitOfEnergy.KILO_WATT_HOUR,
        value_fn=lambda d: d["curtailed"],
    ),
)


async def async_setup_entry(
    hass: HomeAssistant,
    entry: XBatteryPilotConfigEntry,
    async_add_entities: AddEntitiesCallback,
) -> None:
    coordinator = entry.runtime_data
    async_add_entities(PlannerSensor(coordinator, entry, desc) for desc in SENSORS)


class PlannerSensor(CoordinatorEntity[XBatteryPilotCoordinator], SensorEntity):
    _attr_has_entity_name = True
    _unrecorded_attributes = frozenset({"slots"})
    entity_description: PlannerSensorDescription

    def __init__(
        self,
        coordinator: XBatteryPilotCoordinator,
        entry: XBatteryPilotConfigEntry,
        description: PlannerSensorDescription,
    ) -> None:
        super().__init__(coordinator)
        self.entity_description = description
        # Unique IDs keep the original (Portuguese) keys so existing installs are not
        # affected; new installs get English entity IDs.
        self._attr_unique_id = f"{entry.entry_id}_{description.key}"
        self.entity_id = f"sensor.xbattery_pilot_{description.translation_key}"
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, entry.entry_id)},
            name="xBattery Pilot",
            manufacturer="BTNBx",
            entry_type=DeviceEntryType.SERVICE,
        )

    @property
    def native_value(self) -> Any:
        return self.entity_description.value_fn(self.coordinator.data)

    @property
    def extra_state_attributes(self) -> dict[str, Any] | None:
        if self.entity_description.attr_fn is None:
            return None
        return self.entity_description.attr_fn(self.coordinator.data)
