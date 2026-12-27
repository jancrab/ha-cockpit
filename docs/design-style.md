# Card design

The landscape evokes an outdoor training day. The illustration uses a hand-drawn SVG path and layered ridges. The readiness tier controls the light and the text next to the indicator. Neutral light means there is no known tier. The dotted trail represents neither a recorded route nor progress.

The design takes inspiration from the calm composition of [Origami Weather](https://github.com/hazymorning/origami_weather). The artwork and layout are original.

- Keep readiness visible first, followed by recovery metrics and the open session. Compact mode removes the illustration.
- Use the HA theme for text, background, font, corner radius and focus. Pair every tier color with a word. The scene is static under all motion preferences.
- Use container width for breakpoints. Keep the metric labels legible, allow the header to wrap and stack the workout time at narrow widths.
- Keep one native button for sensor details. Preserve a clear focus outline and keyboard activation. Announce readiness updates politely.
- Check dark and light backgrounds at 280, 360 and 480 pixels with English and German labels. Check long titles and expired snapshots.

The README previews use the real bundle and simulated values. Refresh them with `npm run check:browser -- --screenshots`.
