// National flags drawn to their official geometric specs (no download needed); rasterised to 500 px PNG with Playwright.
import { createRequire } from 'node:module'; const { chromium } = createRequire('/home/user/gcp/ed6/build/')('playwright');
import fs from 'node:fs';
const OUT = '/home/user/gcp/ed6/media/real/flags';
const tri = (w, h, cols, vertical = true) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${cols.map((c, i) => vertical ? `<rect x="${i * w / 3}" width="${w / 3 + 0.5}" height="${h}" fill="${c}"/>` : `<rect y="${i * h / 3}" width="${w}" height="${h / 3 + 0.5}" fill="${c}"/>`).join('')}</svg>`;
const star = (cx, cy, r) => { const pts = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.382 : r; pts.push(`${(cx + rr * Math.cos(a)).toFixed(3)},${(cy + rr * Math.sin(a)).toFixed(3)}`); } return `<polygon points="${pts.join(' ')}" fill="#fff"/>`; };
// USA: 19:10, 13 stripes, canton 0.4 of fly x 7 stripes, 50 stars (9 rows alternating 6/5)
const usa = (() => { const W = 1.9, H = 1, s = H / 13; let r = ''; for (let i = 0; i < 13; i++) r += `<rect y="${i * s}" width="${W}" height="${s + 0.001}" fill="${i % 2 ? '#fff' : '#B22234'}"/>`;
  const C = 0.76, D = 7 * s; r += `<rect width="${C}" height="${D}" fill="#3C3B6E"/>`; const E = 0.054, F = 0.054, G = 0.063, Hh = 0.063, K = 0.0616;
  for (let row = 0; row < 9; row++) { const n = row % 2 ? 5 : 6; for (let c = 0; c < n; c++) r += star(H * (row % 2 ? Hh + G + c * 2 * Hh : Hh + c * 2 * Hh), H * (E + row * F), H * K / 2); }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}">${r}</svg>`; })();
// UK: 2:1 (60x30 units) — Union Flag construction
const uk = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 30"><clipPath id="s"><path d="M0,0 v30 h60 v-30 z"/></clipPath><clipPath id="t"><path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z"/></clipPath><g clip-path="url(#s)"><path d="M0,0 v30 h60 v-30 z" fill="#012169"/><path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" stroke-width="6"/><path d="M0,0 L60,30 M60,0 L0,30" clip-path="url(#t)" stroke="#C8102E" stroke-width="4"/><path d="M30,0 v30 M0,15 h60" stroke="#fff" stroke-width="10"/><path d="M30,0 v30 M0,15 h60" stroke="#C8102E" stroke-width="6"/></g></svg>`;
// Switzerland: square, cross arms 6:7 (32-unit field, arms 6 wide 7 long, centred)
const ch = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" fill="#DA291C"/><path d="M13,6h6v7h7v6h-7v7h-6v-7h-7v-6h7z" fill="#fff"/></svg>`;
const F = {
  usa, uk, switzerland: ch,
  netherlands: tri(9, 6, ['#AE1C28', '#FFFFFF', '#21468B'], false),
  germany: tri(5, 3, ['#000000', '#DD0000', '#FFCE00'], false),
  luxembourg: tri(5, 3, ['#EA141D', '#FFFFFF', '#51ADDA'], false),
  belgium: tri(15, 13, ['#000000', '#FDDA24', '#EF3340']),
  italy: tri(3, 2, ['#009246', '#FFFFFF', '#CE2B37']),
  france: tri(3, 2, ['#002654', '#FFFFFF', '#CE1126']),
};
const b = await chromium.launch(); const pg = await b.newPage({ deviceScaleFactor: 1 });
for (const [k, svg] of Object.entries(F)) {
  const vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/), w = 500, h = Math.round(500 * vb[2] / vb[1]);
  fs.writeFileSync(`${OUT}/${k}.svg`, svg);
  await pg.setViewportSize({ width: w, height: h });
  await pg.setContent(`<html><body style="margin:0">${svg.replace('<svg ', `<svg width="${w}" height="${h}" `)}</body></html>`);
  await pg.screenshot({ path: `${OUT}/${k}.png`, clip: { x: 0, y: 0, width: w, height: h } });
  console.log(k, w, h);
}
await b.close();
