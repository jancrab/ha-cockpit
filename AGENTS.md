# Cockpit card

- Read [the working guide](docs/working-guide.md) and [design notes](docs/design-style.md) before changing the card. Use English for project documentation and retain German UI support.
- This is a read-only frontend for the v1 timestamp sensor. Keep the token in Home Assistant secrets. Never commit personal metrics, credentials or a configured server address.
- Keep the dashboard module self-contained. Preserve native editor bootstrap, context cleanup, reused hass rendering and unrecognized editor fields.
- Test unavailable and expired states independently from missing measurements. Keep the native dashboard examples compatible.
- Run `npm run check` and `npm run check:browser`. Commit the lockfile and rebuilt `dist/ha-cockpit.js`. Distinguish tests using a simulation from checks in Home Assistant.
- Preserve unrelated edits and the local Git identity. Only push, tag or release when authorized.
