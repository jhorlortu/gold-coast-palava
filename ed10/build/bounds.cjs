// Out-of-frame check (client: everything visible, clear, legible). Samples a section's composition and lists every
// visible text block, card, photo or sticker whose box leaves the 1920x1080 frame (5 px slack) or runs under the
// masthead strip (y < 66). Full-frame backgrounds (>= 1500x800) are ignored.
// usage: node bounds.cjs <section> [step=0.5]  ->  "t  [kind] text/name  l,t,r,b"
const { chromium } = require('playwright');
(async () => {
  const [sec, stepArg] = process.argv.slice(2); const step = +(stepArg || 0.5);
  const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  await pg.goto(`file:///home/user/gcp/ed10/build/hf/${sec}/index.html`); await pg.waitForTimeout(700);
  const dur = await pg.evaluate(() => window.__timelines.main.duration());
  const seen = new Map();
  for (let t = 0.3; t < dur; t += step) {
    const found = await pg.evaluate((T) => {
      document.querySelectorAll('.clip').forEach((el) => { const s = +el.dataset.start, d = +el.dataset.duration; el.style.visibility = (T >= s && T < s + d) ? 'visible' : 'hidden'; });
      window.__timelines.main.seek(T);
      const vis = (el) => { for (let e = el; e && e !== document.body; e = e.parentElement) { const cs = getComputedStyle(e); if (cs.visibility === 'hidden' || cs.display === 'none' || +cs.opacity < 0.3) return false;
        const cp = e.style.clipPath; if (cp && cp !== 'none') { const m = cp.match(/inset\(([^)]*)\)/); if (m && m[1].split(/\s+/).some((v) => parseFloat(v) > 3)) return false; const c = cp.match(/circle\(([\d.]+)%/); if (c && +c[1] < 60) return false; } } return true; };
      const out = [];
      const cands = document.querySelectorAll('#root .chip, #root .stamp, #root .card, #root [id^="cd"], #root [id^="fc"], #root [id^="pc"], #root [id^="ph"], #root [id^="ar"], #root [id^="ln"] > *, #root .hl, #root img, #root svg, #root [id^="qc"], #root [id^="fd"]');
      for (const el of cands) {
        if (el.closest('.mast') || !vis(el)) continue;
        const r = el.getBoundingClientRect(); if (r.width < 8 || r.height < 8) continue;
        if (r.width >= 1500 && r.height >= 800) continue;
        if (r.width >= 1900 || r.height >= 1000) continue;
        // only judge things that are actually inside a visible scene and not fully off (e.g. parked offscreen before entering)
        if (r.right < 0 || r.left > 1920 || r.bottom < 0 || r.top > 1080) continue;
        const bad = r.left < -5 || r.right > 1925 || r.bottom > 1085 || r.top < 60;
        if (!bad) continue;
        const txt = (el.innerText || el.getAttribute('src') || el.tagName).trim().replace(/\s+/g, ' ').slice(0, 50);
        out.push(`[${el.id || el.className || el.tagName}] ${txt}  ${Math.round(r.left)},${Math.round(r.top)},${Math.round(r.right)},${Math.round(r.bottom)}`);
      }
      return out;
    }, t);
    for (const f of found) { const k = f.replace(/ -?\d+,-?\d+,-?\d+,-?\d+$/, ''); if (!seen.has(k)) seen.set(k, `${t.toFixed(1)}  ${f}`); }
  }
  for (const v of seen.values()) console.log(v);
  await b.close();
})();
