# Working on Cockpit

## Snapshot contract

One sensor supplies the entire card. Its state is the timestamp from `generated_at`. Other fields are JSON attributes from [the example response](../examples/fixture.json). The card accepts schema 1 and never infers a new sport, date or missing measurement. Day matching follows Europe/Berlin. Formatting follows Home Assistant. Use only synthetic examples here.

## Editor and lifecycle

Keep the native entities editor bootstrap in `getConfigElement`. Home Assistant can register `ha-form` lazily. The two forms only receive their own fields. Merge changes into the full configuration to preserve unknown settings. When an HA context is present, release it on detach and ignore callbacks from a previous connection. Continue to accept a reused `hass` object when no context is provided.

The expiry timer invalidates displayed data while HA is silent. It does not poll. The sensor package handles polling. On reconnect and visibility changes recalculate freshness.

## Checks

1. Run `npm ci` and `npm run check`. The latter runs Node tests and builds the single Lit module with esbuild.
2. Run `npx playwright install chromium` once. `npm run check:browser` checks the offline preview at 280, 360 and 480 pixels with reduced motion, two themes, both layouts and keyboard input. Add `-- --screenshots` to refresh the synthetic screenshots.
3. For interactive inspection run `npm run dev`. Test missing values, error states, long titles, configuration changes and focus.
4. In a real HA instance, reload the dashboard, add the card, open the editor immediately, save and reopen it. Verify the configured sensor, live updates and the native details dialog. A mock cannot establish this result.

## Packaging

The repository, custom element and file stem are `ha-cockpit`. Keep `hacs.json`, the build and the tag workflow aligned. Releases use matching package, lock, changelog and tag versions. Check the HACS workflow and actual release download after an authorized release.

See the [Home Assistant card API](https://contributors.home-assistant.io/frontend/custom-ui/card/) and [HACS plugin guidelines](https://www.hacs.xyz/docs/publish/plugin/).
