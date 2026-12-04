// Edition 6 — "The Soul of a Nation": code-drawn scene kit. Everything is a pure GSAP tween or a seeded tl.set
// (seek-safe). People are silhouettes, backs and hands only (script rule: no faces of public figures).
//  musician(kind)  — a player silhouette (trumpet, sax, guitar, bass, drums, singer, dancer, keys, dj, conga, choir)
//  bandstand       — a lit stage in a period/style theme with players bobbing on the beat, spots, bulbs, crowd
//  turntable       — record player seen from above, record spinning, tone arm lowering on a spring
//  meters          — level bars dancing on the beat (seeded)
//  coastMap        — West African coast card with pins and a red route that draws on
//  airfield        — 1956 Accra airfield: a propliner taxis in, crowd waving (wrap in film82)
//  square          — Black Star Square: arch, sea, palms (day / night, wind)
//  tv56            — a 1956 television set (test card → stage) with flicker
//  clockFace, console, adinkra, carGrid, hand, shellac, phoneBack, reelDeck, cinema
import { SP } from '/home/user/gcp/build/lib.mjs';
import * as M from '/home/user/gcp/ed5/build/maps.mjs';
import { fx, r3, SFX1 } from '/home/user/gcp/ed5/build/ed5.mjs';
import { crowdStrip, palm } from '/home/user/gcp/ed5/build/ed5d.mjs';

export const SFX6 = '/home/user/gcp/ed6/media/sfx';
export const fx6 = (p, f, at, db = -16, len) => fx(p, `${SFX6}/${f}`, at, db, len);
export const mul = (a) => () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const reps = (t0, t1, per) => Math.max(0, Math.ceil((t1 - t0 + 0.8) / per));
export const loop = (p, sel, from, to, per, t0, t1, ease = 'sine.inOut') => p.tl.push(`tl.fromTo("${sel}", ${JSON.stringify(from)}, ${JSON.stringify({ ...to, duration: r3(per), ease, repeat: reps(t0, t1, per), yoyo: true })}, ${r3(t0)});`);
const svgWrap = (inner, extra = '') => `<svg style="position:absolute;left:0;top:0;overflow:visible${extra}" width="1920" height="1080" viewBox="0 0 1920 1080">${inner}</svg>`;

// ---------------------------------------------------------------------------------------------------------------
// players: unit figure 300 tall, feet at y=0, facing right
const torso = `<ellipse cx="0" cy="-262" rx="23" ry="26"/><rect x="-9" y="-242" width="18" height="16"/><path d="M-36 -228 Q0 -240 36 -228 L42 -112 L-42 -112 Z"/>`;
const legs = `<path d="M-38 -114 L-32 0 L-10 0 L-3 -94 L3 -94 L10 0 L32 0 L38 -114 Z"/>`;
const legsApart = `<path d="M-38 -114 L-74 0 L-50 0 L-6 -92 L6 -92 L46 0 L70 0 L38 -114 Z"/>`;
const skirt = `<path d="M-38 -128 L-70 -30 L70 -30 L38 -128 Z"/><path d="M-40 -32 L-34 0 L-18 0 L-14 -32 Z M14 -32 L18 0 L34 0 L40 -32 Z"/>`;
export function musician(kind, col = '#0B0A0C') {
  const A = (d, w = 19) => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const L = (d, w = 8) => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;
  const k = {
    trumpet: torso + legs + A('M-30 -222 L-8 -196 L20 -250') + A('M30 -222 L46 -200 L40 -252') + L('M18 -262 L98 -288', 9) + `<path d="M94 -300 L132 -316 L136 -268 L98 -278 Z"/><rect x="44" y="-292" width="8" height="18"/><rect x="58" y="-296" width="8" height="18"/>`,
    sax: torso + legs + A('M-30 -222 L-16 -172 L8 -150') + A('M30 -222 L42 -192 L20 -214') + L('M14 -256 Q 32 -230 20 -200 L 12 -140 Q 8 -108 32 -110 Q 54 -114 58 -146', 16) + `<path d="M46 -152 L78 -164 L70 -136 Z"/>`,
    guitar: torso + legs + A('M-30 -222 L-44 -170 L-14 -150') + A('M30 -222 L70 -196 L118 -206') + `<g transform="rotate(-22 0 -150)"><ellipse cx="-16" cy="-150" rx="46" ry="40"/><ellipse cx="30" cy="-150" rx="34" ry="31"/><rect x="54" y="-156" width="112" height="12"/><rect x="162" y="-163" width="26" height="26"/></g>`,
    bass: torso + legs + A('M30 -222 L50 -196 L64 -262') + A('M-30 -222 L12 -160 L54 -132') + `<ellipse cx="66" cy="-104" rx="44" ry="58"/><ellipse cx="66" cy="-172" rx="34" ry="40"/><rect x="61" y="-318" width="10" height="120"/>` + L('M66 -46 L66 0', 5),
    drums: `<g transform="translate(0 40)">${torso}</g>` + A('M-30 -182 L-70 -170 L-96 -214') + A('M30 -182 L74 -168 L96 -212') + L('M-96 -214 L-120 -246', 6) + L('M96 -212 L124 -242', 6)
      + `<circle cx="0" cy="-70" r="70"/><ellipse cx="-86" cy="-128" rx="40" ry="16"/><ellipse cx="86" cy="-132" rx="36" ry="15"/>` + L('M-86 -112 L-90 0 M86 -116 L92 0', 6) + L('M-170 -222 L-90 -236 M-130 -230 L-132 0 M130 -238 L200 -226 M166 -232 L168 0', 7),
    singer: torso + legs + A('M30 -222 L52 -200 L48 -258') + A('M-30 -222 L-72 -188 L-104 -214') + L('M66 0 L58 -246', 7) + `<rect x="36" y="-268" width="26" height="12" rx="6"/>`,
    dancer: torso + legsApart + A('M-30 -222 L-62 -268 L-48 -320') + A('M30 -222 L72 -256 L100 -298'),
    dancerF: torso + skirt + A('M-30 -222 L-74 -244 L-104 -282') + A('M30 -222 L70 -196 L104 -214'),
    keys: torso + legs + A('M-30 -222 L-40 -172 L-62 -152') + A('M30 -222 L44 -172 L64 -152') + `<rect x="-100" y="-156" width="200" height="22"/>` + L('M-84 -134 L-60 0 M84 -134 L60 0', 9),
    dj: torso + legs + A('M-30 -222 L-56 -246 L-30 -272') + A('M30 -222 L66 -176 L80 -150') + L('M-26 -268 A 26 26 0 0 1 26 -268', 7) + `<rect x="-130" y="-150" width="260" height="150"/>`,
    conga: torso + legs + A('M30 -222 L50 -176 L66 -146') + A('M-30 -222 L16 -176 L46 -150') + `<path d="M36 -144 L96 -144 L86 0 L46 0 Z"/><ellipse cx="66" cy="-144" rx="30" ry="9"/>`,
    choir: torso + `<path d="M-40 -228 Q0 -240 40 -228 L62 0 L-62 0 Z"/>` + A('M-30 -222 L-20 -170 L10 -160') + A('M30 -222 L26 -170 L0 -160'),
    walkerTrumpet: torso + `<path d="M-38 -114 L-62 0 L-40 0 L-4 -94 L4 -94 L22 0 L44 0 L38 -114 Z"/>` + A('M-30 -222 L-8 -196 L20 -250') + A('M30 -222 L46 -200 L40 -252') + L('M18 -262 L98 -288', 9) + `<path d="M94 -300 L132 -316 L136 -268 L98 -278 Z"/>`,
    walkerHorn: torso + `<path d="M-38 -114 L-56 0 L-34 0 L-4 -94 L4 -94 L28 0 L50 0 L38 -114 Z"/>` + A('M-30 -222 L-16 -172 L8 -150') + A('M30 -222 L42 -192 L20 -214') + `<circle cx="18" cy="-200" r="44" fill="none" stroke="${col}" stroke-width="14"/><path d="M40 -240 L84 -290 L96 -250 Z"/>`,
  }[kind];
  return `<g fill="${col}">${k}</g>`;
}
// a player placed in a 1920 frame: x = feet centre, y = floor, h = height px; returns svg with an id'd group for bobbing
const placed = (id, kind, x, y, h, { flip = false, col } = {}) => `<g transform="translate(${r3(x)} ${r3(y)}) scale(${r3((flip ? -1 : 1) * h / 300)} ${r3(h / 300)})"><g id="${id}">${musician(kind, col)}</g></g>`;

const THEMES = {
  club50: { sky: ['#1E120A', '#3A2412', '#6B3E1C'], floor: ['#2A1A0E', '#120B06'], spot: 'rgba(255,214,140,.42)', bulbs: '#FFD98A', back: '#F6C46A' },
  day50: { sky: ['#C9B48A', '#E2CFA2', '#EADBB6'], floor: ['#8A7552', '#6B5A3E'], spot: 'rgba(255,250,230,.0)', bulbs: null, back: '#FFF2D0', sil: '#1C1610' },
  blues: { sky: ['#050A1A', '#0C1A3A', '#1B2F5C'], floor: ['#0A1226', '#04070F'], spot: 'rgba(150,190,255,.45)', bulbs: null, back: '#7FA6F0' },
  soul71: { sky: ['#14081E', '#3A1240', '#7A2A3A'], floor: ['#1A0C18', '#080408'], spot: 'rgba(255,170,90,.42)', bulbs: '#FFB45A', back: '#FF9C4A' },
  dawn71: { sky: ['#1B2340', '#7A5A78', '#E8A070'], floor: ['#2A2028', '#100C10'], spot: 'rgba(255,220,180,.3)', bulbs: null, back: '#FFD2A0' },
  hiplife: { sky: ['#06140C', '#0E3A22', '#2A6A30'], floor: ['#0A1A10', '#030805'], spot: 'rgba(240,220,90,.42)', bulbs: '#F2D24A', back: '#E8D040' },
  neon: { sky: ['#0A0418', '#2A0A48', '#4A0E5A'], floor: ['#12061E', '#05020A'], spot: 'rgba(255,80,200,.40)', spot2: 'rgba(60,220,255,.38)', bulbs: null, led: true, back: '#FF4FC8' },
  afro70: { sky: ['#1A0804', '#4A1608', '#9A3A0E'], floor: ['#200A04', '#0A0402'], spot: 'rgba(255,150,60,.45)', bulbs: '#FF9A3A', back: '#FF8A2A' },
  kpop: { sky: ['#020814', '#08204A', '#0A3A7A'], floor: ['#030A18', '#01040A'], spot: 'rgba(120,200,255,.45)', spot2: 'rgba(255,120,220,.35)', bulbs: null, led: true, back: '#5AC8FF' },
};
/**
 * bandstand(p, t0, t1, { players: [[kind, x, h?, flip?]], bpm, theme, seed, crowd, sign })
 * A full-frame stage: back wall with a glow, spot cones swaying, string of bulbs (period clubs), LED bars (now),
 * players bobbing on the beat (alternate players on the off-beat), optional crowd heads bobbing in front.
 */
export function bandstand(p, t0, t1, { players = [], bpm = 112, theme = 'club50', seed = 1, crowd = true, sign = '', floorY = 860, extra = '', crowdY = 1010 } = {}) {
  const T = THEMES[theme], R = mul(seed * 313), id = p.id_('bs'), beat = 60 / bpm;
  const pl = players.map(([kind, x, h = 420, flip = false], i) => { const pid = `${id}-p${i}`;
    loop(p, `#${pid}`, { y: 0, rotation: 0 }, { y: -10, rotation: i % 2 ? 2 : -2 }, beat / 2 * 2, t0 + (i % 2 ? beat / 2 : 0), t1);
    return placed(pid, kind, x, floorY, h, { flip, col: T.sil }); }).join('');
  // spots: two cones from the top, swaying
  const spots = [0, 1].map((k) => { const sid = `${id}-sp${k}`, x = k ? 1300 : 560;
    loop(p, `#${sid}`, { rotation: k ? 9 : -9 }, { rotation: k ? -9 : 9 }, 2.6 + k * 0.5, t0, t1);
    return `<div id="${sid}" style="position:absolute;left:${x - 300}px;top:-60px;width:600px;height:${floorY + 120}px;transform-origin:50% 0;background:radial-gradient(ellipse 50% 100% at 50% 0%, ${k && T.spot2 ? T.spot2 : T.spot}, transparent 75%);clip-path:polygon(44% 0, 56% 0, 100% 100%, 0 100%);mix-blend-mode:screen"></div>`; }).join('');
  // bulbs twinkle (seeded steps)
  let bulbs = '';
  if (T.bulbs) { bulbs = Array.from({ length: 22 }, (_, i) => { const bid = `${id}-b${i}`, x = 60 + i * 86, y = 110 + Math.sin(i / 21 * Math.PI) * 70;
      for (let t = t0 + R() * 0.6; t < t1; t += 0.5 + R() * 1.2) p.tl.push(`tl.set("#${bid}", {opacity:${r3(0.45 + R() * 0.55)}}, ${r3(t)});`);
      return `<i id="${bid}" style="position:absolute;left:${r3(x)}px;top:${r3(y)}px;width:18px;height:18px;border-radius:50%;background:radial-gradient(circle, #FFF8E0 0 30%, ${T.bulbs} 60%, transparent 72%);opacity:.8"></i>`; }).join('');
    bulbs = `<svg style="position:absolute;left:0;top:0" width="1920" height="300"><path d="M0 100 Q 960 260 1920 100" fill="none" stroke="#1A1410" stroke-width="3"/></svg>${bulbs}`; }
  // LED wall bars (now): columns rising and falling on the beat
  let led = '';
  if (T.led) { led = Array.from({ length: 16 }, (_, i) => { const lid = `${id}-l${i}`, kf = [];
      for (let t = 0; t < t1 - t0 + 0.6; t += beat) kf.push({ scaleY: r3(0.2 + R() * 0.8), duration: r3(beat), ease: 'power2.out' });
      p.tl.push(`tl.fromTo("#${lid}", {scaleY:0.3}, {keyframes:${JSON.stringify(kf)}}, ${r3(t0)});`);
      return `<i id="${lid}" style="position:absolute;left:${100 + i * 110}px;top:180px;width:70px;height:520px;transform-origin:50% 100%;background:linear-gradient(0deg, ${i % 2 ? '#3CDCFF' : '#FF4FC8'} 0%, rgba(255,255,255,.0) 100%);opacity:.55"></i>`; }).join(''); }
  // crowd heads bob
  let crowdHtml = '';
  if (crowd) { const cid = `${id}-cr`; loop(p, `#${cid}`, { y: 0 }, { y: -12 }, beat, t0, t1);
    crowdHtml = `<div id="${cid}" style="position:absolute;left:0;top:0;width:1920px;height:1080px">${crowdStrip(seed + 3, { y: crowdY, col: '#050405' })}</div>`; }
  const signHtml = sign ? `<div style="position:absolute;left:0;right:0;top:150px;text-align:center"><span style="font-family:'Playfair Display',serif;font-weight:900;font-style:italic;font-size:76px;color:${T.back};letter-spacing:.04em;text-shadow:0 0 18px ${T.back}">${sign}</span></div>` : '';
  return `<div style="position:absolute;inset:0;overflow:hidden;background:linear-gradient(180deg,${T.sky[0]} 0%,${T.sky[1]} 55%,${T.sky[2]} 100%)">
    <div style="position:absolute;left:260px;top:240px;width:1400px;height:700px;background:radial-gradient(ellipse 50% 50% at 50% 60%, ${T.back}55, transparent 70%)"></div>
    ${led}${bulbs}${signHtml}
    <div style="position:absolute;left:0;right:0;top:${floorY}px;bottom:0;background:linear-gradient(180deg,${T.floor[0]},${T.floor[1]})"></div>
    ${spots}${svgWrap(pl)}${extra}${crowdHtml}</div>`;
}

// ---------------------------------------------------------------------------------------------------------------
// record player from above. label: [line1, line2]; colour of the label; arm lowers at armAt
export function turntable(p, t0, t1, { x = 560, y = 140, w = 800, label = ['', ''], labelCol = '#A4241B', armAt = null, spinFrom = null, rev = 0.75, wood = '#6B4426', id = p.id_('tt') } = {}) {
  const s = w / 800, D = t1 - t0 + 0.6, sf = spinFrom ?? t0;
  p.tl.push(`tl.fromTo("#${id}-rec", {rotation:0}, {rotation:${Math.round((t1 - sf + 0.6) * rev * 360)}, duration:${r3(t1 - sf + 0.6)}, ease:"none"}, ${r3(sf)});`);
  if (armAt != null) { p.tl.push(`tl.fromTo("#${id}-arm", {rotation:-28}, {rotation:0, duration:${SP.default}, ease:"sp-default"}, ${r3(armAt)});`); p.ev(armAt); fx6(p, 'arm.wav', armAt, -16); fx6(p, 'needle.wav', armAt + 0.5, -14); }
  return `<div style="position:absolute;left:${x}px;top:${y}px;width:800px;height:640px;transform:scale(${r3(s)});transform-origin:0 0">
    <div style="position:absolute;inset:0;border-radius:26px;background:linear-gradient(160deg, ${wood}, #3E2614);border:5px solid #1A1612;box-shadow:0 40px 60px -24px rgba(0,0,0,.7)"></div>
    <div style="position:absolute;left:40px;top:40px;width:560px;height:560px;border-radius:50%;background:#2A2A2C;border:4px solid #111"></div>
    <div id="${id}-rec" style="position:absolute;left:52px;top:52px;width:536px;height:536px;border-radius:50%;background:repeating-radial-gradient(circle at 50% 50%, #121214 0 3px, #1C1C1F 3px 5px);">
      <div style="position:absolute;left:0;top:0;width:536px;height:536px;border-radius:50%;background:linear-gradient(120deg, rgba(255,255,255,.0) 35%, rgba(255,255,255,.14) 48%, rgba(255,255,255,0) 60%)"></div>
      <div style="position:absolute;left:168px;top:168px;width:200px;height:200px;border-radius:50%;background:${labelCol};display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;color:#F7F1E3">
        <div style="font-family:'Playfair Display',serif;font-weight:900;font-size:26px;line-height:1.05;padding:0 18px">${label[0]}</div><div style="font-family:'IBM Plex Mono',monospace;font-size:14px;letter-spacing:.14em;margin-top:6px">${label[1]}</div>
        <div style="position:absolute;left:94px;top:94px;width:12px;height:12px;border-radius:50%;background:#1A1612"></div></div></div>
    <div style="position:absolute;left:640px;top:70px;width:90px;height:90px;border-radius:50%;background:#9EA2A8;border:4px solid #1A1612"></div>
    <div id="${id}-arm" style="position:absolute;left:685px;top:115px;width:0;height:0;transform-origin:0 0;transform:rotate(${armAt != null ? -28 : 0}deg)">
      <div style="position:absolute;left:-8px;top:0;width:16px;height:380px;background:#C9CCD1;border:3px solid #1A1612;border-radius:8px;transform:rotate(24deg);transform-origin:8px 0"></div>
      <div style="position:absolute;left:-190px;top:330px;width:50px;height:70px;background:#2A2A2C;border:3px solid #1A1612;border-radius:6px;transform:rotate(24deg)"></div></div>
    <div style="position:absolute;left:660px;top:480px;width:70px;height:70px;border-radius:50%;background:#C8962F;border:4px solid #1A1612"></div></div>`;
}

// level meters dancing on the beat
export function meters(p, t0, t1, { x = 1300, y = 600, w = 460, h = 300, n = 12, bpm = 112, seed = 2, col = '#C8962F' } = {}) {
  const R = mul(seed * 71), beat = 60 / bpm, id = p.id_('mt'), bw = w / n;
  return `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px">` + Array.from({ length: n }, (_, i) => {
    const kf = []; for (let t = 0; t < t1 - t0 + 0.6; t += beat / 2) kf.push({ scaleY: r3(0.15 + R() * 0.85 * (1 - Math.abs(i - n / 2) / n)), duration: r3(beat / 2), ease: 'power2.out' });
    p.tl.push(`tl.fromTo("#${id}-${i}", {scaleY:0.1}, {keyframes:${JSON.stringify(kf)}}, ${r3(t0)});`);
    return `<i id="${id}-${i}" style="position:absolute;left:${r3(i * bw + 3)}px;bottom:0;width:${r3(bw - 8)}px;height:${h}px;transform-origin:50% 100%;background:repeating-linear-gradient(0deg, ${col} 0 14px, transparent 14px 20px)"></i>`; }).join('') + '</div>';
}

// ---------------------------------------------------------------------------------------------------------------
export const PLACES6 = { ...M.PLACE, Sekondi: [-1.71, 4.93], Lagos: [3.38, 6.52], Bunkpurugu: [0.10, 10.52], 'Half Assini': [-2.88, 5.05], Legon: [-0.19, 5.65] };
/**
 * coastMap(p, { bbox, countries, pins: [{place, label, at}], routes: [{pts:[places], at, dur, color}], x,y,w,h })
 */
export function coastMap(p, { x = 0, y = 0, w = 1920, h = 1080, bbox = [-3.6, 3.6, 4.2, 9.6], countries = ['Ghana', 'Togo', 'Benin', 'Nigeria', "Côte d'Ivoire", 'Burkina Faso'], hi = ['Ghana'], pins = [], routes = [], sea = '#D7DCD2', land = '#EFE4C8', hiFill = '#F6EBCF' } = {}) {
  const P = M.projection(bbox, w, h), id = p.id_('cm');
  const lands = countries.map((c) => `<path d="${M.countryPath(P, c)}" fill="${hi.includes(c) ? hiFill : land}" stroke="#1A1612" stroke-width="${hi.includes(c) ? 4 : 2}" opacity="${hi.includes(c) ? 1 : 0.85}"/>`).join('');
  const rt = routes.map((r) => { const rid = p.id_('rt'), pts = r.pts.map((q) => P(PLACES6[q] || q));
    const d = 'M' + pts.map((q, i) => { if (!i) return q.join(' '); const a = pts[i - 1], mx = (a[0] + q[0]) / 2, my = Math.min(a[1], q[1]) - Math.abs(q[0] - a[0]) * 0.22; return `Q ${r3(mx)} ${r3(my)} ${r3(q[0])} ${r3(q[1])}`; }).join(' ');
    if (r.at != null) { p.tl.push(`tl.fromTo("#${rid}", {strokeDashoffset:1000}, {strokeDashoffset:0, duration:${r.dur ?? 1.6}, ease:"power1.inOut"}, ${r3(r.at)});`); p.ev(r.at); fx(p, 'peel.wav', r.at, -20, r.dur ?? 1.6); }
    return `<path id="${rid}" d="${d}" pathLength="1000" fill="none" stroke="${r.color ?? '#A4241B'}" stroke-width="${r.w ?? 8}" stroke-linecap="round" stroke-dasharray="${r.dash ? '14 14' : '1000'}" style="stroke-dashoffset:${r.at != null ? 1000 : 0}"/>`; }).join('');
  // dashed routes need a mask to draw on: draw a solid twin underneath the dash
  const pn = pins.map((q) => { const [px, py] = P(PLACES6[q.place] || q.ll), pid = p.id_('pn'), fs = q.fs ?? 26;
    if (q.at != null) { p.tl.push(`tl.fromTo("#${pid}", {opacity:0, scale:2.2}, {opacity:1, scale:1, duration:${SP.snappy}, ease:"sp-snappy"}, ${r3(q.at)});`); p.ev(q.at); fx(p, 'pin.wav', q.at, -14); }
    const lw = (q.label || q.place).length * fs * 0.62 + 26, dx = q.dx ?? 18, dy = q.dy ?? -54;
    return `<g id="${pid}" style="transform-origin:${r3(px)}px ${r3(py)}px" opacity="${q.at != null ? 0 : 1}"><circle cx="${r3(px)}" cy="${r3(py)}" r="11" fill="${q.color ?? '#C8962F'}" stroke="#1A1612" stroke-width="3.5"/>
      <g transform="translate(${r3(px + (q.left ? -lw - dx : dx))} ${r3(py + dy)})"><rect width="${r3(lw)}" height="${fs + 18}" fill="#FCF5E8" stroke="#1A1612" stroke-width="3"/><text x="13" y="${fs + 4}" font-family="Special Elite, IBM Plex Mono, monospace" font-size="${fs}" fill="#1A1612">${q.label || q.place}</text></g></g>`; }).join('');
  return { html: `<svg id="${id}" style="position:absolute;left:${x}px;top:${y}px" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><rect width="${w}" height="${h}" fill="${sea}"/>
    ${Array.from({ length: 14 }, (_, i) => `<path d="M0 ${80 + i * 78} Q ${w / 4} ${70 + i * 78} ${w / 2} ${80 + i * 78} T ${w} ${80 + i * 78}" fill="none" stroke="#C3CBBE" stroke-width="2"/>`).join('')}
    ${lands}${rt}${pn}</svg>`, P };
}

// a small icon that travels along a list of [x,y] points (keyframes) — e.g. a trumpet riding the route
export function traveller(p, inner, pts, t0, t1, { w = 90 } = {}) {
  const id = p.id_('tv'), seg = (t1 - t0) / (pts.length - 1);
  p.tl.push(`tl.fromTo("#${id}", {opacity:0}, {opacity:1, duration:0.15, ease:"none"}, ${r3(t0)});`);
  p.tl.push(`tl.fromTo("#${id}", {x:${r3(pts[0][0] - w / 2)}, y:${r3(pts[0][1] - w / 2)}}, {keyframes:${JSON.stringify(pts.slice(1).map(([x, y]) => ({ x: r3(x - w / 2), y: r3(y - w / 2), duration: r3(seg), ease: 'sine.inOut' })))}}, ${r3(t0)});`);
  p.ev(t0);
  return `<div id="${id}" style="position:absolute;left:0;top:0;width:${w}px;opacity:0">${inner}</div>`;
}
export const trumpetIcon = (w = 90, col = '#A4241B') => `<svg viewBox="0 0 140 70" width="${w}"><path d="M6 36 L92 30" stroke="${col}" stroke-width="9" stroke-linecap="round"/><path d="M88 16 L134 4 L136 62 L90 46 Z" fill="${col}" stroke="#1A1612" stroke-width="3"/><rect x="40" y="16" width="8" height="18" fill="#1A1612"/><rect x="54" y="14" width="8" height="18" fill="#1A1612"/><rect x="2" y="30" width="12" height="12" rx="3" fill="#1A1612"/></svg>`;

// ---------------------------------------------------------------------------------------------------------------
// 1956 airfield at Accra: low sun, tarmac, a four-engined propliner taxiing in from the right, crowd waving behind a rail.
const propliner = (id) => `<svg viewBox="0 0 900 300" width="900" style="display:block;overflow:visible">
  <path d="M40 150 Q 30 120 90 116 L 760 108 Q 860 112 880 150 Q 860 186 760 184 L 90 182 Q 30 180 40 150 Z" fill="#D9D6CE" stroke="#1A1612" stroke-width="5"/>
  <path d="M60 116 L 40 40 L 110 40 L 170 116 Z" fill="#C9C5BB" stroke="#1A1612" stroke-width="5"/>
  ${Array.from({ length: 14 }, (_, i) => `<rect x="${200 + i * 38}" y="128" width="22" height="18" rx="5" fill="#2A2E36"/>`).join('')}
  <path d="M780 126 Q 840 128 856 146 L 790 146 Z" fill="#2A2E36"/>
  <path d="M300 170 L 520 170 L 600 228 L 380 228 Z" fill="#BDB9AF" stroke="#1A1612" stroke-width="5"/>
  ${[420, 520].map((ex, k) => `<rect x="${ex - 46}" y="196" width="76" height="30" rx="12" fill="#A9A59B" stroke="#1A1612" stroke-width="4"/><g transform="translate(${ex + 34} 211)"><g id="${id}-pr${k}"><rect x="-4" y="-46" width="8" height="92" rx="4" fill="#1A1612"/><rect x="-46" y="-4" width="92" height="8" rx="4" fill="#1A1612"/></g><ellipse rx="48" ry="48" fill="rgba(30,30,30,.18)"/></g>`).join('')}
  <path d="M720 184 L 720 250 M 200 182 L 200 250" stroke="#1A1612" stroke-width="8"/><circle cx="720" cy="262" r="20" fill="#1A1612"/><circle cx="200" cy="262" r="20" fill="#1A1612"/>
  <rect x="80" y="140" width="680" height="6" fill="#A4241B" opacity=".75"/></svg>`;
export function airfield(p, t0, t1, { landAt = t0, stopAt = landAt + 4, crowdN = true, seed = 4, takeoff = false, plane = true } = {}) {
  const id = p.id_('af'), R = mul(seed);
  const D = t1 - t0 + 0.6;
  // props spin all the time (fast steps → blur feel)
  if (plane) [0, 1].forEach((k) => p.tl.push(`tl.fromTo("#${id}-pr${k}", {rotation:0}, {rotation:${Math.round(D * 1440)}, duration:${r3(D)}, ease:"none", svgOrigin:"0 0"}, ${r3(t0)});`));
  if (!plane) {} else if (!takeoff) { p.tl.push(`tl.fromTo("#${id}-pl", {x:1500, y:-60, scale:0.8}, {x:0, y:0, scale:1, duration:${r3(stopAt - landAt)}, ease:"power2.out"}, ${r3(landAt)});`); fx6(p, 'prop.wav', landAt, -14, Math.min(8, stopAt - landAt + 2)); }
  else { p.tl.push(`tl.fromTo("#${id}-pl", {x:0, y:0, rotation:0}, {x:-1900, y:-420, rotation:-9, duration:${r3(stopAt - landAt)}, ease:"power2.in"}, ${r3(landAt)});`); fx6(p, 'prop.wav', landAt, -14, Math.min(8, stopAt - landAt + 1)); }
  p.ev(landAt); p.ev(stopAt);
  const wav = crowdN ? (() => { const hands = Array.from({ length: 26 }, (_, i) => { const hid = `${id}-h${i}`, x = 40 + i * 72 + R() * 20;
    loop(p, `#${hid}`, { rotation: -18 }, { rotation: 18 }, 0.35 + R() * 0.25, t0 + R() * 0.4, t1);
    return `<g transform="translate(${r3(x)} ${r3(700 + R() * 20)})"><g id="${hid}"><path d="M0 0 L 0 -70" stroke="#16120E" stroke-width="10" stroke-linecap="round"/><circle cx="0" cy="-76" r="9" fill="#16120E"/></g></g>`; }).join('');
    return svgWrap(hands) + crowdStrip(seed, { y: 780, col: '#16120E' }); })() : '';
  return `<div style="position:absolute;inset:0;overflow:hidden;background:linear-gradient(180deg,#E7D3A6 0%,#F2E2BE 45%,#D8C49A 60%)">
    <div style="position:absolute;left:1380px;top:120px;width:200px;height:200px;border-radius:50%;background:radial-gradient(circle,#FFF6DC 0 40%, rgba(255,246,220,0) 70%)"></div>
    <div style="position:absolute;left:0;right:0;top:560px;height:40px;background:#8C8A6A"></div>
    ${svgWrap(`<path d="M0 600 L1920 600 L1920 1080 L0 1080 Z" fill="#9A9688"/><path d="M0 640 L1920 640" stroke="#E8E4D8" stroke-width="6" stroke-dasharray="60 50"/>`)}
    <div style="position:absolute;left:0;top:0;width:1920px;height:560px">${svgWrap(`<rect x="1500" y="420" width="260" height="140" fill="#B8AE96" stroke="#1A1612" stroke-width="4"/><rect x="1540" y="380" width="70" height="60" fill="#B8AE96" stroke="#1A1612" stroke-width="4"/>` + [palm(120, 560, 260, R, '#3A3426'), palm(300, 560, 200, R, '#3A3426')].join(''))}</div>
    ${plane ? `<div id="${id}-pl" style="position:absolute;left:520px;top:300px">${propliner(id)}</div>` : ''}
    ${wav}</div>`;
}

// ---------------------------------------------------------------------------------------------------------------
// Black Star Square: the independence arch with the black star, the sea beyond, palms; day/night; wind sways palms
export function square(p, t0, t1, { night = false, wind = false, seed = 6, buildAt = null, dawn = false, crowd = false, stage = false } = {}) {
  const R = mul(seed), id = p.id_('sq'), sky = night ? (dawn ? ['#2A2C50', '#9A6A7A', '#F0A878'] : ['#060A16', '#101C34', '#1E2E4C']) : ['#9CC4DC', '#CFE2EA', '#F1E8D0'];
  if (buildAt != null) { p.tl.push(`tl.fromTo("#${id}-arch", {clipPath:"inset(100% 0% 0% 0%)"}, {clipPath:"inset(0% 0% 0% 0%)", duration:${SP.heavy}, ease:"sp-heavy"}, ${r3(buildAt)});`); p.ev(buildAt); }
  const palms = [palm(140, 760, 330, R, night ? '#04060A' : '#2E3A22'), palm(1740, 760, 360, R, night ? '#04060A' : '#2E3A22'), palm(1600, 760, 260, R, night ? '#04060A' : '#2E3A22')];
  const pid = `${id}-pm`;
  if (wind) loop(p, `#${pid}`, { skewX: -4 }, { skewX: 4 }, 0.9, t0, t1);
  const waves = Array.from({ length: 5 }, (_, i) => { const wid = `${id}-w${i}`; loop(p, `#${wid}`, { x: -30 }, { x: 30 }, 2.2 + i * 0.4, t0, t1);
    return `<path id="${wid}" d="M-60 ${560 + i * 14} Q 420 ${552 + i * 14} 960 ${560 + i * 14} T 1980 ${560 + i * 14}" fill="none" stroke="${night ? '#4A6A8A' : '#FFFFFF'}" stroke-width="3" opacity=".55"/>`; }).join('');
  const archCol = night ? '#C9C2B0' : '#EDE6D4';
  return `<div style="position:absolute;inset:0;overflow:hidden;background:linear-gradient(180deg,${sky[0]} 0%,${sky[1]} 45%,${sky[2]} 52%)">
    ${night && !dawn ? svgWrap(Array.from({ length: 50 }, () => `<circle cx="${r3(R() * 1920)}" cy="${r3(R() * 380)}" r="${r3(0.8 + R() * 1.4)}" fill="#DDE6F5" opacity="${r3(0.4 + R() * 0.5)}"/>`).join('')) : ''}
    <div style="position:absolute;left:0;right:0;top:540px;height:120px;background:${night ? '#16283E' : '#4F8FB0'}"></div>
    ${svgWrap(waves)}
    <div style="position:absolute;left:0;right:0;top:640px;bottom:0;background:linear-gradient(180deg,${night ? '#2A2A30' : '#CFC6B0'},${night ? '#101014' : '#A99E86'})"></div>
    ${svgWrap(Array.from({ length: 9 }, (_, i) => `<path d="M${-200 + i * 300} 1080 L ${760 + i * 50} 640" stroke="${night ? '#1A1A20' : '#B8AE96'}" stroke-width="3"/>`).join(''))}
    <div id="${id}-arch" style="position:absolute;left:0;top:0;width:1920px;height:1080px">${svgWrap(`
      <path d="M700 700 L700 330 L 1220 330 L 1220 700 L 1110 700 L 1110 440 Q 960 360 810 440 L 810 700 Z" fill="${archCol}" stroke="#1A1612" stroke-width="5"/>
      <rect x="680" y="300" width="560" height="40" fill="${archCol}" stroke="#1A1612" stroke-width="5"/>
      <path d="M960 196 L 978 250 L 1036 250 L 989 284 L 1007 340 L 960 306 L 913 340 L 931 284 L 884 250 L 942 250 Z" fill="#111" stroke="#1A1612" stroke-width="3"/>
      <rect x="700" y="690" width="520" height="20" fill="#8A8270"/>`)}</div>
    <div id="${pid}" style="position:absolute;left:0;top:0;width:1920px;height:1080px;transform-origin:50% 100%">${svgWrap(palms.join(''))}</div>
    ${stage ? svgWrap(`<rect x="600" y="760" width="720" height="70" fill="#1A1416"/><rect x="600" y="740" width="720" height="24" fill="#3A2A30"/><path d="M620 740 L 620 520 M1300 740 L1300 520 M610 520 L1310 520" stroke="#1A1416" stroke-width="14"/>`) : ''}
    ${crowd ? crowdStrip(seed + 1, { y: 960, col: night ? '#050508' : '#2A241C' }) : ''}
    ${night ? `<div style="position:absolute;inset:0;background:radial-gradient(ellipse 40% 50% at 50% 60%, rgba(255,200,140,.18), transparent 70%)"></div>` : ''}</div>`;
}

// ---------------------------------------------------------------------------------------------------------------
// a 1956 television: wooden cabinet, curved screen; screen content = test card, then (at liveAt) a singer on a
// stage in a spotlight; flicker + scanlines; returns html
export function tv56(p, t0, t1, { x = 1080, y = 200, w = 640, liveAt = null, id = p.id_('tv') } = {}) {
  const s = w / 640, R = mul(9);
  for (let t = t0; t < t1; t += 1 / 12) p.tl.push(`tl.set("#${id}-fl", {opacity:${r3(0.04 + R() * 0.1)}}, ${r3(t)});`);
  if (liveAt != null) { p.tl.push(`tl.fromTo("#${id}-live", {clipPath:"inset(50% 0% 50% 0%)"}, {clipPath:"inset(0% 0% 0% 0%)", duration:0.35, ease:"power2.out"}, ${r3(liveAt)});`); p.ev(liveAt); fx6(p, 'testcard.wav', liveAt - 0.3, -22, 0.5); }
  const card = `<div style="position:absolute;inset:0;background:#BDBDB8"><svg viewBox="0 0 480 360" width="480" height="360"><circle cx="240" cy="180" r="150" fill="#E2E2DC" stroke="#111" stroke-width="6"/>
    ${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="${120 + i * 40}" y="140" width="40" height="80" fill="${['#111', '#444', '#777', '#999', '#BBB', '#EEE'][i]}"/>`).join('')}
    <path d="M90 180 L390 180 M240 30 L240 330" stroke="#111" stroke-width="4"/>${[60, 100].map((r) => `<circle cx="240" cy="180" r="${r}" fill="none" stroke="#111" stroke-width="3"/>`).join('')}
    <rect x="170" y="240" width="140" height="34" fill="#111"/><text x="240" y="265" text-anchor="middle" font-family="IBM Plex Mono" font-size="22" fill="#EEE">LUGANO</text></svg></div>`;
  const live = `<div id="${id}-live" style="position:absolute;inset:0;background:radial-gradient(ellipse 30% 70% at 50% 10%, rgba(255,255,255,.75), rgba(40,40,40,1) 70%);clip-path:inset(50% 0% 50% 0%)"><svg style="position:absolute;left:0;top:0" width="480" height="360" viewBox="0 0 480 360">${placed(`${id}-sg`, 'singer', 220, 345, 250, { col: '#0A0A0A' })}</svg>
    <div style="position:absolute;left:0;right:0;bottom:0;height:70px;background:linear-gradient(transparent,#111)"></div></div>`;
  if (liveAt != null) loop(p, `#${id}-sg`, { rotation: -2 }, { rotation: 2 }, 0.65, liveAt, t1);
  return `<div style="position:absolute;left:${x}px;top:${y}px;width:640px;height:560px;transform:scale(${r3(s)});transform-origin:0 0">
    <div style="position:absolute;inset:0;border-radius:30px;background:linear-gradient(160deg,#7A4E2C,#4A2E18);border:6px solid #1A1612;box-shadow:0 40px 60px -20px rgba(0,0,0,.6)"></div>
    <div style="position:absolute;left:40px;top:40px;width:480px;height:360px;border-radius:40px/30px;overflow:hidden;border:8px solid #1A1612;filter:grayscale(1) contrast(1.1)">${card}${live}
      <div style="position:absolute;inset:0;background:repeating-linear-gradient(0deg, rgba(0,0,0,.18) 0 2px, transparent 2px 4px)"></div>
      <div id="${id}-fl" style="position:absolute;inset:0;background:#FFF;opacity:.05"></div>
      <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 50%, transparent 55%, rgba(0,0,0,.55))"></div></div>
    <div style="position:absolute;left:540px;top:80px;width:70px;height:70px;border-radius:50%;background:#C8B48A;border:5px solid #1A1612"></div>
    <div style="position:absolute;left:540px;top:190px;width:70px;height:70px;border-radius:50%;background:#C8B48A;border:5px solid #1A1612"></div>
    <div style="position:absolute;left:60px;top:430px;width:440px;height:80px;background:repeating-linear-gradient(90deg,#3A2412 0 6px,#5A3A20 6px 12px);border:4px solid #1A1612;border-radius:8px"></div></div>`;
}

// ---------------------------------------------------------------------------------------------------------------
// analogue clock; hands move from [h,m] to [h,m] between moves: [[at, h, m], ...]
export function clockFace(p, { x, y, w = 360, start = [3, 0], moves = [], id = p.id_('ck') } = {}) {
  const ang = (h, m) => [((h % 12) + m / 60) * 30, m * 6];
  let [ha, ma] = ang(...start);
  p.tl.push(`tl.set("#${id}-h", {rotation:${ha}, svgOrigin:"0 0"}, 0);`); p.tl.push(`tl.set("#${id}-m", {rotation:${ma}, svgOrigin:"0 0"}, 0);`);
  for (const [at, h, m, dur = 1.4] of moves) { let [h2, m2] = ang(h, m); while (h2 < ha) h2 += 360; const turns = (h2 - ha) / 30; m2 = ma + turns * 360;
    p.tl.push(`tl.to("#${id}-h", {rotation:${r3(h2)}, duration:${dur}, ease:"power2.inOut", svgOrigin:"0 0", immediateRender:false}, ${r3(at)});`);
    p.tl.push(`tl.to("#${id}-m", {rotation:${r3(m2)}, duration:${dur}, ease:"power2.inOut", svgOrigin:"0 0", immediateRender:false}, ${r3(at)});`);
    p.ev(at); for (let k = 0; k < Math.min(10, dur * 7); k++) fx(p, 'tick.wav', at + k / 7, -22); ha = h2; ma = m2; }
  return `<svg style="position:absolute;left:${x}px;top:${y}px" width="${w}" height="${w}" viewBox="-200 -200 400 400"><circle r="186" fill="#FCF5E8" stroke="#1A1612" stroke-width="12"/>
    ${Array.from({ length: 12 }, (_, i) => `<rect x="-5" y="-170" width="10" height="${i % 3 ? 18 : 34}" fill="#1A1612" transform="rotate(${i * 30})"/>`).join('')}
    <g id="${id}-h"><rect x="-8" y="-100" width="16" height="112" rx="8" fill="#1A1612"/></g><g id="${id}-m"><rect x="-5" y="-150" width="10" height="164" rx="5" fill="#A4241B"/></g><circle r="14" fill="#1A1612"/></svg>`;
}

// mixing console (top-down, full frame): channel strips, faders that move between targets, meters
export function console_(p, t0, t1, { faders = 10, moves = [], bpm = 96, seed = 3 } = {}) {
  const id = p.id_('cn'), R = mul(seed), cw = 1700 / faders;
  const strips = Array.from({ length: faders }, (_, i) => { const x = 110 + i * cw, fid = `${id}-f${i}`, y0 = 600 + R() * 120;
    p.tl.push(`tl.set("#${fid}", {y:${r3(y0 - 600)}}, ${r3(t0)});`);
    return `<div style="position:absolute;left:${r3(x)}px;top:120px;width:${r3(cw - 20)}px;height:880px;background:#2A2C30;border:3px solid #111;border-radius:8px">
      ${[0, 1, 2, 3].map((k) => `<div style="position:absolute;left:${r3((cw - 20) / 2 - 26)}px;top:${30 + k * 90}px;width:52px;height:52px;border-radius:50%;background:radial-gradient(circle at 40% 35%, #8A8D92, #3A3C40);border:3px solid #111"><i style="position:absolute;left:23px;top:2px;width:4px;height:18px;background:${k === 3 ? '#C8962F' : '#EEE'};transform:rotate(${Math.round(R() * 240 - 120)}deg);transform-origin:2px 24px"></i></div>`).join('')}
      <div style="position:absolute;left:${r3((cw - 20) / 2 - 4)}px;top:420px;width:8px;height:420px;background:#0E0F11;border-radius:4px"></div>
      <div id="${fid}" style="position:absolute;left:${r3((cw - 20) / 2 - 34)}px;top:420px;width:68px;height:40px;background:linear-gradient(#E8E8E4,#A8A8A4);border:3px solid #111;border-radius:4px"><i style="position:absolute;left:0;right:0;top:17px;height:4px;background:#A4241B"></i></div></div>`; }).join('');
  for (const [at, i, y] of moves) { p.tl.push(`tl.to("#${id}-f${i}", {y:${r3(y - 600)}, duration:${SP.default}, ease:"sp-default", immediateRender:false}, ${r3(at)});`); p.ev(at); fx6(p, 'fader.wav', at, -18); }
  return `<div style="position:absolute;inset:0;background:linear-gradient(180deg,#1A1B1E,#0C0D0F)">${strips}${meters(p, t0, t1, { x: 1440, y: 1010, w: 360, h: 56, n: 10, bpm, seed: seed + 1, col: '#7FD07A' })}</div>`;
}

// Adinkra symbols, simplified ink stamps (Sankofa heart, Dwennimmen ram's horns, Gye Nyame)
export const ADINKRA = {
  sankofa: (w, c = '#1A1612') => `<svg viewBox="0 0 200 200" width="${w}"><path d="M100 176 C 30 120, 18 70, 50 44 C 74 24, 98 40, 100 62 C 102 40, 126 24, 150 44 C 182 70, 170 120, 100 176 Z" fill="none" stroke="${c}" stroke-width="16"/><path d="M50 44 C 30 70, 62 92, 76 70 M150 44 C 170 70, 138 92, 124 70" fill="none" stroke="${c}" stroke-width="14" stroke-linecap="round"/><circle cx="100" cy="186" r="10" fill="${c}"/></svg>`,
  dwennimmen: (w, c = '#1A1612') => `<svg viewBox="0 0 200 200" width="${w}">${[[0, 0], [1, 0], [0, 1], [1, 1]].map(([i, j]) => `<path d="M100 100 C ${i ? 170 : 30} ${j ? 170 : 30}, ${i ? 196 : 4} ${j ? 110 : 90}, ${i ? 150 : 50} ${j ? 120 : 80} C ${i ? 128 : 72} ${j ? 126 : 74}, ${i ? 130 : 70} ${j ? 146 : 54}, ${i ? 146 : 54} ${j ? 142 : 58}" fill="none" stroke="${c}" stroke-width="15" stroke-linecap="round"/>`).join('')}<rect x="88" y="40" width="24" height="120" rx="8" fill="${c}"/></svg>`,
  gyenyame: (w, c = '#1A1612') => `<svg viewBox="0 0 200 200" width="${w}"><path d="M100 20 C 140 40, 150 70, 130 100 C 150 130, 140 160, 100 180 C 60 160, 50 130, 70 100 C 50 70, 60 40, 100 20 Z" fill="none" stroke="${c}" stroke-width="16"/>${[60, 100, 140].map((y) => `<path d="M100 ${y} L ${y === 100 ? 168 : 152} ${y - 10} M100 ${y} L ${y === 100 ? 32 : 48} ${y + 10}" stroke="${c}" stroke-width="12" stroke-linecap="round"/>`).join('')}<circle cx="100" cy="100" r="16" fill="${c}"/></svg>`,
};

// a grid of small car silhouettes that multiplies: rows appear in steps from at to at+dur
export function carGrid(p, at, dur, { x = 1000, y = 200, cols = 12, rows = 9, w = 760, col = '#1A1612' } = {}) {
  const id = p.id_('cg'), cw = w / cols, n = cols * rows;
  const car = (cx, cy, s) => `<g transform="translate(${r3(cx)} ${r3(cy)}) scale(${r3(s)})"><path d="M-40 6 L -36 -8 L -20 -12 L -10 -26 L 18 -26 L 30 -12 L 40 -8 L 42 6 Z" fill="${col}"/><circle cx="-22" cy="8" r="8" fill="${col}"/><circle cx="24" cy="8" r="8" fill="${col}"/><path d="M-6 -22 L 14 -22 L 22 -12 L -14 -12 Z" fill="#F7F1E3"/></g>`;
  const els = Array.from({ length: rows }, (_, r) => { const rid = `${id}-r${r}`, t = at + dur * r / rows;
    p.tl.push(`tl.fromTo("#${rid}", {opacity:0, y:20}, {opacity:1, y:0, duration:${SP.snappy}, ease:"sp-snappy"}, ${r3(t)});`); p.ev(t); fx(p, SFX1 + (r % 2 ? '/pop-1.wav' : '/pop-3.wav'), t, -24);
    return `<g id="${rid}" opacity="0">${Array.from({ length: cols }, (_, c) => car(c * cw + cw / 2, r * cw * 0.62 + 30, cw / 100)).join('')}</g>`; }).join('');
  return `<svg style="position:absolute;left:${x}px;top:${y}px;overflow:visible" width="${w}" height="${rows * cw * 0.62 + 40}">${els}</svg>`;
}

// a hand (from the wrist), side view, finger extended; for tapping, placing, lifting. bracelet = bead colours
export const hand = (w = 260, { skin = '#5B3A24', bracelet = null, flip = false } = {}) => `<svg viewBox="0 0 300 200" width="${w}" style="display:block;overflow:visible;${flip ? 'transform:scaleX(-1)' : ''}">
  <path d="M0 80 L 120 70 Q 170 66 200 80 L 286 96 Q 300 104 286 112 L 210 110 Q 222 124 206 132 L 170 136 Q 176 150 160 154 L 120 150 Q 60 140 0 140 Z" fill="${skin}" stroke="#1A1612" stroke-width="6" stroke-linejoin="round"/>
  <path d="M150 112 L 204 112 M140 130 L 172 134" stroke="#1A1612" stroke-width="4" fill="none" stroke-linecap="round"/>
  ${bracelet ? bracelet.map((c, i) => `<circle cx="${40 + (i % 2) * 2}" cy="${82 + i * 9}" r="7" fill="${c}" stroke="#1A1612" stroke-width="2"/>`).join('') : ''}</svg>`;

// a stack of shellac 78s in brown paper sleeves (from above, fanned)
export const shellac = (w = 420) => `<svg viewBox="0 0 420 420" width="${w}" style="display:block;overflow:visible;filter:drop-shadow(0 16px 16px rgba(0,0,0,.45))">
  ${[0, 1, 2, 3].map((i) => `<g transform="rotate(${-12 + i * 7} 210 210) translate(${i * 6} ${-i * 4})"><rect x="40" y="40" width="340" height="340" fill="${['#B08A5A', '#A07C4E', '#BC9766', '#A88250'][i]}" stroke="#1A1612" stroke-width="5"/><circle cx="210" cy="210" r="70" fill="#E9DCBC" stroke="#1A1612" stroke-width="4"/><circle cx="210" cy="210" r="52" fill="#141414"/><circle cx="210" cy="210" r="22" fill="${['#A4241B', '#2350A0', '#C8962F', '#3A6A3A'][i]}"/></g>`).join('')}
  <text x="210" y="365" text-anchor="middle" font-family="Special Elite, monospace" font-size="22" fill="#1A1612">78 rpm · shellac</text></svg>`;
// a phone lying face down (back of the phone)
export const phoneBack = (w = 230) => `<svg viewBox="0 0 230 440" width="${w}" style="display:block;filter:drop-shadow(0 16px 14px rgba(0,0,0,.5))"><rect x="5" y="5" width="220" height="430" rx="34" fill="#2E3238" stroke="#1A1612" stroke-width="6"/><rect x="22" y="22" width="96" height="96" rx="22" fill="#1E2126"/><circle cx="50" cy="50" r="16" fill="#0A0B0D" stroke="#5A5E66" stroke-width="3"/><circle cx="90" cy="50" r="16" fill="#0A0B0D" stroke="#5A5E66" stroke-width="3"/><circle cx="50" cy="90" r="16" fill="#0A0B0D" stroke="#5A5E66" stroke-width="3"/></svg>`;
// a cassette with a handwritten label
export const cassette = (w = 380, label = 'hiplife mix ’97') => `<svg viewBox="0 0 400 260" width="${w}" style="display:block;overflow:visible;filter:drop-shadow(0 16px 14px rgba(0,0,0,.45))"><rect x="6" y="6" width="388" height="248" rx="16" fill="#2B2B30" stroke="#1A1612" stroke-width="6"/><rect x="34" y="28" width="332" height="120" rx="8" fill="#F1E6C8" stroke="#1A1612" stroke-width="4"/><text x="200" y="74" text-anchor="middle" font-family="Caveat, cursive" font-weight="700" font-size="44" fill="#2350A0">${label}</text><rect x="110" y="96" width="180" height="44" rx="20" fill="#1A1612"/><circle cx="148" cy="118" r="15" fill="#E9D8B4"/><circle cx="252" cy="118" r="15" fill="#E9D8B4"/><path d="M110 254 L 132 196 L 268 196 L 290 254 Z" fill="#3A3A40" stroke="#1A1612" stroke-width="5"/></svg>`;
// reel-to-reel tape deck (government recording studio)
export function reelDeck(p, t0, t1, { x, y, w = 520, id = p.id_('rd') } = {}) {
  const D = t1 - t0 + 0.6; [0, 1].forEach((k) => p.tl.push(`tl.fromTo("#${id}-r${k}", {rotation:0}, {rotation:${Math.round(D * 140)}, duration:${r3(D)}, ease:"none", svgOrigin:"0 0"}, ${r3(t0)});`));
  const reel = (cx, k) => `<g transform="translate(${cx} 150)"><g id="${id}-r${k}"><circle r="104" fill="#C9CCD1" stroke="#1A1612" stroke-width="6"/><circle r="${k ? 60 : 92}" fill="#3A2A20"/>${[0, 120, 240].map((d) => `<path d="M0 0 L 0 -80" stroke="#C9CCD1" stroke-width="26" transform="rotate(${d})"/>`).join('')}<circle r="16" fill="#1A1612"/></g></g>`;
  return `<svg style="position:absolute;left:${x}px;top:${y}px" width="${w}" viewBox="0 0 520 420"><rect x="6" y="6" width="508" height="408" rx="18" fill="#6E6A62" stroke="#1A1612" stroke-width="6"/>${reel(140, 0)}${reel(380, 1)}<path d="M140 254 L 260 300 L 380 254" fill="none" stroke="#3A2A20" stroke-width="6"/><rect x="200" y="290" width="120" height="40" rx="6" fill="#2A2A2C"/>${[0, 1, 2, 3, 4].map((i) => `<rect x="${70 + i * 80}" y="350" width="56" height="36" rx="6" fill="${i === 4 ? '#A4241B' : '#D8D6D0'}" stroke="#1A1612" stroke-width="4"/>`).join('')}</svg>`;
}
// an empty or occupied cinema: rows of seat backs, a curtain stage, a figure on stage (back of the head in the front row)
export function cinema(p, t0, t1, { seed = 8, performer = 'singer', bpm = 66, frontFigure = true } = {}) {
  const id = p.id_('ci'), R = mul(seed);
  loop(p, `#${id}-pf`, { rotation: -2 }, { rotation: 2 }, 60 / bpm, t0, t1);
  const rows = Array.from({ length: 4 }, (_, r) => Array.from({ length: 13 }, (_, i) => { const x = i * 156 + (r % 2 ? 78 : 0) - 40, y = 780 + r * 90, s = 1 + r * 0.22;
    const head = R() < 0.85 ? `<circle cx="0" cy="-70" r="${r3(26 * s)}" fill="#07060A"/>` : '';
    return `<g transform="translate(${r3(x)} ${r3(y)}) scale(${r3(s)})">${head}<rect x="-60" y="-50" width="120" height="110" rx="18" fill="#3A1418" stroke="#120608" stroke-width="5"/></g>`; }).join('')).join('');
  return `<div style="position:absolute;inset:0;overflow:hidden;background:#0B0608">
    <div style="position:absolute;left:180px;top:60px;width:1560px;height:620px;background:radial-gradient(ellipse 30% 70% at 50% 20%, rgba(170,200,255,.55), rgba(20,20,40,.0) 70%), #1A0E14"></div>
    ${svgWrap(`<path d="M180 60 Q 300 400 260 680 L 180 680 Z M1740 60 Q 1620 400 1660 680 L 1740 680 Z" fill="#6A1018"/><rect x="180" y="40" width="1560" height="50" fill="#4A0A10"/><rect x="180" y="660" width="1560" height="30" fill="#2A1A10"/>` + placed(`${id}-pf`, performer, 960, 660, 460, { col: '#05040A' }) + rows)}
    </div>`;
}
