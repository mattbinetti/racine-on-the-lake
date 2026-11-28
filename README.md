# Racine on the Lake

An independent tourism website concept by Reservoir Video covering the city of Racine and nearby communities east of I‑94. The site is static, with self-hosted photography and fonts and sections for landmarks, shops, food, events, maps, local stories and places to stay.

Preview with `python3 -m http.server 8765`. GitHub Pages can serve the root of the default branch without a build step. See [photography credits](credits.html) and the font licenses in `assets/`.

## Landmarks map

The shore guide draws the Racine coastline, the Root River and streets from U.S. Census Bureau [TIGERweb](https://tigerweb.geo.census.gov/tigerweb/) data. Ten selectable landmark icons connect the illustrated view to the Google street map and Google Maps place links.

To display the custom Google street map by default, set the `google-maps-key` meta tag in `index.html` to a Maps JavaScript API browser key. Restrict the key to that API and the deployed site's web referrer. The palette in `landmarks.js` uses the [Google Maps Styling Wizard](https://mapstyle.withgoogle.com/) JSON format. With an empty key, the illustrated guide opens first and the Google Maps tab displays a standard embed.
