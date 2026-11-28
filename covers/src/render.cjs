// Renders the social post covers (client front-page template, 9:16) to covers/<name>.png at 1080x1920.
// usage: node covers/src/render.cjs [id ...]
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const names = { intro: 'GCP_cover_00_The-Introduction', pilot: 'GCP_cover_01_Headline-Edition', ed1: 'GCP_cover_02_Edition-1',
  ed2: 'GCP_cover_03_Edition-2', ed3: 'GCP_cover_04_Edition-3', ed4: 'GCP_cover_05_Edition-4',
  sp1: 'GCP_cover_S1_Special-No-1', sp2: 'GCP_cover_S2_Special-No-2' };
const ids = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(names);
(async () => {
  const outDir = path.resolve(__dirname, '..');
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  const file = 'file://' + path.resolve(__dirname, 'covers.html');
  for (const id of ids) {
    await p.goto(file + '?t=' + id, { waitUntil: 'networkidle' });
    await p.waitForFunction(() => document.body.dataset.ready === '1');
    await p.waitForTimeout(300);
    const out = path.join(outDir, names[id] + '.png');
    await p.screenshot({ path: out });
    console.log(out);
  }
  await b.close();
})();
