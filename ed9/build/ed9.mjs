// Gold Coast Palava — Edition 9: "The Last Time" (why the Black Stars may miss a second Cup of Nations; the fourth
// star, Tripoli 1982). Same identity as Ed8: the Ed3 paper under every screen, framed real photographs (Commons, free
// licences, verified, credited in the description, never on screen), drawn football props, synthesized football SFX.
// Run with GCP_WORK=/home/user/gcp/ed9/work GCP_EDITION="EDITION 9".
import fs from 'node:fs';
import path from 'node:path';
import { Part, cuer, SP } from '/home/user/gcp/build/lib.mjs';
import { combo1 } from '/home/user/gcp/build/combo1.mjs';
import { livingNest } from '/home/user/gcp/ed2/build/nestlive.mjs';
import { head, card, mono, H, nestBed, fx, cs, SFX1, r3 } from '/home/user/gcp/ed5/build/ed5.mjs';
import { fx6, loop } from '/home/user/gcp/ed6/build/kit6.mjs';
import * as K from './kit9.mjs';
import { face, place, flag } from './real9.mjs';
const { pop, fx9, INK, RED, GOLD, CREAM, S5, S8 } = K;

const WORK = '/home/user/gcp/ed9/work';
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
  lead: seg('lead', 'lead-story', 'LEAD STORY · THE LAST TIME'),
  wire: seg('wire', 'wire', 'THE WIRE · TRIPOLI, 19 MARCH 1982'),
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
export const suspense = (p, t0, t1, db = -20) => { for (let t = t0; t < t1 - 0.5; t += 8) fx6(p, 'drone.wav', t, db, Math.min(8.5, t1 - t)); fx6(p, 'pulse.wav', t0 + 0.2, db - 2, Math.min(8, t1 - t0)); };
// four card stars in a row (+ an empty dashed space for a fifth); ats: landing times
export const starRow = (p, ats, { x, y, size = 150, gap = 30, labels = [], fifth = null, snd = true } = {}) => {
  const stars = ats.map((at, i) => pop(p, `${K.star(size)}${labels[i] ? `<div class="mono" style="text-align:center;font-size:${Math.round(size / 5.5)}px;font-weight:700;letter-spacing:.12em;margin-top:8px">${labels[i]}</div>` : ''}`, at, { x: i * (size + gap), y: 0, rot: [-6, 4, -3, 7][i % 4], snd: snd ? S5('snip.wav') : null, db: -14, preset: 'default' })).join('');
  const f = fifth != null ? pop(p, K.star(size, { empty: true }), fifth, { x: 4 * (size + gap), y: 0, rot: 3, snd: null, preset: 'default' }) : '';
  return `<div style="position:absolute;left:${x}px;top:${y}px">${stars}${f}</div>`;
};

// ---------------------------------------------------------------------------
// COLD OPEN — no music. A radio plays a match nobody listens to; Kwame's whiteboard table; the table: ticket stub,
// transistor radio, four card stars. Who cut them out — and why no fifth?
export function cold() {
  const [p, c, s] = make('cold');
  const b = (...q) => cs(c, ...q);
  const aEnd = b('and on the whiteboard') - 0.1, bEnd = b('on the table lie') - 0.1, cEnd = b('who cuts them out') - 0.1;
  // 1 — the Nest, full frame; a radio somewhere
  const N = livingNest(p, 0, aEnd, { grade: 'evening', truck: 30, seed: 91, start: { scale: 1.25, x: 120, y: 60 } });
  N.aim('window', 1.3, 0.3); N.aim([900, 520], 1.08, b('nobody is really') - 0.3);
  p.scene(0, aEnd, `<div style="position:absolute;inset:0;overflow:hidden;z-index:0">${N.html}</div>
    ${card(p, `${mono(p.typed('TONIGHT · THE NEST', 0.25, { cps: 22 }))}${H(p, 'Somewhere a radio is *playing a match.*', b('a radio is playing') - 0.1, 62)}`, 0.15, { x: 110, y: 800, w: 1100 })}
    ${pop(p, K.radio(300), b('a radio is playing'), { x: 1480, y: 300, rot: -4, snd: S8('set-down.wav'), db: -12 })}
    ${p.chip('nobody is really listening', b('nobody is really'), { kind: 'chip light', x: 1380, y: 640 })}`, { enter: 'cut', drift: 0 });
  nestBed(p, 0, aEnd + 0.4, -24); fx9(p, 'radio-match.wav', 0.2, -24, Math.min(10, aEnd + 0.5));
  // 2 — the whiteboard: the table in marker, two dates circled
  const rows = [['CIV', 10, b('divoire ten') - 0.15, 'civ'], ['GAM', 7, b('gambia seven') - 0.1, 'gambia'], ['GHA', 6, b('ghana six') - 0.1, 'ghana'], ['SOM', 0, b('somalia nothing') - 0.1, 'somalia']];
  const wb = K.whiteboard(p, { x: 110, y: 84, w: 1080, rows, dates: [['24.03.27', b('two dates in') + 0.2], ['28.03.27', b('circled twice') - 0.2]] });
  p.scene(aEnd, bEnd, `${wb}
    ${p.chip('written in marker so thick it squeaked', b('in marker so') - 0.1, { kind: 'chip light', x: 1260, y: 160 })}
    ${pop(p, K.handPt(520, { marker: true, flip: true }), b('so thick it') + 0.1, { x: 1240, y: 330, rot: -8, snd: null })}
    ${p.chip('two dates in March', b('two dates in'), { kind: 'chip red', x: 1260, y: 700 })}
    ${p.chip('circled twice', b('circled twice'), { kind: 'chip gold', x: 1260, y: 792 })}`, { enter: 'wipeU', drift: 0.02 });
  fx9(p, 'radio-match.wav', aEnd, -30, 6);
  // 3 — the table: ticket stub, transistor radio, four card stars
  const st = b('four small gold');
  p.scene(bEnd, cEnd, `<div class="hl" style="left:110px;top:90px;width:900px">${p.kicker('ON THE SHARED TABLE', bEnd + 0.1)}</div>
    ${pop(p, `<svg width="1800" height="330" viewBox="0 0 1800 330" style="display:block"><path d="M40 40 H1760 L1800 120 H0 Z" fill="#B07A45" stroke="${INK}" stroke-width="7"/><path d="M0 120 H1800 V160 H0 Z" fill="#8A5A2E" stroke="${INK}" stroke-width="7"/><path d="M120 160 V330 M1680 160 V330" stroke="${INK}" stroke-width="22"/></svg>`, bEnd + 0.15, { x: 60, y: 640, snd: S5('thump.wav'), db: -12, preset: 'heavy', z: 0 })}
    ${pop(p, K.ticket(460), b('an old ticket'), { x: 110, y: 500, rot: -6, snd: S5('crinkle.wav'), db: -12 })}
    ${p.chip('an old ticket stub', b('an old ticket') + 0.2, { kind: 'chip light', x: 130, y: 360 })}
    ${pop(p, K.radio(440), b('a transistor radio'), { x: 620, y: 390, rot: 3, snd: S8('set-down.wav'), db: -10 })}
    ${p.chip('a transistor radio', b('a transistor radio') + 0.2, { kind: 'chip light', x: 660, y: 250 })}
    ${starRow(p, [st, st + 0.25, st + 0.5, st + 0.75], { x: 1130, y: 500, size: 165, gap: 16 })}
    ${card(p, H(p, 'Four stars, for *four titles.*', b('four stars for') - 0.05, 66), b('four stars for') - 0.15, { x: 1110, y: 200, w: 760 })}`, { enter: 'push', drift: 0.02 });
  fx9(p, 'radio-tune.wav', b('a transistor radio') + 0.3, -20);
  // 4 — who cut them out, and why no fifth?
  const q5 = b('no fifth one');
  p.scene(cEnd, s.dur, `${starRow(p, [cEnd + 0.05, cEnd + 0.1, cEnd + 0.15, cEnd + 0.2], { x: 260, y: 420, size: 200, gap: 40, fifth: q5, snd: false })}
    <div style="position:absolute;left:${260 + 4 * 240 + 70}px;top:470px">${pop(p, `<div style="font-family:'Playfair Display',serif;font-weight:900;font-size:120px;color:${RED}">?</div>`, q5 + 0.3, { x: 0, y: 0, snd: S5('hit.wav'), db: -14 })}</div>
    ${card(p, `${H(p, 'Who cut them out?', cEnd + 0.1, 84)}<div class="sub" style="font-size:44px;margin-top:10px">${p.words(p.id_('wh'), 'And why is there *no fifth one yet?*', b('and why there') - 0.05, { stagger: 0.07 })}</div>`, cEnd, { x: 110, y: 90, w: 1100 })}
    ${p.chip('I will tell you before we close', b('i will tell you'), { kind: 'chip gold', x: 260, y: 820 })}`, { enter: 'cut', drift: 0.03 });
  suspense(p, cEnd - 0.2, s.dur + 0.3, -20); fx9(p, 'heartbeat.wav', q5 + 0.2, -16);
  p.mast = true;
  return p;
}

export function combo() { return combo1(SEGMENTS.combo1); }

// ---------------------------------------------------------------------------
// THE NEST — welcome; the price; Editions 5 (1982) and 6 (Nkrumah's stage for our music)
const epCard = (p, at, { x, y, rot, ed, title, art, w = 560 }) => { const id = p.id_('ec'); p.grow(id, at, { rot, from: 0.7, preset: 'heavy' }); fx(p, S5('kachunk.wav'), at + 0.1, -14);
  return `<div id="${id}" style="position:absolute;left:${x}px;top:${y}px;width:${w}px;background:${CREAM};border:5px solid ${INK};box-shadow:14px 16px 0 ${INK};padding:14px">
    <div style="position:relative;height:290px;background:#EDE4CC;overflow:hidden;border:3px solid ${INK}">${art}
      <div style="position:absolute;left:${w / 2 - 60}px;top:100px;width:84px;height:84px;border-radius:50%;background:rgba(164,36,27,.92);display:flex;align-items:center;justify-content:center"><div style="width:0;height:0;border-left:30px solid #FCF5E8;border-top:20px solid transparent;border-bottom:20px solid transparent;margin-left:8px"></div></div></div>
    <div class="mono" style="color:${RED};font-size:18px;letter-spacing:.2em;font-weight:700;margin-top:12px">GOLD COAST PALAVA · ${ed}</div>
    <div style="font-family:'Playfair Display',serif;font-weight:900;font-size:36px;line-height:1.05">${title}</div></div>`; };
const img = (p, f, pos = '50% 30%', bw = false) => fs.existsSync(f) ? `<img src="${p.asset(f)}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:${pos};${bw ? 'filter:grayscale(1) contrast(1.08)' : ''}">` : '';
export function nest() {
  const [p, c, s] = make('nest');
  const b = (...q) => cs(c, ...q);
  const aEnd = b('and this ninth') - 0.1, bEnd = b('if you missed') - 0.1, cEnd = b('because the same') - 0.1;
  const N = livingNest(p, 0, aEnd, { grade: 'evening', truck: 34, seed: 93, start: { scale: 1.3, x: 160, y: -120 } });
  N.aim('typewriter', 1.6, 0.4); N.aim('laptop', 1.4, b('i am kofi') - 0.2); N.aim([960, 540], 1.06, b('this is the gold') - 0.1);
  p.scene(0, aEnd, `<div style="position:absolute;inset:0;overflow:hidden;z-index:0">${N.html}</div>
    ${card(p, `${H(p, 'My squad, *how you dey?*', 0.1, 80)}<div class="sub" style="font-size:44px;margin-top:14px">${p.words(p.id_('k'), 'I am *Kofi*, the Editor.', b('i am kofi'), { stagger: 0.08 })}</div>`, 0.05, { x: 90, y: 110, w: 900 })}
    <div style="position:absolute;left:110px;top:760px">${p.chip('THE GOLD COAST PALAVA', b('this is the gold'), { kind: 'chip red' })}</div>`, { enter: 'cut', drift: 0.02 });
  nestBed(p, 0, aEnd + 0.4, -24);
  const m50 = b('fifty megabytes'); const box = p.id_('pb');
  p.grow(box, aEnd + 0.25, { rot: -1.5, preset: 'heavy', from: 0.7, dy: 40 }); fx(p, S5('thump.wav'), m50 + 0.1, -10); fx6(p, 'stamp-ink.wav', m50 + 0.2, -16);
  const ls = b('ten minutes of'), live = p.id_('lv');
  loop(p, `#${live}`, { opacity: 1 }, { opacity: 0.35 }, 0.5, ls, bEnd);
  p.scene(aEnd, bEnd, `<div style="position:absolute;left:0;top:120px;width:1000px;display:flex;justify-content:center">${p.kicker('THE PRICE OF THIS NINTH EDITION', aEnd + 0.15)}</div>
    <div style="position:absolute;left:150px;top:200px"><div id="${box}" style="border:8px solid var(--ink);padding:20px 60px 34px;background:#FCF5E8;box-shadow:16px 18px 0 var(--ink)">
      <div class="mono" style="font-size:28px;font-weight:700;letter-spacing:.3em;color:var(--red)">PRICE · EDITION No. 9</div>
      <div style="font-family:'Playfair Display',serif;font-weight:900;font-size:200px;line-height:1;white-space:nowrap">${p.words('price', '≈ 50 MB', m50 + 0.05, { stagger: 0.1 })}</div></div></div>
    ${pop(p, `<div style="width:520px;background:#1A1612;border:6px solid ${INK};box-shadow:12px 14px 0 ${INK};padding:16px"><div style="height:280px;background:#2E4A36;position:relative;overflow:hidden">${img(p, '/home/user/gcp/ed9/media/real/places/wc26-xi.jpg', '50% 55%')}<div id="${live}" class="mono" style="position:absolute;left:16px;top:14px;background:${RED};color:${CREAM};padding:4px 12px;font-size:22px;font-weight:700;letter-spacing:.16em">● LIVE</div></div>
      <div class="mono" style="color:${CREAM};font-size:22px;letter-spacing:.14em;margin-top:12px">≈ 10 MINUTES OF A LIVE STREAM</div></div>`, ls - 0.1, { x: 1240, y: 220, rot: 3, snd: SFX1 + '/pop-2.wav' })}
    ${p.chip('so spend it here', b('so spend it'), { kind: 'chip red', x: 1300, y: 720 })}`, { enter: 'wipeU' });
  const e5 = b('our fifth edition'), e6 = b('and our sixth');
  p.scene(bEnd, cEnd, `${card(p, H(p, 'Missed Editions 5 and 6? *Watch them first.*', bEnd + 0.15, 54), bEnd + 0.05, { x: 420, y: 60, w: 1080 })}
    ${epCard(p, e5 - 0.1, { x: 220, y: 270, rot: -2, ed: 'EDITION 5', title: '1982', art: `<div style="position:absolute;inset:0;background:#D9CBA6"></div>${img(p, '/home/user/gcp/ed9/media/real/people/rawlings.jpg', '50% 25%', true)}` })}
    ${epCard(p, e6, { x: 1120, y: 270, rot: 2, ed: 'EDITION 6', title: 'Nkrumah’s stage for our music', art: `<div style="position:absolute;inset:0;background:#D9CBA6"></div>${img(p, '/home/user/gcp/ed9/media/real/people/nkrumah.jpg', '50% 25%', true)}` })}
    ${p.chip('go back for them first', b('go back for'), { kind: 'chip red', x: 800, y: 900 })}`, { enter: 'push' });
  p.scene(cEnd, s.dur, `${card(p, H(p, 'The same year, *the same kind of state*', cEnd + 0.1, 64), cEnd, { x: 110, y: 160, w: 980 })}
    ${pop(p, `<div style="width:360px;background:${CREAM};border:5px solid ${INK};box-shadow:12px 14px 0 ${INK};text-align:center"><div class="mono" style="background:${RED};color:${CREAM};font-size:26px;font-weight:700;letter-spacing:.2em;padding:8px 0">THE SAME YEAR</div><div style="font-family:'Playfair Display',serif;font-weight:900;font-size:150px;line-height:1.1">1982</div></div>`, b('the same year') + 0.05, { x: 1200, y: 120, rot: 4, snd: S5('thump.wav'), db: -10, preset: 'heavy' })}
    ${p.chip('in tonight’s story too', b('in tonights story'), { kind: 'chip gold', x: 150, y: 520 })}
    ${starRow(p, [b('in tonights story') + 0.2, b('in tonights story') + 0.35, b('in tonights story') + 0.5, b('in tonights story') + 0.65], { x: 1000, y: 640, size: 120, gap: 20, snd: true })}`, { enter: 'wipeL' });
  return p;
}

// ---------------------------------------------------------------------------
// FRONT PAGE — five questions; the lead larger and stamped; the last a small classified in the corner. Type only.
const qcard = (p, at, { x, y, w, h, tag, q, rot = 0, lead = false, classified = false, fs: fz = 40 }) => {
  const id = p.id_('qc');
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
    <div class="mono" style="font-size:15px;letter-spacing:.2em;text-align:center;border-top:3px solid ${INK};border-bottom:3px solid ${INK};margin:10px 0 14px;padding:4px 0">EDITION 9 · PAGE ONE</div>
    <div style="font-family:'Playfair Display',serif;font-weight:900;font-size:40px;line-height:1.05;color:${RED}">?</div>${fl(96, 22)}${fl(80, 22)}
    <div style="display:flex;gap:16px;margin-top:12px"><div style="flex:1">${fl(100)}${fl(90)}${fl(100)}${fl(70)}${fl(95)}</div><div style="flex:1"><div style="height:120px;background:#D9CFB6;border:3px solid ${INK}"></div>${fl(90)}${fl(60)}</div></div></div>`;
  p.scene(0, aEnd, `${head(p, 'FRONT PAGE · PAGE ONE', 0.1, 'Every headline is a *question.*', b('every headline') - 0.1, { size: 104, w: 1020, y: 260 })}
    ${pop(p, sheet, 0.35, { x: 1240, y: 170, rot: 3, snd: '/home/user/gcp/ed1/media/sfx/paper-slap.wav', db: -12, preset: 'heavy' })}
    ${p.chip('page one', 0.3, { kind: 'chip red', x: 150, y: 600 })}`, { enter: 'cut' });
  const q1 = b('how did fourtime', 'how did four'), q2 = b('when did ghana'), q3 = b('why did the black'), q4 = b('how many head'), q5 = b('and tucked in');
  p.scene(aEnd, s.dur, `<div class="hl" style="left:110px;top:96px;width:900px">${p.kicker('OUR LEAD', aEnd + 0.1)}</div>
    ${qcard(p, q1 - 0.15, { x: 110, y: 150, w: 880, h: 430, tag: 'FOUR STARS', q: `How did four-time champions of Africa end up needing to beat Côte d’Ivoire <i style="color:var(--red)">just to reach the next Cup of Nations?</i>`, rot: -1.5, lead: true, fs: 58 })}
    ${p.stamp('LEAD STORY', q1 + 0.8, { x: 600, y: 505, rot: -4, size: 40 })}
    ${qcard(p, q2, { x: 1040, y: 150, w: 770, h: 236, tag: 'THE LAST TIME', q: `When did Ghana last lift the trophy — <i style="color:var(--red)">and what were the soldiers doing in Accra that week?</i>`, rot: 1.2, fs: 38 })}
    ${qcard(p, q3, { x: 1040, y: 406, w: 770, h: 236, tag: 'THIS SUMMER', q: `World Cup knockouts in June — <i style="color:var(--red)">a home loss to The Gambia two months later?</i>`, rot: -1, fs: 40 })}
    ${qcard(p, q4, { x: 1040, y: 662, w: 770, h: 236, tag: 'THE BENCH', q: `How many head coaches has Ghana had <i style="color:var(--red)">since 2022?</i>`, rot: 1, fs: 46 })}
    ${p.chip('like a classified ad', b('classified ad', 'classified'), { kind: 'chip light', x: 760, y: 920 })}
    ${qcard(p, q5, { x: 110, y: 650, w: 620, h: 220, tag: 'THE CORNER', q: `Which African trophy has <i style="color:var(--red)">never left Ghana since 1978?</i>`, rot: -2, classified: true, fs: 40 })}`, { enter: 'wipeL', drift: 0 });
  return p;
}
// ---------------------------------------------------------------------------
const heading = (key, title, sub = '') => () => {
  const s = SEGMENTS[key]; const p = new Part({ ...s }); p.mast = false;
  const id = p.id_('hd'), sid = p.id_('hs');
  p.tl.push(`tl.fromTo("#${id}", {yPercent:120}, {yPercent:0, duration:${SP.heavy}, ease:"sp-heavy"}, 0.12);`);
  if (sub) p.tl.push(`tl.fromTo("#${sid}", {yPercent:120}, {yPercent:0, duration:${SP.default}, ease:"sp-default"}, 0.55);`);
  p.ev(0.12); p.sound('whoosh-1.mp3', 0.0, -14); p.sound(SFX1 + '/paper-slap.wav', 0.35, -16);
  if (key === 'headlead') { p.sound(SFX1 + '/boom.wav', 0.1, -4); fx9(p, 'crowd-roar.wav', 0.2, -20, 1.6); p.tl.push(`tl.to("#${id}", {scale:1.06, duration:0.08, ease:"none", repeat:3, yoyo:true, immediateRender:false}, 0.42);`); }
  if (key === 'headteam') fx9(p, 'whistle.wav', 0.3, -20);
  p.scene(0, s.dur, `<div class="kente top" style="position:absolute;left:0;right:0;top:0;height:14px"></div>
    <div style="position:absolute;left:0;right:0;top:120px;display:flex;justify-content:center"><span class="mk"><span id="${id}" class="wd" style="display:inline-block;font-family:'Playfair Display',serif;font-weight:900;font-size:110px;letter-spacing:.02em;padding-bottom:6px">${title}</span></span></div>
    ${sub ? `<div style="position:absolute;left:0;right:0;top:300px;display:flex;justify-content:center"><span class="mk"><span id="${sid}" class="wd" style="font-family:'Playfair Display',serif;font-style:italic;font-size:56px;color:var(--muted)">${sub}</span></span></div>` : ''}`, { enter: 'wipeU' });
  return p;
};
export const headlead = heading('headlead', 'LEAD STORY', '“How we ended up here”');
export const headteam = heading('headteam', 'THE TEAM ASIDE');
export const headletters = heading('headletters', 'LETTERS PAGE');

// ---------------------------------------------------------------------------
// THE COLOPHON (COMBO3) — in silence, one block at a time, then black.
const COLOPHON = [
  ['THE COLOPHON', ['Edition No. 9 · Price: ~50MB']],
  ['CORRECTIONS &amp; CLARIFICATIONS', ['None this edition. Standings as of 2 December 2026.']],
  ['SOURCES &amp; FURTHER READING', ['CAF, “Four ‘Black Stars’ in the sky” and match reports, 2027 AFCON qualifiers, Group C (2026). RSSSF, African Nations Cup 1982: results and match details. Wikipedia, “1982 African Cup of Nations final”; “Ghana at the Africa Cup of Nations”.',
    'GhanaWeb, “March 19, 1982: When Ghana lifted their fourth and last AFCON trophy” (19 March 2026); “EXPLAINER: How the Black Stars can secure AFCON qualification after Gambia draw” (Nov 2026). Graphic Online, “2027 AFCON qualifiers: Black Stars collapse in 4-2 home loss to Gambia” (Sept 2026).',
    'Al Jazeera, “Carlos Queiroz quits as Ghana coach after AFCON qualifying defeats” (1 Oct 2026). Flashscore / Adomonline / Capital FM, Ghana v Somalia (12 and 16 Nov 2026). Al Jazeera / CAF, Ghana out of AFCON 2025 qualifying (16 Nov 2024). Foot Africa, “Ghana: two successive World Cups but three missed AFCONs”. Yen.com.gh, “GFA makes honest admission over Black Stars’ AFCON 2027 qualifying start” (2026).']],
  ['THE MASTHEAD', ['<span class="dl"><b>Editor</b><i></i><b>Kofi</b></span>', '<span class="dl"><b>The Restless</b><i></i><b>Aba</b></span>', '<span class="dl"><b>The Ascendant</b><i></i><b>Baaba</b></span>', '<span class="dl"><b>The Combative</b><i></i><b>Kwame</b></span>', '<span class="dl"><b>The Discerning</b><i></i><b>Amo</b></span>', 'No desks assigned. Every story belongs to everyone at The Nest.']],
  ['PRODUCTION', ['Written, Edited and Narrated by Joshua Horlortu', 'Theme Music by Gonje Group, Legon', 'Score and sound effects made for this edition.', 'Photographs and film: Wikimedia Commons contributors (WikiPortraits, Bryan Berlin and others), under free licences. Full credits in the description.']],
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

import * as SB from './ed9b.mjs';
export const BUILDERS = { cold, combo1: combo, nest, front, headlead, headteam, headletters, credits, ...SB.BUILDERS2 };
