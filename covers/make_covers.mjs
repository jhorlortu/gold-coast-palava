// Social reel cover images (Instagram / TikTok / X), house style.
// 1080x1920 cover; headline + picture sit inside the centre 1080x1350 (Instagram 4:5 grid crop),
// headline also inside the centre 1080x1080 (1:1 crop). Also writes the 4:5 and 1:1 crops.
// Run: node covers/make_covers.mjs   (from the repo root)
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const OUT = path.join(ROOT, 'covers/out');
mkdirSync(OUT, { recursive: true });
const u = p => 'file://' + path.join(ROOT, p);
const F = 'build/node_modules/@fontsource';

const COVERS = [
  { id: 'pilot', kicker: 'Introducing', title: 'Ghana’s story, <em>explained.</em>',
    sub: 'And how the world handled theirs.', pic: 'project/media/final/nest-light.png', kind: 'print',
    focus: '50% 55%', stamp: 'THE NEST', cta: 'Subscribe on YouTube' },
  { id: 'introduction', kicker: 'The Introduction', title: 'This is the Gold Coast <em>Palava.</em>',
    sub: 'Light about everything else.', pic: 'grid', kind: 'print', stamp: 'EST. 2026', cta: 'Subscribe on YouTube' },
  { id: 'ed1', kicker: 'Edition 1', title: 'Why is Ghana a <em>powerful</em> nation?',
    sub: 'The Golden Stool, the drum and the war.', pic: 'ed1/media/stickers_cut/golden-stool-sky.png', kind: 'sticker',
    stamp: '1701 – 1900', cta: 'Full edition on YouTube' },
  { id: 'sp1', kicker: 'Special No. 1', title: 'The Eyes of <em>Ghana.</em>',
    sub: 'Rev. Chris Hesse, Nkrumah’s cameraman.', pic: 'sp1/media/drawn/hesse-camera.jpg', kind: 'print',
    focus: '50% 40%', stamp: 'AGE 94', cta: 'Full special on YouTube' },
];

const html = c => `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:'Playfair Display';font-weight:900;src:url(${u(F + '/playfair-display/files/playfair-display-latin-900-normal.woff2')})}
@font-face{font-family:'Playfair Display';font-weight:900;font-style:italic;src:url(${u(F + '/playfair-display/files/playfair-display-latin-900-italic.woff2')})}
@font-face{font-family:'Playfair Display';font-weight:400;font-style:italic;src:url(${u(F + '/playfair-display/files/playfair-display-latin-400-italic.woff2')})}
@font-face{font-family:'IBM Plex Mono';font-weight:700;src:url(${u(F + '/ibm-plex-mono/files/ibm-plex-mono-latin-700-normal.woff2')})}
:root{--paper:#F3EBD7;--card:#FCF5E8;--ink:#1A1612;--red:#A4241B;--gold:#C8962F}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1080px;height:1920px;overflow:hidden;background:var(--paper)}
body{position:relative;color:var(--ink)}
.papers{position:absolute;inset:0;background:url(${u('build/assets/papers-bg.jpg')}) center/cover;opacity:.10}
.kente{position:absolute;left:0;right:0;height:34px;background:url(${u('build/assets/banner2/kente-top.png')}) left/auto 100% repeat-x}
.kt{top:0}.kb{bottom:0;transform:scaleY(-1)}
.mast{position:absolute;top:300px;left:84px;right:84px;display:flex;align-items:center;gap:22px;
  font:700 28px 'IBM Plex Mono';letter-spacing:.2em;text-transform:uppercase;padding-bottom:22px;border-bottom:5px solid var(--ink)}
.mast img{width:64px;height:64px}
.mast .ed{margin-left:auto;color:var(--red)}
.hl{position:absolute;top:440px;left:84px;right:84px}
.hl h1{font:900 112px/1.02 'Playfair Display';letter-spacing:-.02em}
.hl h1 em{color:var(--red);font-style:italic}
.hl p{font:italic 400 40px/1.25 'Playfair Display';margin-top:22px;color:#4a3f35}
.pic{position:absolute;left:84px;right:84px;top:${c.picTop}px;bottom:300px;background:var(--card);
  border:6px solid var(--ink);box-shadow:16px 16px 0 var(--ink);overflow:hidden;transform:rotate(-1.2deg)}
.pic img{width:100%;height:100%;object-fit:cover;object-position:${c.focus || '50% 50%'};filter:saturate(1.22) contrast(1.06)}
.grid{display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;width:100%;height:100%;padding:20px}.grid img{width:100%;height:100%;min-height:0;object-fit:contain;filter:none}
.pic:has(.grid){background:#F4EBD6}
.pic.sticker{background:transparent;border:0;box-shadow:none;transform:none}
.pic.sticker img{object-fit:contain;filter:drop-shadow(14px 14px 0 rgba(26,22,18,.9)) saturate(1.22) contrast(1.06)}
.stamp{position:absolute;right:110px;top:${c.picTop - 34}px;font:700 34px 'IBM Plex Mono';letter-spacing:.12em;color:var(--red);
  border:6px solid var(--red);padding:8px 24px;border-radius:6px;background:rgba(255,253,247,.94);transform:rotate(4deg)}
.cta{position:absolute;left:84px;right:84px;bottom:150px;display:flex;align-items:center;gap:18px;
  font:700 30px 'IBM Plex Mono';letter-spacing:.16em;text-transform:uppercase}
.cta b{display:inline-block;width:0;height:0;border-left:26px solid var(--red);border-top:16px solid transparent;border-bottom:16px solid transparent}
</style></head><body>
<div class="papers"></div><div class="kente kt"></div><div class="kente kb"></div>
<div class="mast"><img src="${u('build/assets/gcp-symbol-transparent-1024.svg')}"><span>Gold Coast Palava</span><span class="ed">${c.kicker}</span></div>
<div class="hl"><h1>${c.title}</h1><p>${c.sub}</p></div>
<div class="pic ${c.kind}">${c.pic === 'grid' ? `<div class="grid">${['issues','letters','nest','team'].map(n => `<img src="${u('build/assets/gcp-highlight-' + n + '-1080x1080.png')}">`).join('')}</div>` : `<img src="${u(c.pic)}">`}</div>
<div class="stamp">${c.stamp}</div>
<div class="cta"><b></b>${c.cta}</div>
</body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
for (const c of COVERS) {
  await page.setContent(html({ ...c, picTop: 0 }));
  await page.evaluate(() => document.fonts.ready);
  // place the picture under the headline, wherever its last line ends
  const bottom = await page.evaluate(() => document.querySelector('.hl').getBoundingClientRect().bottom);
  const tmp = path.join(OUT, `.${c.id}.html`);
  writeFileSync(tmp, html({ ...c, picTop: Math.round(bottom + 70) }));
  await page.goto('file://' + tmp);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForLoadState('networkidle');
  const f = path.join(OUT, `gcp-${c.id}-cover-1080x1920.png`);
  await page.screenshot({ path: f });
  execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-i', f, '-vf', 'crop=1080:1350:0:285', path.join(OUT, `gcp-${c.id}-grid-1080x1350.png`)]);
  execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-i', f, '-vf', 'crop=1080:1080:0:420', path.join(OUT, `gcp-${c.id}-grid-1080x1080.png`)]);
  execFileSync('rm', [tmp]);
  console.log('wrote', f);
}
await browser.close();
