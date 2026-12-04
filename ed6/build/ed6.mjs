// Gold Coast Palava — Edition 6: "The Soul of a Nation" (music, the state and the stage).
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
import { fx6, SFX6, mul, loop, bandstand, turntable, meters, shellac, phoneBack, cassette, hand } from './kit6.mjs';

const WORK = '/home/user/gcp/ed6/work';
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
  lead: seg('lead', 'lead-story', 'LEAD STORY · THE SOUND BEFORE THE STATE'),
  wire: seg('wire', 'wire', 'THE WIRE · ACCRA, 23 MAY 1956'),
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
// the table objects in order of age (cold open + Team Aside)
const tableRow = (p, ats, { y = 330, scale = 1, tags = null, still = false } = {}) => {
  const items = [
    [`<div style="width:${560 * scale}px">${turntable(p, ats[0], p.dur, { x: 0, y: 0, w: 560 * scale, label: ['Tempos', '78 · 1950s'], spinFrom: ats[0] + 0.5 })}</div>`, 90, 560 * scale, 'vinyl.wav'],
    [shellac(330 * scale), 690, 330 * scale, 'vinyl.wav'],
    [cassette(320 * scale), 1060, 320 * scale, 'cassette.wav'],
    [phoneBack(170 * scale), 1450, 170 * scale, 'phone-tap.wav'],
  ];
  return items.map(([html, x, w, snd], i) => { if (ats[i] == null) return ''; const id = p.id_('tb'); if (!still) p.grow(id, ats[i], { rot: [-2, 3, -4, 6][i], from: 0.7, preset: 'default', dy: -60 }); if (!still) fx6(p, snd, ats[i] + 0.2, -14);
    const tag = tags ? `<div class="hand" style="position:absolute;left:0;right:0;top:-70px;text-align:center;font-size:52px;color:#F2D643">${tags[i]}</div>` : '';
    return `<div id="${id}" style="position:absolute;left:${x}px;top:${y + (i === 3 ? 60 : i === 0 ? -20 : 40)}px;width:${w}px">${tag}${html}</div>`; }).join('');
};

// COLD OPEN — no music. The Nest at evening under the first harmattan haze; every screen off; on the shared table,
// in order: a record player, shellac records, a cassette, a phone face down — like a family lined up for a photograph.
export function cold() {
  const [p, c, s] = make('cold');
  const b = (...q) => cs(c, ...q);
  const aEnd = b('on the shared table') - 0.1, bEnd = b('who arranged them') - 0.1;
  const N = livingNest(p, 0, aEnd, { grade: 'haze', truck: 34, seed: 61, start: { scale: 1.18, x: -120, y: 60 } });
  N.aim('window', 1.45, 0.5); N.aim('laptop', 1.6, b('every screen') - 0.3); N.aim([900, 560], 1.12, b('silence before') - 0.2);
  p.scene(0, aEnd, `${N.html}
    ${card(p, `${mono(p.typed('THIS EVENING · THE NEST', 0.3, { cps: 18 }))}${H(p, 'The first *harmattan* haze.', 0.7, 60)}`, 0.2, { x: 110, y: 120, w: 820 })}
    ${pin(p, 'every screen: off', 1200, 690, b('switched off') - 0.1, 40, 40)}
    ${card(p, H(p, 'Silence before *sound.*', b('silence before') - 0.05, 70), b('asked for silence') - 0.1, { x: 110, y: 760, w: 760 })}`, { bg: 'none', enter: 'cut', drift: 0 });
  nestBed(p, 0, aEnd + 0.4, -23); fx6(p, 'wind.wav', 0.2, -30, 8); fx6(p, 'monitor.wav', b('switched off') + 0.1, -20); fx6(p, 'hush.wav', b('silence before') + 0.4, -18);
  const t1 = b('a record player'), t2 = b('a stack of old'), t3 = b('a cassette with'), t4 = b('and a phone'), fam = b('like a family');
  const zoom = p.id_('zm');
  p.tl.push(`tl.fromTo("#${zoom}", {scale:1.08, x:-40, y:-20}, {scale:1, x:0, y:0, duration:${r3(bEnd - aEnd)}, ease:"sine.out"}, ${r3(aEnd)});`);
  const frame = p.id_('fr');
  p.tl.push(`tl.fromTo("#${frame}", {scale:1.25, opacity:0}, {scale:1, opacity:1, duration:${SP.snappy}, ease:"sp-snappy"}, ${r3(fam + 0.2)});`); p.ev(fam + 0.2); fx(p, '/home/user/gcp/ed5/media/sfx/shutter.wav', fam + 0.4, -12);
  p.scene(aEnd, bEnd, `<div id="${zoom}" class="wrap" style="transform-origin:50% 50%">${TABLE([960, 560])}${tableRow(p, [t1, t2, t3, t4])}</div>
    <div id="${frame}" style="position:absolute;left:60px;top:200px;width:1800px;height:720px;border:18px solid #FCF5E8;box-shadow:0 0 0 4px #1A1612, 0 30px 60px rgba(0,0,0,.5);opacity:0"></div>
    ${card(p, `${mono('THE SHARED TABLE · UNDER THE LAMP')}${H(p, 'Laid out *in that order.*', aEnd + 0.3, 50)}`, aEnd + 0.15, { x: 110, y: 90, w: 900 })}`, { bg: 'none', enter: 'wipeU', drift: 0 });
  // 3 — who arranged them? (suspense)
  p.scene(bEnd, s.dur, `<div class="wrap" style="filter:brightness(.55)">${TABLE([960, 560])}${tableRow(p, [0, 0, 0, 0], { still: true })}</div>
    ${card(p, `${H(p, 'Who arranged them?', bEnd + 0.15, 96)}<div class="sub" style="font-size:42px;margin-top:10px">${p.words(p.id_('wh'), 'And why are *the screens off?*', b('and why the screens'), { stagger: 0.07 })}</div>`, bEnd + 0.05, { x: 110, y: 330, w: 1100 })}
    ${p.chip('I will tell you before we close', b('i will tell you'), { kind: 'chip gold', x: 110, y: 760 })}`, { bg: 'none', enter: 'cut', drift: 0.05 });
  suspense(p, bEnd - 0.2, s.dur + 0.3, -19); fx(p, '/home/user/gcp/ed5/media/sfx/hit.wav', bEnd + 0.1, -14);
  // the still row on the darker table, rebuilt without new sounds (objects already introduced)
  p.mast = true;
  return p;
}

export function combo() { return combo1(SEGMENTS.combo1); }

// ---------------------------------------------------------------------------
// THE NEST — Chale, how the thing dey go? the price; volume up, brightness down; Editions 3 and 5; Amo and Aba.
const slider = (p, at, label, from, to, { x, y, w = 620, icon = '' }) => { const id = p.id_('sl');
  p.tl.push(`tl.fromTo("#${id}", {scaleX:${from}}, {scaleX:${to}, duration:1.1, ease:"power2.inOut"}, ${r3(at)});`); p.ev(at);
  for (let k = 0; k < 6; k++) fx6(p, 'volume.wav', at + k * 0.17, -20);
  return `<div style="position:relative;width:${w}px;margin-bottom:${y ? 40 : 60}px">${mono(label, { size: 22, color: '#F7F1E3' })}<div style="display:flex;align-items:center;gap:20px;margin-top:12px">${icon}<div style="flex:1;height:26px;border-radius:13px;background:rgba(255,255,255,.18);overflow:hidden"><div id="${id}" style="height:100%;background:#F7F1E3;transform-origin:0 50%;transform:scaleX(${from})"></div></div></div></div>`; };
export function nest() {
  const [p, c, s] = make('nest');
  const b = (...q) => cs(c, ...q);
  const aEnd = b('and this sixth') - 0.1, bEnd = b('and if you missed') - 0.1;
  const N = livingNest(p, 0, aEnd, { grade: 'haze', truck: 36, seed: 63, start: { scale: 1.3, x: 160, y: -120 } });
  N.aim('typewriter', 1.7, 0.4); N.aim('laptop', 1.5, b('i am kofi') - 0.2); N.aim([960, 540], 1.1, b('this is the gold') - 0.1);
  p.scene(0, aEnd, `${N.html}
    ${card(p, `${H(p, 'Chale, how the thing *dey go?*', 0.1, 80)}<div class="sub" style="font-size:46px;margin-top:14px">${p.words(p.id_('k'), 'I am *Kofi*, the Editor.', b('i am kofi'), { stagger: 0.08 })}</div>`, 0.05, { x: 110, y: 130, w: 1000 })}
    <div style="position:absolute;left:110px;top:540px">${p.chip('THE GOLD COAST PALAVA', b('this is the gold'), { kind: 'chip red' })}</div>
    ${pin(p, 'the editor’s desk', 760, 720, b('i am kofi') + 0.4, 40, 30)}`, { bg: 'none', enter: 'cut', drift: 0 });
  nestBed(p, 0, aEnd + 0.4, -23);
  const m50 = b('about 50 mb', '50 mb'); const box = p.id_('pb');
  p.grow(box, m50 - 0.25, { rot: -1.5, preset: 'heavy', from: 0.7, dy: 40 }); fx(p, '/home/user/gcp/ed5/media/sfx/thump.wav', m50 + 0.1, -10);
  const vol = b('turn up your volume'), bri = b('instead of your brightness'), hear = b('because tonights story', 'is one you hear');
  // the phone's quick settings: volume up, brightness down (the frame itself dims as brightness drops)
  const dim = p.id_('dm');
  p.tl.push(`tl.fromTo("#${dim}", {opacity:0}, {opacity:.38, duration:1.1, ease:"power2.inOut"}, ${r3(bri + 0.2)});`);
  p.scene(aEnd, bEnd, `<div style="position:absolute;left:0;top:130px;width:1000px;display:flex;justify-content:center">${p.kicker('THE PRICE OF THIS SIXTH EDITION', aEnd + 0.15)}</div>
    <div style="position:absolute;left:150px;top:210px"><div id="${box}" style="border:8px solid var(--ink);padding:20px 60px 34px;background:#FCF5E8;box-shadow:16px 18px 0 var(--ink)">
      <div class="mono" style="font-size:28px;font-weight:700;letter-spacing:.3em;color:var(--red)">PRICE · EDITION No. 6</div>
      <div style="font-family:'Playfair Display',serif;font-weight:900;font-size:200px;line-height:1;white-space:nowrap">${p.words('price', '≈ 50 MB', m50 + 0.05, { stagger: 0.1 })}</div></div></div>
    ${card(p, `<div style="background:#1E2126;border-radius:28px;padding:40px 36px 44px">${slider(p, vol + 0.1, 'VOLUME', 0.25, 1, { x: 0, y: 0, w: 520, icon: '<svg width="46" height="40" viewBox="0 0 46 40"><path d="M2 14 L12 14 L24 2 L24 38 L12 26 L2 26 Z" fill="#F7F1E3"/><path d="M30 10 Q 38 20 30 30 M36 4 Q 48 20 36 36" stroke="#F7F1E3" stroke-width="4" fill="none"/></svg>' })}
      ${slider(p, bri + 0.2, 'BRIGHTNESS', 1, 0.2, { x: 0, y: 140, w: 520, icon: '<svg width="46" height="46" viewBox="0 0 46 46"><circle cx="23" cy="23" r="9" fill="#F7F1E3"/>' + [0, 45, 90, 135, 180, 225, 270, 315].map((d) => `<rect x="21" y="2" width="4" height="8" fill="#F7F1E3" transform="rotate(${d} 23 23)"/>`).join('') + '</svg>' })}</div>`, vol - 0.3, { x: 1160, y: 200, w: 640, pad: '18px' })}
    <div id="${dim}" style="position:absolute;inset:0;background:#000;opacity:0;pointer-events:none"></div>
    ${card(p, H(p, 'Tonight’s story is one *you hear.*', hear, 60), hear - 0.1, { x: 150, y: 720, w: 900 })}
    ${meters(p, hear, bEnd + 0.6, { x: 1160, y: 820, w: 640, h: 150, n: 16, bpm: 104, seed: 5 })}`, { enter: 'wipeU' });
  fx6(p, 'stamp-ink.wav', m50 + 0.2, -16);
  const ec = (bg, ed, title, x, at, rot) => { const id = p.id_('ec'); p.grow(id, at, { rot, from: 0.7, preset: 'heavy' }); fx(p, '/home/user/gcp/ed5/media/sfx/kachunk.wav', at + 0.1, -14);
    return `<div id="${id}" style="position:absolute;left:${x}px;top:170px;width:560px;background:#1A1612;padding:14px;box-shadow:0 40px 70px -24px rgba(60,40,10,.5)"><div style="position:relative;height:300px;background:${bg}">
      <div style="position:absolute;left:0;right:0;bottom:0;padding:14px 18px;background:linear-gradient(transparent, rgba(0,0,0,.85))"><div class="mono" style="color:#C8962F;font-size:18px;letter-spacing:.2em;font-weight:700">GOLD COAST PALAVA · ${ed}</div><div style="font-family:'Playfair Display',serif;font-weight:900;font-size:34px;color:#FCF5E8;line-height:1.05">${title}</div></div>
      <div style="position:absolute;left:235px;top:90px;width:90px;height:90px;border-radius:50%;background:rgba(164,36,27,.92);display:flex;align-items:center;justify-content:center"><div style="width:0;height:0;border-left:34px solid #FCF5E8;border-top:22px solid transparent;border-bottom:22px solid transparent;margin-left:8px"></div></div></div></div>`; };
  const e3 = b('our third'), e5 = b('and fifth editions', 'fifth editions'), amo = b('amo the discerning'), aba = b('aba the restless'), both = b('and tonight both');
  p.scene(bEnd, s.dur, `${ec('radial-gradient(ellipse at 60% 45%, #E7D6B0 0%, #B9A57A 70%)', 'EDITION 3', 'The Lines on the Map', 260, e3, -2)}
    ${ec('linear-gradient(180deg,#1B2028,#0E1116)', 'EDITION 5', 'Who Killed the Judges?', 1100, e5, 2)}
    ${p.chip('go back for them first', b('go back for them'), { kind: 'chip red', x: 760, y: 560 })}
    ${nameCard(p, amo, { x: 110, y: 660, role: 'THE DISCERNING', name: 'Amo' })}
    ${nameCard(p, aba, { x: 1000, y: 660, role: 'THE RESTLESS', name: 'Aba' })}
    ${card(p, H(p, 'Both at the table *tonight.*', both + 0.05, 44), both, { x: 560, y: 900, w: 800, pad: '14px 26px' })}`, { enter: 'push' });
  return p;
}

// ---------------------------------------------------------------------------
// FRONT PAGE — four questions on cards; each lands with a typewriter clack and the two-note highlife guitar sting.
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
  const q1 = b('what did a trumpeter'), q2 = b('why did the young'), q3 = b('what kept a hundred'), q4 = b('and tucked in');
  p.grow('ttf', q4 + 0.5, { rot: 3, from: 0.5, preset: 'playful' }); fx6(p, 'needle.wav', q4 + 0.9, -18);
  p.scene(aEnd, s.dur, `<div class="hl" style="left:110px;top:100px;width:900px">${p.kicker('OUR LEAD', aEnd + 0.1)}</div>
    ${qcard(p, q1 - 0.15, { x: 110, y: 160, w: 880, h: 440, tag: 'MAY 1956', q: 'What did a trumpeter from New Orleans see in Accra that made him say he finally knew <i style="color:var(--red)">where he came from?</i>', rot: -1.5, lead: true, fs: 44 })}
    ${p.stamp('LEAD STORY', q1 + 0.8, { x: 640, y: 520, rot: -4, size: 40 })}
    ${qcard(p, q2, { x: 1040, y: 160, w: 770, h: 250, tag: 'THE STATE', q: 'Why put highlife bands on the books of the <i style="color:var(--red)">Cocoa Marketing Board?</i>', rot: 1.2, fs: 40 })}
    ${qcard(p, q3, { x: 1040, y: 440, w: 770, h: 250, tag: '1971', q: 'What kept <i style="color:var(--red)">100,000 people</i> on a cold parade ground until sunrise?', rot: -1, fs: 40 })}
    ${qcard(p, q4, { x: 110, y: 690, w: 880, h: 200, tag: 'THE CORNER', q: 'Which two names on the world’s dance floors were both given <i style="color:var(--red)">in Ghanaian company?</i>', rot: -2, classified: true, fs: 32 })}
    <div id="ttf" style="position:absolute;left:1080px;top:740px">${turntable(p, q4, s.dur, { x: 0, y: 0, w: 300, label: ['?', '· · ·'], labelCol: '#1A1612', spinFrom: q4 + 0.3 })}</div>`, { enter: 'wipeL', drift: 0 });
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
export const headlead = heading('headlead', 'LEAD STORY', '“The sound before the state”');
export const headteam = heading('headteam', 'THE TEAM ASIDE');
export const headletters = heading('headletters', 'LETTERS PAGE');

// ---------------------------------------------------------------------------
// THE COLOPHON (COMBO3) — in silence, one block at a time, then black.
const COLOPHON = [
  ['THE COLOPHON', ['Edition No. 6 · Price: ~50MB']],
  ['CORRECTIONS &amp; CLARIFICATIONS', ['None this edition.']],
  ['SOURCES &amp; FURTHER READING', ['John Collins, “Ghana’s politics has strong ties with performing arts”, The Conversation (2020); “Highlife and Nkrumah’s Independence Ethos”, Journal of Performing Arts. Georgetown University Library, “Jazz Ambassador Louis Armstrong, Ghana 1956” (2016). Meridian International Center, “Jazz Ambassadors: Accra, Gold Coast, 1956”. Louis Armstrong House Museum, Timeline: 1956. Edward R. Murrow (CBS), Satchmo the Great (1957).',
    'European Broadcasting Union (24 May 2026). Denis Sanders (dir.), Soul to Soul (1971); AFI Catalog. Quartz Africa. Music In Africa; GhanaWeb, E.T. Mensah biography (John Collins). BBC / MyJoyOnline and Global Voices on Victor Olaiya (2020). MyJoyOnline / ModernGhana, Prof. John Collins on Fela naming Afrobeat in Accra. The Guardian via Graphic Online, “The rise of Afrobeats”.',
    'UNESCO ICH Decision 20.COM 7.B.21; GNA (10 and 12 Dec 2025). MyJoyOnline, revised national Cultural Policy (8 June 2026); Highlife to the World, Barcelona (2 Aug 2026). GNA, “Arts, indigenous symbols key to Ghana@70 branding” (15 July 2026). The Hollywood Reporter, “How Korea took over the world”.']],
  ['THE MASTHEAD', ['<span class="dl"><b>Editor</b><i></i><b>Kofi</b></span>', '<span class="dl"><b>The Restless</b><i></i><b>Aba</b></span>', '<span class="dl"><b>The Ascendant</b><i></i><b>Baaba</b></span>', '<span class="dl"><b>The Combative</b><i></i><b>Kwame</b></span>', '<span class="dl"><b>The Discerning</b><i></i><b>Amo</b></span>', 'No desks assigned. Every story belongs to everyone at The Nest.']],
  ['PRODUCTION', ['Written, Edited and Narrated by Joshua Horlortu', 'Theme Music by Gonje Group, Legon', 'Music examples in this edition are originals made for it, in the styles named.', 'Photographs and film: Wikimedia Commons contributors, under free licences. Full credits in the description.']],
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

import * as SB from './ed6b.mjs';
export const BUILDERS = { cold, combo1: combo, nest, front, headlead, headteam, headletters, credits, ...SB.BUILDERS2 };
