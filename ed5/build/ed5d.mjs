// Edition 5 v3 — code-drawn depiction scenes (client: "more depictions, less writing; more variety than a black
// background"). Each returns full-frame html (1920x1080) and registers its own seek-safe motion: torch beams sweep,
// bulbs sway and flicker, lightning, searchlights, smoke, rain. Seeded (mulberry32). Leave the left ~45% calm for one
// headline card; the depiction lives centre-right.
import { r3, rain } from './ed5.mjs';
import { SP } from '/home/user/gcp/build/lib.mjs';
import { stakeSilhouette } from './ed5c.mjs';
const MED = '/home/user/gcp/ed5/media';
const mul = (a) => () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const loopTo = (p, sel, from, to, per, t0, t1, ease = 'sine.inOut') => p.tl.push(`tl.fromTo("${sel}", ${JSON.stringify(from)}, ${JSON.stringify({ ...to, duration: r3(per), ease, repeat: Math.max(0, Math.ceil((t1 - t0 + 0.8) / per)), yoyo: true })}, ${r3(t0)});`);
const svg = (inner, extra = '') => `<svg style="position:absolute;left:0;top:0;overflow:visible${extra}" width="1920" height="1080" viewBox="0 0 1920 1080">${inner}</svg>`;
const SIL = '#0A0D12';
// --- shared pieces ------------------------------------------------------------------------------------------------
const nightSky = (id, { top = '#0B1220', mid = '#1C2A44', low = '#3A4A63', moon = [1560, 170] } = {}) => `<div style="position:absolute;inset:0;background:linear-gradient(180deg,${top} 0%,${mid} 55%,${low} 78%)"></div>
  <div style="position:absolute;left:${moon[0] - 150}px;top:${moon[1] - 150}px;width:300px;height:300px;border-radius:50%;background:radial-gradient(circle, rgba(235,240,250,.95) 0 18%, rgba(200,215,240,.25) 22%, rgba(200,215,240,0) 60%)"></div>`;
const stars = (R, n = 60) => Array.from({ length: n }, () => `<circle cx="${r3(R() * 1920)}" cy="${r3(R() * 420)}" r="${r3(0.6 + R() * 1.4)}" fill="#DDE6F5" opacity="${r3(0.3 + R() * 0.6)}"/>`).join('');
export const palm = (x, y, h, R, col = SIL) => {
  const top = [x + (R() - 0.5) * 40, y - h];
  const fronds = Array.from({ length: 7 }, (_, i) => { const a = -Math.PI + i * Math.PI / 6 + (R() - 0.5) * 0.3, L = 120 + R() * 60;
    const ex = top[0] + Math.cos(a) * L, ey = top[1] + Math.sin(a) * L * 0.55 + 40;
    return `<path d="M${r3(top[0])} ${r3(top[1])} Q ${r3((top[0] + ex) / 2)} ${r3(top[1] - 30)} ${r3(ex)} ${r3(ey)}" stroke="${col}" stroke-width="${r3(14 + R() * 6)}" fill="none" stroke-linecap="round"/>`; }).join('');
  return `<path d="M${x} ${y} Q ${r3(x + (top[0] - x) * 0.3 + 20)} ${r3(y - h / 2)} ${r3(top[0])} ${r3(top[1])}" stroke="${col}" stroke-width="16" fill="none"/>${fronds}`;
};
// a low Accra house: plastered block, corrugated roof, louvred windows (some lit)
const house = (x, y, w, h, R, { lit = 0.5, wall = '#1A2232', roof = '#10151F' } = {}) => {
  const wins = Math.max(1, Math.floor(w / 130)); let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${wall}"/>
    <path d="M${x - 16} ${y} L${x + w / 2} ${y - h * 0.32} L${x + w + 16} ${y} Z" fill="${roof}"/>`;
  for (let i = 0; i < wins; i++) { const wx = x + 30 + i * (w - 60) / wins, ww = Math.min(70, (w - 60) / wins - 30), on = R() < lit;
    s += `<rect x="${r3(wx)}" y="${y + h * 0.3}" width="${r3(ww)}" height="${h * 0.38}" fill="${on ? '#F2C46D' : '#0E131C'}" opacity="${on ? 0.92 : 1}"/>`;
    for (let k = 1; k < 6; k++) s += `<line x1="${r3(wx)}" x2="${r3(wx + ww)}" y1="${r3(y + h * 0.3 + k * h * 0.38 / 6)}" y2="${r3(y + h * 0.3 + k * h * 0.38 / 6)}" stroke="${on ? '#8A6A30' : '#1E2633'}" stroke-width="3"/>`;
    if (on) s += `<rect x="${r3(wx - 30)}" y="${r3(y + h * 0.3 - 30)}" width="${r3(ww + 60)}" height="${r3(h * 0.38 + 60)}" fill="url(#glowW)" opacity=".5"/>`; }
  return s;
};
const defs = `<defs><radialGradient id="glowW"><stop offset="0" stop-color="#F2C46D" stop-opacity=".55"/><stop offset="1" stop-color="#F2C46D" stop-opacity="0"/></radialGradient>
  <linearGradient id="beam" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FFF3C8" stop-opacity=".85"/><stop offset="1" stop-color="#FFF3C8" stop-opacity="0"/></linearGradient>
  <linearGradient id="beamV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF0C0" stop-opacity=".75"/><stop offset="1" stop-color="#FFF0C0" stop-opacity="0"/></linearGradient></defs>`;
// soldier silhouette (beret, rifle on the shoulder), seen from behind or side; h = height
export const soldier = (x, y, h, { flip = false, rifle = true, col = SIL } = {}) => { const s = h / 300;
  return `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})" fill="${col}">
    <ellipse cx="0" cy="-262" rx="24" ry="27"/><path d="M-30 -280 Q 0 -300 30 -282 L 26 -268 L -28 -268 Z"/>
    <path d="M-44 -232 Q 0 -246 44 -232 L 52 -120 L 40 -112 L 34 -40 L 30 0 L 8 0 L 4 -96 L -4 -96 L -8 0 L -30 0 L -34 -40 L -40 -112 L -52 -120 Z"/>
    ${rifle ? '<path d="M30 -240 L 60 -330 L 68 -326 L 40 -232 Z"/>' : ''}</g>`; };
export const smockMan = (x, y, h, col = SIL) => { const s = h / 300;
  return `<g transform="translate(${x} ${y}) scale(${s})" fill="${col}"><ellipse cx="0" cy="-262" rx="23" ry="27"/><path d="M-24 -286 L 24 -286 L 22 -270 L -22 -270 Z"/>
    <path d="M-30 -232 L 30 -232 L 92 -110 L 60 -96 L 40 -120 L 36 -60 L -36 -60 L -40 -120 L -60 -96 L -92 -110 Z"/><path d="M-30 -60 L -26 0 L -6 0 L -2 -60 Z M2 -60 L 6 0 L 26 0 L 30 -60 Z"/></g>`; };
const rainBox = (p, t0, t1, seed, n, alpha) => `<div style="position:absolute;inset:0;overflow:hidden">${rain(p, t0, t1 + 0.6, { n, seed, alpha })}</div>`;

// --- 1. an Accra street under curfew ----------------------------------------------------------------------------
export function streetNight(p, t0, t1, { seed = 1, wet = true, roadblock = false, rainN = 0 } = {}) {
  const R = mul(seed * 31), id = p.id_('sn');
  let houses = ''; let x = 980;
  while (x < 1960) { const w = 220 + R() * 200, h = 150 + R() * 70; houses += house(x, 640 - h, w, h, R, { lit: 0.45 }); x += w + 20 + R() * 40; }
  loopTo(p, `#${id}-lamp`, { opacity: 0.8 }, { opacity: 1 }, 0.9, t0, t1);
  return `${nightSky(id)}${svg(`${defs}${stars(R)}<path d="M0 600 Q 400 560 900 590 T 1920 570 L1920 660 L0 660 Z" fill="#141C2B"/>
    ${houses}${palm(1120, 660, 360, R)}${palm(1720, 660, 300, R)}${palm(860, 660, 280, R)}
    <path d="M0 640 L1920 640 L1920 1080 L0 1080 Z" fill="#121822"/>
    <path d="M900 640 L1020 640 L1500 1080 L560 1080 Z" fill="#1B2330"/>
    ${[0, 1, 2, 3, 4].map((k) => `<path d="M${r3(958 - k * 6)} ${r3(660 + k * k * 22)} L${r3(962 + k * 6)} ${r3(660 + k * k * 22)} L${r3(964 + k * 8)} ${r3(690 + k * k * 30)} L${r3(956 - k * 8)} ${r3(690 + k * k * 30)} Z" fill="#C9B98A" opacity=".55"/>`).join('')}
    <rect x="1416" y="300" width="14" height="350" fill="#06080C"/><path d="M1423 300 L1380 300 L1376 312 L1423 312 Z" fill="#06080C"/>
    ${roadblock ? `<rect x="700" y="700" width="420" height="16" fill="#D9D2C0"/><rect x="700" y="700" width="60" height="16" fill="#A4241B"/><rect x="820" y="700" width="60" height="16" fill="#A4241B"/><rect x="940" y="700" width="60" height="16" fill="#A4241B"/><rect x="706" y="716" width="10" height="70" fill="#06080C"/><rect x="1104" y="716" width="10" height="70" fill="#06080C"/>${soldier(1180, 790, 230, { flip: true })}${soldier(640, 780, 220)}` : ''}`)}
    <div id="${id}-lamp" style="position:absolute;left:1210px;top:300px;width:420px;height:780px;background:radial-gradient(ellipse 40% 70% at 40% 2%, rgba(255,226,160,.55), rgba(255,226,160,0) 70%);clip-path:polygon(40% 0, 46% 0, 100% 100%, 0 100%)"></div>
    ${wet ? `<div style="position:absolute;left:1100px;top:820px;width:560px;height:200px;background:radial-gradient(ellipse at 50% 30%, rgba(255,226,160,.25), rgba(255,226,160,0) 70%)"></div>` : ''}
    ${rainN ? rainBox(p, t0, t1, seed + 3, rainN, 0.45) : ''}`;
}

// --- 2. soldiers at a bungalow gate, torch sweeping -------------------------------------------------------------
export function gateSoldiers(p, t0, t1, { seed = 2, rainN = 60 } = {}) {
  const R = mul(seed * 17), id = p.id_('gs');
  loopTo(p, `#${id}-tb`, { rotation: -8 }, { rotation: 7 }, 2.4, t0, t1);
  return `${nightSky(id, { moon: [480, 150] })}${svg(`${defs}${stars(R, 40)}
    ${house(980, 380, 820, 300, R, { lit: 0.7, wall: '#222B3B' })}
    <rect x="980" y="560" width="820" height="20" fill="#151B27"/>
    <path d="M760 620 L1920 620 L1920 760 L760 760 Z" fill="#2A3142"/><path d="M760 620 L1920 620" stroke="#3B4458" stroke-width="10"/>
    <rect x="1120" y="560" width="300" height="200" fill="none"/>${Array.from({ length: 13 }, (_, i) => `<rect x="${1130 + i * 22}" y="575" width="8" height="185" fill="#06080C"/>`).join('')}<rect x="1124" y="575" width="300" height="10" fill="#06080C"/><rect x="1124" y="660" width="300" height="8" fill="#06080C"/>
    ${palm(860, 760, 420, R)}<path d="M0 760 L1920 760 L1920 1080 L0 1080 Z" fill="#11161F"/>
    ${soldier(1180, 1000, 360)}${soldier(1350, 1010, 380)}${soldier(1530, 995, 350, { flip: true })}`)}
    <div id="${id}-tb" style="position:absolute;left:1330px;top:560px;width:620px;height:260px;transform-origin:0% 60%;background:linear-gradient(90deg, rgba(255,243,200,.65), rgba(255,243,200,0));clip-path:polygon(0 55%, 100% 0, 100% 100%, 0 65%)"></div>
    ${rainBox(p, t0, t1, seed + 5, rainN, 0.4)}`;
}

// --- 3. the dining room: unfinished supper, door open to the rain -----------------------------------------------
export function diningRoom(p, t0, t1, { seed = 3 } = {}) {
  const id = p.id_('dr');
  loopTo(p, `#${id}-bulb`, { rotation: -3 }, { rotation: 3 }, 2.2, t0, t1);
  p.tl.push(`tl.fromTo("#${id}-door", {scaleX:1}, {scaleX:0.86, duration:3.1, ease:"sine.inOut", repeat:${Math.ceil((t1 - t0) / 3.1)}, yoyo:true}, ${r3(t0)});`);
  return `<div style="position:absolute;inset:0;background:linear-gradient(180deg,#3B2E24 0%,#2B211A 62%,#1A140F 62.2%,#140F0B 100%)"></div>
    <div style="position:absolute;left:1180px;top:170px;width:330px;height:500px;background:#0B1220;overflow:hidden">${rain(p, t0, t1 + 0.6, { n: 40, seed: seed + 9, alpha: .5 })}<div style="position:absolute;left:0;right:0;bottom:0;height:120px;background:linear-gradient(180deg,#141B26,#06080C)"></div></div>
    <div id="${id}-door" style="position:absolute;left:1510px;top:170px;width:230px;height:500px;background:linear-gradient(90deg,#4A3526,#2E2118);border:6px solid #1A120C;transform-origin:0 50%"></div>
    <div style="position:absolute;left:1170px;top:160px;width:350px;height:520px;border:12px solid #1A120C"></div>
    <div id="${id}-bulb" style="position:absolute;left:1000px;top:0;width:4px;height:330px;background:#0A0806;transform-origin:50% 0"><div style="position:absolute;left:-26px;top:300px;width:56px;height:70px;border-radius:50% 50% 45% 45%;background:radial-gradient(circle at 50% 40%,#FFF6D8,#F2C46D 55%,#C88A2C)"></div><div style="position:absolute;left:-500px;top:220px;width:1000px;height:900px;background:radial-gradient(ellipse at 50% 20%, rgba(255,214,140,.32), rgba(255,214,140,0) 60%)"></div></div>
    ${svg(`<path d="M640 700 L1380 700 L1480 840 L540 840 Z" fill="#5A3A22"/><path d="M540 840 L1480 840 L1480 862 L540 862 Z" fill="#3A2414"/>
      <path d="M580 862 L600 1060 M1440 862 L1420 1060" stroke="#2A1A0E" stroke-width="22"/>
      <ellipse cx="960" cy="760" rx="150" ry="44" fill="#ECE6D8"/><ellipse cx="960" cy="760" rx="112" ry="32" fill="none" stroke="#C9C0AC" stroke-width="3"/>
      <path d="M900 760 Q 930 730 990 742 Q 1010 770 940 778 Z" fill="#D8A93A"/><path d="M980 740 Q 1020 730 1030 752 Q 1010 768 985 760 Z" fill="#A4241B"/>
      <path d="M1040 790 L1140 730" stroke="#B5B9BF" stroke-width="8" stroke-linecap="round"/>
      <rect x="1180" y="712" width="44" height="70" rx="6" fill="rgba(210,225,235,.5)" stroke="#E8EEF2" stroke-width="3"/>
      <g transform="rotate(-14 760 820)"><rect x="650" y="600" width="26" height="250" fill="#3A2414"/><rect x="820" y="600" width="26" height="250" fill="#3A2414"/><rect x="650" y="600" width="196" height="30" fill="#4A2E1A"/><rect x="640" y="820" width="216" height="30" fill="#4A2E1A"/><path d="M650 850 L640 1010 M846 850 L856 1010" stroke="#2A1A0E" stroke-width="18"/></g>`)}`;
}

// --- 4. Dzorwulu: the broadcasting van at the gate, a man in a smock --------------------------------------------
export function vanGate(p, t0, t1, { seed = 4 } = {}) {
  const R = mul(seed * 13), id = p.id_('vg');
  loopTo(p, `#${id}-hl`, { opacity: 0.75 }, { opacity: 0.95 }, 0.7, t0, t1);
  return `${nightSky(id, { moon: [300, 140] })}${svg(`${defs}${stars(R, 30)}
    ${house(1180, 380, 700, 260, R, { lit: 0.6, wall: '#202838' })}<rect x="1460" y="470" width="70" height="170" fill="#F2C46D" opacity=".9"/>
    <g fill="#0A0D12"><path d="M1478 640 L1478 560 Q 1495 540 1512 560 L1512 640 Z"/><circle cx="1495" cy="548" r="13"/></g>
    <path d="M0 640 L1920 640 L1920 1080 L0 1080 Z" fill="#11161F"/><rect x="1120" y="560" width="760" height="90" fill="#2A3142"/>
    <g transform="translate(560 560)"><path d="M0 220 L0 70 Q 0 40 30 40 L 330 40 L 360 20 L 520 20 Q 560 20 570 60 L 600 150 L 600 220 Z" fill="#D9D4C6"/>
      <rect x="370" y="40" width="160" height="80" fill="#2B3444"/><rect x="40" y="70" width="280" height="12" fill="#A4241B"/>
      <circle cx="130" cy="225" r="42" fill="#0A0D12"/><circle cx="470" cy="225" r="42" fill="#0A0D12"/><circle cx="130" cy="225" r="16" fill="#555"/><circle cx="470" cy="225" r="16" fill="#555"/>
      <rect x="200" y="-160" width="8" height="200" fill="#0A0D12"/><path d="M160 -160 L250 -160 M175 -130 L235 -130 M188 -100 L222 -100" stroke="#0A0D12" stroke-width="6"/></g>
    ${smockMan(1260, 900, 330)}`)}
    <div id="${id}-hl" style="position:absolute;left:0;top:640px;width:600px;height:260px;background:linear-gradient(270deg, rgba(255,243,200,.6), rgba(255,243,200,0));clip-path:polygon(100% 40%, 100% 60%, 0 100%, 0 0)"></div>
    ${rainBox(p, t0, t1, seed + 2, 50, 0.4)}`;
}

// --- 5. the plains in the storm: lightning, rain, a fire dying ---------------------------------------------------
export function plainsStorm(p, t0, t1, { seed = 5, fireAt = null } = {}) {
  const R = mul(seed * 29), id = p.id_('ps');
  const flashes = [0.4, 2.6, 5.3, 7.9, 10.4].filter((d) => t0 + d < t1);
  flashes.forEach((d, i) => { p.tl.push(`tl.set("#${id}-fl", {opacity:.55}, ${r3(t0 + d)});`); p.tl.push(`tl.set("#${id}-fl", {opacity:.1}, ${r3(t0 + d + 0.06)});`); p.tl.push(`tl.set("#${id}-fl", {opacity:.4}, ${r3(t0 + d + 0.11)});`); p.tl.push(`tl.set("#${id}-fl", {opacity:0}, ${r3(t0 + d + 0.2)});`);
    p.tl.push(`tl.set("#${id}-b${i % 2}", {opacity:1}, ${r3(t0 + d)});`); p.tl.push(`tl.set("#${id}-b${i % 2}", {opacity:0}, ${r3(t0 + d + 0.2)});`); });
  const grass = Array.from({ length: 140 }, () => { const x = R() * 1920, y = 720 + R() * 360, h = 10 + R() * 30 * (y / 800); return `<path d="M${r3(x)} ${r3(y)} l${r3(-4 + R() * 3)} ${r3(-h)} M${r3(x + 3)} ${r3(y)} l${r3(2 + R() * 3)} ${r3(-h * 0.8)}" stroke="#0E131A" stroke-width="3"/>`; }).join('');
  if (fireAt != null) { p.tl.push(`tl.fromTo("#${id}-fire", {opacity:.9, scale:1}, {opacity:.15, scale:.6, duration:${r3(Math.max(1, t1 - fireAt))}, ease:"power1.in"}, ${r3(fireAt)});`); loopTo(p, `#${id}-fire`, { y: 0 }, { y: -4 }, 0.3, t0, t1); }
  return `<div style="position:absolute;inset:0;background:linear-gradient(180deg,#151A22 0%,#2A3240 55%,#3A4250 68%)"></div>
    ${svg(`<path id="${id}-b0" d="M1300 0 L1270 120 L1310 130 L1250 300 L1290 310 L1230 470" stroke="#F4F6FF" stroke-width="5" fill="none" opacity="0"/>
      <path id="${id}-b1" d="M560 0 L590 140 L550 150 L610 320 L570 330 L620 480" stroke="#F4F6FF" stroke-width="4" fill="none" opacity="0"/>
      <path d="M0 690 Q 300 660 640 676 T 1300 668 T 1920 680 L1920 1080 L0 1080 Z" fill="#1A2029"/>
      ${[200, 380, 1500, 1700].map((x) => `<ellipse cx="${x}" cy="664" rx="${60 + R() * 40}" ry="${30 + R() * 14}" fill="#0E131A"/><rect x="${x - 6}" y="664" width="12" height="30" fill="#0E131A"/>`).join('')}${grass}`)}
    ${fireAt != null ? `<div id="${id}-fire" style="position:absolute;left:1240px;top:640px;width:220px;height:140px;border-radius:50%;background:radial-gradient(ellipse at 50% 70%, rgba(255,190,90,.95), rgba(232,98,44,.6) 40%, rgba(164,36,27,0) 70%);transform-origin:50% 100%;opacity:0"></div>` : ''}
    <div id="${id}-fl" style="position:absolute;inset:0;background:#DCE4F2;opacity:0;mix-blend-mode:screen"></div>
    ${rainBox(p, t0, t1, seed + 1, 150, 0.6)}`;
}

// --- 6. the dark room: a long table, empty chairs, one bulb, smoke ----------------------------------------------
export function councilRoom(p, t0, t1, { seed = 6, files = true } = {}) {
  const id = p.id_('cr');
  loopTo(p, `#${id}-bulb`, { rotation: -2 }, { rotation: 2 }, 2.6, t0, t1);
  const smoke = [0, 1, 2].map((k) => { const sid = `${id}-sm${k}`, per = 3.2 + k * 0.6;
    p.tl.push(`tl.fromTo("#${sid}", {y:0, opacity:0, scaleX:.8}, {keyframes:[{y:-60, opacity:.55, scaleX:1, duration:${r3(per * 0.4)}}, {y:-200, opacity:0, scaleX:1.6, duration:${r3(per * 0.6)}}], repeat:${Math.ceil((t1 - t0) / per)}}, ${r3(t0 + k * 1.1)});`);
    return `<svg id="${sid}" style="position:absolute;left:${1290 + k * 12}px;top:560px;opacity:0;filter:blur(2px)" width="60" height="160"><path d="M30 158 C 10 120, 50 100, 26 70 S 40 26, 24 2" fill="none" stroke="#C9CCD2" stroke-width="${5 - k}" stroke-linecap="round"/></svg>`; }).join('');
  const chair = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" fill="#07090D"><rect x="-40" y="-170" width="80" height="120" rx="8"/><rect x="-48" y="-56" width="96" height="16"/><rect x="-44" y="-40" width="10" height="70"/><rect x="34" y="-40" width="10" height="70"/></g>`;
  return `<div style="position:absolute;inset:0;background:radial-gradient(ellipse 50% 70% at 62% 30%, #3A3B3E 0%, #1C1D20 45%, #08090B 85%)"></div>
    ${svg(`<rect x="760" y="120" width="420" height="260" fill="#2A2C30" stroke="#121316" stroke-width="10"/><path d="M800 180 L1140 180 M800 230 L1100 230 M800 280 L1120 280 M820 320 L1000 330" stroke="#3E4146" stroke-width="6"/>
      ${chair(900, 700, 1)}${chair(1120, 690, 0.95)}${chair(1340, 690, 0.95)}${chair(1560, 700, 1)}
      <path d="M760 700 L1720 700 L1860 900 L620 900 Z" fill="#3A2A1C"/><path d="M620 900 L1860 900 L1860 926 L620 926 Z" fill="#22180F"/>
      ${chair(760, 1080, 1.4)}${chair(1180, 1090, 1.45)}${chair(1620, 1080, 1.4)}
      ${files ? `<path d="M900 760 L1060 750 L1070 800 L905 812 Z" fill="#D9B77A"/><path d="M1100 770 L1230 760 L1240 806 L1108 816 Z" fill="#E8DFC8"/><path d="M1460 770 L1580 768 L1582 806 L1458 808 Z" fill="#D9B77A"/>` : ''}
      <ellipse cx="1310" cy="738" rx="30" ry="10" fill="#6E6A62"/>`)}
    <div id="${id}-bulb" style="position:absolute;left:1240px;top:0;width:4px;height:300px;background:#050505;transform-origin:50% 0"><div style="position:absolute;left:-60px;top:270px;width:124px;height:50px;border-radius:60px 60px 6px 6px;background:#2B3A2F"></div><div style="position:absolute;left:-560px;top:310px;width:1124px;height:640px;background:radial-gradient(ellipse 45% 70% at 50% 0%, rgba(255,226,170,.42), rgba(255,226,170,0) 70%)"></div></div>
    ${smoke}`;
}

// --- 7. the tribunal hall (Old State House), daylight -----------------------------------------------------------
export function tribunalHall(p, t0, t1, { seed = 7, crowd = true } = {}) {
  const R = mul(seed * 41), id = p.id_('th');
  const fans = [560, 1360].map((x, k) => { p.tl.push(`tl.fromTo("#${id}-fan${k}", {rotation:0}, {rotation:${Math.round((t1 - t0 + 1) * 260)}, duration:${r3(t1 - t0 + 1)}, ease:"none", svgOrigin:"0 0"}, ${r3(t0)});`);
    return `<g transform="translate(${x} 110) scale(1 .25)"><g id="${id}-fan${k}">${[0, 120, 240].map((d) => `<path transform="rotate(${d})" d="M20 -10 L150 -16 Q 160 0 150 16 L20 10 Z" fill="#3B3226"/>`).join('')}</g></g><rect x="${x - 3}" y="0" width="6" height="110" fill="#3B3226"/>`; }).join('');
  const heads = crowd ? Array.from({ length: 3 }, (_, row) => Array.from({ length: 16 }, (_, i) => { const x = 40 + i * 122 + (row % 2) * 60 + (R() - 0.5) * 20, y = 930 + row * 60, s = 1 + row * 0.15;
    return `<g transform="translate(${r3(x)} ${r3(y)}) scale(${r3(s)})" fill="#1A140E"><circle cx="0" cy="-40" r="26"/><path d="M-50 40 Q -50 -10 0 -12 Q 50 -10 50 40 Z"/></g>`; }).join('')).join('') : '';
  return `<div style="position:absolute;inset:0;background:linear-gradient(180deg,#E9DCC0 0%,#D8C7A2 60%,#B89F74 60.2%,#8E7550 100%)"></div>
    ${svg(`${[120, 520, 1320, 1720].map((x) => `<path d="M${x} 560 L${x} 260 Q ${x + 80} 170 ${x + 160} 260 L${x + 160} 560 Z" fill="#F7F1E2" stroke="#9C8460" stroke-width="10"/><path d="M${x + 80} 190 L${x + 80} 560 M${x} 380 L${x + 160} 380" stroke="#9C8460" stroke-width="6"/>`).join('')}
      ${fans}
      <path d="M460 520 L1460 520 L1500 690 L420 690 Z" fill="#5E3E24"/><rect x="420" y="690" width="1080" height="70" fill="#3E2816"/><rect x="420" y="700" width="1080" height="24" fill="#A4241B"/><rect x="420" y="724" width="1080" height="12" fill="#C8962F"/><rect x="420" y="736" width="1080" height="12" fill="#2E6B3A"/>
      ${[600, 780, 960, 1140, 1320].map((x) => `<path d="M${x} 600 L${x} 540 M${x - 6} 540 L${x + 6} 540" stroke="#1A140E" stroke-width="5"/><rect x="${x - 70}" y="440" width="140" height="80" rx="40" fill="#2A1E14" opacity=".9"/><rect x="${x - 50}" y="470" width="100" height="60" fill="#2A1E14"/>`).join('')}
      <path d="M120 640 L360 640 L360 820 L120 820 Z" fill="none" stroke="#3E2816" stroke-width="14"/><path d="M120 700 L360 700 M180 640 L180 820 M240 640 L240 820 M300 640 L300 820" stroke="#3E2816" stroke-width="8"/>
      ${heads}`)}
    ${[200, 600, 1400, 1800].map((x, k) => `<div style="position:absolute;left:${x - 60}px;top:300px;width:280px;height:700px;background:linear-gradient(180deg, rgba(255,250,230,.35), rgba(255,250,230,0));transform:skewX(-14deg)"></div>`).join('')}`;
}

// --- 8. the prison wall at night: searchlight, the gate ajar ----------------------------------------------------
export function prisonWall(p, t0, t1, { seed = 8 } = {}) {
  const R = mul(seed * 7), id = p.id_('pw');
  loopTo(p, `#${id}-sl`, { rotation: -26 }, { rotation: 18 }, 3.2, t0, t1);
  return `${nightSky(id, { moon: [1700, 130] })}${svg(`${stars(R, 50)}
    <rect x="0" y="380" width="1920" height="380" fill="#262B33"/>${Array.from({ length: 40 }, (_, i) => `<path d="M${i * 50} 380 l25 -26 l25 26" stroke="#0A0D12" stroke-width="4" fill="none"/>`).join('')}
    <path d="M0 360 L1920 360" stroke="#0A0D12" stroke-width="5"/>
    <rect x="1440" y="140" width="120" height="260" fill="#1A1F27"/><path d="M1410 140 L1590 140 L1500 80 Z" fill="#0A0D12"/><rect x="1460" y="170" width="80" height="50" fill="#F2C46D" opacity=".85"/>
    <rect x="1080" y="470" width="260" height="290" fill="#0A0D12"/><path d="M1210 470 L1340 470 L1300 760 L1210 760 Z" fill="#3A4150"/>
    ${Array.from({ length: 6 }, (_, i) => `<rect x="${1226 + i * 18}" y="480" width="6" height="270" fill="#0A0D12"/>`).join('')}
    <path d="M0 760 L1920 760 L1920 1080 L0 1080 Z" fill="#12161C"/><path d="M1080 760 L1340 760 L1520 1080 L860 1080 Z" fill="#1C222B"/>`)}
    <div id="${id}-sl" style="position:absolute;left:1500px;top:190px;width:1000px;height:300px;transform-origin:0% 50%;background:linear-gradient(90deg, rgba(255,250,220,.55), rgba(255,250,220,0));clip-path:polygon(0 45%, 100% 0, 100% 100%, 0 55%);transform:rotate(160deg)"></div>`;
}

// --- 9. the range at dawn: one stake, a man holding a tape recorder (faceless) -----------------------------------
export function rangeDawn(p, t0, t1, { seed = 9, recorderAt = null } = {}) {
  const id = p.id_('rd');
  loopTo(p, `#${id}-rec`, { opacity: 1 }, { opacity: 0.15 }, 0.5, t0, t1, 'none');
  if (recorderAt != null) p.tl.push(`tl.fromTo("#${id}-man", {y:160, opacity:0, rotation:-4}, {y:0, opacity:1, rotation:0, duration:${SP.default}, ease:"sp-default"}, ${r3(recorderAt)});`);
  ['l', 'r'].forEach((k) => p.tl.push(`tl.fromTo("#${id}-reel${k}", {rotation:0}, {rotation:${Math.round((t1 - t0 + 1) * 140)}, duration:${r3(t1 - t0 + 1)}, ease:"none", svgOrigin:"0 0"}, ${r3(t0)});`));
  loopTo(p, `#${id}-mist`, { x: -40 }, { x: 40 }, 6, t0, t1);
  return `<div style="position:absolute;inset:0;background:linear-gradient(180deg,#5B6068 0%,#A8A49A 48%,#D8CDB4 60%,#6A6658 61%,#3A3830 100%)"></div>
    <div style="position:absolute;left:760px;top:520px;width:400px;height:200px;border-radius:50%;background:radial-gradient(circle,#F7EBD0 0 20%,rgba(247,235,208,.4) 32%,rgba(247,235,208,0) 65%)"></div>
    <div id="${id}-mist" style="position:absolute;left:-100px;top:560px;width:2120px;height:140px;background:linear-gradient(180deg, rgba(220,214,200,0), rgba(220,214,200,.55), rgba(220,214,200,0))"></div>
    <div style="position:absolute;left:840px;top:300px;filter:brightness(.9)">${stakeSilhouette(220, 0)}</div>
    <div style="position:absolute;left:1150px;top:930px;width:660px;height:60px;border-radius:50%;background:radial-gradient(ellipse, rgba(0,0,0,.55), rgba(0,0,0,0) 70%)"></div>
    <div id="${id}-man" style="position:absolute;left:1160px;top:520px;width:640px;height:430px">${recorder1982(id, 640)}
      <div id="${id}-rec" style="position:absolute;left:566px;top:118px;width:18px;height:18px;border-radius:50%;background:#FF3B2E;box-shadow:0 0 16px #FF3B2E"></div></div></div>`;
}

// --- 10. Tema Port at night: gantry cranes, floodlights, new jeeps behind a fence --------------------------------
export function portYard(p, t0, t1, { seed = 10 } = {}) {
  const R = mul(seed * 19), id = p.id_('py');
  loopTo(p, `#${id}-fl`, { opacity: 0.8 }, { opacity: 1 }, 1.3, t0, t1);
  const crane = (x, h) => `<g fill="#0A0D12"><rect x="${x}" y="${640 - h}" width="22" height="${h}"/><rect x="${x + 180}" y="${640 - h}" width="22" height="${h}"/><rect x="${x - 120}" y="${640 - h}" width="520" height="26"/><path d="M${x} ${640 - h + 26} L${x + 200} ${640 - h * 0.4}" stroke="#0A0D12" stroke-width="8"/><rect x="${x + 260}" y="${640 - h + 26}" width="6" height="${h * 0.5}"/></g>`;
  const jeeps = [0, 1, 2, 3].map((k) => `<img src="${p.asset(`${MED}/cut/jeep-bw-r.png`)}" style="position:absolute;left:${820 + k * 230}px;top:${700 + k * 6}px;width:300px;filter:brightness(.75) contrast(1.1)">`).join('');
  return `${nightSky(id, { top: '#0A0F18', mid: '#1A2333', low: '#2E3A4E', moon: [300, 120] })}${svg(`${stars(R, 30)}<path d="M0 600 L1920 600 L1920 660 L0 660 Z" fill="#141B26"/>
    ${crane(980, 420)}${crane(1480, 380)}<rect x="0" y="640" width="1920" height="440" fill="#151A22"/>
    ${Array.from({ length: 6 }, (_, i) => `<rect x="${200 + i * 140}" y="560" width="120" height="80" fill="${['#3A2E2A', '#2A3440', '#3A3A2A'][i % 3]}"/>`).join('')}`)}
    <div id="${id}-fl" style="position:absolute;left:700px;top:560px;width:1300px;height:520px;background:radial-gradient(ellipse 60% 70% at 50% 0%, rgba(255,240,200,.35), rgba(255,240,200,0) 70%)"></div>
    ${jeeps}
    ${svg(`${Array.from({ length: 60 }, (_, i) => `<path d="M${i * 34} 760 L${i * 34 + 34} 900 M${i * 34 + 34} 760 L${i * 34} 900" stroke="#9AA3AE" stroke-width="2.5" opacity=".7"/>`).join('')}<path d="M0 760 L1920 760 M0 900 L1920 900" stroke="#0A0D12" stroke-width="8"/>${Array.from({ length: 13 }, (_, i) => `<rect x="${i * 160}" y="740" width="12" height="180" fill="#0A0D12"/>`).join('')}`)}`;
}

// --- 11. a gate in the rain, an open padlock hanging on its chain -----------------------------------------------
export function rainyGate(p, t0, t1, { seed = 11 } = {}) {
  const id = p.id_('rg');
  loopTo(p, `#${id}-lk`, { rotation: -6 }, { rotation: 6 }, 1.8, t0, t1);
  return `${nightSky(id, { moon: [260, 130] })}${svg(`<rect x="0" y="700" width="1920" height="380" fill="#10151D"/>
    <rect x="980" y="160" width="60" height="760" fill="#1A1F27"/><rect x="1780" y="160" width="60" height="760" fill="#1A1F27"/>
    ${Array.from({ length: 20 }, (_, i) => `<rect x="${1060 + i * 36}" y="220" width="10" height="680" fill="#06080C"/><path d="M${1065 + i * 36} 220 l-10 -24 l10 -14 l10 14 z" fill="#06080C"/>`).join('')}
    <rect x="1040" y="300" width="740" height="14" fill="#06080C"/><rect x="1040" y="820" width="740" height="14" fill="#06080C"/>
    <path d="M1360 420 C 1380 470, 1420 470, 1440 420" stroke="#8A8F98" stroke-width="10" fill="none"/>`)}
    <div id="${id}-lk" style="position:absolute;left:1330px;top:430px;width:180px;transform-origin:50% 0"><svg viewBox="0 0 400 400" width="180"><path d="M140 200 L140 120 C 140 60, 250 60, 250 120 L250 140" stroke="#9A9EA6" stroke-width="26" fill="none" stroke-linecap="round"/><rect x="90" y="190" width="220" height="170" rx="22" fill="#C8962F" stroke="#1A1612" stroke-width="7"/><circle cx="200" cy="260" r="16" fill="#1A1612"/><rect x="193" y="262" width="14" height="44" rx="5" fill="#1A1612"/></svg></div>
    <div style="position:absolute;left:1180px;top:0;width:500px;height:900px;background:radial-gradient(ellipse 40% 60% at 50% 0%, rgba(255,226,160,.28), rgba(255,226,160,0) 70%)"></div>
    ${rainBox(p, t0, t1, seed, 110, 0.5)}`;
}

// a dark strip of crowd heads (for "crowds pressing at the gates")
export const crowdStrip = (seed = 1, { y = 900, col = '#16120E' } = {}) => { const R = mul(seed);
  return svg(Array.from({ length: 2 }, (_, row) => Array.from({ length: 22 }, (_, i) => { const x = i * 92 + (row ? 46 : 0) + (R() - 0.5) * 20, yy = y + row * 70, s = 1 + row * 0.2;
    return `<g transform="translate(${r3(x)} ${r3(yy)}) scale(${r3(s)})" fill="${col}"><circle cx="0" cy="-40" r="24"/><path d="M-48 60 Q -48 -10 0 -14 Q 48 -10 48 60 Z"/></g>`; }).join('')).join(''));
};

// gentle camera beats on a backdrop only (cards stay put, so nothing can be pushed off-frame): a spring push-in and
// drift every ~3.5 s, alternating direction — the picture keeps moving while the voice carries a long sentence.
export function beats(p, html, t0, t1, { every = 3.6, seed = 1, max = 1.07 } = {}) {
  const id = p.id_('bt'), R = mul(seed * 101);
  let k = 0;
  for (let t = t0 + every; t < t1 - 1.0; t += every, k++) {
    const sc = k % 2 ? 1.0 + (max - 1) * 0.4 : max, x = r3((R() - 0.5) * 60), y = r3((R() - 0.5) * 30);
    p.tl.push(`tl.to("#${id}", {scale:${r3(sc)}, x:${x}, y:${y}, duration:2.6, ease:"sp-default", immediateRender:false}, ${r3(t)});`); p.ev(t);
  }
  return `<div id="${id}" class="wrap" style="transform-origin:62% 50%">${html}</div>`;
}

// a 1982 portable cassette recorder (the kind carried to the range): handle, piano keys, speaker grille, cassette
// window with two turning reels, REC light. Reel groups carry ids <id>-reell / <id>-reelr for the turning tween.
export const recorder1982 = (id, w = 640) => {
  const reel = (cx, k) => `<g transform="translate(${cx} 228)"><g id="${id}-reel${k}"><circle r="34" fill="#E9E6DE"/>${[0, 60, 120, 180, 240, 300].map((d) => `<rect x="-4" y="-34" width="8" height="12" fill="#2A2A2A" transform="rotate(${d})"/>`).join('')}<circle r="12" fill="#2A2A2A"/></g></g>`;
  return `<svg viewBox="0 0 640 430" width="${w}" style="display:block;overflow:visible;filter:drop-shadow(0 18px 18px rgba(0,0,0,.5))">
    <path d="M150 70 L150 22 Q150 6 166 6 L474 6 Q490 6 490 22 L490 70" stroke="#1E1E20" stroke-width="18" fill="none" stroke-linejoin="round"/>
    ${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="${56 + i * 56}" y="${i === 0 ? 48 : 44}" width="46" height="40" rx="4" fill="${i === 0 ? '#9C2A22' : '#C9CCD1'}" stroke="#1A1A1C" stroke-width="3"/>`).join('')}
    <rect x="20" y="78" width="600" height="330" rx="26" fill="#2C2C30" stroke="#121214" stroke-width="6"/>
    <rect x="20" y="78" width="600" height="46" rx="20" fill="#B7BAC0"/><rect x="20" y="104" width="600" height="20" fill="#B7BAC0"/>
    <text x="40" y="110" font-family="IBM Plex Mono, monospace" font-weight="700" font-size="20" fill="#2C2C30" letter-spacing="3">CASSETTE · RECORDER</text>
    <rect x="46" y="150" width="210" height="220" rx="14" fill="#1A1A1D"/>
    ${Array.from({ length: 9 }, (_, r) => Array.from({ length: 8 }, (_, c) => `<circle cx="${66 + c * 25}" cy="${170 + r * 23}" r="6" fill="#0C0C0E"/>`).join('')).join('')}
    <rect x="290" y="150" width="300" height="160" rx="10" fill="#141416" stroke="#8E9198" stroke-width="5"/>
    <rect x="306" y="166" width="268" height="124" rx="8" fill="#D8D1BE"/><rect x="306" y="166" width="268" height="30" fill="#A4241B"/>
    <rect x="336" y="200" width="208" height="58" rx="26" fill="#1E1E20"/>${reel(370, 'l')}${reel(510, 'r')}
    <rect x="290" y="330" width="140" height="40" rx="6" fill="#1A1A1D"/><rect x="300" y="340" width="${Math.round(120 * 0.62)}" height="20" fill="#D9A23A"/>
    <circle cx="530" cy="350" r="22" fill="#B7BAC0" stroke="#121214" stroke-width="4"/><path d="M530 332 L530 350" stroke="#121214" stroke-width="4"/>
    <circle cx="600" cy="100" r="9" fill="#5A5A5E"/></svg>`;
};
