// Gold Coast Palava — Edition 10: "The Gold in the River" (Season 1 finale). From the 50,000 ounces of Fomena (1874)
// to the rivers paying for gold in 2026. Same identity as Ed8/Ed9: the Ed3 paper under every screen, framed real
// photographs (Commons, free licences, verified, credited in the description, never on screen), drawn props,
// synthesized SFX. Listening breaks (the voice holds while the score swells) get a full-bleed picture, no text.
// Run with GCP_WORK=/home/user/gcp/ed10/work GCP_EDITION="EDITION 10".
import fs from 'node:fs';
import path from 'node:path';
import { Part, cuer, SP } from '/home/user/gcp/build/lib.mjs';
import { combo1 } from '/home/user/gcp/build/combo1.mjs';
import { livingNest } from '/home/user/gcp/ed2/build/nestlive.mjs';
import { head, card, mono, H, nestBed, fx, cs, SFX1, r3 } from '/home/user/gcp/ed5/build/ed5.mjs';
import { fx6, loop } from '/home/user/gcp/ed6/build/kit6.mjs';
import * as K from './kit10.mjs';
import { face, place, flag } from './real10.mjs';
const { pop, fx10, INK, RED, GOLD, CREAM, S5, S8 } = K;

const WORK = '/home/user/gcp/ed10/work';
const plan = JSON.parse(fs.readFileSync(path.join(WORK, 'timeline.json'), 'utf8'));
export const P = Object.fromEntries(plan.parts.map((p) => [p.id, p]));
const ORDER = plan.parts.filter((p) => !p.id.includes('~') && p.kind !== 'break');
const seg = (id, fromPart, label, toEnd = false) => {
  const i = ORDER.findIndex((p) => p.id === fromPart);
  const T0 = P[fromPart].T0, T1 = !toEnd && i + 1 < ORDER.length ? ORDER[i + 1].T0 : plan.total;
  const pieces = plan.parts.filter((p) => p.kind === 'vo' && p.T0 >= T0 - 1e-6 && p.T0 < T1 - 1e-6).map((p) => ({ vo_in: p.vo_in, vo_out: p.vo_out, local0: +(p.T0 - T0).toFixed(3) }));
  const breaks = plan.parts.filter((p) => p.kind === 'break' && p.T0 >= T0 - 1e-6 && p.T0 < T1 - 1e-6).map((p) => ({ t0: +(p.T0 - T0).toFixed(3), t1: +(p.T0 + p.dur - T0).toFixed(3), id: p.id }));
  return { id, T0, dur: +(T1 - T0).toFixed(3), label, pieces, breaks };
};
export const SEGMENTS = {
  cold: seg('cold', 'cold-open', 'THE NEST · TONIGHT'),
  combo1: seg('combo1', 'combo1', ''),
  nest: seg('nest', 'welcome', 'THE NEST · THE PRICE'),
  front: seg('front', 'front-page', 'FRONT PAGE'),
  headlead: seg('headlead', 'head-lead-story', 'LEAD STORY'),
  lead: seg('lead', 'lead-story', 'LEAD STORY · FROM THE OUNCES TO THE RIVERS'),
  wire: seg('wire', 'wire', 'THE WIRE · OBUASI, 24 DECEMBER 1897'),
  palava: seg('palava', 'palava-desk', 'THE PALAVA DESK'),
  thennow: seg('thennow', 'then-v-now', 'THEN v NOW'),
  headteam: seg('headteam', 'head-team-aside', 'THE TEAM ASIDE'),
  team: seg('team', 'team-aside', 'THE TEAM ASIDE'),
  editor: seg('editor', 'editors-note', "EDITOR'S NOTE"),
  headletters: seg('headletters', 'head-letters', 'LETTERS PAGE'),
  letters: seg('letters', 'letters', 'LETTERS PAGE'),
  dispatch: seg('dispatch', 'dispatch', 'DISPATCH', true),
};
SEGMENTS.dispatch.dur = +(P.credits.T0 - SEGMENTS.dispatch.T0).toFixed(3);
SEGMENTS.credits = { id: 'credits', T0: P.credits.T0, dur: +(plan.total - P.credits.T0).toFixed(3), label: '', pieces: [], breaks: [] };
{ const c0 = SEGMENTS.cold; const d = c0.T0; c0.T0 = 0; c0.dur = +(c0.dur + d).toFixed(3); c0.pieces = c0.pieces.map((q) => ({ ...q, local0: +(q.local0 + d).toFixed(3) })); }

const FONTS = '/home/user/gcp/ed5/build/node_modules/@fontsource';
function fontCss(p) {
  p.css.push(`@font-face { font-family:'Caveat'; src:url('${p.asset(FONTS + '/caveat/files/caveat-latin-700-normal.woff2')}') format('woff2'); font-weight:700; }
@font-face { font-family:'Special Elite'; src:url('${p.asset(FONTS + '/special-elite/files/special-elite-latin-400-normal.woff2')}') format('woff2'); }
.hand { font-family:'Caveat', cursive; font-weight:700; }
.elite { font-family:'Special Elite', 'IBM Plex Mono', monospace; }`);
}
export const make = (key) => { const s = SEGMENTS[key]; const p = new Part({ ...s }); fontCss(p); { const k0 = p.kicker.bind(p); p.kicker = (t, at, col) => { p.ev(at); return k0(t, at, col); }; } return [p, cuer(s.pieces), s]; };
export const suspense = (p, t0, t1, db = -20) => { for (let t = t0; t < t1 - 0.5; t += 8) fx6(p, 'drone.wav', t, db, Math.min(8.5, t1 - t)); fx6(p, 'pulse.wav', t0 + 0.2, db - 2, Math.min(8, t1 - t0)); };
export const img = (p, f, pos = '50% 50%', bw = false) => fs.existsSync(f) ? `<img src="${p.asset(f)}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:${pos};${bw ? 'filter:grayscale(1) contrast(1.08)' : ''}">` : '';
export const PLACEF = (k) => `/home/user/gcp/ed10/media/real/places/${k}.jpg`;
/**
 * A listening break: the voice holds while the score swells. One full-bleed picture (or a drawn tableau) with a slow
 * camera push, no text: the room to feel it. Returns the scene id.
 */
export const breakShot = (p, br, inner, { enter = 'wipeL', from = 1.0, to = 1.1, x = 0, y = 0, sfx = null, db = -18 } = {}) => {
  const id = p.id_('bk');
  p.tl.push(`tl.fromTo("#${id}", {scale:${from}, x:0, y:0}, {scale:${to}, x:${x}, y:${y}, duration:${r3(br.t1 - br.t0 + 0.6)}, ease:"none"}, ${r3(br.t0)});`);
  p.ev(br.t0); p.ev((br.t0 + br.t1) / 2);
  if (sfx) fx10(p, sfx, br.t0 + 0.1, db, br.t1 - br.t0 + 0.5);
  return p.scene(br.t0, br.t1, `<div style="position:absolute;inset:0;overflow:hidden;background:#0E0C0A"><div id="${id}" style="position:absolute;inset:0">${inner}</div></div>`, { enter, drift: 0, bg: 'ink' });
};
export const bleed = (p, key, { pos = '50% 50%', bw = false, dim = 0.12 } = {}) => `${img(p, PLACEF(key), pos, bw)}<div style="position:absolute;inset:0;background:rgba(10,8,6,${dim})"></div>`;

// ---------------------------------------------------------------------------
// COLD OPEN — no music. The Nest at night, every chair round the shared table; two glasses (tap / river); the brass
// weight on a white cloth; the question held until the close.
export function cold() {
  const [p, c, s] = make('cold');
  const b = (...q) => cs(c, ...q);
  const aEnd = b('on it stand') - 0.1, bEnd = b('beside them on') - 0.1, cEnd = b('what it really') - 0.1;
  // 1 — the Nest, full frame; Ghana turns seventy
  const N = livingNest(p, 0, aEnd, { grade: 'evening', truck: 30, seed: 101, start: { scale: 1.25, x: 120, y: 60 } });
  N.aim('window', 1.3, 0.3); N.aim('shared', 1.15, b('every chair in') - 0.3);
  p.scene(0, aEnd, `<div style="position:absolute;inset:0;overflow:hidden;z-index:0">${N.html}</div>
    ${card(p, `${mono(p.typed('THREE MONTHS FROM NOW', 0.25, { cps: 22 }))}${H(p, 'Ghana *turns seventy.*', b('ghana turns seventy') - 0.1, 76)}`, 0.15, { x: 110, y: 110, w: 820 })}
    ${flag(p, 'ghana', b('ghana turns seventy') + 0.2, { x: 990, y: 130, w: 170, rot: 4 })}
    ${p.chip('tonight, for the first time this season', b('and tonight for'), { kind: 'chip light', x: 110, y: 760 })}
    ${p.chip('every chair round the shared table', b('every chair in'), { kind: 'chip gold', x: 110, y: 852 })}`, { enter: 'cut', drift: 0 });
  nestBed(p, 0, aEnd + 0.4, -24);
  // 2 — the table: two tall glasses; the river they came from
  const g1 = b('one is clear'), g2 = b('the other is');
  p.scene(aEnd, bEnd, `<div class="hl" style="left:110px;top:90px;width:900px">${p.kicker('ON THE SHARED TABLE', aEnd + 0.1)}<h1 style="font-size:70px">${p.words(p.id_('tg'), 'Two tall glasses *of water.*', aEnd + 0.2, { stagger: 0.07 })}</h1></div>
    ${pop(p, `<svg width="1000" height="200" viewBox="0 0 1000 200" style="display:block"><path d="M20 30 H980 L1000 90 H0 Z" fill="#B07A45" stroke="${INK}" stroke-width="7"/><path d="M0 90 H1000 V120 H0 Z" fill="#8A5A2E" stroke="${INK}" stroke-width="7"/></svg>`, aEnd + 0.15, { x: 60, y: 840, snd: S5('thump.wav'), db: -12, preset: 'heavy', z: 0 })}
    ${pop(p, K.glass(170), g1 - 0.1, { x: 230, y: 500, rot: 0, snd: `${K.SFX10}/glass-down.wav`, db: -12 })}
    ${p.chip('clear · from the tap in this building', g1 + 0.2, { kind: 'chip light', x: 110, y: 330 })}
    ${pop(p, K.glass(170, { brown: true }), g2, { x: 560, y: 500, rot: 0, snd: `${K.SFX10}/glass-down.wav`, db: -12 })}
    ${p.chip('the colour of strong cocoa', b('the colour of'), { kind: 'chip red', x: 470, y: 420 })}
    ${place(p, 'pra', b('it came this'), bEnd + 0.4, { x: 1060, y: 150, w: 760, h: 470, rot: 1.5, caption: 'A RIVER IN THE EASTERN REGION' })}
    ${p.chip('it used to be clear enough to drink', b('that used to'), { kind: 'chip gold', x: 1060, y: 760 })}`, { enter: 'wipeU', drift: 0.02 });
  fx10(p, 'pour.wav', g1 - 0.6, -16); fx10(p, 'mudflow.wav', b('it came this'), -26, 4);
  // 3 — on a white cloth: the small brass weight that held down the proofs
  p.scene(bEnd, cEnd, `<div style="position:absolute;left:700px;top:170px;width:1080px;height:720px;background:#FBFAF6;border:5px solid ${INK};box-shadow:16px 18px 0 ${INK};transform:rotate(-1.5deg)"><div style="position:absolute;inset:0;background:repeating-linear-gradient(0deg, transparent 0 46px, rgba(0,0,0,.035) 46px 48px)"></div></div>
    ${place(p, 'goldweight-121', bEnd + 0.2, cEnd + 0.4, { x: 820, y: 250, w: 840, h: 520, rot: -1.5, pos: '50% 55%', zoom: 1.25, pan: 0 })}
    ${card(p, `${mono('ON A WHITE CLOTH')}${H(p, 'A small *brass weight.*', b('sits a small') - 0.05, 66)}`, bEnd + 0.05, { x: 110, y: 170, w: 560 })}
    ${p.chip('it has held down my proofs', b('that has held'), { kind: 'chip light', x: 110, y: 520 })}
    ${p.chip('in every edition you have watched', b('in every edition'), { kind: 'chip gold', x: 110, y: 612 })}`, { enter: 'push', drift: 0.02 });
  fx(p, S5('glint.wav'), b('sits a small') + 0.3, -14);
  // 4 — the question, held until the close
  p.scene(cEnd, s.dur, `${card(p, `${H(p, 'What is it really,', cEnd + 0.1, 84)}<div class="sub" style="font-size:48px;margin-top:10px">${p.words(p.id_('wh'), 'and why is it *on the table tonight?*', b('and why it') - 0.05, { stagger: 0.07 })}</div>`, cEnd, { x: 110, y: 120, w: 1100 })}
    ${pop(p, K.glass(140), cEnd + 0.3, { x: 1320, y: 470, snd: null })}${pop(p, K.glass(140, { brown: true }), cEnd + 0.45, { x: 1520, y: 470, snd: null })}
    ${p.chip('I will tell you before we close', b('i will tell you'), { kind: 'chip red', x: 110, y: 720 })}`, { enter: 'cut', drift: 0.03 });
  suspense(p, cEnd - 0.2, s.dur + 0.3, -20); fx9h(p, cEnd + 0.4);
  p.mast = true;
  return p;
}
const fx9h = (p, at) => K.fx9(p, 'heartbeat.wav', at, -17);

export function combo() { return combo1(SEGMENTS.combo1); }

// ---------------------------------------------------------------------------
// THE NEST — welcome; the price of the final edition; go back to Editions 1, 2 and 4
const THUMB = (n) => `/home/user/gcp/thumbnails/editions/${n}`;
const epCard = (p, at, { x, y, rot, ed, title, f, w = 500 }) => { const id = p.id_('ec'); p.grow(id, at, { rot, from: 0.7, preset: 'heavy' }); fx(p, S5('kachunk.wav'), at + 0.1, -14);
  return `<div id="${id}" style="position:absolute;left:${x}px;top:${y}px;width:${w}px;background:${CREAM};border:5px solid ${INK};box-shadow:14px 16px 0 ${INK};padding:14px">
    <div style="position:relative;height:${Math.round((w - 28) * 9 / 16)}px;background:#EDE4CC;overflow:hidden;border:3px solid ${INK}">${img(p, THUMB(f))}
      <div style="position:absolute;left:${(w - 28) / 2 - 38}px;top:${Math.round((w - 28) * 9 / 32) - 38}px;width:76px;height:76px;border-radius:50%;background:rgba(164,36,27,.92);display:flex;align-items:center;justify-content:center"><div style="width:0;height:0;border-left:28px solid #FCF5E8;border-top:18px solid transparent;border-bottom:18px solid transparent;margin-left:8px"></div></div></div>
    <div class="mono" style="color:${RED};font-size:18px;letter-spacing:.2em;font-weight:700;margin-top:12px">GOLD COAST PALAVA · ${ed}</div>
    <div style="font-family:'Playfair Display',serif;font-weight:900;font-size:34px;line-height:1.05">${title}</div></div>`; };
export function nest() {
  const [p, c, s] = make('nest');
  const b = (...q) => cs(c, ...q);
  const aEnd = b('and this tenth') - 0.1, bEnd = b('if you have not') - 0.1, cEnd = b('because tonight the') - 0.1;
  const N = livingNest(p, 0, aEnd, { grade: 'evening', truck: 34, seed: 103, start: { scale: 1.3, x: 160, y: -120 } });
  N.aim('typewriter', 1.6, 0.4); N.aim('laptop', 1.4, b('i am kofi') - 0.2); N.aim([960, 540], 1.06, b('this is the gold') - 0.1);
  p.scene(0, aEnd, `<div style="position:absolute;inset:0;overflow:hidden;z-index:0">${N.html}</div>
    ${card(p, `${H(p, 'My people, *what dey go on?*', 0.1, 76)}<div class="sub" style="font-size:44px;margin-top:14px">${p.words(p.id_('k'), 'I am *Kofi*, the Editor.', b('i am kofi'), { stagger: 0.08 })}</div>`, 0.05, { x: 90, y: 110, w: 960 })}
    <div style="position:absolute;left:110px;top:760px">${p.chip('THE GOLD COAST PALAVA', b('this is the gold'), { kind: 'chip red' })}</div>`, { enter: 'cut', drift: 0.02 });
  nestBed(p, 0, aEnd + 0.4, -24);
  const m50 = b('fifty megabytes'); const box = p.id_('pb');
  p.grow(box, aEnd + 0.25, { rot: -1.5, preset: 'heavy', from: 0.7, dy: 40 }); fx(p, S5('thump.wav'), m50 + 0.1, -10); fx6(p, 'stamp-ink.wav', m50 + 0.2, -16);
  p.scene(aEnd, bEnd, `<div style="position:absolute;left:150px;top:110px">${pop(p, K.tag('10 OF 10 · THE SEASON ONE FINALE', { bg: INK, col: CREAM, size: 30 }), aEnd + 0.15, { x: 0, y: 0, rot: -1, snd: S5('kachunk.wav'), db: -14 }).replace('position:absolute;left:0px;top:0px;', 'position:relative;display:inline-block;')}</div>
    <div style="position:absolute;left:150px;top:240px"><div id="${box}" style="border:8px solid var(--ink);padding:20px 60px 34px;background:#FCF5E8;box-shadow:16px 18px 0 var(--ink)">
      <div class="mono" style="font-size:28px;font-weight:700;letter-spacing:.3em;color:var(--red)">PRICE · EDITION No. 10</div>
      <div style="font-family:'Playfair Display',serif;font-weight:900;font-size:200px;line-height:1;white-space:nowrap">${p.words('price', '≈ 50 MB', m50 + 0.05, { stagger: 0.1 })}</div></div></div>
    ${pop(p, `<svg viewBox="0 0 200 200" width="300" style="display:block"><circle cx="100" cy="100" r="92" fill="${GOLD}" stroke="${INK}" stroke-width="8"/><circle cx="100" cy="100" r="70" fill="none" stroke="${INK}" stroke-width="4" stroke-dasharray="6 8"/><text x="100" y="92" text-anchor="middle" font-family="Playfair Display, serif" font-weight="900" font-size="64" fill="${INK}">10</text><text x="100" y="130" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-weight="700" font-size="17" letter-spacing="3" fill="${INK}">FINAL</text></svg>`, b('final edition') - 0.1, { x: 1380, y: 150, rot: 8, snd: S5('hit.wav'), db: -14, preset: 'default' })}
    ${p.chip('if e dey cost you data…', b('if e dey'), { kind: 'chip light', x: 1180, y: 560 })}
    ${p.chip('…this is the one to spend it on', b('this is the one'), { kind: 'chip red', x: 1180, y: 652 })}`, { enter: 'wipeU' });
  const e1 = b('our very first'), e2 = b('and our second'), e4 = b('and fourth');
  p.scene(bEnd, cEnd, `${card(p, H(p, 'Start with Edition 1. *Then Editions 2 and 4.*', bEnd + 0.15, 54), bEnd + 0.05, { x: 300, y: 88, w: 1320 })}
    ${epCard(p, e1 - 0.1, { x: 90, y: 300, rot: -2, ed: 'EDITION 1', title: 'Fifty thousand ounces', f: 'GCP_thumb_02_Edition-1.jpg', w: 560 })}
    ${epCard(p, e2, { x: 720, y: 330, rot: 1.5, ed: 'EDITION 2', title: 'On cocoa and gold', f: 'GCP_thumb_03_Edition-2.jpg' })}
    ${epCard(p, e4, { x: 1320, y: 300, rot: -1, ed: 'EDITION 4', title: 'On gold and the cedi', f: 'GCP_thumb_05_Edition-4.jpg' })}
    ${p.chip('go back to it first', b('go back to'), { kind: 'chip red', x: 150, y: 880 })}`, { enter: 'push' });
  fx(p, SFX1 + '/pop-2.wav', e2 + 0.1, -16);
  p.scene(cEnd, s.dur, `${card(p, H(p, 'Tonight the whole season comes back *to where it started.*', cEnd + 0.1, 62), cEnd, { x: 110, y: 130, w: 1020 })}
    ${pop(p, K.fomena(560), b('where it started') - 0.2, { x: 1230, y: 300, rot: 3, snd: S5('crinkle.wav'), db: -12, preset: 'heavy' })}
    ${pop(p, `<svg viewBox="0 0 300 300" width="300" style="display:block;overflow:visible"><path d="M240 150 A90 90 0 1 1 150 60" fill="none" stroke="${RED}" stroke-width="16" stroke-linecap="round"/><path d="M150 26 L194 60 L150 94 Z" fill="${RED}"/></svg>`, b('comes back to'), { x: 300, y: 540, rot: 0, snd: S5('swoop.wav'), db: -14 })}
    ${p.chip('EDITION 1 → EDITION 10', b('comes back to') + 0.3, { kind: 'chip gold', x: 660, y: 640 })}`, { enter: 'wipeL' });
  return p;
}

// ---------------------------------------------------------------------------
// FRONT PAGE — five questions; the lead larger and stamped (one tidy stamp on its corner); the last a small classified.
const qcard = (p, at, { x, y, w, h, tag, q, rot = 0, lead = false, classified = false, fs: fz = 40, acc }) => {
  const id = p.id_('qc');
  if (acc != null) { q = q.replace(/<i style="color:var\(--red\)">([^<]*)<\/i>/, (m, t) => `<i style="color:var(--red)">${t.split(' ').map((w, k) => { const wid = `${id}w${k}`, at2 = acc + k * 0.06;
      p.tl.push(`tl.set("#${wid}", {visibility:"hidden"}, 0); tl.set("#${wid}", {visibility:"visible"}, ${r3(at2)}); tl.fromTo("#${wid}", {y:30}, {y:0, duration:${SP.snappy}, ease:"sp-snappy"}, ${r3(at2)});`);
      return `<span id="${wid}" style="display:inline-block">${w}</span>`; }).join(' ')}</i>`); p.ev(acc); fx(p, S5('pencil.wav'), acc, -20); }
  p.tl.push(`tl.set("#${id}", {visibility:"hidden"}, 0); tl.set("#${id}", {visibility:"visible"}, ${r3(at)});`);
  p.tl.push(`tl.fromTo("#${id}", {y:-340, scale:1.25, rotation:${rot + (p.uid % 2 ? 14 : -14)}}, {y:0, scale:1, rotation:${rot}, duration:${SP.default}, ease:"sp-default"}, ${r3(at)});`);
  p.ev(at); p.sound('page-turn-3.mp3', at + 0.05, -18); fx(p, S5('thump.wav'), at + 0.3, lead ? -10 : -16); p.sound('typewriter-1.mp3', at + 0.28, -20, 0.4); fx6(p, 'gsting.wav', at + 0.25, -15);
  const style = classified ? 'background:#FCF5E8;border:3px dashed var(--ink);box-shadow:none' : '';
  return `<div id="${id}" class="card" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;${style}"><div class="lbl"><span>${classified ? 'CLASSIFIED' : 'FRONT PAGE'}</span><b>${tag}</b></div><h3 style="font-size:${fz}px">${q}</h3></div>`;
};
export function front() {
  const [p, c, s] = make('front');
  const b = (...q) => cs(c, ...q);
  const aEnd = b('our lead') - 0.1;
  const fl = (w, h = 14) => `<div style="height:${h}px;width:${w}%;background:#CFC4A8;margin:9px 0"></div>`;
  const sheet = `<div style="width:520px;background:#FCF5E8;border:5px solid ${INK};box-shadow:16px 18px 0 ${INK};padding:22px 26px">
    <div style="font-family:'Playfair Display',serif;font-weight:900;font-size:44px;text-align:center;line-height:1">The Gold Coast Palava</div>
    <div class="mono" style="font-size:15px;letter-spacing:.2em;text-align:center;border-top:3px solid ${INK};border-bottom:3px solid ${INK};margin:10px 0 14px;padding:4px 0">EDITION 10 · PAGE ONE</div>
    <div style="font-family:'Playfair Display',serif;font-weight:900;font-size:40px;line-height:1.05;color:${RED}">?</div>${fl(96, 22)}${fl(80, 22)}
    <div style="display:flex;gap:16px;margin-top:12px"><div style="flex:1">${fl(100)}${fl(90)}${fl(100)}${fl(70)}${fl(95)}</div><div style="flex:1"><div style="height:120px;background:#D9CFB6;border:3px solid ${INK}"></div>${fl(90)}${fl(60)}</div></div></div>`;
  p.scene(0, aEnd, `${head(p, 'FRONT PAGE · PAGE ONE', 0.1, 'Every headline is a *question.*', b('every headline') - 0.1, { size: 104, w: 1020, y: 260 })}
    ${pop(p, sheet, 0.35, { x: 1240, y: 170, rot: 3, snd: '/home/user/gcp/ed1/media/sfx/paper-slap.wav', db: -12, preset: 'heavy' })}
    ${p.chip('page one', 0.3, { kind: 'chip red', x: 150, y: 600 })}`, { enter: 'cut' });
  const q1 = b('how did the'), q2 = b('which two men'), q3 = b('which ghanaian law'), q4 = b('why are bishops'), q5 = b('and tucked in');
  p.scene(aEnd, s.dur, `<div class="hl" style="left:110px;top:96px;width:900px">${p.kicker('OUR LEAD', aEnd + 0.1)}</div>
    ${qcard(p, q1 - 0.15, { x: 110, y: 150, w: 880, h: 430, tag: 'THE GOLD', acc: b('the poison in'), q: `How did the gold that named this country become <i style="color:var(--red)">the poison in its rivers?</i>`, rot: -1.5, lead: true, fs: 62 })}
    ${p.stamp('LEAD STORY', q1 + 0.9, { x: 640, y: 495, rot: -4, size: 40 })}
    ${qcard(p, q2, { x: 1040, y: 150, w: 770, h: 236, tag: 'THE WIRE · 1897', acc: b('that made obuasi'), q: `Which two men from Cape Coast started the mine <i style="color:var(--red)">that made Obuasi famous?</i>`, rot: 1.2, fs: 40 })}
    ${qcard(p, q3, { x: 1040, y: 406, w: 770, h: 236, tag: '1989', acc: b('and told miners'), q: `Which law made small-scale mining legal — <i style="color:var(--red)">and told miners where to buy mercury?</i>`, rot: -1, fs: 38 })}
    ${qcard(p, q4, { x: 1040, y: 662, w: 770, h: 236, tag: 'THE PALAVA', acc: b('over a state'), q: `Bishops, opposition, government: <i style="color:var(--red)">a state of emergency?</i>`, rot: 1, fs: 44 })}
    ${p.chip('like a classified ad', b('like a classified', 'classified'), { kind: 'chip light', x: 640, y: 930 })}
    ${qcard(p, q5, { x: 110, y: 650, w: 500, h: 250, tag: 'THE CORNER', acc: b('since our very', 'since our'), q: `What has sat on the Editor’s desk <i style="color:var(--red)">since Edition 1?</i>`, rot: -2, classified: true, fs: 38 })}`, { enter: 'wipeL', drift: 0 });
  return p;
}
// ---------------------------------------------------------------------------
const heading = (key, title, sub = '') => () => {
  const s = SEGMENTS[key]; const p = new Part({ ...s }); p.mast = false;
  const id = p.id_('hd'), sid = p.id_('hs');
  p.tl.push(`tl.fromTo("#${id}", {yPercent:120}, {yPercent:0, duration:${SP.heavy}, ease:"sp-heavy"}, 0.12);`);
  if (sub) p.tl.push(`tl.fromTo("#${sid}", {yPercent:120}, {yPercent:0, duration:${SP.default}, ease:"sp-default"}, 0.55);`);
  p.ev(0.12); p.sound('whoosh-1.mp3', 0.0, -14); p.sound(SFX1 + '/paper-slap.wav', 0.35, -16);
  if (key === 'headlead') { p.sound(SFX1 + '/boom.wav', 0.1, -6); fx10(p, 'scale.wav', 0.5, -18); }
  if (key === 'headteam') fx10(p, 'clink.wav', 0.3, -18);
  if (key === 'headletters') fx(p, S5('nib.wav'), 0.3, -16);
  p.scene(0, s.dur, `<div class="kente top" style="position:absolute;left:0;right:0;top:0;height:14px"></div>
    <div style="position:absolute;left:0;right:0;top:120px;display:flex;justify-content:center"><span class="mk"><span id="${id}" class="wd" style="display:inline-block;font-family:'Playfair Display',serif;font-weight:900;font-size:110px;letter-spacing:.02em;padding-bottom:6px">${title}</span></span></div>
    ${sub ? `<div style="position:absolute;left:0;right:0;top:300px;display:flex;justify-content:center"><span class="mk"><span id="${sid}" class="wd" style="font-family:'Playfair Display',serif;font-style:italic;font-size:56px;color:var(--muted)">${sub}</span></span></div>` : ''}`, { enter: 'wipeU' });
  return p;
};
export const headlead = heading('headlead', 'LEAD STORY', '“From the ounces to the rivers”');
export const headteam = heading('headteam', 'THE TEAM ASIDE', '“The whole Nest at one table”');
export const headletters = heading('headletters', 'LETTERS PAGE', '“The last question of the season”');

// ---------------------------------------------------------------------------
// THE COLOPHON (COMBO3) — in silence, one block at a time, then black.
const COLOPHON = [
  ['THE COLOPHON', ['Edition No. 10 · Price: ~50MB', 'The last edition of Season One']],
  ['CORRECTIONS &amp; CLARIFICATIONS', ['None this edition.']],
  ['SOURCES &amp; FURTHER READING', ['Stephen Manning, Britain at War with the Asante Nation, 1823–1900 (see Edition 1). Encyclopedia.com / Reference for Business, “Ashanti Goldfields Company Limited” (history). AIM25 archives, Ashanti Goldfields Corporation Ltd (records description). Wikipedia, “Ashanti Goldfields Corporation”; “Obuasi Gold Mine”; “Gold mining in Ghana”.',
    'Small-Scale Gold Mining Law, 1989 (PNDCL 218); Mercury Law, 1989 (PNDCL 217) (FAOLEX). UN Economic Commission for Africa, Artisanal and Small-Scale Mining country profile: Ghana. Ghanaian Times / OnuaOnline, Catholic Bishops’ Conference communiqué, Jamasi (14 Nov 2026). GhanaWeb / Ghanamma, Samuel Abu Jinapor on the state-of-emergency call (1 Dec 2026).',
    'Ghana Business News, US Embassy AWEP symposium on mercury pollution (13 Nov 2026). MyJoyOnline, “PURC urges chiefs to help fight galamsey polluting water bodies” (10 Nov 2026). Yen.com.gh, on the Sky News documentary (30 Nov 2026). Woodruff v. North Bloomfield Gravel Mining Co., 18 F. 753 (C.C.D. Cal. 1884).']],
  ['THE MASTHEAD', ['<span class="dl"><b>Editor</b><i></i><b>Kofi</b></span>', '<span class="dl"><b>The Restless</b><i></i><b>Aba</b></span>', '<span class="dl"><b>The Ascendant</b><i></i><b>Baaba</b></span>', '<span class="dl"><b>The Combative</b><i></i><b>Kwame</b></span>', '<span class="dl"><b>The Discerning</b><i></i><b>Amo</b></span>', 'No desks assigned. Every story belongs to everyone at The Nest.']],
  ['PRODUCTION', ['Written, Edited and Narrated by Joshua Horlortu', 'Theme Music by Gonje Group, Legon', 'Score and sound effects made for this edition. Team portraits illustrated for The Nest.', 'Photographs: Wikimedia Commons contributors and public-domain archives, under free licences. Full credits in the description.']],
  ['FINE PRINT', ['The Nest newsroom is a fictional device.', 'Set in Playfair Display, Libre Baskerville and Special Elite.', 'Printed at The Nest, 266 Sandpiper Loop, Onipa Enclave. © 2026 Gold Coast Palava']],
];
export function credits() {
  const s = SEGMENTS.credits; const p = new Part({ ...s }); p.mast = false;
  p.css.push(`.colo { position:absolute; inset:0; display:flex; align-items:center; justify-content:center; text-align:center; }
    .colo .slot { position:absolute; left:0; right:0; top:50%; transform:translateY(-50%); display:flex; justify-content:center; overflow:hidden; padding:6px 0; }
    .colo .blk { width:1000px; }
    .colo h4 { font-family:'IBM Plex Mono',monospace; font-weight:700; font-size:22px; letter-spacing:.26em; color:var(--red); margin-bottom:12px; }
    .colo p { font-family:'Playfair Display',serif; font-size:24px; line-height:1.45; color:var(--ink); text-transform:uppercase; letter-spacing:.06em; }
    .colo .src p { font-size:15px; line-height:1.4; letter-spacing:.03em; margin-bottom:8px; }
    .colo .dl { display:flex; align-items:baseline; gap:8px; width:480px; margin:0 auto; }
    .colo .dl b { font-weight:400; } .colo .dl i { flex:1; border-bottom:2px dotted rgba(26,22,18,.55); position:relative; top:-5px; }
    .colo .blur { position:absolute; inset:-30px; background:url(assets/papers-bg.jpg) center/cover; filter:blur(11px); opacity:.6; }`);
  const wts = COLOPHON.map(([h]) => (h.startsWith('SOURCES') ? 2.0 : 1)), tot = wts.reduce((a, b2) => a + b2, 0);
  const n = COLOPHON.length, avail = s.dur - 0.8; let acc = 0;
  const blocks = COLOPHON.map(([h, lines], i) => {
    const id = `colo${i}`, t0 = 0.05 + avail * acc / tot, t1 = 0.05 + avail * (acc + wts[i]) / tot - 0.12; acc += wts[i];
    p.tl.push(`tl.fromTo("#${id}", {yPercent:140}, {yPercent:0, duration:0.32, ease:"sp-snappy"}, ${r3(t0)});`);
    if (i < n - 1) p.tl.push(`tl.to("#${id}", {yPercent:-140, duration:0.18, ease:"power2.in", immediateRender:false}, ${r3(t1)});`);
    p.ev(t0);
    return `<div class="slot"><div id="${id}" class="blk ${h.startsWith('SOURCES') ? 'src' : ''}"><h4>${h}</h4>${lines.map((l) => `<p>${l}</p>`).join('')}</div></div>`;
  }).join('');
  const fadeAt = s.dur - 0.8;
  p.tl.push(`tl.fromTo("#colo-black", {opacity:0}, {opacity:1, duration:0.6, ease:"power1.inOut"}, ${r3(fadeAt)});`);
  p.scene(0, s.dur, `<div class="blur"></div><div class="colo">${blocks}</div><div id="colo-black" style="position:absolute;inset:0;background:#000;opacity:0"></div>`, { enter: 'cut', drift: 0.02, bg: 'paper' });
  p.sfx = [];
  return p;
}

import * as SB from './ed10b.mjs';
export const BUILDERS = { cold, combo1: combo, nest, front, headlead, headteam, headletters, credits, ...SB.BUILDERS2 };
