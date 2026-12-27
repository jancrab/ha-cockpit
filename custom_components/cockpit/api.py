"""Use HA's standard OAuth implementation and a dedicated, per-flow PKCE verifier."""

import asyncio
import logging

from aiohttp import ClientError
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from homeassistant.helpers.config_entry_oauth2_flow import LocalOAuth2ImplementationWithPkce

from .const import AUTH, CLIENT_ID, DOMAIN

_LOGGER = logging.getLogger(__name__)


def implementation(hass, url):
    return LocalOAuth2ImplementationWithPkce(
        hass, DOMAIN, CLIENT_ID, url + AUTH + "/authorize", url + AUTH + "/token"
    )


async def revoke(hass, url, token):
    """Best effort on HA removal. The server also supports immediate manual revocation."""
    if not token.get("refresh_token"):
        return
    try:
        async with asyncio.timeout(10):
            async with async_get_clientsession(hass).post(
                url + AUTH + "/revoke",
                data={"client_id": CLIENT_ID, "token": token["refresh_token"]},
                allow_redirects=False,
            ) as response:
                if response.status == 200:
                    return
    except (ClientError, TimeoutError):
        pass
    _LOGGER.warning("Automatic disconnect failed. Revoke the connection in Cockpit")
