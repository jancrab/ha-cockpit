"""Poll once per server and expire the cached snapshot even between polls."""

import asyncio
import logging
from datetime import timedelta

from aiohttp import ClientError
from homeassistant.exceptions import (
    ConfigEntryAuthFailed,
    OAuth2TokenRequestError,
    OAuth2TokenRequestReauthError,
)
from homeassistant.helpers.config_entry_oauth2_flow import OAuth2Session
from homeassistant.helpers.event import async_track_point_in_utc_time
from homeassistant.helpers.update_coordinator import DataUpdateCoordinator, UpdateFailed
from homeassistant.util import dt as dt_util

from .api import implementation
from .const import DOMAIN, SNAPSHOT
from .model import instant, parse_snapshot

_LOGGER = logging.getLogger(__name__)


class CockpitCoordinator(DataUpdateCoordinator):
    def __init__(self, hass, entry):
        super().__init__(
            hass, _LOGGER, name=DOMAIN, config_entry=entry, update_interval=timedelta(minutes=5)
        )
        url = entry.data["url"]
        self._client = OAuth2Session(hass, entry, implementation(hass, url))
        self._endpoint = url + SNAPSHOT
        self._cancel_expiry = None
        entry.async_on_unload(self._clear_timer)

    def _clear_timer(self):
        if self._cancel_expiry:
            self._cancel_expiry()
            self._cancel_expiry = None

    async def _async_update_data(self):
        try:
            async with asyncio.timeout(25):
                response = await self._client.async_request(
                    "GET", self._endpoint, allow_redirects=False
                )
                async with response:
                    if response.status in (401, 403):
                        raise ConfigEntryAuthFailed("Reconnect Cockpit")
                    if response.status != 200:
                        raise UpdateFailed(f"Cockpit HTTP {response.status}")
                    values = parse_snapshot(await response.json(), dt_util.utcnow())
        except OAuth2TokenRequestReauthError as exc:
            raise ConfigEntryAuthFailed("Reconnect Cockpit") from exc
        except (ClientError, TimeoutError, ValueError, OAuth2TokenRequestError) as exc:
            raise UpdateFailed("Cockpit snapshot unavailable") from exc

        self._clear_timer()

        async def expire(now):
            if self.data is values:
                self.async_set_update_error(UpdateFailed("Cockpit snapshot expired"))
                await self.async_request_refresh()

        self._cancel_expiry = async_track_point_in_utc_time(
            self.hass, expire, instant(values["valid_until"])
        )
        return values
