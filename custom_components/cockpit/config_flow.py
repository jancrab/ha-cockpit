"""Connect an HTTPS Cockpit server using the normal Home Assistant OAuth callback."""

import asyncio
import logging

import probatio as vol
from aiohttp import ClientError
from homeassistant.config_entries import SOURCE_REAUTH
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from homeassistant.helpers.config_entry_oauth2_flow import AbstractOAuth2FlowHandler

from .api import implementation, revoke
from .const import DOMAIN
from .model import origin

_LOGGER = logging.getLogger(__name__)


class CockpitConfigFlow(AbstractOAuth2FlowHandler, domain=DOMAIN):
    """Each flow owns the authorization request for one selected server."""

    DOMAIN = DOMAIN
    VERSION = 1

    @property
    def logger(self):
        return _LOGGER

    @property
    def extra_authorize_data(self):
        return {"scope": "home_assistant", "name": self._label}

    async def async_step_user(self, user_input=None):
        errors = {}
        if user_input is not None:
            try:
                url = origin(user_input["url"])
            except (ValueError, UnicodeError):
                errors["url"] = "invalid_url"
            else:
                await self.async_set_unique_id(url)
                self._abort_if_unique_id_configured()
                try:
                    async with asyncio.timeout(10):
                        async with async_get_clientsession(self.hass).get(
                            url + "/healthz", allow_redirects=False
                        ) as response:
                            if response.status != 200:
                                raise ValueError
                            info = await response.json()
                            if not isinstance(info, dict) or info.get("status") != "ok":
                                raise ValueError
                            version = tuple(int(v) for v in str(info.get("version")).split(".")[:3])
                            if version < (7, 11, 0):
                                errors["base"] = "upgrade"
                except (ClientError, TimeoutError, ValueError):
                    errors["base"] = "cannot_connect"
                if not errors:
                    return await self._start_login(url, user_input.get("name", ""))
        return self.async_show_form(
            step_id="user",
            data_schema=vol.Schema(
                {
                    vol.Required("url"): str,
                    vol.Optional("name", default="Home Assistant"): str,
                }
            ),
            errors=errors,
        )

    async def _start_login(self, url, label):
        self._url = url
        self._label = " ".join(label.split())[:60] or "Home Assistant"
        self.flow_impl = implementation(self.hass, url)
        return await self.async_step_auth()

    async def async_step_reauth(self, entry_data):
        return await self.async_step_reauth_confirm()

    async def async_step_reauth_confirm(self, user_input=None):
        if user_input is None:
            return self.async_show_form(step_id="reauth_confirm", data_schema=vol.Schema({}))
        data = self._get_reauth_entry().data
        return await self._start_login(data["url"], data["name"])

    async def async_oauth_create_entry(self, data):
        if data.get("token", {}).get("scope") != "home_assistant":
            return self.async_abort(reason="invalid_auth")
        data = {**data, "url": self._url, "name": self._label}
        if self.source == SOURCE_REAUTH:
            entry = self._get_reauth_entry()
            await revoke(self.hass, self._url, entry.data["token"])
            return self.async_update_reload_and_abort(entry, data=data)
        self._abort_if_unique_id_configured()
        return self.async_create_entry(title="Cockpit · " + self._url[8:], data=data)
