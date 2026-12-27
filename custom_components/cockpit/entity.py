"""Group sensors belonging to one configured server."""

from homeassistant.helpers.device_registry import DeviceEntryType, DeviceInfo
from homeassistant.helpers.update_coordinator import CoordinatorEntity

from .const import DOMAIN


class CockpitEntity(CoordinatorEntity):
    def __init__(self, coordinator, key, title, icon):
        super().__init__(coordinator)
        entry = coordinator.config_entry
        self.key = key
        self._attr_unique_id = f"{entry.entry_id}_{key}"
        self._attr_has_entity_name = True
        self._attr_name = title
        self._attr_icon = "mdi:" + icon
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, entry.entry_id)},
            name="Cockpit",
            entry_type=DeviceEntryType.SERVICE,
            configuration_url=entry.data["url"] + "/v5/system/verbindungen#home-assistant",
        )
