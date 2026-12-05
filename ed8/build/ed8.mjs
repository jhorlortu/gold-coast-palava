// Gold Coast Palava — Edition 8: "The Dam That Made a Lake" (Akosombo, the Volta Lake, VALCO, resettlement, 2023 spill,
// the April blackout, the drowned forest). Season 1 finale.
// Client (Ed8): back to the ORIGINAL identity of Edition 3 — the paper background (paper.jpg + the banner's newspapers at
// 10% opacity) runs under every screen; no brown/dark custom backdrops. Real black-and-white archive photographs as
// framed prints on the paper (ASC Leiden 1962 construction photos, Commons), drawn props to complement, more SFX.
// Run with GCP_WORK=/home/user/gcp/ed8/work GCP_EDITION="EDITION 8".
import fs from 'node:fs';
import path from 'node:path';
import { Part, cuer, SP } from '/home/user/gcp/build/lib.mjs';
import { combo1 } from '/home/user/gcp/build/combo1.mjs';
import { livingNest } from '/home/user/gcp/ed2/build/nestlive.mjs';
import { head, card, mono, H, nestBed, pin, fx, cs, SFX1, r3 } from '/home/user/gcp/ed5/build/ed5.mjs';
import { fx6, mul, loop } from '/home/user/gcp/ed6/build/kit6.mjs';
import * as K from './kit8.mjs';
import { face, place } from './real8.mjs';
const { pop, fx8, note, mk } = K;

const WORK = '/home/user/gcp/ed8/work';
const plan = JSON.parse(fs.readFileSync(path.join(WORK, 'timeline.json'), 'utf8'));
export const P = Object.fromEntries(plan.parts.map((p) => [p.id, p]));
const ORDER = plan.parts.filter((p) => !p.id.includes('~') && p.kind !== 'break');
const seg = (id, fromPart, label, toEnd = false) => {
  const i = ORDER.findIndex((p) => p.id === fromPart);
  const T0 = P[fromPart].T0, T1 = !toEnd && i + 1 < ORDER.length ? ORDER[i + 1].T0 : plan.total;
  const pieces = plan.parts.filter((p) => p.kind === 'vo' && p.T0 >= T0 - 1e-6 && p.T0 < T1 - 1e-6).map((p) => ({ vo_in: p.vo_in, vo_out: p.vo_out, local0: +(p.T0 - T0).toFixed(3) }));
  return { id, T0, dur: +(T1 - T0).toFixed(3), label, pieces };
};
export const SEGMENTS = {
  cold: seg('cold', 'cold-open', 'THE NEST · TONIGHT'),
  combo1: seg('combo1', 'combo1', ''),
  nest: seg('nest', 'welcome', 'THE NEST · THE PRICE'),
  front: seg('front', 'front-page', 'FRONT PAGE'),
  headlead: seg('headlead', 'head-lead-story', 'LEAD STORY'),
  lead: seg('lead', 'lead-story', 'LEAD STORY · THE DAM THAT MADE A LAKE'),
  wire: seg('wire', 'wire', 'THE WIRE · AKOSOMBO, 22 JANUARY 1966'),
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
SEGMENTS.credits = { id: 'credits', T0: P.credits.T0, dur: +(plan.total - P.credits.T0).toFixed(3), label: '', pieces: [] };
{ const c0 = SEGMENTS.cold; const d = c0.T0; c0.T0 = 0; c0.dur = +(c0.dur + d).toFixed(3); c0.pieces = c0.pieces.map((q) => ({ ...q, local0: +(q.local0 + d).toFixed(3) })); }

const FONTS = '/home/user/gcp/ed5/build/node_modules/@fontsource';
function fontCss(p) {
  p.css.push(`@font-face { font-family:'Caveat'; src:url('${p.asset(FONTS + '/caveat/files/caveat-latin-700-normal.woff2')}') format('woff2'); font-weight:700; }
@font-face { font-family:'Special Elite'; src:url('${p.asset(FONTS + '/special-elite/files/special-elite-latin-400-normal.woff2')}') format('woff2'); }
.hand { font-family:'Caveat', cursive; font-weight:700; }
.elite { font-family:'Special Elite', 'IBM Plex Mono', monospace; }`);
}
export const make = (key) => { const s = SEGMENTS[key]; const p = new Part({ ...s }); fontCss(p); { const k0 = p.kicker.bind(p); p.kicker = (t, at, col) => { p.ev(at); return k0(t, at, col); }; } return [p, cuer(s.pieces), s]; };
// suspense: drone + pulse under a dark turn
export const suspense = (p, t0, t1, db = -20) => { for (let t = t0; t < t1 - 0.5; t += 8) fx6(p, 'drone.wav', t, db, Math.min(8.5, t1 - t)); fx6(p, 'pulse.wav', t0 + 0.2, db - 2, Math.min(8, t1 - t0)); };
// a power flicker over a scene: a seeded sequence of short dips (pure tweens)
export const flicker = (p, at, { n = 5, seed = 3, op = 0.55 } = {}) => { const id = p.id_('fk'), R = mul(seed);
  const kf = []; for (let i = 0; i < n; i++) { kf.push({ opacity: r3(op * (0.5 + R() * 0.5)), duration: r3(0.04 + R() * 0.05) }, { opacity: 0, duration: r3(0.05 + R() * 0.12) }); }
  p.tl.push(`tl.fromTo("#${id}", {opacity:0}, {keyframes:${JSON.stringify(kf)}, ease:"none"}, ${r3(at)});`); p.ev(at); fx8(p, 'flicker.wav', at, -12);
  return `<div id="${id}" style="position:absolute;inset:0;background:#0D0A06;opacity:0;pointer-events:none;z-index:90"></div>`; };

// ---------------------------------------------------------------------------
// COLD OPEN — no music. The lights in the Nest flicker; nobody looks up. The shared table: a lantern, a rolled
// engineering drawing, a single bulb, a clay pot with a chipped lip. Whose pot is it?
export function cold() {
  const [p, c, s] = make('cold');
  const b = (...q) => cs(c, ...q);
  const aEnd = b('on the shared table') - 0.1, bEnd = b('the lantern explains') - 0.1, cEnd = b('whose pot') - 0.1;
  // 1 — the Nest as a print on the paper; the lights flicker; nobody looks up
  const N = livingNest(p, 0, aEnd, { grade: 'evening', truck: 30, seed: 81, start: { scale: 1.25, x: 120, y: 60 } });
  N.aim('window', 1.3, 0.3); N.aim([900, 520], 1.06, b('and nobody in this') - 0.2);
  const fl1 = flicker(p, b('they flicker') - 0.05, { n: 6, seed: 5, op: 0.7 });
  const fl2 = flicker(p, b('work through a flicker', 'through a flicker') + 0.2, { n: 3, seed: 9, op: 0.45 });
  p.scene(0, aEnd, `<div style="position:absolute;inset:0;overflow:hidden;z-index:0">${N.html}</div>
    ${card(p, `${mono(p.typed('TONIGHT · THE NEST', 0.25, { cps: 22 }))}${H(p, 'The lights in the Nest *flicker.*', b('the lights in the') - 0.05, 64)}`, 0.15, { x: 110, y: 820, w: 1060 })}
    ${p.chip('nobody even looked up', b('and nobody in this') + 0.2, { kind: 'chip light', x: 1400, y: 380 })}
    ${p.chip('every Ghanaian under forty', b('every ghanaian under'), { kind: 'chip gold', x: 1400, y: 472 })}
    ${p.chip('has learned to work through it', b('has learned to'), { kind: 'chip red', x: 1400, y: 564 })}${fl1}${fl2}`, { enter: 'cut', drift: 0 });
  nestBed(p, 0, aEnd + 0.4, -24); fx8(p, 'hum.wav', 0.2, -26, 4);
  // 2 — the shared table: four objects on the paper, each lands with its own sound
  const tAt = aEnd + 0.1;
  const lantId = p.id_('lt'), bulbId = p.id_('bu');
  p.scene(aEnd, bEnd, `<div class="hl" style="left:110px;top:90px;width:900px">${p.kicker('THE SHARED TABLE · TONIGHT', tAt + 0.1)}</div>
    ${pop(p, `<svg width="1800" height="330" viewBox="0 0 1800 330" style="display:block"><path d="M40 40 H1760 L1800 120 H0 Z" fill="#B07A45" stroke="${K.INK}" stroke-width="7"/><path d="M0 120 H1800 V160 H0 Z" fill="#8A5A2E" stroke="${K.INK}" stroke-width="7"/><path d="M120 70 Q520 58 900 74 T1680 66 M260 98 Q700 88 1200 100 T1720 94" stroke="#8A5A2E" stroke-width="4" fill="none"/><path d="M120 160 V330 M1680 160 V330" stroke="${K.INK}" stroke-width="22"/></svg>`, tAt + 0.15, { x: 60, y: 560, rot: 0, snd: '/home/user/gcp/ed5/media/sfx/thump.wav', db: -12, preset: 'heavy', z: 0 })}
    ${pop(p, K.lantern(300, { id: lantId }), b('a rechargeable lantern'), { x: 130, y: 220, rot: -4, snd: `${K.SFX8}/set-down.wav`, db: -10 })}
    ${p.chip('a rechargeable lantern', b('a rechargeable lantern') + 0.3, { kind: 'chip light', x: 110, y: 690 })}
    ${pop(p, K.roll(600), b('a rolled engineering'), { x: 470, y: 420, rot: 6, snd: '/home/user/gcp/ed5/media/sfx/crinkle.wav', db: -12 })}
    ${p.chip('an engineering drawing, tied with string', b('tied with string'), { kind: 'chip light', x: 520, y: 620 })}
    ${pop(p, K.bulb(210, { id: bulbId }), b('a single light bulb'), { x: 1130, y: 170, rot: 8, snd: `${K.SFX8}/set-down.wav`, db: -14, preset: 'snappy' })}
    ${pop(p, K.pot(430), b('and a clay water'), { x: 1400, y: 300, rot: -2, snd: `${K.SFX8}/clay.wav`, db: -8, preset: 'heavy' })}
    ${pop(p, `<div class="mono" style="background:${K.CREAM};border:4px solid ${K.INK};padding:6px 14px;font-size:26px;font-weight:700;letter-spacing:.16em;box-shadow:6px 7px 0 ${K.INK}">A CHIPPED LIP</div>`, b('chipped lip', 'a chipped'), { x: 1610, y: 220, rot: 4, snd: SFX1 + '/pop-3.wav' })}
    ${card(p, H(p, 'The kind your grandmother *kept by the door.*', b('the kind your grandmother') - 0.05, 50), b('the kind your grandmother') - 0.15, { x: 760, y: 820, w: 1050 })}`, { enter: 'wipeU', drift: 0.03 });
  // 3 — the lantern explains itself; the drawing and the bulb are tonight's story
  const lx = b('the lantern explains'), dr = b('the drawing and the bulb');
  p.tl.push(`tl.fromTo("#${lantId}-b", {opacity:0}, {opacity:.85, duration:0.15, ease:"none"}, ${r3(lx + 0.3)});`);
  const glow = p.id_('lg'); p.tl.push(`tl.fromTo("#${glow}", {opacity:0, scale:.6}, {opacity:1, scale:1, duration:${SP.default}, ease:"sp-default"}, ${r3(lx + 0.3)});`); fx8(p, 'lantern.wav', lx + 0.25, -14);
  const bg2 = p.id_('bg'); p.tl.push(`tl.fromTo("#${bg2}", {opacity:0}, {opacity:1, duration:0.12, ease:"none"}, ${r3(dr + 1.2)});`); fx8(p, 'switch.wav', dr + 1.15, -12); fx8(p, 'hum.wav', dr + 1.2, -24, 3);
  p.scene(bEnd, cEnd, `<div style="position:absolute;left:120px;top:360px"><div id="${glow}" style="position:absolute;left:-120px;top:-60px;width:470px;height:470px;border-radius:50%;background:radial-gradient(circle, rgba(255,216,107,.75), rgba(255,216,107,0) 65%)"></div><div style="position:relative">${K.lantern(230, { lit: false, id: lantId + '-b' })}</div></div>
    ${card(p, H(p, 'The lantern *explains itself.*', lx, 56), lx - 0.1, { x: 90, y: 110, w: 760 })}
    <div style="position:absolute;left:560px;top:330px">${K.damDrawing(p, dr + 0.1, { w: 900, dur: 2.6 })}</div>
    <div style="position:absolute;left:1520px;top:130px"><div id="${bg2}" style="position:absolute;left:-150px;top:-130px;width:460px;height:460px;border-radius:50%;background:radial-gradient(circle, rgba(255,227,138,.9), rgba(255,227,138,0) 62%);opacity:0"></div><div style="position:relative">${K.bulb(170)}</div></div>
    ${card(p, H(p, 'The drawing and the bulb are *tonight’s story.*', dr - 0.05, 50), dr - 0.15, { x: 560, y: 870, w: 1200 })}`, { enter: 'push', drift: 0.02 });
  // 4 — whose pot is it?
  const pp = p.id_('pp'); p.tl.push(`tl.fromTo("#${pp}", {scale:1}, {scale:1.08, duration:${r3(s.dur - cEnd)}, ease:"sine.inOut"}, ${r3(cEnd)});`);
  p.scene(cEnd, s.dur, `<div style="position:absolute;inset:0;background:radial-gradient(ellipse 34% 48% at 70% 52%, rgba(255,236,190,.0), rgba(26,22,18,.16) 100%)"></div>
    <div id="${pp}" style="position:absolute;left:1180px;top:240px;transform-origin:50% 80%">${K.pot(520)}</div>
    ${card(p, `${H(p, 'Whose pot is it?', cEnd + 0.15, 96)}<div class="sub" style="font-size:46px;margin-top:10px">${p.words(p.id_('wh'), 'And *how far has it travelled?*', b('and how far'), { stagger: 0.07 })}</div>`, cEnd + 0.05, { x: 110, y: 300, w: 1000 })}
    ${p.chip('I will tell you before we close', b('i will tell you'), { kind: 'chip gold', x: 110, y: 700 })}`, { enter: 'cut', drift: 0.03 });
  suspense(p, cEnd - 0.2, s.dur + 0.3, -20); fx(p, '/home/user/gcp/ed5/media/sfx/hit.wav', cEnd + 0.1, -14);
  p.mast = true;
  return p;
}

export function combo() { return combo1(SEGMENTS.combo1); }

// ---------------------------------------------------------------------------
// THE NEST — welcome; the price; charge your phone; Edition 2 (cocoa) and the special (The Paper and the Throne).
const epCard = (p, at, { x, y, rot, ed, title, art, w = 560 }) => { const id = p.id_('ec'); p.grow(id, at, { rot, from: 0.7, preset: 'heavy' }); fx(p, '/home/user/gcp/ed5/media/sfx/kachunk.wav', at + 0.1, -14);
  return `<div id="${id}" style="position:absolute;left:${x}px;top:${y}px;width:${w}px;background:${K.CREAM};border:5px solid ${K.INK};box-shadow:14px 16px 0 ${K.INK};padding:14px">
    <div style="position:relative;height:290px;background:#EDE4CC;overflow:hidden;border:3px solid ${K.INK}">${art}
      <div style="position:absolute;left:${w / 2 - 60}px;top:100px;width:84px;height:84px;border-radius:50%;background:rgba(164,36,27,.92);display:flex;align-items:center;justify-content:center"><div style="width:0;height:0;border-left:30px solid #FCF5E8;border-top:20px solid transparent;border-bottom:20px solid transparent;margin-left:8px"></div></div></div>
    <div class="mono" style="color:${K.RED};font-size:18px;letter-spacing:.2em;font-weight:700;margin-top:12px">GOLD COAST PALAVA · ${ed}</div>
    <div style="font-family:'Playfair Display',serif;font-weight:900;font-size:36px;line-height:1.05">${title}</div></div>`; };
const pod = (x, y, s = 1) => `<svg style="position:absolute;left:${x}px;top:${y}px" width="${120 * s}" height="${180 * s}" viewBox="0 0 120 180"><path d="M60 6 C 14 30 6 120 60 174 C 114 120 106 30 60 6 Z" fill="#C8782F" stroke="${K.INK}" stroke-width="6"/><path d="M60 14 V 166 M36 40 Q 30 90 40 140 M84 40 Q 90 90 80 140" stroke="#8A4A1C" stroke-width="4" fill="none"/></svg>`;
const stool = (x, y) => `<svg style="position:absolute;left:${x}px;top:${y}px" width="260" height="200" viewBox="0 0 260 200"><path d="M20 40 Q130 0 240 40 L 220 70 Q130 40 40 70 Z" fill="${K.GOLD}" stroke="${K.INK}" stroke-width="6"/><path d="M60 70 L 50 190 M200 70 L 210 190 M110 60 L 110 190 M150 60 L 150 190" stroke="${K.INK}" stroke-width="10"/><path d="M40 190 H 220" stroke="${K.INK}" stroke-width="10"/></svg>`;
export function nest() {
  const [p, c, s] = make('nest');
  const b = (...q) => cs(c, ...q);
  const aEnd = b('and this eighth') - 0.1, bEnd = b('if you missed') - 0.1, cEnd = b('because tonights dam') - 0.1;
  const N = livingNest(p, 0, aEnd, { grade: 'evening', truck: 34, seed: 83, start: { scale: 1.3, x: 160, y: -120 } });
  N.aim('typewriter', 1.6, 0.4); N.aim('laptop', 1.4, b('i am kofi') - 0.2); N.aim([960, 540], 1.06, b('this is the gold') - 0.1);
  p.scene(0, aEnd, `<div style="position:absolute;inset:0;overflow:hidden;z-index:0">${N.html}</div>
    ${card(p, `${H(p, 'Chale, how the thing *dey go?*', 0.1, 76)}<div class="sub" style="font-size:44px;margin-top:14px">${p.words(p.id_('k'), 'I am *Kofi*, the Editor.', b('i am kofi'), { stagger: 0.08 })}</div>`, 0.05, { x: 90, y: 110, w: 900 })}
    <div style="position:absolute;left:110px;top:760px">${p.chip('THE GOLD COAST PALAVA', b('this is the gold'), { kind: 'chip red' })}</div>`, { enter: 'cut', drift: 0.02 });
  nestBed(p, 0, aEnd + 0.4, -24);
  const m50 = b('fifty megabytes'); const box = p.id_('pb');
  p.grow(box, aEnd + 0.25, { rot: -1.5, preset: 'heavy', from: 0.7, dy: 40 }); fx(p, '/home/user/gcp/ed5/media/sfx/thump.wav', m50 + 0.1, -10); fx6(p, 'stamp-ink.wav', m50 + 0.2, -16);
  const batt = p.id_('bt'); p.tl.push(`tl.fromTo("#${batt}", {scaleX:0.12}, {scaleX:1, duration:2.2, ease:"power1.inOut"}, ${r3(b('so charge your') + 0.3)});`); p.ev(b('so charge your'));
  fx8(p, 'switch.wav', b('so charge your') + 0.2, -16);
  p.scene(aEnd, bEnd, `<div style="position:absolute;left:0;top:120px;width:1000px;display:flex;justify-content:center">${p.kicker('THE PRICE OF THIS EIGHTH EDITION', aEnd + 0.15)}</div>
    <div style="position:absolute;left:150px;top:200px"><div id="${box}" style="border:8px solid var(--ink);padding:20px 60px 34px;background:#FCF5E8;box-shadow:16px 18px 0 var(--ink)">
      <div class="mono" style="font-size:28px;font-weight:700;letter-spacing:.3em;color:var(--red)">PRICE · EDITION No. 8</div>
      <div style="font-family:'Playfair Display',serif;font-weight:900;font-size:200px;line-height:1;white-space:nowrap">${p.words('price', '≈ 50 MB', m50 + 0.05, { stagger: 0.1 })}</div></div></div>
    ${pop(p, `<svg viewBox="0 0 240 440" width="240" style="display:block;overflow:visible"><rect x="6" y="6" width="228" height="428" rx="34" fill="#1A1612"/><rect x="22" y="40" width="196" height="350" rx="10" fill="#F3EBD7"/>
      <rect x="62" y="150" width="110" height="170" rx="10" fill="none" stroke="#1A1612" stroke-width="8"/><rect x="98" y="136" width="38" height="16" fill="#1A1612"/>
      <rect id="${batt}" x="74" y="162" width="86" height="146" fill="#2E8B57" style="transform-origin:74px 235px;transform:scaleX(.12)"/><path d="M128 190 L 104 240 L 124 240 L 110 286 L 146 226 L 124 226 Z" fill="#FCF5E8" stroke="#1A1612" stroke-width="4"/></svg>`, b('so charge your'), { x: 1220, y: 300, rot: 6, snd: SFX1 + '/pop-2.wav' })}
    ${note(p, b('first in case', 'in case'), 'Charge your phone first,<br><span style="color:#A4241B">in case.</span>', { x: 1360, y: 160, w: 470, size: 56, rot: 5 })}`, { enter: 'wipeU' });
  const e2 = b('our second edition'), sp1 = b('and our special');
  p.scene(bEnd, cEnd, `${card(p, H(p, 'If you missed *these two…*', bEnd + 0.15, 56), bEnd + 0.05, { x: 560, y: 70, w: 800 })}${epCard(p, e2 - 0.1, { x: 220, y: 260, rot: -2, ed: 'EDITION 2', title: 'Cocoa', art: `${pod(80, 60, 1)}${pod(200, 40, 1.15)}${pod(340, 70, 0.95)}<div style="position:absolute;inset:0;background:linear-gradient(180deg,#E9D7A9,#C9A86A);z-index:-1"></div>` })}
    ${epCard(p, sp1, { x: 1120, y: 260, rot: 2, ed: 'SPECIAL', title: 'The Paper and the Throne', art: `<div style="position:absolute;inset:0;background:linear-gradient(180deg,#EFE6CF,#D8C9A4)"></div>${stool(140, 60)}<div style="position:absolute;left:40px;top:40px;width:150px;height:110px;background:#F7F1E3;border:3px solid #1A1612;transform:rotate(-8deg)"></div>` })}
    ${p.chip('go back for them', b('go back for them'), { kind: 'chip red', x: 800, y: 820 })}`, { enter: 'push' });
  const g = b('the same government'), hb = b('the same habit');
  p.scene(cEnd, s.dur, `${place(p, 'crest62', cEnd, s.dur + 0.5, { x: 980, y: 110, w: 820, h: 500, rot: 1.5, bw: true, caption: 'THE VOLTA DAM UNDER CONSTRUCTION · AKOSOMBO, 1962' })}
    ${card(p, H(p, 'Tonight’s dam was opened by *the same government*', cEnd + 0.1, 54), cEnd, { x: 110, y: 150, w: 820 })}
    ${p.chip('that the special watched fall', b('that special watched', 'watched fall'), { kind: 'chip light', x: 150, y: 470 })}
    ${card(p, H(p, 'Built on *the same habit*', hb - 0.05, 54) + `<div class="mono" style="font-size:24px;font-weight:700;letter-spacing:.18em;color:var(--red);margin-top:12px">${p.typed('OUR COCOA EDITION ARGUED AGAINST', b('our cocoa edition', 'argued against') - 0.1, { cps: 30, sfx: false })}</div>`, hb - 0.15, { x: 110, y: 640, w: 820 })}`, { enter: 'wipeL' });
  fx8(p, 'rumble.wav', cEnd + 0.2, -22, 3);
  return p;
}

// ---------------------------------------------------------------------------
// FRONT PAGE — five questions; the lead larger and stamped; the last a small classified in the corner.
const qcard = (p, at, { x, y, w, h, tag, q, rot = 0, lead = false, classified = false, fs = 40 }) => {
  const id = p.id_('qc');
  p.tl.push(`tl.set("#${id}", {visibility:"hidden"}, 0); tl.set("#${id}", {visibility:"visible"}, ${r3(at)});`);
  p.tl.push(`tl.fromTo("#${id}", {y:-340, scale:1.25, rotation:${rot + (p.uid % 2 ? 14 : -14)}}, {y:0, scale:1, rotation:${rot}, duration:${SP.default}, ease:"sp-default"}, ${r3(at)});`);
  p.ev(at); p.sound('page-turn-3.mp3', at + 0.05, -18); fx(p, '/home/user/gcp/ed5/media/sfx/thump.wav', at + 0.3, lead ? -10 : -16); fx(p, '/home/user/gcp/ed5/media/sfx/key.wav', at + 0.32, -18); fx6(p, 'gsting.wav', at + 0.25, -15);
  const style = classified ? 'background:#FCF5E8;border:3px dashed var(--ink);box-shadow:none' : '';
  return `<div id="${id}" class="card" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;${style}"><div class="lbl"><span>${classified ? 'CLASSIFIED' : 'FRONT PAGE'}</span><b>${tag}</b></div><h3 style="font-size:${fs}px">${q}</h3></div>`;
};
export function front() {
  const [p, c, s] = make('front');
  const b = (...q) => cs(c, ...q);
  const aEnd = b('our lead') - 0.1;
  const fl = (w, h = 14) => `<div style="height:${h}px;width:${w}%;background:#CFC4A8;margin:9px 0"></div>`;
  const sheet = `<div style="width:520px;background:#FCF5E8;border:5px solid ${K.INK};box-shadow:16px 18px 0 ${K.INK};padding:22px 26px">
    <div style="font-family:'Playfair Display',serif;font-weight:900;font-size:44px;text-align:center;line-height:1">The Gold Coast Palava</div>
    <div class="mono" style="font-size:15px;letter-spacing:.2em;text-align:center;border-top:3px solid ${K.INK};border-bottom:3px solid ${K.INK};margin:10px 0 14px;padding:4px 0">EDITION 8 · PAGE ONE</div>
    <div style="font-family:'Playfair Display',serif;font-weight:900;font-size:40px;line-height:1.05;color:${K.RED}">?</div>${fl(96, 22)}${fl(80, 22)}
    <div style="display:flex;gap:16px;margin-top:12px"><div style="flex:1">${fl(100)}${fl(90)}${fl(100)}${fl(70)}${fl(95)}</div><div style="flex:1"><div style="height:120px;background:#D9CFB6;border:3px solid ${K.INK}"></div>${fl(90)}${fl(60)}</div></div>
    <div style="display:flex;gap:16px;margin-top:8px"><div style="flex:1">${fl(100)}${fl(85)}${fl(100)}</div><div style="flex:1">${fl(95)}${fl(100)}${fl(75)}</div></div></div>`;
  p.scene(0, aEnd, `${head(p, 'FRONT PAGE · PAGE ONE', 0.1, 'Every headline is a *question.*', b('every headline') - 0.1, { size: 104, w: 1020, y: 260 })}
    ${pop(p, sheet, 0.35, { x: 1240, y: 170, rot: 3, snd: '/home/user/gcp/ed1/media/sfx/paper-slap.wav', db: -12, preset: 'heavy' })}
    ${p.chip('page one', 0.3, { kind: 'chip red', x: 150, y: 600 })}`, { enter: 'cut' });
  const q1 = b('why did ghana build'), q2 = b('how many villages'), q3 = b('why did the whole'), q4 = b('what do the people'), q5 = b('and tucked in');
  p.scene(aEnd, s.dur, `<div class="hl" style="left:110px;top:96px;width:900px">${p.kicker('OUR LEAD', aEnd + 0.1)}</div>
    ${qcard(p, q1 - 0.15, { x: 110, y: 150, w: 880, h: 430, tag: 'THE LAKE', q: `Why did Ghana build ${mk(p, 'the largest man-made lake on earth', b('the largest manmade'))} by surface area — <i style="color:var(--red)">${mk(p, 'and who was it really built for?', b('and who was it'), '#1A1612')}</i>`, rot: -1.5, lead: true, fs: 46 })}
    ${p.stamp('LEAD STORY', q1 + 0.8, { x: 600, y: 505, rot: -4, size: 40 })}
    ${qcard(p, q2, { x: 1040, y: 150, w: 770, h: 236, tag: '1964–65', q: `How many villages did ${mk(p, 'the water swallow', b('the water swallow'))} — and how many towns <i style="color:var(--red)">${mk(p, 'rose in their place?', b('rose in their'), '#1A1612')}</i>`, rot: 1.2, fs: 34 })}
    ${qcard(p, q3, { x: 1040, y: 406, w: 770, h: 236, tag: 'THIS APRIL', q: `Why did the whole of Akosombo <i style="color:var(--red)">${mk(p, 'go dark for days?', b('go dark for'), '#1A1612')}</i>`, rot: -1, fs: 40 })}
    ${qcard(p, q4, { x: 1040, y: 662, w: 770, h: 236, tag: 'MEPE', q: `What do the people of Mepe still say ${mk(p, 'they are owed', b('they are owed'))} <i style="color:var(--red)">${mk(p, 'from October 2023?', b('from october'), '#1A1612')}</i>`, rot: 1, fs: 38 })}
    ${p.chip('like a classified ad', b('classified ad', 'classified'), { kind: 'chip light', x: 760, y: 920 })}
    ${qcard(p, q5, { x: 110, y: 650, w: 620, h: 220, tag: 'THE CORNER', q: `What is still standing <i style="color:var(--red)">${mk(p, 'at the bottom of the Volta Lake', b('at the bottom'), '#1A1612')}</i>, ${mk(p, 'sixty years on?', b('sixty years on'))}`, rot: -2, classified: true, fs: 32 })}`, { enter: 'wipeL', drift: 0 });
  return p;
}
// ---------------------------------------------------------------------------
const heading = (key, title, sub = '') => () => {
  const s = SEGMENTS[key]; const p = new Part({ ...s }); p.mast = false;
  const id = p.id_('hd'), sid = p.id_('hs');
  p.tl.push(`tl.fromTo("#${id}", {yPercent:120}, {yPercent:0, duration:${SP.heavy}, ease:"sp-heavy"}, 0.12);`);
  if (sub) p.tl.push(`tl.fromTo("#${sid}", {yPercent:120}, {yPercent:0, duration:${SP.default}, ease:"sp-default"}, 0.55);`);
  p.ev(0.12); p.sound('whoosh-1.mp3', 0.0, -14); p.sound(SFX1 + '/paper-slap.wav', 0.35, -16);
  if (key === 'headlead') { p.sound(SFX1 + '/boom.wav', 0.1, -4); fx8(p, 'water-roar.wav', 0.2, -20, 1.6); p.tl.push(`tl.to("#${id}", {scale:1.06, duration:0.08, ease:"none", repeat:3, yoyo:true, immediateRender:false}, 0.42);`); }
  p.scene(0, s.dur, `<div class="kente top" style="position:absolute;left:0;right:0;top:0;height:14px"></div>
    <div style="position:absolute;left:0;right:0;top:120px;display:flex;justify-content:center"><span class="mk"><span id="${id}" class="wd" style="display:inline-block;font-family:'Playfair Display',serif;font-weight:900;font-size:110px;letter-spacing:.02em;border-bottom:8px solid var(--red);padding-bottom:6px">${title}</span></span></div>
    ${sub ? `<div style="position:absolute;left:0;right:0;top:300px;display:flex;justify-content:center"><span class="mk"><span id="${sid}" class="wd" style="font-family:'Playfair Display',serif;font-style:italic;font-size:56px;color:var(--muted)">${sub}</span></span></div>` : ''}`, { enter: 'wipeU' });
  return p;
};
export const headlead = heading('headlead', 'LEAD STORY', '“The dam that made a lake”');
export const headteam = heading('headteam', 'THE TEAM ASIDE');
export const headletters = heading('headletters', 'LETTERS PAGE');

// ---------------------------------------------------------------------------
// THE COLOPHON (COMBO3) — in silence, one block at a time, then black.
const COLOPHON = [
  ['THE COLOPHON', ['Edition No. 8 · Price: ~50MB', 'The last edition of Season 1']],
  ['CORRECTIONS &amp; CLARIFICATIONS', ['None this edition.']],
  ['SOURCES &amp; FURTHER READING', ['David Hart, The Volta River Project: A Case Study in Politics and Technology (Edinburgh University Press, 1980). Robert Chambers (ed.), The Volta Resettlement Experience (Pall Mall, 1970). Kwame Nkrumah, speech at the inauguration of the Volta River Project, Akosombo (22 January 1966).',
    'Volta River Authority, Akosombo Generating Station and the 2023 spillage notices. Reports on the Mepe and Battor floods (October 2023), the parliamentary committee on the spillage, and the resettlement towns’ compensation claims (Graphic Online, Citi Newsroom, GhanaWeb). Ministry of Energy and GRIDCo statements on the Akosombo substation fire (April 2026).',
    'Elizabeth Colson, The Social Consequences of Resettlement: The Impact of the Kariba Resettlement upon the Gwembe Tonga (1971). Kete Krachi Timber Recovery / Clark Sustainable Resource Developments, Volta Lake underwater timber. Air India Flight 101 and the swearing-in of Indira Gandhi (24 January 1966).']],
  ['THE MASTHEAD', ['<span class="dl"><b>Editor</b><i></i><b>Kofi</b></span>', '<span class="dl"><b>The Restless</b><i></i><b>Aba</b></span>', '<span class="dl"><b>The Ascendant</b><i></i><b>Baaba</b></span>', '<span class="dl"><b>The Combative</b><i></i><b>Kwame</b></span>', '<span class="dl"><b>The Discerning</b><i></i><b>Amo</b></span>', 'No desks assigned. Every story belongs to everyone at The Nest.']],
  ['PRODUCTION', ['Written, Edited and Narrated by Joshua Horlortu', 'Theme Music by Gonje Group, Legon', 'Score and sound effects made for this edition.', 'Photographs: African Studies Centre Leiden, the US National Archives and Wikimedia Commons contributors, under free licences. Full credits in the description.']],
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
  const wts = COLOPHON.map(([h]) => (h.startsWith('SOURCES') ? 1.9 : 1)), tot = wts.reduce((a, b2) => a + b2, 0);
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

import * as SB from './ed8b.mjs';
export const BUILDERS = { cold, combo1: combo, nest, front, headlead, headteam, headletters, credits, ...SB.BUILDERS2 };
