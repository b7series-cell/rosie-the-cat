# Rosie the Cat (v2, built with the Taste skill)

One page: `index.html`. Open it in a browser; no build step. The first multi-page version is in `..\rosie-the-cat-v1`; a separate Taste build by another session is in `..\rosie-the-cat`.

- Taste deal: product page, hero "product" (full-width photo), palette steel-orange (stone ground, orange from Rosie's nose stripe), Instrument Serif / Instrument Sans, pill buttons, orange band for desk photos, dark footer, one moment (portrait "develops" like a print when scrolled to).
- Taste gate: PASS. Copy-lint 0 FAIL. Perf 0 FAIL.
- `js/viewer.js`: photo viewer (prev/next, arrow keys, Esc). Photo links still open the JPG without JavaScript.
- Photos: Rosie only, re-encoded (no EXIF/GPS). `images/` 750px, `images/thumbs/` 390px, `images/small/` 360px.
- `assets/`: only the 15 Taste kit files this page loads (fonts come from Google Fonts).
- Checks: serve the folder (e.g. `python -m http.server 8765`), then `SITE_URL=http://127.0.0.1:8765/ PW_ARTIFACT_DIR=screenshots node <playwright-skill>/run.js tests/playwright-check.js`.
