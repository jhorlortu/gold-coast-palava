// Edition 8 kit — "The Dam That Made a Lake". Drawn props and small scene machines, all on the Ed3 paper look:
// cut-out objects with ink outlines and hard shadows on newsprint, never dark custom backdrops (client, Ed8).
import fs from 'node:fs';
import { SP } from '/home/user/gcp/build/lib.mjs';
import { fx, r3, SFX1, card, mono, H } from '/home/user/gcp/ed5/build/ed5.mjs';
import * as M from '/home/user/gcp/ed5/build/maps.mjs';
import { mul, loop } from '/home/user/gcp/ed6/build/kit6.mjs';
export const SFX8 = '/home/user/gcp/ed8/media/sfx';
export const fx8 = (p, f, at, db = -16, len) => fx(p, `${SFX8}/${f}`, at, db, len);
export const INK = '#1A1612', RED = '#A4241B', GOLD = '#C8962F', CREAM = '#FCF5E8', WATER = '#5E8FA8', WATER2 = '#86AFC2';
export const REAL8 = '/home/user/gcp/ed8/media/real';
export const have = (f) => fs.existsSync(f);
export const PLACEF = (k) => `${REAL8}/places/${k}.jpg`;
export const PERSONF = (k) => `${REAL8}/people/${k}.jpg`;

// spring pop for an absolutely placed element (enter on a spring, optional swish out)
export const pop = (p, html, at, { x, y, w, rot = 0, snd = SFX1 + '/pop-2.wav', db = -16, preset = 'default', z = 20, out, from = 0.4 } = {}) => {
  const id = p.id_('pp');
  p.tl.push(`tl.set("#${id}", {visibility:"hidden"}, 0); tl.set("#${id}", {visibility:"visible"}, ${r3(at)});`);
  p.tl.push(`tl.fromTo("#${id}", {scale:${from}, y:40, rotation:${rot + 8}}, {scale:1, y:0, rotation:${rot}, duration:${SP[preset]}, ease:"sp-${preset}"}, ${r3(at)});`);
  if (out != null) { p.tl.push(`tl.to("#${id}", {y:-1300, rotation:${rot - 10}, duration:${SP.snappy}, ease:"sp-snappy", immediateRender:false}, ${r3(out)});`); p.ev(out); p.sound('whoosh-1.mp3', out, -22); }
  if (snd) fx(p, snd, at, db);
  p.ev(at);
  return `<div id="${id}" style="position:absolute;left:${x}px;top:${y}px;${w ? `width:${w}px;` : ''}z-index:${z};transform-origin:50% 80%">${html}</div>`;
};
// slow camera push on a wrapper (a move, not an enter)
export const push = (p, id, t0, t1, { from = 1.0, to = 1.08, x = 0, y = 0 } = {}) => p.tl.push(`tl.fromTo("#${id}", {scale:${from}, x:0, y:0}, {scale:${to}, x:${x}, y:${y}, duration:${r3(Math.max(0.5, t1 - t0))}, ease:"sine.inOut"}, ${r3(t0)});`);
// a marker-pen underline that draws under a phrase
export const mk = (p, html, at, col = RED) => { const id = p.id_('mk');
  p.tl.push(`tl.fromTo("#${id}", {scaleX:0}, {scaleX:1, duration:0.45, ease:"power2.out"}, ${r3(at)});`); p.ev(at); fx8(p, 'marker.wav', at, -22);
  return `<span style="position:relative;display:inline-block">${html}<span id="${id}" style="position:absolute;left:-4px;right:-4px;bottom:2px;height:10px;background:${col};opacity:.75;transform-origin:0 50%;transform:scaleX(0);z-index:-1"></span></span>`; };
// a yellow note in Kofi's hand (pidgin asides)
export const note = (p, at, text, { x, y, w = 460, size = 62, rot = 4 } = {}) => { const id = p.id_('yn');
  p.grow(id, at, { rot, from: 0.4, preset: 'default', dy: -80 }); fx(p, SFX1 + '/paper-slap.wav', at + 0.15, -12);
  return `<div id="${id}" style="position:absolute;left:${x}px;top:${y}px;width:${w}px;padding:36px 26px;background:linear-gradient(180deg,#F8E36A,#F2D643);box-shadow:0 20px 30px -10px rgba(0,0,0,.45);text-align:center;transform:rotate(${rot}deg);z-index:50"><div class="hand" style="font-size:${size}px;line-height:1.02;color:#1A1612">${text}</div></div>`; };

// ---- props (SVG, ink outlines) ----------------------------------------------------------------------------
export const lantern = (w = 220, { lit = false, id } = {}) => `<svg viewBox="0 0 220 320" width="${w}" style="display:block;overflow:visible">
  <path d="M70 40 Q110 -10 150 40" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>
  <rect x="50" y="40" width="120" height="34" rx="8" fill="#2F6B4F" stroke="${INK}" stroke-width="6"/>
  <rect x="62" y="74" width="96" height="170" rx="10" fill="${lit ? '#FFF2B8' : '#E9E1C8'}" stroke="${INK}" stroke-width="6"/>
  ${id ? `<rect id="${id}" x="62" y="74" width="96" height="170" rx="10" fill="#FFD86B" opacity="0"/>` : ''}
  <path d="M84 90 V228 M110 90 V228 M136 90 V228" stroke="${INK}" stroke-width="3" opacity=".35"/>
  <rect x="44" y="244" width="132" height="50" rx="10" fill="#2F6B4F" stroke="${INK}" stroke-width="6"/>
  <circle cx="110" cy="270" r="9" fill="${RED}" stroke="${INK}" stroke-width="3"/></svg>`;
export const bulb = (w = 150, { id } = {}) => `<svg viewBox="0 0 150 230" width="${w}" style="display:block;overflow:visible">
  ${id ? `<circle id="${id}" cx="75" cy="78" r="120" fill="url(#bulbglow)" opacity="0"/><defs><radialGradient id="bulbglow"><stop offset="0" stop-color="#FFE38A" stop-opacity=".95"/><stop offset="1" stop-color="#FFE38A" stop-opacity="0"/></radialGradient></defs>` : ''}
  <path d="M75 8 C 30 8 10 44 14 78 C 18 110 46 124 50 150 L 100 150 C 104 124 132 110 136 78 C 140 44 120 8 75 8 Z" fill="#F7F2E4" stroke="${INK}" stroke-width="6"/>
  <path d="M58 150 L 62 96 L 75 112 L 88 96 L 92 150" fill="none" stroke="${INK}" stroke-width="4"/>
  <rect x="48" y="150" width="54" height="16" fill="#B9B3A3" stroke="${INK}" stroke-width="5"/><rect x="50" y="166" width="50" height="14" fill="#9C968A" stroke="${INK}" stroke-width="5"/>
  <rect x="52" y="180" width="46" height="14" fill="#B9B3A3" stroke="${INK}" stroke-width="5"/><path d="M60 194 L 75 212 L 90 194 Z" fill="${INK}"/></svg>`;
export const pot = (w = 300, { chip = true } = {}) => `<svg viewBox="0 0 300 300" width="${w}" style="display:block;overflow:visible">
  <ellipse cx="150" cy="288" rx="104" ry="12" fill="rgba(26,22,18,.25)"/>
  <path d="M96 62 C 40 90 20 160 44 214 C 66 262 110 282 150 282 C 190 282 234 262 256 214 C 280 160 260 90 204 62 Z" fill="#A85A32" stroke="${INK}" stroke-width="7"/>
  <path d="M70 130 Q150 150 230 130" fill="none" stroke="#7A3B1E" stroke-width="6"/><path d="M62 160 Q150 182 238 160" fill="none" stroke="#7A3B1E" stroke-width="4" stroke-dasharray="10 10"/>
  <path d="M84 40 Q150 30 216 40 L 206 64 Q150 56 94 64 Z" fill="#B96A40" stroke="${INK}" stroke-width="7"/>
  ${chip ? `<path d="M176 34 L 188 50 L 200 38 L 210 40 L 206 52 L 182 56 Z" fill="#F3EBD7" stroke="${INK}" stroke-width="4"/>` : ''}
  <path d="M60 196 Q 66 230 98 252" fill="none" stroke="#C98A60" stroke-width="7" stroke-linecap="round" opacity=".7"/></svg>`;
export const roll = (w = 420) => `<svg viewBox="0 0 420 120" width="${w}" style="display:block;overflow:visible">
  <rect x="20" y="22" width="380" height="76" rx="38" fill="#DCE6EE" stroke="${INK}" stroke-width="6"/>
  <ellipse cx="400" cy="60" rx="16" ry="38" fill="#C6D3DE" stroke="${INK}" stroke-width="6"/><ellipse cx="400" cy="60" rx="6" ry="16" fill="none" stroke="${INK}" stroke-width="3"/>
  <path d="M60 22 L60 98 M300 22 L300 98" stroke="#8A6A40" stroke-width="7"/><path d="M300 98 Q 312 118 330 112 M300 98 Q 290 118 274 114" stroke="#8A6A40" stroke-width="5" fill="none"/>
  <path d="M90 40 H 250 M90 56 H 220 M90 72 H 260" stroke="#2350A0" stroke-width="3" opacity=".5"/></svg>`;
// the dam cross-section blueprint that draws itself (engineering drawing on blue-white paper)
export const damDrawing = (p, at, { w = 1100, dur = 3.2, id = p.id_('dd'), labels = true } = {}) => {
  const L = (d, k, sw = 5) => `<path class="${id}-l" d="${d}" fill="none" stroke="#1D3E78" stroke-width="${sw}" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" style="--k:${k}"/>`;
  p.tl.push(`tl.fromTo("#${id} .${id}-l", {strokeDashoffset:1}, {strokeDashoffset:0, duration:${r3(dur * 0.45)}, ease:"power1.inOut", stagger:${r3(dur * 0.55 / 9)}}, ${r3(at)});`); p.ev(at); p.ev(at + dur * 0.5);
  fx8(p, 'pencil-line.wav', at, -14, dur); fx8(p, 'ruler.wav', at + 0.2, -18);
  const lab = (x, y, t, k) => labels ? `<text class="${id}-t" x="${x}" y="${y}" font-family="IBM Plex Mono, monospace" font-size="20" letter-spacing="3" fill="#1D3E78" opacity="0">${t}</text>` : '';
  if (labels) p.tl.push(`tl.fromTo("#${id} .${id}-t", {opacity:0}, {opacity:1, duration:0.2, ease:"none", stagger:0.25}, ${r3(at + dur * 0.7)});`);
  return `<svg id="${id}" viewBox="0 0 1100 520" width="${w}" style="display:block;overflow:visible;background:#F1F5F8;border:5px solid ${INK};box-shadow:12px 14px 0 ${INK}">
    ${Array.from({ length: 22 }, (_, i) => `<path d="M${i * 50} 0 V520" stroke="#C9D6E2" stroke-width="1"/>`).join('')}${Array.from({ length: 11 }, (_, i) => `<path d="M0 ${i * 50} H1100" stroke="#C9D6E2" stroke-width="1"/>`).join('')}
    ${L('M60 440 H 1040', 0, 4)}${L('M300 440 L 520 120 L 600 120 L 840 440', 1)}${L('M520 120 L 600 120 L 560 440', 2, 3)}
    ${L('M80 230 H 505', 3, 3)}${L('M100 250 Q 140 240 180 250 T 260 250 T 340 250 T 420 250', 4, 3)}${L('M860 420 H 1020', 5, 3)}
    ${L('M640 300 L 760 300 L 790 360', 6, 4)}${L('M300 470 H 840 M300 460 V 480 M840 460 V 480', 7, 2)}${L('M1000 120 V 440 M990 120 H 1010 M990 440 H 1010', 8, 2)}
    ${lab(110, 210, 'RESERVOIR', 0)}${lab(470, 100, 'CREST', 1)}${lab(520, 500, 'ROCK-FILL · c. 660 m', 2)}${lab(870, 405, 'TAILRACE', 3)}${lab(650, 290, 'PENSTOCK', 4)}${lab(1010, 290, '> 100 m', 5)}
    <text x="40" y="40" font-family="IBM Plex Mono, monospace" font-size="18" letter-spacing="4" fill="#1D3E78">AKOSOMBO GORGE · SECTION A–A</text></svg>`;
};
// the spillway drawing for the Editor's Note: a wall with a notch; water rises and lets go through the notch
export const spillDrawing = (p, t0, { w = 1100, riseAt, letAt, id = p.id_('sd') } = {}) => {
  p.tl.push(`tl.fromTo("#${id}-w", {attr:{y:330}}, {attr:{y:150}, duration:${r3(Math.max(0.8, letAt - riseAt))}, ease:"sine.in"}, ${r3(riseAt)});`);
  p.tl.push(`tl.fromTo("#${id}-f", {scaleY:0}, {scaleY:1, duration:${SP.default}, ease:"sp-default"}, ${r3(letAt)});`);
  p.tl.push(`tl.fromTo("#${id}-f path", {strokeDashoffset:0}, {strokeDashoffset:-120, duration:0.8, ease:"none", repeat:12}, ${r3(letAt)});`);
  p.ev(riseAt); p.ev(letAt); fx8(p, 'sluice.wav', letAt, -14); fx8(p, 'water-roar.wav', letAt + 0.3, -22, 5);
  return `<svg viewBox="0 0 1100 460" width="${w}" style="display:block;overflow:visible;background:#F1F5F8;border:5px solid ${INK};box-shadow:12px 14px 0 ${INK}">
    ${Array.from({ length: 22 }, (_, i) => `<path d="M${i * 50} 0 V460" stroke="#C9D6E2" stroke-width="1"/>`).join('')}
    <clipPath id="${id}-c"><path d="M20 400 L 20 60 L 470 60 L 470 400 Z"/></clipPath>
    <rect id="${id}-w" x="20" y="330" width="450" height="300" fill="${WATER2}" clip-path="url(#${id}-c)"/>
    <path d="M470 400 L 470 150 L 520 150 L 540 120 L 600 120 L 620 150 L 660 150 L 760 400 Z" fill="#D9D2C2" stroke="${INK}" stroke-width="6"/>
    <path d="M540 150 L 600 150" stroke="${RED}" stroke-width="6"/>
    <g id="${id}-f" style="transform-origin:570px 150px"><path d="M560 150 C 600 200 680 260 700 400" fill="none" stroke="${WATER}" stroke-width="22" stroke-dasharray="40 20"/><path d="M580 150 C 630 210 720 280 760 400" fill="none" stroke="${WATER2}" stroke-width="14" stroke-dasharray="30 30"/></g>
    <path d="M20 400 H 1080" stroke="${INK}" stroke-width="6"/>
    <text x="510" y="100" font-family="IBM Plex Mono, monospace" font-size="20" letter-spacing="3" fill="${RED}">SPILLWAY</text>
    <text x="40" y="40" font-family="IBM Plex Mono, monospace" font-size="18" letter-spacing="4" fill="#1D3E78">TECHNICAL DRAWING · FORM 3 · DAM WITH SPILLWAY</text></svg>`;
};
// turbines: n spinning wheels in a row
export const turbines = (p, at, t1, { n = 6, size = 150, gap = 30, id = p.id_('tb') } = {}) => {
  const wheels = Array.from({ length: n }, (_, i) => { const wid = `${id}-${i}`;
    p.tl.push(`tl.fromTo("#${wid}", {scale:0, rotation:-90}, {scale:1, rotation:0, duration:${SP.snappy}, ease:"sp-snappy"}, ${r3(at + i * 0.14)});`);
    p.tl.push(`tl.fromTo("#${wid} .rot", {rotation:0}, {rotation:${Math.round((t1 - at) * 220)}, duration:${r3(Math.max(1, t1 - at))}, ease:"none", svgOrigin:"75 75"}, ${r3(at + i * 0.14)});`);
    fx(p, SFX1 + '/pop-1.wav', at + i * 0.14, -20);
    return `<div id="${wid}" style="width:${size}px;height:${size}px"><svg viewBox="0 0 150 150" width="${size}" style="display:block;overflow:visible"><circle cx="75" cy="75" r="68" fill="${CREAM}" stroke="${INK}" stroke-width="7"/>
      <g class="rot">${Array.from({ length: 8 }, (_, k) => `<path d="M75 75 Q ${75 + 30 * Math.cos(k * Math.PI / 4 + 0.6)} ${75 + 30 * Math.sin(k * Math.PI / 4 + 0.6)} ${r3(75 + 58 * Math.cos(k * Math.PI / 4))} ${r3(75 + 58 * Math.sin(k * Math.PI / 4))}" stroke="${k % 2 ? GOLD : '#2350A0'}" stroke-width="10" fill="none" stroke-linecap="round"/>`).join('')}</g>
      <circle cx="75" cy="75" r="14" fill="${RED}" stroke="${INK}" stroke-width="5"/></svg></div>`; }).join('');
  p.ev(at); fx8(p, 'hum.wav', at + 0.3, -22, Math.min(6, t1 - at));
  return `<div style="display:flex;gap:${gap}px">${wheels}</div>`;
};
// a grid of n house squares; from `goneAt` they sink under water one by one (seeded order)
export const villages = (p, n, at, { x, y, cols = 37, cell = 30, goneAt = null, goneDur = 3, seed = 5, col = '#B98A55' } = {}) => {
  const id = p.id_('vg'), R = mul(seed), order = Array.from({ length: n }, (_, i) => i).sort(() => R() - 0.5);
  p.tl.push(`tl.fromTo("#${id} i", {scale:0}, {scale:1, duration:0.25, ease:"back.out(2)", stagger:{each:${r3(1.6 / n)}, from:"random"}}, ${r3(at)});`); p.ev(at);
  fx(p, SFX1 + '/pop-1.wav', at, -20); fx(p, SFX1 + '/pop-2.wav', at + 0.6, -20); fx(p, SFX1 + '/pop-3.wav', at + 1.2, -20);
  if (goneAt != null) { p.tl.push(`tl.to(${JSON.stringify(order.map((i) => `#${id}-${i}`).join(','))}, {backgroundColor:"${WATER}", borderColor:"${WATER}", scale:0.55, duration:0.3, ease:"power1.in", stagger:${r3(goneDur / n)}, immediateRender:false}, ${r3(goneAt)});`); p.ev(goneAt); p.ev(goneAt + goneDur); fx8(p, 'bubbles.wav', goneAt, -18, goneDur + 0.5); }
  return `<div id="${id}" style="position:absolute;left:${x}px;top:${y}px;display:grid;grid-template-columns:repeat(${cols},${cell}px);gap:${Math.round(cell * 0.22)}px">${Array.from({ length: n }, (_, i) => `<i id="${id}-${i}" style="display:block;width:${cell}px;height:${cell}px;background:${col};border:3px solid ${INK};clip-path:polygon(50% 0,100% 38%,100% 100%,0 100%,0 38%)"></i>`).join('')}</div>`;
};
// a little house (core house) that grows one room at a time
export const coreHouse = (p, at, step, rooms = 4, { w = 620 } = {}) => {
  const id = p.id_('ch');
  const rm = Array.from({ length: rooms }, (_, i) => { const rid = `${id}-${i}`; const t = at + i * step;
    p.tl.push(`tl.fromTo("#${rid}", {scaleY:0}, {scaleY:1, duration:${SP.default}, ease:"sp-default"}, ${r3(t)});`); p.ev(t); fx8(p, 'set-down.wav', t, -14);
    return `<g id="${rid}" style="transform-origin:${60 + i * 130}px 330px"><rect x="${10 + i * 130}" y="150" width="130" height="180" fill="${i ? '#E7D2A8' : '#D8C092'}" stroke="${INK}" stroke-width="6"/><rect x="${45 + i * 130}" y="${i ? 200 : 240}" width="${i ? 56 : 50}" height="${i ? 50 : 90}" fill="${i ? WATER2 : '#6B4426'}" stroke="${INK}" stroke-width="5"/><path d="M${4 + i * 130} 150 L ${75 + i * 130} 96 L ${146 + i * 130} 150 Z" fill="${RED}" stroke="${INK}" stroke-width="6"/></g>`; }).join('');
  return `<svg viewBox="0 0 ${20 + rooms * 130} 340" width="${w}" style="display:block;overflow:visible"><path d="M0 332 H ${20 + rooms * 130}" stroke="${INK}" stroke-width="6"/>${rm}</svg>`;
};
// a drowned forest: tree trunks standing in water with a waterline, divers rising
export const drowned = (p, t0, t1, { seed = 9, n = 14, diverAt = null, floatAt = null } = {}) => {
  const R = mul(seed), id = p.id_('dr');
  const trees = Array.from({ length: n }, (_, i) => { const x = 80 + i * (1760 / n) + R() * 40, h = 360 + R() * 300, w = 18 + R() * 16;
    const br = Array.from({ length: 3 }, (_, k) => { const by = 1080 - h + 40 + k * 70 + R() * 30, s = R() > 0.5 ? 1 : -1; return `<path d="M${r3(x + w / 2)} ${r3(by)} l ${r3(s * (40 + R() * 50))} ${r3(-30 - R() * 40)}" stroke="#3A3026" stroke-width="${r3(6 + R() * 4)}" stroke-linecap="round"/>`; }).join('');
    return `<rect x="${r3(x)}" y="${r3(1080 - h)}" width="${r3(w)}" height="${r3(h)}" fill="#3A3026"/>${br}`; }).join('');
  const bub = Array.from({ length: 24 }, (_, i) => { const bid = `${id}-b${i}`, bx = 100 + R() * 1720, per = 3 + R() * 3;
    p.tl.push(`tl.fromTo("#${bid}", {y:0, opacity:.7}, {y:-560, opacity:0, duration:${r3(per)}, ease:"sine.in", repeat:${Math.max(0, Math.floor((t1 - t0) / per) - 1)}}, ${r3(t0 + R() * 2)});`);
    return `<circle id="${bid}" cx="${r3(bx)}" cy="${r3(900 + R() * 160)}" r="${r3(3 + R() * 7)}" fill="none" stroke="#E8F1F5" stroke-width="2"/>`; }).join('');
  let diver = '';
  if (diverAt != null) { const did = `${id}-dv`;
    p.tl.push(`tl.fromTo("#${did}", {x:-400, y:60}, {x:820, y:0, duration:${r3(Math.max(2, (floatAt ?? diverAt + 4) - diverAt))}, ease:"sine.inOut"}, ${r3(diverAt)});`); p.ev(diverAt); fx8(p, 'saw-water.wav', diverAt + 1.2, -16, 3);
    diver = `<g id="${did}"><g transform="translate(260 720)"><ellipse cx="0" cy="0" rx="70" ry="22" fill="${INK}"/><circle cx="-80" cy="-6" r="22" fill="${INK}"/><rect x="-60" y="-34" width="70" height="18" rx="9" fill="${GOLD}" stroke="${INK}" stroke-width="3"/><path d="M70 0 l 60 -20 l 0 40 Z" fill="${INK}"/></g></g>`; }
  let log = '';
  if (floatAt != null) { const lid = `${id}-lg`;
    p.tl.push(`tl.fromTo("#${lid}", {y:560, rotation:8}, {y:0, rotation:-2, duration:${SP.heavy}, ease:"sp-heavy"}, ${r3(floatAt)});`); p.ev(floatAt); fx8(p, 'splash.wav', floatAt + 0.5, -12);
    log = `<g id="${lid}" style="transform-origin:960px 420px"><rect x="640" y="400" width="640" height="56" rx="28" fill="#7A5232" stroke="${INK}" stroke-width="6"/><ellipse cx="1280" cy="428" rx="14" ry="28" fill="#C59A6A" stroke="${INK}" stroke-width="5"/><path d="M700 418 H 1200 M720 438 H 1180" stroke="#5A3C22" stroke-width="3"/></g>`; }
  return `<svg style="position:absolute;left:0;top:0" width="1920" height="1080" viewBox="0 0 1920 1080">
    <rect x="0" y="420" width="1920" height="660" fill="#3F6E86"/><rect x="0" y="420" width="1920" height="660" fill="url(#${id}-g)"/>
    <defs><linearGradient id="${id}-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6E9DB4"/><stop offset="1" stop-color="#1E3A4A"/></linearGradient></defs>
    <g opacity=".92">${trees}</g>${bub}${diver}${log}<path d="M0 420 Q 240 410 480 420 T 960 420 T 1440 420 T 1920 420" stroke="#E8F1F5" stroke-width="5" fill="none"/></svg>`;
};
// Lake Volta, hand-traced approximately (lon, lat) for a drawn map; with the Afram, Black Volta and Oti arms
export const LAKE = [[0.05, 6.29], [0.16, 6.47], [0.28, 6.75], [0.33, 7.02], [0.36, 7.32], [0.27, 7.58], [0.15, 7.80], [0.34, 8.10], [0.45, 8.35], [0.30, 8.40], [0.08, 8.10],
  [-0.12, 8.12], [-0.42, 8.26], [-0.70, 8.40], [-0.92, 8.92], [-1.02, 8.88], [-0.88, 8.44], [-1.15, 8.58], [-1.50, 8.70], [-1.52, 8.58], [-1.10, 8.40], [-0.72, 8.18],
  [-0.40, 8.00], [-0.26, 7.62], [-0.22, 7.20], [-0.30, 7.00], [-0.75, 6.92], [-0.95, 6.80], [-0.90, 6.72], [-0.40, 6.80], [-0.12, 6.72], [-0.05, 6.52], [-0.02, 6.34]];
export const RIVER = [[0.05, 6.29], [0.12, 6.10], [0.30, 6.02], [0.46, 5.94], [0.62, 5.80], [0.66, 5.76]];
// Ghana map with the lake filling in (clip rect grows north from the dam), optional pins; returns { html, P }
export const lakeMap = (p, { x = 860, y = 40, w = 980, h = 1000, fillAt = null, fillDur = 3, pins = [], bbox = [-3.4, 4.6, 1.3, 11.3], id = p.id_('lm'), towns = null } = {}) => {
  const P = M.projection(bbox, w, h);
  const lake = M.polyPath(P, LAKE), river = M.linePath(P, RIVER), dam = P([0.05, 6.29]);
  if (fillAt != null && fillAt < 9000) { p.tl.push(`tl.fromTo("#${id}-clip", {attr:{y:${r3(dam[1])}, height:0}}, {attr:{y:0, height:${r3(dam[1])}}, duration:${fillDur}, ease:"sine.inOut"}, ${r3(fillAt)});`); p.ev(fillAt); p.ev(fillAt + fillDur); fx8(p, 'river.wav', fillAt, -18, fillDur + 1); }
  const pn = pins.map((q) => { const [px, py] = P(q.ll), pid = p.id_('pn'), fs = q.fs ?? 26, lw = q.label.length * fs * 0.62 + 26;
    if (q.at != null) { p.tl.push(`tl.fromTo("#${pid}", {opacity:0, scale:2.2}, {opacity:1, scale:1, duration:${SP.snappy}, ease:"sp-snappy"}, ${r3(q.at)});`); p.ev(q.at); fx(p, '/home/user/gcp/ed5/media/sfx/pin.wav', q.at, -14); }
    return `<g id="${pid}" style="transform-origin:${r3(px)}px ${r3(py)}px" opacity="${q.at != null ? 0 : 1}"><circle cx="${r3(px)}" cy="${r3(py)}" r="11" fill="${q.color ?? GOLD}" stroke="${INK}" stroke-width="3.5"/>
      <g transform="translate(${r3(px + (q.left ? -lw - 18 : 18))} ${r3(py + (q.dy ?? -54))})"><rect width="${r3(lw)}" height="${fs + 18}" fill="${CREAM}" stroke="${INK}" stroke-width="3"/><text x="13" y="${fs + 4}" font-family="Special Elite, IBM Plex Mono, monospace" font-size="${fs}" fill="${INK}">${q.label}</text></g></g>`; }).join('');
  let tw = '';
  if (towns) { const R = mul(towns.seed ?? 11); const pts = []; let guard = 0;
    while (pts.length < towns.n && guard++ < 5000) { const lon = -1.6 + R() * 2.2, lat = 6.2 + R() * 2.9; const [px, py] = P([lon, lat]); const near = LAKE.some(([a, b2]) => Math.hypot(a - lon, b2 - lat) < 0.28); if (near) pts.push([px, py]); }
    tw = pts.map(([px, py], i) => `<rect class="${id}-tw" x="${r3(px - 7)}" y="${r3(py - 7)}" width="14" height="14" fill="${RED}" stroke="${INK}" stroke-width="2.5" opacity="0"/>`).join('');
    p.tl.push(`tl.fromTo("#${id} .${id}-tw", {opacity:0, scale:2.5, transformOrigin:"50% 50%"}, {opacity:1, scale:1, duration:0.25, ease:"back.out(2)", stagger:${r3((towns.dur ?? 2.4) / towns.n)}}, ${r3(towns.at)});`); p.ev(towns.at); fx(p, '/home/user/gcp/ed5/media/sfx/pin.wav', towns.at, -16); fx(p, '/home/user/gcp/ed5/media/sfx/pin.wav', towns.at + 1, -18); }
  return { P, html: `<svg id="${id}" style="position:absolute;left:${x}px;top:${y}px;overflow:visible" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
    <path d="${M.countryPath(P, 'Ghana')}" fill="#F6EBCF" stroke="${INK}" stroke-width="5"/>
    <path d="${river}" fill="none" stroke="${WATER}" stroke-width="6" stroke-linecap="round"/>
    <clipPath id="${id}-cp"><rect id="${id}-clip" x="0" y="${fillAt != null ? r3(dam[1]) : 0}" width="${w}" height="${fillAt != null ? 0 : r3(dam[1])}"/></clipPath>
    <path d="${lake}" fill="${WATER}" stroke="#2D5870" stroke-width="3" clip-path="url(#${id}-cp)"/>
    ${tw}<rect x="${r3(dam[0] - 16)}" y="${r3(dam[1] - 5)}" width="32" height="10" fill="${INK}"/>${pn}</svg>` };
};
// a flame cluster (seeded flicker) for the substation fire, drawn
export const flames = (p, t0, t1, { x, y, w = 360, seed = 3 } = {}) => {
  const id = p.id_('fl'), R = mul(seed);
  const fl = Array.from({ length: 7 }, (_, i) => { const fid = `${id}-${i}`, per = 0.22 + R() * 0.2, fx0 = 20 + i * (w - 60) / 6;
    p.tl.push(`tl.fromTo("#${fid}", {scaleY:0.75, scaleX:1.05}, {scaleY:1.15, scaleX:0.9, duration:${r3(per)}, ease:"sine.inOut", repeat:${Math.max(1, Math.floor((t1 - t0) / per))}, yoyo:true}, ${r3(t0 + R() * 0.2)});`);
    const hgt = 120 + R() * 140; return `<path id="${fid}" style="transform-origin:${r3(fx0 + 20)}px 300px" d="M${r3(fx0)} 300 C ${r3(fx0 - 30)} ${r3(300 - hgt * 0.5)} ${r3(fx0 + 10)} ${r3(300 - hgt * 0.7)} ${r3(fx0 + 20)} ${r3(300 - hgt)} C ${r3(fx0 + 30)} ${r3(300 - hgt * 0.7)} ${r3(fx0 + 70)} ${r3(300 - hgt * 0.5)} ${r3(fx0 + 40)} 300 Z" fill="${i % 2 ? '#E8822A' : '#D2401E'}" stroke="${INK}" stroke-width="4"/>`; }).join('');
  return `<svg style="position:absolute;left:${x}px;top:${y}px;overflow:visible" width="${w}" height="300" viewBox="0 0 ${w} 300">${fl}</svg>`;
};
// a pylon + wires (substation), drawn
export const pylon = (w = 260) => `<svg viewBox="0 0 260 420" width="${w}" style="display:block;overflow:visible"><path d="M130 10 L 60 410 M130 10 L 200 410 M90 230 L 170 230 M75 320 L 185 320 M105 140 L 155 140 M100 140 L 170 230 M160 140 L 90 230 M90 230 L 185 320 M170 230 L 75 320" stroke="${INK}" stroke-width="7" fill="none"/>
  <path d="M20 80 H 240 M40 160 H 220" stroke="${INK}" stroke-width="8"/><circle cx="24" cy="92" r="7" fill="${GOLD}" stroke="${INK}" stroke-width="3"/><circle cx="236" cy="92" r="7" fill="${GOLD}" stroke="${INK}" stroke-width="3"/><circle cx="44" cy="172" r="7" fill="${GOLD}" stroke="${INK}" stroke-width="3"/><circle cx="216" cy="172" r="7" fill="${GOLD}" stroke="${INK}" stroke-width="3"/></svg>`;
// a big contract page with a signature that writes itself
export const contract = (p, at, { w = 560, sigAt, id = p.id_('ct'), title = 'MASTER AGREEMENT', lines = [] } = {}) => {
  if (sigAt != null) { p.tl.push(`tl.fromTo("#${id}-sig", {strokeDashoffset:900}, {strokeDashoffset:0, duration:1.1, ease:"power2.inOut"}, ${r3(sigAt)});`); p.ev(sigAt); p.sound('pen-2.mp3', sigAt, -12); }
  return `<div style="width:${w}px;background:#F7F1E3;border:4px solid ${INK};box-shadow:12px 14px 0 rgba(26,22,18,.8);padding:${Math.round(w * 0.07)}px">
    <div class="mono" style="font-size:${Math.round(w / 28)}px;font-weight:700;letter-spacing:.24em;color:${RED}">${title}</div>
    ${lines.map((l) => `<div style="font-family:'Playfair Display',serif;font-size:${Math.round(w / 18)}px;line-height:1.3;margin-top:10px">${l}</div>`).join('')}
    ${[92, 84, 96, 70].map((v) => `<div style="height:7px;background:#CFC6B0;margin-top:16px;width:${v}%"></div>`).join('')}
    <svg style="display:block;margin-top:22px" width="${Math.round(w * 0.7)}" height="90" viewBox="0 0 400 100"><path id="${id}-sig" d="M10 70 C 40 10, 60 10, 70 60 S 110 90, 130 40 S 170 10, 190 60 S 230 90, 260 40 C 280 10, 310 80, 340 50 S 380 40, 395 45" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-dasharray="900" style="stroke-dashoffset:${sigAt != null ? 900 : 0}"/><path d="M0 92 H 400" stroke="${INK}" stroke-width="2"/></svg></div>`;
};
// a horizontal price bar pair (cents per kWh)
export const priceBars = (p, at, rows, { x, y, w = 900, max = 6, h = 90 } = {}) => rows.map(([label, v, col, t], i) => { const id = p.id_('pb'), at2 = t ?? at + i * 0.6;
  p.tl.push(`tl.fromTo("#${id}", {scaleX:0}, {scaleX:1, duration:${SP.default}, ease:"sp-default"}, ${r3(at2)});`); p.ev(at2); fx8(p, 'coin.wav', at2 + 0.2, -16);
  return `<div style="position:absolute;left:${x}px;top:${y + i * (h + 60)}px;width:${w}px">${mono(label, { size: 22, color: INK })}<div style="display:flex;align-items:center;gap:20px;margin-top:8px"><div id="${id}" style="height:${h}px;width:${r3(w * 0.8 * v / max)}px;background:${col};border:5px solid ${INK};box-shadow:8px 9px 0 ${INK};transform-origin:0 50%"></div><div style="font-family:'Playfair Display',serif;font-weight:900;font-size:${Math.round(h * 0.8)}px;line-height:1">${v < 2 ? '&lt; 2¢' : v + '¢'}</div></div></div>`; }).join('');
// a calendar leaf
export const calPage = (w, top, big, sub = '', { red = false } = {}) => `<div style="width:${w}px;background:${CREAM};border:5px solid ${INK};box-shadow:12px 14px 0 ${INK};text-align:center"><div class="mono" style="background:${red ? RED : INK};color:${CREAM};font-size:${Math.round(w / 11)}px;font-weight:700;letter-spacing:.2em;padding:8px 0">${top}</div><div style="font-family:'Playfair Display',serif;font-weight:900;font-size:${Math.round(w / 2.2)}px;line-height:1.05;padding:6px 0 0">${big}</div>${sub ? `<div class="mono" style="font-size:${Math.round(w / 12)}px;letter-spacing:.16em;padding:0 0 14px">${sub}</div>` : '<div style="height:14px"></div>'}</div>`;
// a blackout grid: city lights over a mini Ghana that switch off south → north
export const gridOut = (p, at, { x = 980, y = 60, w = 820, h = 980, offAt, seed = 21, id = p.id_('go') } = {}) => {
  const P = M.projection([-3.4, 4.6, 1.3, 11.3], w, h), R = mul(seed);
  const cities = [['Accra', [-0.2, 5.56]], ['Kumasi', [-1.62, 6.69]], ['Tema', [0.0, 5.67]], ['Takoradi', [-1.76, 4.9]], ['Cape Coast', [-1.25, 5.1]], ['Ho', [0.47, 6.6]], ['Koforidua', [-0.26, 6.09]], ['Sunyani', [-2.33, 7.34]], ['Techiman', [-1.94, 7.59]], ['Tamale', [-0.85, 9.4]], ['Bolgatanga', [-0.85, 10.79]], ['Wa', [-2.5, 10.06]]];
  const dots = cities.map(([n, ll]) => { const [px, py] = P(ll); return [n, px, py, ll[1]]; });
  const lights = dots.map(([n, px, py]) => `<g class="${id}-c" data-lat="${py}"><circle cx="${r3(px)}" cy="${r3(py)}" r="34" fill="url(#${id}-glow)"/><circle cx="${r3(px)}" cy="${r3(py)}" r="9" fill="#FFD86B" stroke="${INK}" stroke-width="3"/></g>`).join('');
  if (offAt != null) { const ord = dots.map((d, i) => [i, d[3]]).sort((a, b2) => b2[1] - a[1]);
    ord.forEach(([i], k) => { p.tl.push(`tl.to("#${id} .${id}-c:nth-of-type(${i + 1})", {opacity:0.12, duration:0.08, ease:"none", immediateRender:false}, ${r3(offAt + k * 0.16)});`); });
    p.ev(offAt); fx8(p, 'switch-big.wav', offAt, -10); fx8(p, 'hum.wav', offAt - 2, -24, 2.1); }
  return `<svg id="${id}" style="position:absolute;left:${x}px;top:${y}px;overflow:visible" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><defs><radialGradient id="${id}-glow"><stop offset="0" stop-color="#FFD86B" stop-opacity=".8"/><stop offset="1" stop-color="#FFD86B" stop-opacity="0"/></radialGradient></defs>
    <path d="${M.countryPath(P, 'Ghana')}" fill="#E9DEC2" stroke="${INK}" stroke-width="5"/><path d="${M.polyPath(P, LAKE)}" fill="${WATER}" stroke="#2D5870" stroke-width="2"/><g>${lights}</g></svg>`;
};
// the Nest as a large framed print on the paper (Ed3 look), with its own living camera inside
export const nestPrint = (N, { x = 150, y = 70, scale = 0.84, rot = -0.6 } = {}) => `<div style="position:absolute;left:${x}px;top:${y}px;width:${Math.round(1920 * scale) + 28}px;height:${Math.round(1080 * scale) + 28}px;background:${CREAM};border:4px solid ${INK};box-shadow:14px 16px 0 ${INK};transform:rotate(${rot}deg);z-index:0">
  <div style="position:absolute;left:14px;top:14px;width:${Math.round(1920 * scale)}px;height:${Math.round(1080 * scale)}px;overflow:hidden"><div style="position:absolute;left:0;top:0;width:1920px;height:1080px;transform:scale(${scale});transform-origin:0 0">${N.html}</div></div></div>`;
