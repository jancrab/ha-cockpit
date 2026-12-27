# Working on the integration

Home Assistant loads `custom_components/cockpit`. Keep the manifest version, HACS minimum version and test environment compatible. Update both translations alongside `strings.json`. The [card](https://github.com/jancrab/ha-cockpit-card) is maintained separately.

## Test

On Linux with Python 3.14 in a virtual environment, run

```sh
python -m pip install pytest-homeassistant-custom-component==0.13.375
python -m pytest -q tests
```

The config flow tests use Home Assistant's own entry manager, PKCE implementation and virtual sensors with simulated network responses. Model tests need only pytest and the local time zone database. See the [synthetic snapshot](../examples/fixture.json).

## Verify a local installation

Use an isolated test account and synthetic data. Install via HACS, restart Home Assistant and add Cockpit. Cancel once and check that no entry exists. Sign in, approve, confirm the new device and check entity values. Restart, observe a refresh, revoke the instance in Cockpit, and follow the reauthentication prompt. Removing the integration should disconnect only that instance. Never include request URLs with authorization parameters in bug reports.
