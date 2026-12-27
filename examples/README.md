# Examples

The [Cockpit integration](https://github.com/jancrab/ha-cockpit) creates the sensors after browser sign-in. Use the [dashboard card](https://github.com/jancrab/ha-cockpit-card) to display them with the visual editor. No files in this folder are required for installation.

- [Sample snapshot](fixture.json) and [preview](preview.html) use fictional measurements.
- [Native dashboard](dashboard.yaml) shows how to combine the sensors with built-in tiles. Check entity IDs if they have been renamed.
- [Legacy polling package](package.yaml) is retained for existing installations only. Remove that package before enabling the integration to avoid duplicate entities. Once connected, revoke the old token and remove its unused secret.
