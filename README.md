# Racine on the Lake

An independent tourism website concept by Reservoir Video covering the city of Racine and nearby communities east of I‑94. The site is static, with self-hosted photography and fonts and sections for landmarks, shops, food, events, maps, local stories and places to stay.

Preview with `python3 -m http.server 8765`. GitHub Pages can serve the root of the default branch without a build step. See [photography credits](credits.html) and the font licenses in `assets/`.

## Landmarks map

The site uses Google Maps with a landmark selector and directions links. To enable the custom palette and map pins, set the `google-maps-key` meta tag in `index.html` to a browser key for the Maps JavaScript API. Restrict the key to the site’s web referrer and that API. An empty key uses the standard Google Maps embed.
