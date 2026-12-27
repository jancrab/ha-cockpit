"""Run a real Home Assistant config flow with simulated HTTP replies."""

import json
from datetime import timedelta
from pathlib import Path
from urllib.parse import parse_qs, urlsplit

import pytest
from custom_components.cockpit.const import AUTH, DOMAIN, SNAPSHOT
from custom_components.cockpit.model import day
from homeassistant import config_entries
from homeassistant.data_entry_flow import FlowResultType
from homeassistant.helpers import config_entry_oauth2_flow as oauth
from homeassistant.util import dt as dt_util

URL = "https://cockpit.example"
USER = {"url": URL, "name": "Example house"}
HEALTH = {"status": "ok", "version": "7.11.0"}
TOKEN = {
    "access_token": "simulated-access",
    "refresh_token": "simulated-refresh",
    "token_type": "Bearer",
    "scope": "home_assistant",
    "expires_in": 3600,
}

pytestmark = [pytest.mark.asyncio, pytest.mark.usefixtures("enable_custom_integrations")]


def payload():
    item = json.loads((Path(__file__).parents[1] / "examples/fixture.json").read_text())
    now = dt_util.utcnow()
    item.update(
        date=day(now),
        generated_at=now.isoformat(),
        valid_until=(now + timedelta(minutes=15)).isoformat(),
    )
    item["readiness"]["date"] = item["recovery"]["date"] = day(now)
    return item


async def begin(hass, http):
    # Exercise HA OAuth without starting the entire frontend in a unit test.
    hass.config.components.add("my")
    http.get(URL + "/healthz", json=HEALTH)
    flow = hass.config_entries.flow
    result = await flow.async_init(DOMAIN, context={"source": config_entries.SOURCE_USER})
    assert result["type"] is FlowResultType.FORM
    result = await flow.async_configure(result["flow_id"], USER)
    assert result["type"] is FlowResultType.EXTERNAL_STEP, result
    target = urlsplit(result["url"])
    assert target.path == AUTH + "/authorize"
    params = parse_qs(target.query)
    assert params["scope"] == ["home_assistant"]
    assert params["client_id"] == ["ha-cockpit"]
    assert params["code_challenge_method"] == ["S256"]
    assert params["redirect_uri"] == [oauth.MY_AUTH_CALLBACK_PATH]
    assert "client_secret" not in params
    state = oauth._decode_jwt(hass, params["state"][0])
    assert state["flow_id"] == result["flow_id"]
    return state


async def test_redirect_sensors_refresh_and_removal(hass, aioclient_mock):
    state = await begin(hass, aioclient_mock)
    aioclient_mock.post(URL + AUTH + "/token", json=TOKEN)
    aioclient_mock.get(URL + SNAPSHOT, json=payload())
    flow = hass.config_entries.flow
    done = await flow.async_configure(state["flow_id"], {"state": state, "code": "example-code"})
    assert done["type"] is FlowResultType.EXTERNAL_STEP_DONE
    result = await flow.async_configure(state["flow_id"])
    assert result["type"] is FlowResultType.CREATE_ENTRY, result
    await hass.async_block_till_done()
    entry = result["result"]
    assert entry.state is config_entries.ConfigEntryState.LOADED
    assert hass.states.get("sensor.cockpit_datenstand").attributes["schema_version"] == 1
    assert hass.states.get("sensor.cockpit_tagesform").state == "82"
    assert hass.states.get("binary_sensor.cockpit_aktuell").state == "on"
    assert len(hass.states.async_entity_ids("sensor")) == 10
    # A reload must reuse the saved authorization without involving a browser.
    aioclient_mock.clear_requests()
    aioclient_mock.get(URL + SNAPSHOT, json=payload())
    assert await hass.config_entries.async_reload(entry.entry_id)
    await hass.async_block_till_done()
    assert hass.states.get("sensor.cockpit_tagesform").state == "82"
    assert len(hass.states.async_entity_ids("sensor")) == 10
    assert all(str(call[1]) == URL + SNAPSHOT for call in aioclient_mock.mock_calls)
    # Expire the access token so HA must renew it before the next snapshot.
    hass.config_entries.async_update_entry(
        entry, data={**entry.data, "token": {**entry.data["token"], "expires_at": 0}}
    )
    aioclient_mock.clear_requests()
    aioclient_mock.post(URL + AUTH + "/token", json={**TOKEN, "refresh_token": "renewed"})
    aioclient_mock.get(URL + SNAPSHOT, json=payload())
    await entry.runtime_data.async_refresh()
    assert entry.data["token"]["refresh_token"] == "renewed"
    aioclient_mock.post(URL + AUTH + "/revoke", status=200)
    await hass.config_entries.async_remove(entry.entry_id)
    await hass.async_block_till_done()
    assert hass.states.get("sensor.cockpit_datenstand") is None
    assert str(aioclient_mock.mock_calls[-1][1]) == URL + AUTH + "/revoke"


async def test_cancel_no_entry(hass, aioclient_mock):
    state = await begin(hass, aioclient_mock)
    flow = hass.config_entries.flow
    await flow.async_configure(state["flow_id"], {"state": state, "error": "access_denied"})
    result = await flow.async_configure(state["flow_id"])
    assert result["type"] is FlowResultType.ABORT
    assert not hass.config_entries.async_entries(DOMAIN)


async def test_temporary_outage_recovers_without_reauthentication(hass, aioclient_mock):
    state = await begin(hass, aioclient_mock)
    flow = hass.config_entries.flow
    aioclient_mock.post(URL + AUTH + "/token", json=TOKEN)
    aioclient_mock.get(URL + SNAPSHOT, json=payload())
    await flow.async_configure(state["flow_id"], {"state": state, "code": "initial"})
    entry = (await flow.async_configure(state["flow_id"]))["result"]
    await hass.async_block_till_done()
    aioclient_mock.clear_requests()
    aioclient_mock.get(URL + SNAPSHOT, status=503)
    await entry.runtime_data.async_refresh()
    assert hass.states.get("sensor.cockpit_tagesform").state == "unavailable"
    assert hass.states.get("binary_sensor.cockpit_aktuell").state == "off"
    assert not flow.async_progress_by_handler(DOMAIN)
    aioclient_mock.clear_requests()
    aioclient_mock.get(URL + SNAPSHOT, json=payload())
    await entry.runtime_data.async_refresh()
    assert hass.states.get("sensor.cockpit_tagesform").state == "82"
    assert hass.states.get("binary_sensor.cockpit_aktuell").state == "on"


async def test_revocation_and_browser_reauthentication(hass, aioclient_mock):
    """Reconnect to the same server and keep the existing dashboard entities."""
    state = await begin(hass, aioclient_mock)
    flow = hass.config_entries.flow
    aioclient_mock.post(URL + AUTH + "/token", json=TOKEN)
    aioclient_mock.get(URL + SNAPSHOT, json=payload())
    await flow.async_configure(state["flow_id"], {"state": state, "code": "first"})
    entry = (await flow.async_configure(state["flow_id"]))["result"]
    await hass.async_block_till_done()
    before = set(hass.states.async_entity_ids("sensor"))
    assert len(before) == 10
    aioclient_mock.clear_requests()
    aioclient_mock.get(URL + SNAPSHOT, status=401)
    await entry.runtime_data.async_refresh()
    await hass.async_block_till_done()
    assert hass.states.get("binary_sensor.cockpit_aktuell").state == "off"
    [repair] = flow.async_progress_by_handler(DOMAIN)
    assert repair["step_id"] == "reauth_confirm"
    step = await flow.async_configure(repair["flow_id"], {})
    assert step["type"] is FlowResultType.EXTERNAL_STEP
    params = parse_qs(urlsplit(step["url"]).query)
    again = oauth._decode_jwt(hass, params["state"][0])
    aioclient_mock.clear_requests()
    aioclient_mock.post(URL + AUTH + "/token", json={**TOKEN, "refresh_token": "new-login"})
    aioclient_mock.post(URL + AUTH + "/revoke", status=200)
    aioclient_mock.get(URL + SNAPSHOT, json=payload())
    await flow.async_configure(again["flow_id"], {"state": again, "code": "second"})
    result = await flow.async_configure(again["flow_id"])
    assert result["reason"] == "reauth_successful"
    await hass.async_block_till_done()
    assert hass.config_entries.async_entries(DOMAIN) == [entry]
    assert entry.data["token"]["refresh_token"] == "new-login"
    assert set(hass.states.async_entity_ids("sensor")) == before
    assert hass.states.get("binary_sensor.cockpit_aktuell").state == "on"


async def test_outdated_server(hass, aioclient_mock):
    aioclient_mock.get(URL + "/healthz", json={**HEALTH, "version": "7.10.0"})
    result = await hass.config_entries.flow.async_init(
        DOMAIN, context={"source": config_entries.SOURCE_USER}, data=USER
    )
    assert result["errors"] == {"base": "upgrade"}
