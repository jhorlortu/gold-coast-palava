// Gold Coast Palava — Edition 7: "Ghana Must Go" (the expulsions of 1969 and 1983, the bag, and the people who leave).
// House style: gold-coast-palava-edit skill. Run with GCP_WORK=/home/user/gcp/ed6/work GCP_EDITION="EDITION 6".
// New in Ed6 (client): you HEAR the music the voice names. Every style mentioned gets a synthesized original in that
// style (work/scripts/make_music6.py, mixed by build_audio.py from timeline.json "music"), and on screen a stage of
// silhouettes playing it, a record spinning, meters on the beat. Suspense SFX (drone, pulse, hush) under the dark turns.
// Script rule (v1–v2) was silhouettes only; client revision (v3) asks for real, verified, free-licence photos of every prominent name (real6.mjs).
import fs from 'node:fs';
import path from 'node:path';
import { Part, cuer, SP } from '/home/user/gcp/build/lib.mjs';
import { combo1 } from '/home/user/gcp/build/combo1.mjs';
import { livingNest } from '/home/user/gcp/ed2/build/nestlive.mjs';
import { art, stack, head, nameCard as nameCard0, counter, card, mono, H, nestBed, pin, fx, cs, SFX1, r3, TABLE, timeline, split } from '/home/user/gcp/ed5/build/ed5.mjs';
// ed5's nameCard slides from xPercent:-120, which leaves narrow cards peeking at the left edge before they enter: hide until the slide starts
const nameCard = (p, at, o) => { const h = nameCard0(p, at, o); const id = h.match(/id="([^"]+)"/)[1]; p.tl.push(`tl.set("#${id}", {visibility:"hidden"}, 0); tl.set("#${id}", {visibility:"visible"}, ${r3(at)});`); return h; };
import { fx6, SFX6, mul, loop, hand, coastMap, PLACES6 } from '/home/user/gcp/ed6/build/kit6.mjs';
import * as K from './kit7.mjs';
import { face, flag, place } from './real7.mjs';

const WORK = '/home/user/gcp/ed7/work';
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
  cold: seg('cold', 'cold-open', 'THE NEST · THIS EVENING'),
  combo1: seg('combo1', 'combo1', ''),
  nest: seg('nest', 'welcome', 'THE NEST · THE PRICE'),
  front: seg('front', 'front-page', 'FRONT PAGE'),
  headlead: seg('headlead', 'head-lead-story', 'LEAD STORY'),
  lead: seg('lead', 'lead-story', 'LEAD STORY · TWO WEEKS TO LEAVE'),
  wire: seg('wire', 'wire', 'THE WIRE · ACCRA, 18 NOVEMBER 1969'),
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
// a music break inside a segment: local start and length
export const brk = (s, label) => { const b = P[`break-${label}`]; return [r3(b.T0 - s.T0), b.dur]; };

const FONTS = '/home/user/gcp/ed5/build/node_modules/@fontsource';
function fontCss(p) {
  p.css.push(`@font-face { font-family:'Caveat'; src:url('${p.asset(FONTS + '/caveat/files/caveat-latin-700-normal.woff2')}') format('woff2'); font-weight:700; }
@font-face { font-family:'Special Elite'; src:url('${p.asset(FONTS + '/special-elite/files/special-elite-latin-400-normal.woff2')}') format('woff2'); }
.hand { font-family:'Caveat', cursive; font-weight:700; }
.elite { font-family:'Special Elite', 'IBM Plex Mono', monospace; }`);
}
export const make = (key) => { const s = SEGMENTS[key]; const p = new Part({ ...s }); fontCss(p); { const k0 = p.kicker.bind(p); p.kicker = (t, at, col) => { p.ev(at); return k0(t, at, col); }; } return [p, cuer(s.pieces), s]; };
// a small "now playing" tag for a music moment: style name + where/when (cream card, bottom left)
export const playing = (p, at, style, where, { x = 110, y = 880 } = {}) => card(p, `<div style="display:flex;align-items:center;gap:18px"><svg width="44" height="44" viewBox="0 0 44 44"><circle cx="22" cy="22" r="20" fill="#1A1612"/><circle cx="22" cy="22" r="7" fill="#A4241B"/></svg><div>${mono(where, { size: 18 })}<div style="font-family:'Playfair Display',serif;font-weight:900;font-size:42px;line-height:1">${style}</div></div></div>`, at, { x, y, w: 520, pad: '14px 22px', sfx: false });
// suspense: drone + pulse under a dark turn
export const suspense = (p, t0, t1, db = -20) => { for (let t = t0; t < t1 - 0.5; t += 8) fx6(p, 'drone.wav', t, db, Math.min(8.5, t1 - t)); fx6(p, 'pulse.wav', t0 + 0.2, db - 2, Math.min(8, t1 - t0)); };
// a yellow note in Kofi's hand (pidgin asides)
export const note = (p, at, text, { x, y, w = 460, size = 62, rot = 4 } = {}) => { const id = p.id_('yn');
  p.grow(id, at, { rot, from: 0.4, preset: 'default', dy: -80 }); fx(p, SFX1 + '/paper-slap.wav', at + 0.15, -12);
  return `<div id="${id}" style="position:absolute;left:${x}px;top:${y}px;width:${w}px;padding:36px 26px;background:linear-gradient(180deg,#F8E36A,#F2D643);box-shadow:0 20px 30px -10px rgba(0,0,0,.6);text-align:center;transform:rotate(${rot}deg)"><div class="hand" style="font-size:${size}px;line-height:1.02;color:#1A1612">${text}</div></div>`; };

// ---------------------------------------------------------------------------
// COLD OPEN — no music. The Nest in the harmattan light; the chequered bag in the corner (full-frame close-up, the
// client's own photograph); the shared table top-down; whose bag is it?
const DUST = (p, seed = 7, n = 46) => { const R = mul(seed); return Array.from({ length: n }, (_, i) => { const id = p.id_('du'); const x = R() * 1920, y = R() * 1080, s = 2 + R() * 5;
  loop(p, `#${id}`, { x: 0, y: 0 }, { x: r3(-40 - R() * 60), y: r3(20 + R() * 40) }, r3(5 + R() * 4), 0, 60);
  return `<div id="${id}" style="position:absolute;left:${r3(x)}px;top:${r3(y)}px;width:${r3(s)}px;height:${r3(s)}px;border-radius:50%;background:rgba(255,236,190,${r3(0.25 + R() * 0.4)})"></div>`; }).join(''); };
export const CORNER = `<div style="position:absolute;inset:0;background:linear-gradient(180deg,#D9C39A 0%,#CDB487 62%,#8A6A43 62%,#7A5B37 100%)"></div>
  <div style="position:absolute;left:0;right:0;top:62%;height:14px;background:#5A4128"></div>
  <div style="position:absolute;inset:0;background:radial-gradient(ellipse 60% 70% at 72% 35%, rgba(255,226,170,.55), transparent 70%)"></div>
  <div style="position:absolute;left:1220px;top:0;width:240px;height:1080px;background:linear-gradient(90deg,transparent,rgba(255,240,200,.22),transparent);transform:skewX(-14deg)"></div>`;
export function cold() {
  const [p, c, s] = make('cold');
  const b = (...q) => cs(c, ...q);
  const aEnd = b('in the corner by one') - 0.1, bEnd = b('on the shared table') - 0.1, cEnd = b('whose bag is it') - 0.1;
  // 1 — the Nest in harmattan light
  const N = livingNest(p, 0, aEnd, { grade: 'haze', truck: 34, seed: 71, start: { scale: 1.2, x: -100, y: 40 } });
  N.aim('window', 1.45, 0.4); N.aim([900, 560], 1.12, b('and this evening') - 0.2);
  const sand = p.id_('sd'); p.tl.push(`tl.fromTo("#${sand}", {opacity:0}, {opacity:.42, duration:1.6, ease:"sine.inOut"}, ${r3(b('the colour of dry') - 0.3)});`);
  p.scene(0, aEnd, `${N.html}<div id="${sand}" style="position:absolute;inset:0;background:#E6C98F;mix-blend-mode:multiply;opacity:0"></div>${DUST(p, 71)}
    ${card(p, `${mono(p.typed('THIS EVENING · THE NEST · EARLY DECEMBER', 0.3, { cps: 22 }))}${H(p, 'The harmattan *walks south.*', 0.7, 64)}`, 0.2, { x: 110, y: 120, w: 860 })}
    ${card(p, H(p, 'Light the colour of *dry sand.*', b('the colour of dry') - 0.05, 56), b('the colour of dry') - 0.15, { x: 110, y: 800, w: 860 })}`, { bg: 'none', enter: 'cut', drift: 0 });
  nestBed(p, 0, aEnd + 0.4, -23); fx6(p, 'wind.wav', 0.2, -28, 8);
  // 2 — the bag in the corner (close-up, slow push-in; the tag turns in a draught)
  const cam = p.id_('cm'), tg = p.id_('tg');
  K.push(p, cam, aEnd, bEnd + 0.4, { from: 1.0, to: 1.12, x: -60, y: -20 });
  loop(p, `#${tg}`, { rotationY: -40, rotation: -6 }, { rotationY: 40, rotation: 6 }, 1.6, aEnd, bEnd);
  const away1 = b('the kind of bag') - 0.15;
  const c1 = p.id_('c1'); p.tl.push(`tl.to("#${c1}", {y:-700, rotation:-6, duration:${SP.snappy}, ease:"sp-snappy", immediateRender:false}, ${r3(away1)});`); p.ev(away1);
  const sw = (col) => `<span style="display:inline-block;width:34px;height:34px;background:${col};border:3px solid #1A1612;margin-right:8px;vertical-align:middle"></span>`;
  const zip = b('zipped tight'); K.fx7(p, 'zipper.wav', zip, -12);
  const mag = p.id_('mg'); p.grow(mag, b('woven plastic'), { from: 0.3, preset: 'playful', dy: 20 }); fx(p, SFX1 + '/pop-2.wav', b('woven plastic'), -16);
  p.scene(aEnd, bEnd, `${CORNER}<div id="${cam}" class="wrap" style="transform-origin:70% 60%">
      <div style="position:absolute;left:1020px;top:150px;width:700px;filter:drop-shadow(30px 40px 30px rgba(60,35,10,.45))">${K.bagImg(p, 700)}</div>
      <div id="${tg}" style="position:absolute;left:1430px;top:250px;transform-origin:60px 0">${K.tag(110)}</div></div>${DUST(p, 72, 30)}
    <div id="${c1}" style="position:absolute;left:110px;top:120px;z-index:30">${card(p, `${mono('IN THE CORNER BY ONE DESK')}${H(p, 'A bag. *Look at it closely.*', aEnd + 0.4, 64)}`, aEnd + 0.1, { x: 0, y: 0, w: 800 })}</div>
    ${p.chip('red · blue · white', b('red blue and white'), { kind: 'chip light', x: 110, y: 470 })}${K.pop(p, `<div style="display:flex">${sw('#A4241B')}${sw('#2350A0')}${sw('#F2F2F2')}</div>`, b('red blue and white') + 0.15, { x: 470, y: 486, snd: null, preset: 'snappy' })}
    ${p.chip('zipped tight · packed full', zip, { kind: 'chip light', x: 110, y: 586 })}
    ${p.chip('it stands on its own', b('stands on its own'), { kind: 'chip gold', x: 110, y: 690 })}
    <div id="${mag}" style="position:absolute;left:780px;top:430px;width:250px;height:250px;border-radius:50%;border:10px solid #1A1612;background:url(${p.asset('/home/user/gcp/ed7/media/real/weave.jpg')}) center/180%;box-shadow:10px 12px 0 rgba(26,22,18,.7);z-index:25"></div>
    ${card(p, H(p, 'Every household owns one.', b('every ghanaian household') - 0.1, 52) + H(p, '*Almost nobody asks about it.*', b('almost nobody') - 0.1, 52), away1 + 0.05, { x: 110, y: 790, w: 900 })}`, { bg: 'none', enter: 'cut', drift: 0 });
  fx(p, SFX1 + '/wind.wav', aEnd + 0.2, -28, 5);
  // 3 — the shared table, top-down: an old photograph face-down, a 1983 paper (masthead blacked out), a nurse's cap, a phone
  const tAt = bEnd + 0.3;
  p.scene(bEnd, cEnd, `${TABLE([960, 560])}
    ${K.pop(p, K.photoBack(170), tAt, { x: 1560, y: 140, rot: 9, snd: SFX1 + '/paper-slap.wav', preset: 'default' })}
    ${K.pop(p, K.newspaper83(560), b('a folded newspaper'), { x: 180, y: 300, rot: -6, snd: SFX1 + '/paper-slap.wav', preset: 'default', db: -12 })}
    ${K.pop(p, K.nurseCap(300), b('a nurses white cap'), { x: 860, y: 600, rot: 8, snd: S5('crinkle.wav'), preset: 'default' })}
    ${K.pop(p, K.phoneBooking(220), b('and a phone open'), { x: 1300, y: 300, rot: -5, snd: SFX6 + '/phone-tap.wav', preset: 'default' })}
    ${card(p, `${mono('THE SHARED TABLE · FROM ABOVE')}`, bEnd + 0.1, { x: 110, y: 90, w: 620, pad: '14px 24px' })}`, { bg: 'none', enter: 'wipeU', drift: 0.03 });
  // 4 — whose bag is it?
  p.scene(cEnd, s.dur, `${CORNER}<div class="wrap" style="filter:brightness(.38) saturate(.6)"><div style="position:absolute;left:1020px;top:150px;width:700px">${K.bagImg(p, 700)}</div><div style="position:absolute;left:1430px;top:250px">${K.tag(110)}</div></div>
    ${card(p, `${H(p, 'Whose bag is it?', cEnd + 0.15, 96)}<div class="sub" style="font-size:46px;margin-top:10px">${p.words(p.id_('wh'), 'And *where is it going?*', b('and where is it'), { stagger: 0.07 })}</div>`, cEnd + 0.05, { x: 110, y: 300, w: 1000 })}
    ${p.chip('I will tell you before we close', b('i will tell you'), { kind: 'chip gold', x: 110, y: 700 })}`, { bg: 'none', enter: 'cut', drift: 0.05 });
  suspense(p, cEnd - 0.2, s.dur + 0.3, -19); fx(p, '/home/user/gcp/ed5/media/sfx/hit.wav', cEnd + 0.1, -14);
  p.mast = true;
  return p;
}
const S5 = (f) => '/home/user/gcp/ed5/media/sfx/' + f;

export function combo() { return combo1(SEGMENTS.combo1); }

// ---------------------------------------------------------------------------
// THE NEST — My people, what dey go on? the price; a hurry; Editions 3 and 5; one dusty road.
export function nest() {
  const [p, c, s] = make('nest');
  const b = (...q) => cs(c, ...q);
  const aEnd = b('and this seventh') - 0.1, bEnd = b('if you missed') - 0.1;
  const N = livingNest(p, 0, aEnd, { grade: 'haze', truck: 36, seed: 73, start: { scale: 1.3, x: 160, y: -120 } });
  N.aim('typewriter', 1.7, 0.4); N.aim('laptop', 1.5, b('i am kofi') - 0.2); N.aim([960, 540], 1.1, b('this is the gold') - 0.1);
  p.scene(0, aEnd, `${N.html}
    ${card(p, `${H(p, 'My people, what *dey go on?*', 0.1, 80)}<div class="sub" style="font-size:46px;margin-top:14px">${p.words(p.id_('k'), 'I am *Kofi*, the Editor.', b('i am kofi'), { stagger: 0.08 })}</div>`, 0.05, { x: 110, y: 130, w: 1000 })}
    <div style="position:absolute;left:110px;top:540px">${p.chip('THE GOLD COAST PALAVA', b('this is the gold'), { kind: 'chip red' })}</div>
    ${pin(p, 'the editor’s desk', 760, 720, b('i am kofi') + 0.4, 40, 30)}`, { bg: 'none', enter: 'cut', drift: 0 });
  nestBed(p, 0, aEnd + 0.4, -23);
  const m50 = b('fifty megabytes'); const box = p.id_('pb');
  p.grow(box, m50 - 0.25, { rot: -1.5, preset: 'heavy', from: 0.7, dy: 40 }); fx(p, '/home/user/gcp/ed5/media/sfx/thump.wav', m50 + 0.1, -10); fx6(p, 'stamp-ink.wav', m50 + 0.2, -16);
  const hurry = b('had to pack');
  const bagHurry = p.id_('bh'); p.tl.push(`tl.fromTo("#${bagHurry}", {x:900, rotation:20}, {x:0, rotation:-4, duration:${SP.playful}, ease:"sp-playful"}, ${r3(hurry - 0.2)});`); p.ev(hurry); K.fx7(p, 'zipper.wav', hurry + 0.2, -12);
  p.scene(aEnd, bEnd, `<div style="position:absolute;left:0;top:130px;width:1000px;display:flex;justify-content:center">${p.kicker('THE PRICE OF THIS SEVENTH EDITION', aEnd + 0.15)}</div>
    <div style="position:absolute;left:150px;top:210px"><div id="${box}" style="border:8px solid var(--ink);padding:20px 60px 34px;background:#FCF5E8;box-shadow:16px 18px 0 var(--ink)">
      <div class="mono" style="font-size:28px;font-weight:700;letter-spacing:.3em;color:var(--red)">PRICE · EDITION No. 7</div>
      <div style="font-family:'Playfair Display',serif;font-weight:900;font-size:200px;line-height:1;white-space:nowrap">${p.words('price', '≈ 50 MB', m50 + 0.05, { stagger: 0.1 })}</div></div></div>
    ${note(p, b('if e dey cost'), 'If e dey cost you data,<br><span style="color:#A4241B">sit down well.</span>', { x: 1180, y: 170, w: 560, size: 60, rot: 4 })}
    <div id="${bagHurry}" style="position:absolute;left:1240px;top:530px;width:420px">${K.bagImg(p, 420)}</div>
    ${card(p, H(p, 'Tonight: the people who had to *pack in a hurry.*', b('because tonight we') - 0.05, 52), b('because tonight we') - 0.15, { x: 150, y: 720, w: 960 })}`, { enter: 'wipeU' });
  const ec = (bg, ed, title, x, at, rot) => { const id = p.id_('ec'); p.grow(id, at, { rot, from: 0.7, preset: 'heavy' }); fx(p, '/home/user/gcp/ed5/media/sfx/kachunk.wav', at + 0.1, -14);
    return `<div id="${id}" style="position:absolute;left:${x}px;top:150px;width:560px;background:#1A1612;padding:14px;box-shadow:0 40px 70px -24px rgba(60,40,10,.5)"><div style="position:relative;height:300px;background:${bg}">
      <div style="position:absolute;left:0;right:0;bottom:0;padding:14px 18px;background:linear-gradient(transparent, rgba(0,0,0,.85))"><div class="mono" style="color:#C8962F;font-size:18px;letter-spacing:.2em;font-weight:700">GOLD COAST PALAVA · ${ed}</div><div style="font-family:'Playfair Display',serif;font-weight:900;font-size:34px;color:#FCF5E8;line-height:1.05">${title}</div></div>
      <div style="position:absolute;left:235px;top:90px;width:90px;height:90px;border-radius:50%;background:rgba(164,36,27,.92);display:flex;align-items:center;justify-content:center"><div style="width:0;height:0;border-left:34px solid #FCF5E8;border-top:22px solid transparent;border-bottom:22px solid transparent;margin-left:8px"></div></div></div></div>`; };
  const e3 = b('our third edition'), e5 = b('and our fifth'), road = b('because tonight those') ;
  const bar = p.id_('br'); p.tl.push(`tl.fromTo("#${bar}-road", {scaleX:0}, {scaleX:1, duration:1.2, ease:"power2.out"}, ${r3(road)});`); p.ev(road);
  p.scene(bEnd, s.dur, `${ec('radial-gradient(ellipse at 60% 45%, #E7D6B0 0%, #B9A57A 70%)', 'EDITION 3', 'The Lines on the Map', 260, e3, -2)}
    ${ec('linear-gradient(180deg,#1B2028,#0E1116)', 'EDITION 5', '1982 · Who Killed the Judges?', 1100, e5, 2)}
    ${p.chip('go back for them first', b('go back for them'), { kind: 'chip red', x: 760, y: 520 })}
    <div id="${bar}" style="position:absolute;left:0;top:640px;width:1920px;height:440px">
      <div id="${bar}-road" style="position:absolute;left:0;right:0;top:200px;height:150px;background:linear-gradient(180deg,#C9A36A,#B08850);transform-origin:0 50%;border-top:4px solid #8A6A40;border-bottom:4px solid #8A6A40"></div>
      ${K.pop(p, `<div style="width:520px">${K.barrierSvg(p.id_('bb'), 520)}</div>`, b('meet on one dusty') - 0.1, { x: 700, y: 30, snd: '/home/user/gcp/ed7/media/sfx/barrier.wav', db: -14, preset: 'default' })}
      ${K.pop(p, `<div class="mono" style="background:#FCF5E8;border:4px solid #1A1612;padding:6px 16px;font-size:30px;font-weight:700;letter-spacing:.2em;box-shadow:6px 8px 0 #1A1612">THE BORDERS</div>`, b('those borders'), { x: 240, y: 90 })}
      ${K.pop(p, `<div class="mono" style="background:#1A1612;color:#FCF5E8;padding:6px 16px;font-size:30px;font-weight:700;letter-spacing:.2em">THAT YEAR · 1982</div>`, b('and that year'), { x: 1400, y: 90 })}</div>`, { enter: 'push' });
  fx(p, SFX1 + '/wind.wav', road, -26, 4);
  return p;
}

// ---------------------------------------------------------------------------
// FRONT PAGE — five questions; the lead larger and stamped; the last a small classified in the corner.
const qcard = (p, at, { x, y, w, h, tag, q, rot = 0, lead = false, classified = false, fs = 40 }) => {
  const id = p.id_('qc');
  p.tl.push(`tl.fromTo("#${id}", {opacity:0}, {opacity:1, duration:0.08, ease:"none"}, ${r3(at)});`);
  p.tl.push(`tl.fromTo("#${id}", {y:-340, scale:1.25, rotation:${rot + (p.uid % 2 ? 14 : -14)}}, {y:0, scale:1, rotation:${rot}, duration:${SP.default}, ease:"sp-default"}, ${r3(at)});`);
  p.ev(at); p.sound('page-turn-3.mp3', at + 0.05, -18); fx(p, '/home/user/gcp/ed5/media/sfx/thump.wav', at + 0.3, lead ? -10 : -16); fx(p, '/home/user/gcp/ed5/media/sfx/key.wav', at + 0.32, -18); fx6(p, 'gsting.wav', at + 0.25, -15);
  const style = classified ? 'background:#FCF5E8;border:3px dashed var(--ink);box-shadow:none' : '';
  return `<div id="${id}" class="card" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;${style}"><div class="lbl"><span>${classified ? 'CLASSIFIED' : 'FRONT PAGE'}</span><b>${tag}</b></div><h3 style="font-size:${fs}px">${q}</h3></div>`;
};
export { qcard };
export function front() {
  const [p, c, s] = make('front');
  const b = (...q) => cs(c, ...q);
  const aEnd = b('our lead') - 0.1;
  p.scene(0, aEnd, `${head(p, 'FRONT PAGE · PAGE ONE', 0.1, 'Every headline is a *question.*', b('every headline') - 0.1, { size: 104, w: 1500, y: 260 })}
    ${p.chip('page one', 0.3, { kind: 'chip red', x: 150, y: 600 })}`, { enter: 'cut' });
  const q1 = b('how did a shopping'), q2 = b('which ghanaian government'), q3 = b('how many ghanaian nurses'), q4 = b('why do ghanaians abroad'), q5 = b('and tucked in');
  p.scene(aEnd, s.dur, `<div class="hl" style="left:110px;top:96px;width:900px">${p.kicker('OUR LEAD', aEnd + 0.1)}</div>
    ${qcard(p, q1 - 0.15, { x: 110, y: 150, w: 880, h: 430, tag: 'THE BAG', q: `How did a shopping bag sold from ${K.mk(p, 'Kumasi to London', b('kumasi'))} end up carrying <i style="color:var(--red)">${K.mk(p, 'the name of our country?', b('the name of'), '#1A1612')}</i>`, rot: -1.5, lead: true, fs: 48 })}
    ${p.stamp('LEAD STORY', q1 + 0.8, { x: 600, y: 500, rot: -4, size: 40 })}
    ${qcard(p, q2, { x: 1040, y: 150, w: 770, h: 236, tag: '1969', q: `Which government gave foreigners <i style="color:var(--red)">${K.mk(p, 'fourteen days', b('fourteen days'), '#1A1612')}</i> to leave — ${K.mk(p, '13 years before', b('thirteen years'))} ${K.mk(p, '“Ghana Must Go”?', b('ghana must go'))}`, rot: 1.2, fs: 34 })}
    ${qcard(p, q3, { x: 1040, y: 406, w: 770, h: 236, tag: 'THIS YEAR', q: `How many Ghanaian nurses ${K.mk(p, 'boarded planes', b('boarded planes'))} <i style="color:var(--red)">${K.mk(p, 'with the government’s blessing?', b('blessing'), '#1A1612')}</i>`, rot: -1, fs: 38 })}
    ${qcard(p, q4, { x: 1040, y: 662, w: 770, h: 236, tag: 'MONEY HOME', q: `Why do Ghanaians abroad ${K.mk(p, 'send home more', b('send home'))} than <i style="color:var(--red)">${K.mk(p, 'foreign companies invest?', b('foreign companies'), '#1A1612')}</i>`, rot: 1, fs: 38 })}
    ${p.chip('like a classified ad', b('classified ad', 'classified'), { kind: 'chip light', x: 760, y: 920 })}
    ${qcard(p, q5, { x: 110, y: 650, w: 620, h: 220, tag: 'THE CORNER', q: `Which border has been crossed <i style="color:var(--red)">${K.mk(p, 'in anger', b('in anger'), '#1A1612')} from ${K.mk(p, 'both sides?', b('both sides'), '#1A1612')}</i>`, rot: -2, classified: true, fs: 34 })}`, { enter: 'wipeL', drift: 0 });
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
export const headlead = heading('headlead', 'LEAD STORY', '“Two weeks to leave”');
export const headteam = heading('headteam', 'THE TEAM ASIDE');
export const headletters = heading('headletters', 'LETTERS PAGE');

// ---------------------------------------------------------------------------
// THE COLOPHON (COMBO3) — in silence, one block at a time, then black.
const COLOPHON = [
  ['THE COLOPHON', ['Edition No. 7 · Price: ~50MB']],
  ['CORRECTIONS &amp; CLARIFICATIONS', ['None this edition.']],
  ['SOURCES &amp; FURTHER READING', ['Margaret Peil, “The Expulsion of West African Aliens”, Journal of Modern African Studies (1971). International Labour Review, on Ghana’s Aliens Compliance Order of 18 November 1969 (1974). Edward A. Ulzen Memorial Foundation, “November 18, 1969: Kofi Busia’s government announces the Aliens Compliance Order” (2017).',
    'EBSCO Research Starters, “Nigeria Expels West African Migrant Workers” (1983). Marxism Today, “The Nigerian Exodus” (April 1983). Graphic Online / Mail &amp; Guardian, “Ghana Must Go: The ugly history of Africa’s most famous bag”. “Ghana Must Go: Nativism and the Politics of Expulsion in West Africa, 1969–1985”, Past &amp; Present (2022). NASA, Apollo 12 mission history (14–24 November 1969).',
    'Bank of Ghana, Governor’s remarks on 2025 remittances (19 April 2026); GIPC 2025 Annual Investment Report. Ministry of Labour, Jobs and Employment / Ministry of Health, Ghana Labour Exchange Programme deployments (2026). UPNMG survey of nurses and midwives (2026), via News Ghana (8 Nov 2026). Citi Newsroom, GUTA on foreign retail shops at Circle (June 2026). Afrobarometer, Dispatch AD959 (March 2025).']],
  ['THE MASTHEAD', ['<span class="dl"><b>Editor</b><i></i><b>Kofi</b></span>', '<span class="dl"><b>The Restless</b><i></i><b>Aba</b></span>', '<span class="dl"><b>The Ascendant</b><i></i><b>Baaba</b></span>', '<span class="dl"><b>The Combative</b><i></i><b>Kwame</b></span>', '<span class="dl"><b>The Discerning</b><i></i><b>Amo</b></span>', 'No desks assigned. Every story belongs to everyone at The Nest.']],
  ['PRODUCTION', ['Written, Edited and Narrated by Joshua Horlortu', 'Theme Music by Gonje Group, Legon', 'Score and sound effects made for this edition.', 'Photographs: Wikimedia Commons contributors, NASA and public archives, under free licences. Full credits in the description.']],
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
  // sources get a longer slot (they are dense)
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

import * as SB from './ed7b.mjs';
export const BUILDERS = { cold, combo1: combo, nest, front, headlead, headteam, headletters, credits, ...SB.BUILDERS2 };
