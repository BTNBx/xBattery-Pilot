"""xBattery Pilot — overnight battery charge planning from solar and load forecasts."""

from __future__ import annotations

import logging
from pathlib import Path

from homeassistant.components.http import StaticPathConfig
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import Platform
from homeassistant.core import HomeAssistant
from homeassistant.loader import async_get_integration

from .const import DOMAIN
from .coordinator import XBatteryPilotCoordinator

_LOGGER = logging.getLogger(__name__)

CARD_FILE = "xbattery-pilot-card.js"
CARD_URL = f"/{DOMAIN}/{CARD_FILE}"

PLATFORMS = [Platform.SENSOR]

type XBatteryPilotConfigEntry = ConfigEntry[XBatteryPilotCoordinator]


async def _async_register_card(hass: HomeAssistant) -> None:
    """Serve the Lovelace card from the integration and keep its dashboard resource current.

    The card ships with every release, so updating the integration also updates the card.
    An existing resource pointing at another copy of the card (for example a CDN URL)
    is switched to this one.
    """
    if hass.data.get(f"{DOMAIN}_card"):
        return
    hass.data[f"{DOMAIN}_card"] = True
    path = Path(__file__).parent / "frontend" / CARD_FILE
    fonts = Path(__file__).parent / "frontend" / "fonts"
    await hass.http.async_register_static_paths(
        [
            StaticPathConfig(CARD_URL, str(path), False),
            StaticPathConfig(f"/{DOMAIN}/fonts", str(fonts), True),
        ]
    )

    version = (await async_get_integration(hass, DOMAIN)).version
    url = f"{CARD_URL}?v={version}"
    lovelace = hass.data.get("lovelace")
    resources = getattr(lovelace, "resources", None)
    if resources is None and isinstance(lovelace, dict):
        resources = lovelace.get("resources")
    if resources is None or not hasattr(resources, "async_create_item"):
        _LOGGER.info("Dashboard resources are in YAML mode; add %s as a module resource", url)
        return
    try:
        if not getattr(resources, "loaded", True):
            await resources.async_load()
            resources.loaded = True
        ours = [r for r in resources.async_items() if CARD_FILE in str(r.get("url", ""))]
        if not ours:
            await resources.async_create_item({"res_type": "module", "url": url})
            return
        first, *extra = ours
        if first.get("url") != url:
            await resources.async_update_item(first["id"], {"res_type": "module", "url": url})
        for item in extra:
            await resources.async_delete_item(item["id"])
    except Exception:  # noqa: BLE001
        _LOGGER.warning("Could not register the card resource; add %s by hand", url, exc_info=True)


async def async_setup_entry(hass: HomeAssistant, entry: XBatteryPilotConfigEntry) -> bool:
    await _async_register_card(hass)
    coordinator = XBatteryPilotCoordinator(hass, entry)
    await coordinator.async_config_entry_first_refresh()
    entry.runtime_data = coordinator
    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    entry.async_on_unload(entry.add_update_listener(_async_update_listener))
    return True


async def _async_update_listener(hass: HomeAssistant, entry: XBatteryPilotConfigEntry) -> None:
    await hass.config_entries.async_reload(entry.entry_id)


async def async_unload_entry(hass: HomeAssistant, entry: XBatteryPilotConfigEntry) -> bool:
    unloaded = await hass.config_entries.async_unload_platforms(entry, PLATFORMS)
    if unloaded:
        await entry.runtime_data.async_flush()
    return unloaded
