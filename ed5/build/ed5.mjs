// Gold Coast Palava — Edition 5: "Who Killed the Judges?"
// House style: gold-coast-palava-edit skill. Run with GCP_WORK=/home/user/gcp/ed5/work GCP_EDITION="EDITION 5".
// New in Ed2: the living Nest (nestlive.mjs) plays like a real shot whenever the Nest is on screen; denser, clearer SFX.
import fs from 'node:fs';
import path from 'node:path';
import { Part, cuer, SP } from '/home/user/gcp/build/lib.mjs';
import { banner, BANNER_CSS } from '/home/user/gcp/build/banner.mjs';
import { combo1 } from '/home/user/gcp/build/combo1.mjs';
import { livingNest } from '/home/user/gcp/ed2/build/nestlive.mjs';
import { ART } from './art5.mjs';
import * as M from './maps.mjs';

const WORK = '/home/user/gcp/ed5/work';
const plan = JSON.parse(fs.readFileSync(path.join(WORK, 'timeline.json'), 'utf8'));
const P = Object.fromEntries(plan.parts.map((p) => [p.id, p]));
const ORDER = plan.parts.filter((p) => !p.id.includes('~'));
const seg = (id, fromPart, label, toEnd = false) => {
  const i = ORDER.findIndex((p) => p.id === fromPart);
  const T0 = P[fromPart].T0, T1 = !toEnd && i + 1 < ORDER.length ? ORDER[i + 1].T0 : plan.total;
  const pieces = plan.parts.filter((p) => p.kind === 'vo' && p.T0 >= T0 - 1e-6 && p.T0 < T1 - 1e-6).map((p) => ({ vo_in: p.vo_in, vo_out: p.vo_out, local0: +(p.T0 - T0).toFixed(3) }));
  return { id, T0, dur: +(T1 - T0).toFixed(3), label, pieces };
};
export const SEGMENTS = {
  cold: seg('cold', 'cold-open', 'THE NEST · TONIGHT'),
  combo1: seg('combo1', 'combo1', ''),
  nest: seg('nest', 'nest', 'THE NEST · THE PRICE'),
  front: seg('front', 'front-page', 'FRONT PAGE'),
  headlead: seg('headlead', 'head-lead', 'LEAD STORY'),
  lead: seg('lead', 'lead', 'LEAD STORY · FOUR NAMES, ONE CURFEW'),
  wire: seg('wire', 'wire', 'THE WIRE · ACCRA, 30 JUNE 1982'),
  palava: seg('palava', 'palava', 'THE PALAVA DESK'),
  thennow: seg('thennow', 'then-now', 'THEN v NOW'),
  headteam: seg('headteam', 'head-team', 'THE TEAM ASIDE'),
  team: seg('team', 'team', 'THE TEAM ASIDE'),
  editor: seg('editor', 'editor', "EDITOR'S NOTE"),
  headletters: seg('headletters', 'head-letters', 'LETTERS PAGE'),
  letters: seg('letters', 'letters', 'LETTERS PAGE'),
  dispatch: seg('dispatch', 'dispatch', 'DISPATCH', true),
};
SEGMENTS.dispatch.dur = +(P.credits.T0 - SEGMENTS.dispatch.T0).toFixed(3);
SEGMENTS.credits = { id: 'credits', T0: P.credits.T0, dur: +(plan.total - P.credits.T0).toFixed(3), label: '', pieces: [] };
{ const c0 = SEGMENTS.cold; const d = c0.T0; c0.T0 = 0; c0.dur = +(c0.dur + d).toFixed(3); c0.pieces = c0.pieces.map((q) => ({ ...q, local0: +(q.local0 + d).toFixed(3) })); }

const PILOT = '/home/user/gcp/project/media';
const STK = '/home/user/gcp/ed2/media/stickers_cut', STK4 = '/home/user/gcp/ed5/media/stickers_cut', STK1 = '/home/user/gcp/ed1/media/stickers_cut';
const SFX = '/home/user/gcp/ed5/media/sfx', SFX1 = '/home/user/gcp/ed1/media/sfx';
const DRAWN = '/home/user/gcp/ed4/media/drawn';
const FONTS = '/home/user/gcp/ed5/build/node_modules/@fontsource';
const r3 = (v) => +(+v).toFixed(3);
const make = (key) => { const s = SEGMENTS[key]; const p = new Part({ ...s }); fontCss(p); { const k0 = p.kicker.bind(p); p.kicker = (t, at, col) => { p.ev(at); return k0(t, at, col); }; } return [p, cuer(s.pieces), s]; };
// Caveat (handwriting on the sticky note / red ink) and Special Elite (the Wire's dateline)
function fontCss(p) {
  p.css.push(`@font-face { font-family:'Caveat'; src:url('${p.asset(FONTS + '/caveat/files/caveat-latin-700-normal.woff2')}') format('woff2'); font-weight:700; }
@font-face { font-family:'Special Elite'; src:url('${p.asset(FONTS + '/special-elite/files/special-elite-latin-400-normal.woff2')}') format('woff2'); }
.hand { font-family:'Caveat', cursive; font-weight:700; }
.elite { font-family:'Special Elite', 'IBM Plex Mono', monospace; }`);
}
const st = (p, name, at, o = {}) => p.icon(name, at, { dir: STK, sfx: o.sfx ?? SFX1 + '/pop-2.wav', ...o });
const st1 = (p, name, at, o = {}) => p.icon(name, at, { dir: STK1, sfx: o.sfx ?? SFX1 + '/pop-2.wav', ...o });
const fx = (p, file, at, db = -16, len) => p.sfx.push({ file: file.startsWith('/') ? file : path.join(SFX, file), T: r3(p.T0 + at), db, ...(len ? { len } : {}) });
const cs = (c, ...qs) => { for (const q of qs) { try { return c(q); } catch {} } throw new Error('no cue: ' + qs.join(' | ')); };
const COLX = 150, COLY = 400, PITCH = 92;
const stack = (p, items, { x = COLX, y = COLY, pitch = PITCH } = {}) => items.filter(Boolean).map(([t, at, kind = 'chip light'], i) => p.chip(t, at, { kind, x, y: y + i * pitch })).join('');
const head = (p, kick, kat, text, tat, { size = 80, w = 940, x = 150, y = 140 } = {}) => `<div class="hl" style="left:${x}px;top:${y}px;width:${w}px">${p.kicker(kick, kat)}<h1 style="font-size:${size}px">${p.words(p.id_('h'), text, tat, { stagger: 0.06 })}</h1></div>`;
const RIGHT = { x: 1150, y: 170, w: 620 };
const away = (p, html, t, { y = -1300, rot = -10, x = 0 } = {}) => { const id = p.id_('aw');
  p.tl.push(`tl.to("#${id}", {y:${y}, x:${x}, rotation:${rot}, duration:0.55, ease:"power3.in", immediateRender:false}, ${r3(t)});`); p.ev(t); p.sound('whoosh-1.mp3', t, -20);
  return `<div id="${id}" style="position:absolute;inset:0;pointer-events:none">${html}</div>`; };
const nameCard = (p, at, { x = 110, y = 640, role, name, note = '' }) => {
  const id = p.id_('nm');
  p.tl.push(`tl.fromTo("#${id}", {xPercent:-120}, {xPercent:0, duration:${SP.heavy}, ease:"sp-heavy"}, ${r3(at)});`); p.ev(at);
  p.sound(SFX1 + '/whip.wav', at, -17);
  return `<div style="position:absolute;left:0;top:${y}px;overflow:hidden;padding-right:40px"><div id="${id}" style="margin-left:${x}px;background:#FCF5E8;padding:20px 34px;border-left:12px solid var(--red);box-shadow:10px 12px 0 rgba(26,22,18,.85)"><div class="mono" style="font-size:22px;letter-spacing:.2em;color:var(--red);font-weight:700">${role}</div><div style="font-family:'Playfair Display',serif;font-weight:900;font-size:56px;line-height:1.05">${name}</div>${note ? `<div class="mono" style="font-size:20px;margin-top:6px;color:var(--muted)">${note}</div>` : ''}</div></div>`;
};
// rolling counter (seek-safe GSAP innerText snap)
const counter = (p, at, to, { size = 170, color = 'var(--ink)', suffix = '', prefix = '', dur = 1.4, sfx = 'blip.wav' } = {}) => {
  // seek-safe rolling number: a stack of pre-set values, each snapped visible in turn (the renderer ignores innerText tweens)
  const id = p.id_('ct'), N = Math.min(14, Math.max(2, to)), vals = [];
  for (let k = 0; k <= N; k++) { const e = 1 - Math.pow(1 - k / N, 2); vals.push(Math.round(to * e)); }
  const fmt = (v) => v.toLocaleString('en-GB');
  const spans = vals.map((v, k) => { const t0 = at + dur * k / N;
    if (k > 0) p.tl.push(`tl.set("#${id}-${k}", {opacity:1}, ${r3(t0)});`);
    if (k < N) p.tl.push(`tl.set("#${id}-${k}", {opacity:0}, ${r3(at + dur * (k + 1) / N)});`);
    return `<span id="${id}-${k}" style="${k ? 'position:absolute;left:0;top:0;opacity:0' : ''}">${prefix}${fmt(v)}${suffix}</span>`; }).join('');
  p.ev(at); p.ev(at + dur);
  for (let k = 0; k < 5; k++) fx(p, sfx, at + k * dur / 6, -26);
  fx(p, 'register.wav', at + dur - 0.1, -22);
  return `<span style="position:relative;display:inline-block;font-family:'Playfair Display',serif;font-weight:900;font-size:${size}px;color:${color};white-space:nowrap"><span style="visibility:hidden">${prefix}${fmt(to)}${suffix}</span><span style="position:absolute;left:0;top:0">${spans}</span></span>`;
};
// a card that grows in (cream, ink border, hard shadow)
const card = (p, inner, at, { x, y, w, rot = 0, pad = '24px 30px', bg = '#FCF5E8', sfx = true } = {}) => { const id = p.id_('cd');
  if (at != null) { p.grow(id, at, { from: 0.8, dy: 30, rot }); if (sfx) fx(p, SFX1 + '/paper-slap.wav', at + 0.15, -18); }
  return `<div id="${id}" style="position:absolute;left:${x}px;top:${y}px;width:${w}px;background:${bg};border:4px solid var(--ink);box-shadow:10px 12px 0 var(--ink);padding:${pad};transform:rotate(${rot}deg)">${inner}</div>`; };
const mono = (t, { size = 22, color = 'var(--red)' } = {}) => `<div class="mono" style="font-size:${size}px;font-weight:700;letter-spacing:.2em;color:${color}">${t}</div>`;
const H = (p, t, at, size = 60, stagger = 0.06) => `<div style="font-family:'Playfair Display',serif;font-weight:900;font-size:${size}px;line-height:1.05;margin-top:8px">${p.words(p.id_('w'), t, at, { stagger })}</div>`;
// the Nest's room sound under every living-Nest shot: room tone (fan, insects, lagoon) + the clock ticking each second
const nestBed = (p, t0, t1, db = -22) => {
  for (let t = t0; t < t1 - 0.5; t += 19) fx(p, 'nest-room.wav', t, db, Math.min(20, t1 - t));
  for (let t = Math.ceil(t0) + 0.02; t < t1; t += 1) fx(p, 'tick.wav', t, -33);
};
// a gold pin on a spot in the living Nest (label card beside it)
const pin = (p, txt, x, y, at, dx = 40, dy = -78) => { const id = p.id_('pin'); p.grow(id, at, { preset: 'snappy', dy: 20, from: 0.6 }); fx(p, SFX1 + '/pop-1.wav', at, -16);
  return `<div id="${id}" style="position:absolute;left:${x - 10}px;top:${y - 10}px"><div style="width:20px;height:20px;border-radius:50%;background:var(--gold);box-shadow:0 0 0 7px rgba(201,150,47,.35)"></div><div style="position:absolute;left:${dx}px;top:${dy}px;white-space:nowrap;background:#FCF5E8;border:3px solid var(--ink);box-shadow:6px 7px 0 var(--ink);padding:8px 18px;font-family:'GCP Round',sans-serif;font-weight:700;font-size:28px">${txt}</div></div>`; };

// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// Edition 3 building blocks
// a code-drawn sticker (art.mjs) that springs in like the Canva stickers, with a life loop
const art = (p, name, at, { x = 0, y = 0, w = 300, rot = 0, life = 'bob', until, sfx = SFX1 + '/pop-2.wav', db = -16, abs = true } = {}) => {
  const id = p.id_('ar');
  p.tl.push(`tl.fromTo("#${id}", {opacity:0}, {opacity:1, duration:0.1, ease:"none"}, ${r3(at)});`);
  p.tl.push(`tl.fromTo("#${id}", {scale:0.2, rotation:${rot + (p.uid % 2 ? -22 : 22)}, y:40}, {scale:1, rotation:${rot}, y:0, duration:${SP.playful}, ease:"sp-playful"}, ${r3(at)});`);
  if (until && until > at + 1.2) { const L = { bob: [{ y: -10 }, 1.6], sway: [{ rotation: rot + 6 }, 1.3], pulse: [{ scale: 1.06 }, 0.9], jiggle: [{ rotation: rot - 4, y: -4 }, 0.22], float: [{ y: -18 }, 2.2] }[life] || [{ y: -10 }, 1.6];
    p.tl.push(`tl.to("#${id}", ${JSON.stringify({ ...L[0], duration: L[1], ease: 'sine.inOut', repeat: Math.max(0, Math.floor((until - at - 0.8) / L[1]) - 1), yoyo: true, immediateRender: false })}, ${r3(at + 0.8)});`); }
  if (sfx) fx(p, sfx, at + 0.03, db);
  p.ev(at);
  // Canva sticker when one exists (Olahub's Team), else the code-drawn fallback (the hands stay code-drawn)
  const cv = `${STK4}/${name}.png`;
  const inner = fs.existsSync(cv) ? `<img src="${p.asset(cv)}" class="sticker" style="width:${w}px;display:block">` : ART[name](w);
  return `<div id="${id}" style="${abs ? `position:absolute;left:${x}px;top:${y}px;` : 'display:inline-block;'}width:${w}px;opacity:0;transform-origin:50% 80%">${inner}</div>`;
};
/**
 * The glued string map: a card with real country shapes; borders drawn on as string (red Britain, blue France,
 * black Germany), extra historical lines, pins with Special Elite labels. Returns html; strings draw on at `at`.
 */
const stringMap = (p, { x = 0, y = 0, w = 1920, h = 1080, bbox = [-3.6, 4.4, 2.2, 11.5], card = true, fills = [], strings = [], lines = [], pins = [], extra = () => '', id = p.id_('sm') } = {}) => {
  const P = M.projection(bbox, w, h);
  const draw = (sid, at, dur) => { p.tl.push(`tl.fromTo("#${sid}", {strokeDasharray:1000, strokeDashoffset:1000}, {strokeDashoffset:0, duration:${dur}, ease:"power1.inOut"}, ${r3(at)});`);
    p.tl.push(`tl.fromTo("#${sid}-t", {opacity:0}, {opacity:1, duration:0.1, ease:"none"}, ${r3(at + dur)});`); p.ev(at); fx(p, 'peel.wav', at, -24, Math.min(1.2, dur)); };
  const fl = fills.map((f) => { const fid = p.id_('fl'); if (f.at != null) { p.tl.push(`tl.fromTo("#${fid}", {opacity:0}, {opacity:${f.op ?? 1}, duration:${f.dur ?? 0.6}, ease:"power1.out"}, ${r3(f.at)});`); p.ev(f.at); }
    const d = f.d ? f.d(P) : M.countryPath(P, f.country);
    const cl = f.clip === 'BT' ? `${id}-bt` : f.clip === 'GH' ? `${id}-gh` : f.clip;
    return `<path id="${fid}" d="${d}" fill="${f.fill}" ${cl ? `clip-path="url(#${cl})"` : ''} opacity="${f.at != null ? 0 : (f.op ?? 1)}" ${f.stroke ? `stroke="${f.stroke}" stroke-width="2"` : ''}/>`; }).join('');
  const st = strings.map((s) => { const sid = p.id_('ss'); if (s.at != null) draw(sid, s.at, s.dur ?? 1.6);
    return M.stringPath(s.d ? s.d(P) : M.countryPath(P, s.country), M.COL[s.color] || s.color, { id: sid, w: s.w ?? 6 }).replace(`id="${sid}"`, `id="${sid}" ${s.at != null ? 'stroke-dasharray="1000" stroke-dashoffset="1000"' : ''}`).replace(`id="${sid}-t"`, `id="${sid}-t" ${s.at != null ? 'opacity="0"' : ''}`); }).join('');
  const ln = lines.map((s) => { const sid = p.id_('sl'); if (s.at != null) draw(sid, s.at, s.dur ?? 1.4);
    return M.stringPath(s.d(P), M.COL[s.color] || s.color, { id: sid, w: s.w ?? 7, twist: s.twist ?? true }).replace(`id="${sid}"`, `id="${sid}" ${s.at != null ? 'stroke-dasharray="1000" stroke-dashoffset="1000"' : ''}`).replace(`id="${sid}-t"`, `id="${sid}-t" ${s.at != null ? 'opacity="0"' : ''}`); }).join('');
  const pn = pins.map((q) => { const [px, py] = P(M.PLACE[q.place] || q.ll); const pid = p.id_('pn');
    if (q.at != null) { p.tl.push(`tl.fromTo("#${pid}", {opacity:0, scale:2.2}, {opacity:1, scale:1, duration:${SP.snappy}, ease:"sp-snappy"}, ${r3(q.at)});`); p.ev(q.at); fx(p, 'pin.wav', q.at, -14); }
    const dx = q.dx ?? 18, dy = q.dy ?? -50;
    return `<g id="${pid}" style="transform-origin:${px}px ${py}px" ${q.at != null ? 'opacity="0"' : ''}><circle cx="${px}" cy="${py}" r="${q.r ?? 9}" fill="${q.color ?? '#C8962F'}" stroke="#1A1612" stroke-width="3"/>${q.label ? `<g transform="translate(${px + dx} ${py + dy})"><rect x="0" y="0" width="${q.label.length * (q.fs ?? 22) * 0.62 + 24}" height="${(q.fs ?? 22) + 16}" fill="#FCF5E8" stroke="#1A1612" stroke-width="3"/><text x="12" y="${(q.fs ?? 22) + 4}" font-family="Special Elite, IBM Plex Mono, monospace" font-size="${q.fs ?? 22}" fill="#1A1612">${q.label}</text></g>` : ''}</g>`; }).join('');
  const bg = card ? `<rect x="0" y="0" width="${w}" height="${h}" fill="#EFE4C8"/><rect x="0" y="0" width="${w}" height="${h}" fill="#EFE4C8" filter="url(#cardgrain)"/>` : '';
  return { html: `<svg id="${id}" style="position:absolute;left:${x}px;top:${y}px;overflow:hidden" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${M.STRING_DEFS}<defs><clipPath id="${id}-bt" clip-path="url(#${id}-gh)"><path d="${M.btClip(P)}"/></clipPath><clipPath id="${id}-gh"><path d="${M.countryPath(P, 'Ghana')}"/></clipPath></defs>${bg}${fl}${extra(P, id)}${st}${ln}${pn}</svg>`, P, id };
};
// the five neighbours as faint card shapes, with their strings (modern borders, colonial colours)
const WEST_AFRICA = (at0, step = 0.5) => ({
  fills: [{ country: "Côte d'Ivoire", fill: '#E6D9B8' }, { country: 'Burkina Faso', fill: '#E6D9B8' }, { country: 'Togo', fill: '#E3D3AE' }, { country: 'Benin', fill: '#E6D9B8' }, { country: 'Ghana', fill: '#F3E9CF' }],
  strings: [{ country: "Côte d'Ivoire", color: 'blue', at: at0 == null ? null : at0 + step, dur: 2 }, { country: 'Burkina Faso', color: 'blue', at: at0 == null ? null : at0 + 2 * step, dur: 2 },
    { country: 'Benin', color: 'blue', at: at0 == null ? null : at0 + 4 * step, dur: 1.6 }, { country: 'Togo', color: 'black', at: at0 == null ? null : at0 + 3 * step, dur: 1.6 }, { country: 'Ghana', color: 'red', at: at0, dur: 2.2 }],
});
// a fingertip that follows a list of [x,y] points (keyframes), pausing at the last one
const fingertip = (p, pts, t0, t1, { w = 190 } = {}) => { const id = p.id_('fg');
  const seg = (t1 - t0) / pts.length;
  p.tl.push(`tl.fromTo("#${id}", {opacity:0}, {opacity:1, duration:0.2, ease:"none"}, ${r3(t0)});`);
  p.tl.push(`tl.fromTo("#${id}", {x:${pts[0][0]}, y:${pts[0][1]}}, {keyframes:${JSON.stringify(pts.slice(1).map(([x, y]) => ({ x, y, duration: r3(seg), ease: 'sine.inOut' })))}}, ${r3(t0)});`);
  p.ev(t0); p.ev((t0 + t1) / 2);
  return `<div id="${id}" style="position:absolute;left:${-w * 0.14}px;top:${-w * 0.49}px;width:${w}px;opacity:0;pointer-events:none">${ART.finger(w)}</div>`; };

// ---------------------------------------------------------------------------
// Edition 5 building blocks — night, rain, paper. People appear only as typed cards (script rule: no photographs of
// the victims, the accused or any public figure).
const NOTES = '/home/user/gcp/ed4/media/notes', REAL5 = '/home/user/gcp/ed5/media/real';
const isImg = (f) => { try { const b = fs.readFileSync(f); return b.length > 5000 && ((b[0] === 0xFF && b[1] === 0xD8) || (b[0] === 0x89 && b[1] === 0x50)); } catch { return false; } };
const realImg = (k) => ['.png', '.jpg'].map((e) => `${REAL5}/${k}${e}`).find(isImg);
// the shared table at night: dark wood, one green-shaded desk lamp making a warm pool
const TABLE = (pool = [960, 520]) => `<div style="position:absolute;inset:0;background:
  repeating-linear-gradient(92deg, rgba(0,0,0,.14) 0 3px, transparent 3px 41px), linear-gradient(180deg, #5A3820 0%, #4A2E1A 100%)"></div>
  <div style="position:absolute;inset:0;background:radial-gradient(ellipse 52% 60% at ${pool[0]}px ${pool[1]}px, rgba(255,214,140,.38) 0%, rgba(255,190,110,.12) 45%, rgba(0,0,0,.55) 80%)"></div>
  <div style="position:absolute;inset:0;box-shadow:inset 0 0 260px rgba(0,0,0,.75)"></div>`;
// a manila folder seen from above, typed label, a yellow sticky note on it (note text hidden until opened)
const folder = (p, at, label, { x, y, w = 380, rot = 0, note = '…', noteAt, id = p.id_('fd'), noteSize = 34 } = {}) => {
  if (at != null) { p.grow(id, at, { rot, from: 0.7, preset: 'default', dy: -40 }); fx(p, 'rustle.wav', at, -14); fx(p, SFX1 + '/paper-slap.wav', at + 0.25, -16); }
  const nid = p.id_('nt');
  if (noteAt != null) { p.tl.push(`tl.fromTo("#${nid}", {scale:1, y:0, rotation:-4}, {scale:1.35, y:-60, rotation:-2, duration:${SP.default}, ease:"sp-default"}, ${r3(noteAt)});`); p.ev(noteAt); fx(p, 'rustle.wav', noteAt, -12); }
  return `<div id="${id}" style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${Math.round(w * 1.25)}px;transform:rotate(${rot}deg)">
    <div style="position:absolute;left:0;top:18px;right:0;bottom:0;background:linear-gradient(170deg,#D9B77A,#C9A361);border-radius:6px;box-shadow:0 26px 40px -16px rgba(0,0,0,.7)"></div>
    <div style="position:absolute;left:24px;top:0;width:150px;height:30px;background:#D9B77A;border-radius:8px 8px 0 0"></div>
    <div class="elite" style="position:absolute;left:24px;right:24px;top:56px;background:#F4EEDF;padding:8px 12px;font-size:${Math.round(w / 15)}px;line-height:1.15;color:#1A1612">${label}</div>
    <div id="${nid}" style="position:absolute;left:${Math.round(w * 0.18)}px;top:${Math.round(w * 0.55)}px;width:${Math.round(w * 0.64)}px;padding:22px 14px;background:linear-gradient(180deg,#F8E36A,#F2D643);box-shadow:0 10px 16px -8px rgba(0,0,0,.6);transform:rotate(-4deg);text-align:center;transform-origin:50% 50%">
      <div class="hand" style="font-size:${noteSize}px;line-height:1.05;color:#1A1612">${note}</div></div></div>`;
};
// a typed file card for a person (no portrait): name, age, one line
const fileCard = (p, at, { x, y, w = 760, rot = 0, name, meta = '', line = '', red = false } = {}) => {
  const id = p.id_('fc'); if (at != null) { p.grow(id, at, { rot, from: 0.85, preset: 'default', dy: 50 }); fx(p, 'thump.wav', at + 0.2, -16); fx(p, '/home/user/gcp/project/media/sfx/typewriter-1.mp3', at + 0.1, -22, 1.2); }
  return `<div id="${id}" style="position:absolute;left:${x}px;top:${y}px;width:${w}px;background:#F4EEDF;border-top:14px solid ${red ? 'var(--red)' : '#C9A361'};box-shadow:0 22px 34px -14px rgba(0,0,0,.6);padding:22px 30px;transform:rotate(${rot}deg)">
    <div class="elite" style="font-size:44px;line-height:1.1">${name}</div>${meta ? `<div class="elite" style="font-size:26px;color:#5A4A30;margin-top:6px">${meta}</div>` : ''}${line ? `<div style="font-family:'Playfair Display',serif;font-size:28px;line-height:1.25;margin-top:10px">${line}</div>` : ''}</div>`;
};
// dateline card (Special Elite, typed in)
const dateline = (p, at, text, { x = 150, y = 130, w = 1300, size = 50 } = {}) => card(p, `<div class="elite" style="font-size:${size}px;line-height:1.2">${p.typed(text, at + 0.1, { cps: 22, cls: 'elite' })}</div>`, at, { x, y, w });
const timeline = (p, events, { y = 930, x0 = 150, x1 = 1770, t0, dark = false } = {}) => {
  const lid = p.id_('tl'); p.tl.push(`tl.fromTo("#${lid}", {scaleX:0}, {scaleX:1, duration:${SP.heavy}, ease:"sp-heavy"}, ${r3(t0)});`); p.ev(t0);
  const col = dark ? '#F4EEDF' : 'var(--ink)';
  const ev = events.map(([lbl, txt, at], i) => { const id = p.id_('te'), x = x0 + (x1 - x0) * (i + 0.5) / events.length;
    p.tl.push(`tl.fromTo("#${id}", {y:60, opacity:0}, {y:0, opacity:1, duration:${SP.snappy}, ease:"sp-snappy"}, ${r3(at)});`); p.ev(at); fx(p, 'pin.wav', at, -18);
    return `<div id="${id}" style="position:absolute;left:${r3(x - 160)}px;top:${y - 84}px;width:320px;text-align:center;opacity:0"><div class="mono" style="font-size:24px;font-weight:700;color:${dark ? '#E9C46A' : 'var(--red)'};letter-spacing:.12em">${lbl}</div><div style="font-family:'Playfair Display',serif;font-weight:700;font-size:26px;line-height:1.1;color:${col}">${txt}</div><div style="width:18px;height:18px;border-radius:50%;background:var(--gold);border:4px solid ${col};margin:10px auto 0"></div></div>`; }).join('');
  return `<div id="${lid}" style="position:absolute;left:${x0}px;top:${y + 8}px;width:${x1 - x0}px;height:6px;background:${col};transform-origin:0 50%"></div>${ev}`;
};
const split = (p, at, [la, ta], [lb, tb], { y = 330, atB } = {}) => card(p, `${mono(la, { size: 24, color: 'var(--ink)' })}<div style="font-family:'Playfair Display',serif;font-size:36px;line-height:1.25;margin-top:14px">${ta}</div>`, at, { x: 150, y, w: 760, pad: '30px 36px' })
  + card(p, `${mono(lb, { size: 24, color: 'var(--ink)' })}<div style="font-family:'Playfair Display',serif;font-size:36px;line-height:1.25;margin-top:14px">${tb}</div>`, atB ?? at + 0.4, { x: 1010, y, w: 760, pad: '30px 36px' });
// rain: seeded streaks falling on loops (pure GSAP, seek-safe)
const rain = (p, t0, t1, { n = 80, seed = 5, alpha = .55 } = {}) => {
  let a = seed * 9301 + 49297; const R = () => ((a = (a * 9301 + 49297) % 233280) / 233280);
  return Array.from({ length: n }, () => { const id = p.id_('rn'), x = R() * 2000 - 40, per = 0.45 + R() * 0.4, len = 50 + R() * 70;
    p.tl.push(`tl.fromTo("#${id}", {y:-220}, {y:1260, duration:${r3(per)}, ease:"none", repeat:${Math.max(0, Math.ceil((t1 - t0) / per))}}, ${r3(t0 - R() * per)});`);
    return `<i id="${id}" style="position:absolute;left:${r3(x)}px;top:0;width:2px;height:${r3(len)}px;background:linear-gradient(transparent, rgba(220,230,240,${alpha}));transform:rotate(10deg)"></i>`; }).join('');
};
const rainBed = (p, t0, t1, db = -28) => { for (let t = t0; t < t1 - 0.5; t += 11) fx(p, 'rain-heavy.wav', t, db, Math.min(12, t1 - t)); };
// Accra at night under curfew: dark sky, one streetlight cone, wet road with reflections, optionally the jeep
const NIGHT = (p, { jeep = false, at = null } = {}) => `<div style="position:absolute;inset:0;background:linear-gradient(180deg,#0E1116 0%,#1B2028 55%,#14181E 100%)"></div>
  <div style="position:absolute;left:0;right:0;top:640px;bottom:0;background:linear-gradient(180deg,#22272F,#101317)"></div>
  <div style="position:absolute;left:1240px;top:120px;width:16px;height:560px;background:#2A2F36"></div><div style="position:absolute;left:1180px;top:110px;width:110px;height:22px;background:#2A2F36;border-radius:6px"></div>
  <div style="position:absolute;left:980px;top:130px;width:560px;height:620px;background:radial-gradient(ellipse 50% 100% at 50% 0%, rgba(255,226,160,.42), transparent 70%);clip-path:polygon(40% 0, 60% 0, 100% 100%, 0 100%)"></div>
  <div style="position:absolute;left:1050px;top:700px;width:420px;height:200px;background:radial-gradient(ellipse at 50% 30%, rgba(255,226,160,.22), transparent 70%)"></div>
  ${jeep ? `<div style="position:absolute;left:320px;top:520px">${art(p, 'jeep', at, { abs: false, w: 620, life: 'float', until: p.dur, sfx: null })}</div>` : ''}
  <div style="position:absolute;inset:0;filter:none;background:rgba(0,0,0,.08)"></div>`;
const BW = 'filter:grayscale(1) contrast(1.08) brightness(.95)';

// ---------------------------------------------------------------------------
// COLD OPEN — no music. Late night, heavy rain on the louvres; top-down: four brown folders, a sticky note on each,
// an old radio beside them; slow push-in across the notes. Hands only.
export function cold() {
  const [p, c, s] = make('cold');
  const b = (...q) => cs(c, ...q);
  const aEnd = b('and on the shared') - 0.1, bEnd = b('whose handwriting') - 0.1;
  const N = livingNest(p, 0, aEnd, { grade: 'night', truck: 34, seed: 51, start: { scale: 1.12, x: 0, y: 0 }, glassExtra: rain(p, 0, aEnd + 0.6, { n: 90, alpha: .6 }) });
  N.aim('window', 1.5, 0.6); N.aim([900, 560], 1.3, b('like one big') - 0.2);
  p.scene(0, aEnd, `${N.html}
    ${card(p, `${mono(p.typed('TONIGHT · THE NEST', 0.3, { cps: 18 }))}${H(p, 'Heavy rain on *the louvres.*', 0.6, 60)}`, 0.2, { x: 110, y: 120, w: 820 })}
    ${p.chip('Accra sounds like one big typewriter', b('like one big'), { kind: 'chip gold', x: 110, y: 470 })}`, { bg: 'none', enter: 'cut', drift: 0 });
  rainBed(p, 0, s.dur + 0.5, -24); fx(p, 'thunder.wav', 1.2, -24);
  for (let k = 0; k < 8; k++) fx(p, 'key.wav', b('like one big') + 0.2 + k * 0.18, -24);
  const zoom = p.id_('zm');
  p.tl.push(`tl.fromTo("#${zoom}", {scale:1, x:0, y:0}, {scale:1.32, x:-300, y:-220, duration:${r3(bEnd - b('on each folder') + 0.5)}, ease:"sine.inOut"}, ${r3(b('on each folder'))});`); p.ev(b('on each folder'));
  const L = ['INVESTIGATION BOARD · 1982', 'ATTORNEY-GENERAL · 1983', 'TRIBUNAL · 1983', 'RECONCILIATION COMMISSION · 2004'];
  const fol = L.map((l, i) => folder(p, b('four brown folders') + i * 0.3, l, { x: 150 + i * 420, y: 260, w: 360, rot: [-3, 2, -1, 3][i], note: '<span style="font-size:22px;letter-spacing:.1em">~~ ~~~ ~~</span>' })).join('');
  p.scene(aEnd, bEnd, `<div id="${zoom}" class="wrap" style="transform-origin:0 0">${TABLE([960, 560])}${fol}
      ${art(p, 'radio', b('each labelled') + 0.3, { x: 1500, y: 780, w: 300, rot: 4, life: 'bob', until: bEnd, sfx: 'rustle.wav', db: -18 })}
      ${art(p, 'lamp', aEnd + 0.2, { x: 60, y: 760, w: 240, rot: -4, life: 'bob', until: bEnd, sfx: '/home/user/gcp/ed5/media/sfx/bulb.wav', db: -24 })}</div>
    ${card(p, `${mono('TOP-DOWN · THE SHARED TABLE')}${H(p, 'Four folders. A year and *a room* on each.', aEnd + 0.2, 46)}`, aEnd + 0.1, { x: 110, y: 50, w: 980 })}
    ${p.chip('every note answers the same question a little differently', b('and every note'), { kind: 'chip gold', x: 110, y: 960 })}`, { bg: 'none', enter: 'wipeU', drift: 0 });
  p.scene(bEnd, s.dur, `${TABLE([960, 560])}
    ${card(p, `${H(p, 'Whose handwriting?', bEnd + 0.15, 96)}<div class="sub" style="font-size:42px;margin-top:10px">${p.words(p.id_('wh'), 'I will tell you *before we close.*', b('i will tell you'), { stagger: 0.07 })}</div>`, bEnd + 0.05, { x: 110, y: 560, w: 940 })}
    ${folder(p, null, 'TRIBUNAL · 1983', { x: 1250, y: 180, w: 420, rot: 3, note: '<span style="font-size:24px">~~~ ~~</span>' })}`, { bg: 'none', enter: 'cut', drift: 0.05 });
  fx(p, 'hit.wav', bEnd + 0.1, -14);
  p.mast = true;
  return p;
}

export function combo() { return combo1(SEGMENTS.combo1); }

// ---------------------------------------------------------------------------
// THE NEST — My people, what dey go on? Kofi; the price; missed Edition 3?
export function nest() {
  const [p, c, s] = make('nest');
  const b = (...q) => cs(c, ...q);
  const aEnd = b('and this fifth') - 0.1, bEnd = b('if you missed') - 0.1;
  const N = livingNest(p, 0, aEnd, { grade: 'night', truck: 36, seed: 53, start: { scale: 1.3, x: 160, y: -120 }, glassExtra: rain(p, 0, aEnd + 0.6, { n: 70, alpha: .55, seed: 9 }) });
  N.aim('typewriter', 1.7, 0.4); N.aim('laptop', 1.5, b('i am kofi') - 0.2); N.aim([960, 540], 1.1, b('this is the gold') - 0.1);
  p.scene(0, aEnd, `${N.html}
    ${card(p, `${H(p, 'My people, what dey *go on?*', 0.1, 84)}<div class="sub" style="font-size:46px;margin-top:14px">${p.words(p.id_('k'), 'I am *Kofi*, the Editor.', b('i am kofi'), { stagger: 0.08 })}</div>`, 0.05, { x: 110, y: 130, w: 980 })}
    <div style="position:absolute;left:110px;top:520px">${p.chip('THE GOLD COAST PALAVA', b('this is the gold'), { kind: 'chip red' })}</div>
    ${pin(p, 'the editor’s desk', 760, 720, b('i am kofi') + 0.4, 40, 30)}`, { bg: 'none', enter: 'cut', drift: 0 });
  nestBed(p, 0, aEnd + 0.4, -22);
  const m50 = b('about fifty megabytes', 'fifty megabytes'); const box = p.id_('pb');
  p.grow(box, m50 - 0.25, { rot: -1.5, preset: 'heavy', from: 0.7, dy: 40 }); fx(p, 'thump.wav', m50 + 0.1, -10);
  p.scene(aEnd, bEnd, `<div style="position:absolute;left:0;right:0;top:130px;display:flex;justify-content:center">${p.kicker('THE PRICE OF THIS FIFTH EDITION', aEnd + 0.15)}</div>
    <div style="position:absolute;left:0;right:0;top:210px;display:flex;justify-content:center"><div id="${box}" style="border:8px solid var(--ink);padding:20px 60px 34px;background:#FCF5E8;box-shadow:16px 18px 0 var(--ink)">
      <div class="mono" style="font-size:28px;font-weight:700;letter-spacing:.3em;color:var(--red)">PRICE · EDITION No. 5</div>
      <div style="font-family:'Playfair Display',serif;font-weight:900;font-size:220px;line-height:1;white-space:nowrap">${p.words('price', '≈ 50 MB', m50 + 0.05, { stagger: 0.1 })}</div></div></div>
    ${p.stamp('IF E DEY COST YOU DATA…', b('so if e dey', 'if e dey'), { x: 1150, y: 640, rot: 6, size: 40 })}
    ${p.chip('sit down well — tonight we carry a heavy story', b('sit down well'), { kind: 'chip red', x: 180, y: 760 })}`, { enter: 'wipeU' });
  const ec = (img, ed, title, x, at, rot) => { const id = p.id_('ec'); p.grow(id, at, { rot, from: 0.7, preset: 'heavy' }); fx(p, 'kachunk.wav', at + 0.1, -14);
    return `<div id="${id}" style="position:absolute;left:${x}px;top:170px;width:620px;background:#1A1612;padding:14px;box-shadow:0 40px 70px -24px rgba(60,40,10,.5)"><div style="position:relative;height:340px;background:${img}">
      <div style="position:absolute;left:0;right:0;bottom:0;padding:14px 18px;background:linear-gradient(transparent, rgba(0,0,0,.85))"><div class="mono" style="color:#C8962F;font-size:18px;letter-spacing:.2em;font-weight:700">GOLD COAST PALAVA · ${ed}</div><div style="font-family:'Playfair Display',serif;font-weight:900;font-size:34px;color:#FCF5E8;line-height:1.05">${title}</div></div>
      <div style="position:absolute;left:265px;top:110px;width:90px;height:90px;border-radius:50%;background:rgba(164,36,27,.92);display:flex;align-items:center;justify-content:center"><div style="width:0;height:0;border-left:34px solid #FCF5E8;border-top:22px solid transparent;border-bottom:22px solid transparent;margin-left:8px"></div></div></div></div>`; };
  p.scene(bEnd, s.dur, `${head(p, 'MISSED EDITION 3?', bEnd + 0.1, '*Watch it first.*', bEnd + 0.25, { size: 92, w: 760 })}
    ${ec(`radial-gradient(ellipse at 60% 45%, #E7D6B0 0%, #B9A57A 70%)`, 'EDITION 3', 'The Lines on the Map', 1150, bEnd + 0.4, 2)}
    ${p.chip('go back for it first', b('go back for it'), { kind: 'chip red', x: 150, y: 450 })}
    ${stack(p, [['Amo, The Discerning…', b('amo the discerning'), 'chip light'], ['…has a closest friend whose story was still to come', b('has a closest friend'), 'chip light']], { y: 560 })}
    ${p.stamp('TONIGHT IT COMES', b('tonight it comes'), { x: 1180, y: 720, rot: -5, size: 56 })}`, { enter: 'push' });
  return p;
}

// ---------------------------------------------------------------------------
// FRONT PAGE — five cards, type only.
const qcard = (p, at, { x, y, w, h, tag, q, rot = 0, lead = false, classified = false, fs = 40 }) => {
  const id = p.id_('qc');
  p.tl.push(`tl.fromTo("#${id}", {opacity:0}, {opacity:1, duration:0.08, ease:"none"}, ${r3(at)});`);
  p.tl.push(`tl.fromTo("#${id}", {y:-340, scale:1.25, rotation:${rot + (p.uid % 2 ? 14 : -14)}}, {y:0, scale:1, rotation:${rot}, duration:${SP.default}, ease:"sp-default"}, ${r3(at)});`);
  p.ev(at); p.sound('page-turn-3.mp3', at + 0.05, -18); fx(p, 'thump.wav', at + 0.3, lead ? -10 : -16); fx(p, 'key.wav', at + 0.32, -18);
  const style = classified ? 'background:#FCF5E8;border:3px dashed var(--ink);box-shadow:none' : '';
  return `<div id="${id}" class="card" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;${style}"><div class="lbl"><span>${classified ? 'CLASSIFIED' : 'FRONT PAGE'}</span><b>${tag}</b></div><h3 style="font-size:${fs}px">${q}</h3></div>`;
};
const photo5 = (p, src, at, { x, y, w, rot = 0, caption = '' }) => { const id = p.id_('ph'); p.grow(id, at, { rot, from: 0.85, preset: 'default', dy: 40 }); fx(p, SFX1 + '/paper-slap.wav', at + 0.2, -16);
  return `<div id="${id}" style="position:absolute;left:${x}px;top:${y}px;width:${w}px;background:#FCF5E8;padding:12px 12px 6px;box-shadow:0 26px 44px -18px rgba(0,0,0,.6);transform:rotate(${rot}deg)"><img src="${p.asset(src)}" style="width:100%;height:${Math.round(w * 0.52)}px;object-fit:cover;object-position:50% 30%;display:block;filter:grayscale(1) contrast(1.05)"><div class="mono" style="font-size:16px;padding:6px 2px 2px;color:#5A4A30">${caption}</div></div>`; };
export function front() {
  const [p, c, s] = make('front');
  const b = (...q) => cs(c, ...q);
  const aEnd = b('our lead') - 0.1;
  p.scene(0, aEnd, `${head(p, 'FRONT PAGE · THE HOUSE RULE', 0.1, 'Every headline is a *question.*', b('every headline') - 0.1, { size: 104, w: 1500, y: 260 })}
    ${p.chip('page one', 0.3, { kind: 'chip red', x: 150, y: 600 })}`, { enter: 'cut' });
  const q1 = b('who killed three'), q2 = b('what did a rainstorm'), q3 = b('why did the man'), q4 = b('and tucked in');
  const fc = p.id_('fc');
  [q2, q3, q4 + 1.2].forEach((t) => fx(p, 'swoop.wav', t + 0.2, -22));
  p.scene(aEnd, s.dur, `<div id="${fc}" class="wrap" style="transform-origin:0 0"><div class="hl" style="left:110px;top:100px;width:900px">${p.kicker('OUR LEAD', aEnd + 0.1)}</div>
    ${qcard(p, q1 - 0.15, { x: 110, y: 160, w: 880, h: 440, tag: '30 JUNE 1982', q: 'Who killed three High Court judges and a retired army officer — and why does Ghana still give <i style="color:var(--red)">more than one answer?</i>', rot: -1.5, lead: true, fs: 42 })}
    ${p.stamp('LEAD STORY', q1 + 0.6, { x: 640, y: 520, rot: -4, size: 40 })}
    ${qcard(p, q2, { x: 1040, y: 160, w: 770, h: 250, tag: 'THAT NIGHT', q: 'What did a <i style="color:var(--red)">rainstorm</i> save that the killers meant to burn?', rot: 1.2, fs: 40 })}
    ${qcard(p, q3, { x: 1040, y: 440, w: 770, h: 250, tag: 'THE BOARD', q: 'Why did the man called the <i style="color:var(--red)">mastermind</i> never stand trial?', rot: -1, fs: 40 })}
    ${qcard(p, q4, { x: 110, y: 690, w: 880, h: 190, tag: 'THE 1%', q: 'In this whole case, what has <i style="color:var(--red)">no court in Ghana</i> ever been asked to decide?', rot: -2, classified: true, fs: 30 })}
    ${photo5(p, '/home/user/gcp/ed5/media/people/martyrs-busts.jpg', q4 + 0.6, { x: 1040, y: 720, w: 400, rot: 2, caption: 'MARTYRS OF THE RULE OF LAW' })}</div>`, { enter: 'wipeL', drift: 0 });
  fx(p, 'thunder.wav', q2 + 0.6, -20);
  return p;
}

// ---------------------------------------------------------------------------
const heading = (key, title, sub = '') => () => {
  const s = SEGMENTS[key]; const p = new Part({ ...s }); p.mast = false;
  const id = p.id_('hd'), sid = p.id_('hs');
  p.tl.push(`tl.fromTo("#${id}", {yPercent:120}, {yPercent:0, duration:${SP.heavy}, ease:"sp-heavy"}, 0.12);`);
  if (sub) p.tl.push(`tl.fromTo("#${sid}", {yPercent:120}, {yPercent:0, duration:${SP.default}, ease:"sp-default"}, 0.55);`);
  p.ev(0.12); p.sound('whoosh-1.mp3', 0.0, -14); p.sound(SFX1 + '/paper-slap.wav', 0.35, -16);
  if (key === 'headlead') { p.sound(SFX1 + '/boom.wav', 0.1, -4); p.tl.push(`tl.to("#${id}", {scale:1.06, duration:0.08, ease:"none", repeat:3, yoyo:true, immediateRender:false}, 0.42);`); }
  p.scene(0, s.dur, `<div class="kente top" style="position:absolute;left:0;right:0;top:0;height:14px"></div>
    <div style="position:absolute;left:0;right:0;top:120px;display:flex;justify-content:center"><span class="mk"><span id="${id}" class="wd" style="display:inline-block;font-family:'Playfair Display',serif;font-weight:900;font-size:110px;letter-spacing:.02em;border-bottom:8px solid var(--red);padding-bottom:6px">${title}</span></span></div>
    ${sub ? `<div style="position:absolute;left:0;right:0;top:300px;display:flex;justify-content:center"><span class="mk"><span id="${sid}" class="wd" style="font-family:'Playfair Display',serif;font-style:italic;font-size:56px;color:var(--muted)">${sub}</span></span></div>` : ''}`, { enter: 'wipeU' });
  return p;
};
export const headlead = heading('headlead', 'LEAD STORY', '“Four names, one curfew”');
export const headteam = heading('headteam', 'THE TEAM ASIDE');
export const headletters = heading('headletters', 'LETTERS PAGE');
// ---------------------------------------------------------------------------
// THE COLOPHON (COMBO3) — in silence, one block at a time, then black.
const COLOPHON = [
  ['THE COLOPHON', ['Edition No. 5 · Price: ~50MB']],
  ['CORRECTIONS &amp; CLARIFICATIONS', ['None this edition.']],
  ['IN MEMORY', ['Justice Cecilia Koranteng-Addow · Justice Fred Poku Sarkodee', 'Justice Kwadwo Agyei Agyepong · Major Sam Acquah (rtd)', '30 June 1982']],
  ['SOURCES &amp; FURTHER READING', ['National Reconciliation Commission, Report (Accra, October 2004). Special Investigation Board report and Attorney-General’s commentary (1982–83), as reported.', 'George Agyekum, The Judges Murder Trial of 1983. Kojo Tsikata, Statement to the NRC (Feb 2004). Kwamena Ahwoi, Working with Rawlings (2020).', 'Raymond Acquah, “Who Killed the Judges?”, JoyNews Special Assignment (2018). Judicial Service of Ghana; Graphic Online; GhanaWeb; GNA; MyJoyOnline; Citi; 3News.']],
  ['THE MASTHEAD', ['<span class="dl"><b>Editor</b><i></i><b>Kofi</b></span>', '<span class="dl"><b>The Restless</b><i></i><b>Aba</b></span>', '<span class="dl"><b>The Ascendant</b><i></i><b>Baaba</b></span>', '<span class="dl"><b>The Combative</b><i></i><b>Kwame</b></span>', '<span class="dl"><b>The Discerning</b><i></i><b>Amo</b></span>', 'No desks assigned. Every story belongs to everyone at The Nest.']],
  ['PRODUCTION', ['Written, Edited and Narrated by Joshua Horlortu', 'Theme Music by Gonje Group, Legon']],
  ['FINE PRINT', ['The Nest newsroom is a fictional device.', 'Printed at The Nest, 266 Sandpiper Loop, Onipa Enclave. © 2026 Gold Coast Palava']],
];
export function credits() {
  const s = SEGMENTS.credits; const p = new Part({ ...s }); p.mast = false;
  p.css.push(`.colo { position:absolute; inset:0; display:flex; align-items:center; justify-content:center; text-align:center; }
    .colo .slot { position:absolute; left:0; right:0; top:50%; transform:translateY(-50%); display:flex; justify-content:center; overflow:hidden; padding:6px 0; }
    .colo .blk { width:900px; }
    .colo h4 { font-family:'IBM Plex Mono',monospace; font-weight:700; font-size:22px; letter-spacing:.26em; color:var(--red); margin-bottom:12px; }
    .colo p { font-family:'Playfair Display',serif; font-size:24px; line-height:1.45; color:var(--ink); text-transform:uppercase; letter-spacing:.06em; }
    .colo .dl { display:flex; align-items:baseline; gap:8px; width:480px; margin:0 auto; }
    .colo .dl b { font-weight:400; } .colo .dl i { flex:1; border-bottom:2px dotted rgba(26,22,18,.55); position:relative; top:-5px; }
    .colo .blur { position:absolute; inset:-30px; background:url(assets/papers-bg.jpg) center/cover; filter:blur(11px); opacity:.6; }`);
  const n = COLOPHON.length, span = (s.dur - 0.8) / n;
  const blocks = COLOPHON.map(([h, lines], i) => {
    const id = `colo${i}`, t0 = 0.05 + i * span, t1 = t0 + span - 0.12;
    p.tl.push(`tl.fromTo("#${id}", {yPercent:140}, {yPercent:0, duration:0.32, ease:"sp-snappy"}, ${r3(t0)});`);
    if (i < n - 1) p.tl.push(`tl.to("#${id}", {yPercent:-140, duration:0.18, ease:"power2.in", immediateRender:false}, ${r3(t1)});`);
    p.ev(t0);
    return `<div class="slot"><div id="${id}" class="blk"><h4>${h}</h4>${lines.map((l) => `<p>${l}</p>`).join('')}</div></div>`;
  }).join('');
  const fadeAt = s.dur - 0.8;
  p.tl.push(`tl.fromTo("#colo-black", {opacity:0}, {opacity:1, duration:0.6, ease:"power1.inOut"}, ${r3(fadeAt)});`);
  p.scene(0, s.dur, `<div class="blur"></div><div class="colo">${blocks}</div><div id="colo-black" style="position:absolute;inset:0;background:#000;opacity:0"></div>`, { enter: 'cut', drift: 0.02, bg: 'paper' });
  p.sfx = [];
  return p;
}

export { art, stack, head, away, nameCard, counter, card, mono, H, nestBed, pin, st, st1, fx, cs, make, RIGHT, STK, STK1, SFX, SFX1, PILOT, r3, realImg, TABLE, folder, fileCard, dateline, timeline, split, rain, rainBed, NIGHT, BW, REAL5 };
export const BUILDERS = { cold, combo1: combo, nest, front, headlead, headteam, headletters, credits };
