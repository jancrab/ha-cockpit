"""Snapshot for the card plus individual sensors for native dashboard tiles."""

from homeassistant.components.sensor import SensorDeviceClass, SensorEntity, SensorStateClass
from homeassistant.const import PERCENTAGE, UnitOfTime

from .entity import CockpitEntity
from .model import measurement

# Preserve the object names used by the original German dashboard package.
DESCRIPTIONS = (
    ("snapshot", "Datenstand", "database-clock-outline", None, SensorDeviceClass.TIMESTAMP),
    ("readiness", "Tagesform", "heart-pulse", PERCENTAGE, None),
    ("readiness_label", "Tagesform Stufe", "gauge", None, None),
    ("score", "Erholung", "battery-heart-variant", PERCENTAGE, None),
    ("hrv_ms", "HRV", "sine-wave", UnitOfTime.MILLISECONDS, None),
    ("resting_hr_bpm", "Ruhepuls", "heart-outline", "bpm", None),
    ("sleep_hours", "Schlaf", "sleep", UnitOfTime.HOURS, SensorDeviceClass.DURATION),
    ("training", "Training", "calendar-today", None, None),
    ("start", "Training Beginn", "clock-start", None, SensorDeviceClass.TIMESTAMP),
    (
        "duration_min",
        "Training Dauer",
        "timer-outline",
        UnitOfTime.MINUTES,
        SensorDeviceClass.DURATION,
    ),
)


async def async_setup_entry(hass, entry, async_add_entities):
    async_add_entities(CockpitSensor(entry.runtime_data, *args) for args in DESCRIPTIONS)


class CockpitSensor(CockpitEntity, SensorEntity):
    def __init__(self, coordinator, key, title, icon, unit, device_class):
        super().__init__(coordinator, key, title, icon)
        self._attr_native_unit_of_measurement = unit
        self._attr_device_class = device_class
        if unit is not None and key != "duration_min":
            self._attr_state_class = SensorStateClass.MEASUREMENT

    @property
    def native_value(self):
        return measurement(self.coordinator.data, self.key)

    @property
    def available(self):
        return super().available and self.native_value is not None

    @property
    def extra_state_attributes(self):
        if self.key != "snapshot" or not self.available:
            return None
        return {key: value for key, value in self.coordinator.data.items() if key != "generated_at"}
