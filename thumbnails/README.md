# YouTube thumbnails

- `editions/`: The Introduction, The Headline Edition and every numbered edition. Built on the client's front-page
  template (tilted front page with masthead, all-caps headline with a red last line and a Ghana line map, a red pill,
  a feature card with an oval print, and a story-image card (bottom right) in place of the old Nest-desks card). Source: `src/editions.html`.
  Render with `node thumbnails/src/render-editions.cjs [intro pilot ed1 …]`. Maps: `node thumbnails/src/edmaps.mjs <dir with world-atlas + topojson-client>`.
- `specials/`: Specials (cream newsprint, print cards, stamp, WhatsApp chat bubble). Source: `src/thumbs.html`
  (sp1, sp2 blocks). Render with `node thumbnails/src/render.cjs [sp1 sp2]`.

1920×1080 JPG, under 2 MB. New edition: add an entry to `T` in `editions.html` (and a map in `edmaps.mjs`).

Edition thumbnails: the bottom-right card is a large image of the story (client, Dec 2026: the Nest desks card was repetitive). Add its HTML to `SHOT` in `src/editions.html`. Specials are unchanged.

Edition front pages: headline 112 px and deck 27 px, the same for every edition, filling the page (client, Dec 2026: no blank space under the text); the Ghana map sits top-right beside the short opening lines. Special No. 5 ("The Paper and the Throne", script on origin/main) uses a code-drawn throne-and-gazettes motif.
