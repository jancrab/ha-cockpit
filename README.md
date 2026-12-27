# Cockpit for Home Assistant

Connect your Cockpit server once. Home Assistant creates sensors for readiness, recovery, sleep and today's next workout. Sign in through your browser. **No YAML, API key or client secret is needed.**

## Connect

You need HACS, Home Assistant 2026.10.4 or newer with [My Home Assistant](https://www.home-assistant.io/integrations/my/), and Cockpit 7.11.0 or newer with sign-in enabled. Your browser and Home Assistant must both reach the same HTTPS address and trust its certificate. No inbound port forwarding is required.

1. [Open Cockpit in HACS](https://my.home-assistant.io/redirect/hacs_repository/?owner=jancrab&repository=ha-cockpit&category=integration). Alternatively, in **HACS → Custom repositories** add `https://github.com/jancrab/ha-cockpit` as **Integration**. Download it and restart Home Assistant.
2. [Add the Cockpit integration](https://my.home-assistant.io/redirect/config_flow_start/?domain=cockpit) under **Settings → Devices & services → Add integration**. Enter the Cockpit server address. Optionally name this Home Assistant instance so you can identify it later.
3. Sign in to Cockpit as an administrator and approve read-only access. Confirm your Home Assistant instance when prompted. Keep the setup window open until the connection finishes.

My Home Assistant sends the browser back to your instance with a short-lived authorization code. Home Assistant exchanges it directly with Cockpit using PKCE, stores the credentials and renews them automatically. Your Cockpit password stays in Cockpit. If you see a reauthentication prompt, follow the sign-in link again.

## Use your sensors

Home Assistant requests a single day summary every five minutes. Each installation gets a device with the following entities. The default names match the original German dashboard.

| Entity | Value |
| --- | --- |
| `sensor.cockpit_datenstand` | Timestamp and the complete v1 snapshot for the card |
| `binary_sensor.cockpit_aktuell` | Snapshot freshness |
| `sensor.cockpit_tagesform`, `sensor.cockpit_tagesform_stufe` | Readiness and level |
| `sensor.cockpit_erholung`, `sensor.cockpit_hrv`, `sensor.cockpit_ruhepuls`, `sensor.cockpit_schlaf` | Recovery, HRV, resting pulse and sleep |
| `sensor.cockpit_training`, `sensor.cockpit_training_beginn`, `sensor.cockpit_training_dauer` | Workout, start and duration |

Add individual entities to a dashboard or install the optional [Cockpit dashboard card](https://github.com/jancrab/ha-cockpit-card) through HACS. Select the timestamp sensor in the visual editor. Entity IDs may differ if a name is taken. Missing measurements are unavailable. A missing measurement does not hide a valid workout.

<p>
  <img src="docs/light.png" alt="Optional dashboard card with fictional readiness and recovery" width="46%">
  <img src="docs/dark.png" alt="Optional card in German with simulated workout data" width="46%">
</p>

## Disconnect or migrate

- Under **System → Verbindungen → Home Assistant** in Cockpit you can review each connection, check its last access and revoke it. Removing the integration also requests revocation. If Cockpit was unreachable, revoke the connection there manually.
- Dashboard data may be visible to other users of your Home Assistant instance and retained in its history. Protect your Home Assistant backups.
- If you installed the former dashboard plugin from this repository, remove its old HACS entry and resource first. The card now lives in [ha-cockpit-card](https://github.com/jancrab/ha-cockpit-card) and retains its card type. Remove the old REST package before connecting to avoid duplicate sensors. Once connected, revoke its old token and remove the unused secret.

[Development and tests](docs/working-guide.md) · [Changelog](CHANGELOG.md) · [License](LICENSE)
