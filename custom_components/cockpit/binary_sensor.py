"""Expose freshness for existing native dashboard visibility rules."""

from homeassistant.components.binary_sensor import BinarySensorEntity

from .entity import CockpitEntity


async def async_setup_entry(hass, entry, async_add_entities):
    async_add_entities(
        [CockpitFreshness(entry.runtime_data, "current", "aktuell", "cloud-check-outline")]
    )


class CockpitFreshness(CockpitEntity, BinarySensorEntity):
    @property
    def available(self):
        return True

    @property
    def is_on(self):
        return self.coordinator.last_update_success
