# Cockpit integration

- Read [development notes](docs/working-guide.md). Keep documentation in English and the setup flow in English and German.
- Use Home Assistant's browser sign-in and PKCE. Keep one read-only poll per server and preserve the v1 timestamp entity.
- Use only synthetic examples and mock HTTP responses. Never commit credentials, private server addresses or actual metrics.
- Run the model and Home Assistant tests. Clearly distinguish simulated requests from a live installation.
- Preserve unrelated edits and the local Git identity. Publish only when authorized.
