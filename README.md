# Cockpit for Home Assistant

See today's readiness, recovery and next workout on one card. Tap anywhere on the card or press Enter to open the snapshot sensor in Home Assistant. The card supports English and German, full and compact layouts, and light and dark themes.

<p>
  <img src="docs/light.png" alt="English card with readiness, recovery metrics and a cycling session" width="46%">
  <img src="docs/dark.png" alt="German card in dark mode with a strength session" width="46%">
</p>

Both images show simulated data. To try the card offline, [download the project](https://github.com/jancrab/ha-cockpit/archive/refs/heads/main.zip), extract it and open [demo/index.html](demo/index.html). The preview includes a small stand-in for Home Assistant icons and the sensor details action.

## Add the card

With the module registered and a Cockpit snapshot sensor available, choose **Edit dashboard → Add card → Cockpit**. Select the sensor and layout. Open **Display options** to edit the title or hide the metrics or next workout. You can also paste this into a manual card.

```yaml
type: custom:ha-cockpit
entity: sensor.cockpit_datenstand
```

| Option | Default | Description |
| --- | --- | --- |
| `entity` | Required | Snapshot sensor with Cockpit v1 attributes |
| `layout` | `full` | Use `compact` for a short text header without the landscape |
| `name` | Training today | Custom title, translated default when omitted |
| `show_metrics` | `true` | Recovery, sleep, resting heart rate and heart rate variability |
| `show_training` | `true` | Next open workout, rest day or plan status |

## 1. Connect the data source

**Already have the Cockpit package?** Reuse the snapshot entity. Check the actual entity ID under **Developer tools → States**. The card uses the timestamp sensor with `schema_version`, `date`, `valid_until`, `readiness`, `recovery` and `training` attributes. See the [synthetic v1 response](examples/fixture.json). A single readiness percentage does not contain the workout.

A new installation needs an existing Cockpit server with the v1 Home Assistant endpoint (Cockpit 7.10.0 or a compatible implementation). This repository provides the dashboard component and example configuration. The server and training data are separate.

1. With authentication enabled on Cockpit, issue a dedicated read-only token on the server. Keep the token out of the card, public files and browser.

   ```sh
   python -m server.auth home-assistant-token --username home-assistant --days 90
   ```

2. In your Home Assistant configuration directory, add this entry to `secrets.yaml`. Replace the placeholder with your own token and keep the word `Bearer`.

   ```yaml
   cockpit_ha_authorization: "Bearer REPLACE_WITH_YOUR_TOKEN"
   ```

3. Copy [examples/package.yaml](examples/package.yaml) to `packages/cockpit.yaml`. Replace `COCKPIT-LAN-ADRESSE` with the local HTTPS hostname on the server certificate. Home Assistant must trust that certificate. Keep TLS verification on. The package uses one [REST request](https://www.home-assistant.io/integrations/rest/) every five minutes.

4. Merge the following into `configuration.yaml`. If you already load the entire packages directory, skip this include.

   ```yaml
   homeassistant:
     packages:
       cockpit: !include packages/cockpit.yaml
   ```

5. Check your configuration, restart Home Assistant and confirm that the snapshot sensor has a current timestamp. The package also provides individual metrics for the optional [built-in dashboard](examples/dashboard.yaml). Its [German setup guide](examples/README.md) includes token rotation and removal. Installing the card does not require adding that dashboard.

The snapshot includes health data. Choose who can access the dashboard and review which sensors your Home Assistant recorder retains. Keep the server on the local network. The card makes no network requests and sends no commands.

## 2. Install the frontend module

### HACS

[![Open in HACS](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=jancrab&repository=ha-cockpit&category=plugin)

In HACS add `https://github.com/jancrab/ha-cockpit` as a custom **Dashboard** repository. Download Cockpit and reload your browser. Verify that the JavaScript module resource is registered once at `/hacsfiles/ha-cockpit/ha-cockpit.js`. See [HACS dashboard plugins](https://www.hacs.xyz/docs/publish/plugin/).

### Manual installation

1. Download [ha-cockpit.js](https://raw.githubusercontent.com/jancrab/ha-cockpit/main/dist/ha-cockpit.js) and copy it to `/config/www/ha-cockpit.js`. If you created the `www` directory, restart Home Assistant.
2. Under **Settings → Dashboards → Resources**, register `/local/ha-cockpit.js?v=0.1.0` as a JavaScript module. Reload your browser and [add the card](#add-the-card).
3. For an update, replace the file and change the version on the existing resource. Avoid duplicate resources.

## Reading the card

- Readiness and recovery are independent. If a measurement is missing or outdated, a valid workout can still appear. A dash means no value was supplied. A real zero stays visible.
- The snapshot expires at the server's deadline, after at most 15 minutes or at midnight in the Cockpit training day (Europe/Berlin). Times on the card follow Home Assistant's locale and display time zone.
- The plan distinguishes rest, completed and skipped sessions, an unassigned day, no plan and an unavailable plan. An unknown start time or duration is omitted.
- **Entity not found** means you should check the sensor ID. **Snapshot expired** means you should check the REST sensor, its token and the system clock. An incompatible sensor or schema is reported separately.

## Development

Use Node.js 22 or newer. CI uses Node.js 24.

```sh
npm ci
npm run check
npm run dev
```

Open [the local preview](http://127.0.0.1:4173). Rebuild after source changes. To check the actual offline bundle, run `npx playwright install chromium` and `npm run check:browser`. See [development notes](docs/working-guide.md).

[MIT license](LICENSE). The bundle includes [Lit](docs/LIT-LICENSE.txt) under BSD-3-Clause. The mountain scene is original SVG artwork.
