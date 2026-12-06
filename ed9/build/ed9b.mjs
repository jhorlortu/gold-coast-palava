// Gold Coast Palava — Edition 9 "The Last Time": Lead Story (four stars, the lost finals, the slide, the bench),
// The Wire (Tripoli, 19 March 1982; South Georgia the same day), The Palava Desk (two rounds, no verdict), Then v Now
// (Real Republikans; Côte d'Ivoire 2024; the original trophy), Team Aside (Kwame: hands only, never faces),
// Editor's Note (learned to lose), Letters (a challenge), Dispatch. Every screen sits on the Ed3 paper.
import { SP } from '/home/user/gcp/build/lib.mjs';
import { banner, BANNER_CSS } from '/home/user/gcp/build/banner.mjs';
import { head, counter, card, mono, H, fx, cs, SFX1, r3, st1 } from '/home/user/gcp/ed5/build/ed5.mjs';
import { livingNest } from '/home/user/gcp/ed2/build/nestlive.mjs';
import { fx6, loop } from '/home/user/gcp/ed6/build/kit6.mjs';
import { make, suspense, starRow } from './ed9.mjs';
import { face, place, flag, clip } from './real9.mjs';
import * as K from './kit9.mjs';
const { pop, fx9, INK, RED, GOLD, CREAM, GREEN, S5, S8, flagChip } = K;
const scorebed = []; // [style, T0abs, T1abs, dB] → work/score_spec.py (scripts/score_dump.mjs)
const bed = (p, style, t0, t1, db = -26) => scorebed.push([style, r3(p.T0 + t0), r3(p.T0 + t1), db]);
export const SCORE = scorebed;
const big = (p, html, at, { y = 330, w = 1400, size = 72 } = {}) => card(p, H(p, html, at + 0.1, size), at, { x: (1920 - w) / 2, y, w, pad: '36px 46px' });
const dateline = (p, at, text, { x = 150, y = 110, w = 1300, size = 50 } = {}) => card(p, `<div class="elite" style="font-size:${size}px;line-height:1.2">${p.typed(text, at + 0.1, { cps: 24, cls: 'elite' })}</div>`, at, { x, y, w });
const countCard = (p, at, to, { x, y, w = 620, label = '', sub = '', prefix = '', suffix = '', size = 150, color = 'var(--ink)' }) => card(p, `${mono(label)}<div style="font-family:'Playfair Display',serif;font-weight:900;font-size:${size}px;line-height:1.05;color:${color};padding-bottom:6px;white-space:nowrap">${counter(p, at + 0.2, to, { size, prefix, suffix, color })}</div>${sub ? `<div style="font-family:'Playfair Display',serif;font-style:italic;font-size:34px">${sub}</div>` : ''}`, at, { x, y, w });
const quote = (p, at, text, who, { x = 150, y = 300, w = 1000, size = 54 } = {}) => card(p, `<div style="font-family:'Playfair Display',serif;font-weight:900;font-size:${size * 1.6}px;line-height:.6;color:var(--red)">“</div>${H(p, text, at + 0.1, size)}<div class="mono" style="font-size:22px;font-weight:700;letter-spacing:.18em;margin-top:16px">${who}</div>`, at, { x, y, w, pad: '30px 40px' });
const tag = (t, { bg = CREAM, col = INK, size = 26 } = {}) => `<div class="mono" style="background:${bg};color:${col};border:4px solid ${INK};padding:6px 16px;font-size:${size}px;font-weight:700;letter-spacing:.16em;box-shadow:6px 7px 0 ${INK};white-space:nowrap">${t}</div>`;
const fchip = (p, k, t, at, { x, y, kind = 'chip light' } = {}) => `<div style="position:absolute;left:${x}px;top:${y}px;display:flex;align-items:center;gap:14px">${pop(p, flagChip(p, k, 76), at, { x: 0, y: 0, snd: S6f('flag-flap.wav'), db: -16 }).replace('position:absolute;', 'position:relative;')}${p.chip(t, at + 0.1, { kind }).replace('style="', 'style="position:relative;')}</div>`;
const S6f = (f) => '/home/user/gcp/ed6/media/sfx/' + f;
const calCard = (top, bigT, sub, { w = 300, red = true } = {}) => `<div style="width:${w}px;background:${CREAM};border:5px solid ${INK};box-shadow:12px 14px 0 ${INK};text-align:center"><div class="mono" style="background:${red ? RED : INK};color:${CREAM};font-size:${Math.round(w / 13)}px;font-weight:700;letter-spacing:.2em;padding:8px 0">${top}</div><div style="font-family:'Playfair Display',serif;font-weight:900;font-size:${Math.round(w / 2.6)}px;line-height:1.1">${bigT}</div><div class="mono" style="font-size:${Math.round(w / 15)}px;font-weight:700;letter-spacing:.14em;padding-bottom:10px">${sub}</div></div>`;
// a title card: star + year + where + flag + result line (typed on its own cue)
const titleCard = (p, at, { year, where, fk, result, resAt, x, y, w = 400, rot = 0 }) => pop(p, `<div style="width:${w}px;background:${CREAM};border:5px solid ${INK};box-shadow:12px 14px 0 ${INK};padding:18px 20px;text-align:center">
    <div style="display:flex;justify-content:center">${K.star(110)}</div>
    <div style="font-family:'Playfair Display',serif;font-weight:900;font-size:92px;line-height:1">${year}</div>
    <div style="display:flex;align-items:center;justify-content:center;gap:12px;margin:8px 0">${flagChip(p, fk, 64)}<span class="mono" style="font-size:26px;font-weight:700;letter-spacing:.14em">${where}</span></div>
    <div class="mono" style="font-size:22px;font-weight:700;letter-spacing:.08em;color:${RED};min-height:30px">${result ? p.typed(result, resAt ?? at + 0.6, { cps: 26, sfx: false }) : ''}</div></div>`, at, { x, y, rot, snd: S5('snip.wav'), db: -12, preset: 'default' });

// ===============================================================================================================
// LEAD STORY — "How we ended up here"
export function lead() {
  const [p, c, s] = make('lead');
  const b = (...q) => cs(c, ...q);
  const k1 = b('then came the') - 0.1, k2 = b('then the slide') - 0.1, k3 = b('and in november') - 0.1, k4 = b('chale the thing') - 0.1, k5 = b('along the way') - 0.1;
  // 1 — four stars, four titles
  const y63 = b('in 1963'), y65 = b('in 1965'), y78 = b('in 1978'), y82 = b('and in 1982');
  p.scene(0, k1, `${head(p, 'LEAD STORY · THE STARS', 0.1, 'Start with *the stars.*', 0.15, { size: 90, w: 1000, y: 100 })}
    ${titleCard(p, y63 - 0.1, { year: '1963', where: 'ACCRA', fk: 'sudan63', result: 'v SUDAN · 3–0 · HOSTS', resAt: b('beating sudan'), x: 90, y: 330, rot: -2 })}
    ${titleCard(p, y65 - 0.1, { year: '1965', where: 'TUNISIA', fk: 'tunisia', result: 'KEPT IT · ABROAD', resAt: b('we kept the'), x: 540, y: 360, rot: 1.5 })}
    ${titleCard(p, y78 - 0.1, { year: '1978', where: 'ACCRA', fk: 'uganda', result: 'v UGANDA · 2–0 · HOSTS', resAt: b('beating uganda'), x: 990, y: 330, rot: -1 })}
    ${titleCard(p, y82 - 0.1, { year: '1982', where: 'LIBYA', fk: 'libya82', result: 'TRIPOLI', resAt: b('we won it in libya', 'in libya'), x: 1440, y: 360, rot: 2 })}
    ${place(p, 'ghana78-1', b('beating uganda') + 0.2, k1 + 0.4, { x: 930, y: 84, w: 230, h: 180, rot: -2, bw: true, pos: '50% 25%', caption: 'ACCRA · 1978' })}
    ${place(p, 'ghana82-1', b('we won it in libya', 'in libya') + 0.2, k1 + 0.4, { x: 1240, y: 84, w: 560, h: 180, rot: 1.5, bw: true, pos: '50% 35%', caption: 'THE BLACK STARS · 1982' })}
    ${p.chip('four titles in under twenty years', b('four titles in'), { kind: 'chip gold', x: 220, y: 900 })}
    ${p.chip('for a long time, no country in Africa had more', b('no country in'), { kind: 'chip red', x: 860, y: 900 })}`, { enter: 'cut', drift: 0.02 });
  fx9(p, 'crowd-roar.wav', y63 + 0.3, -24); fx9(p, 'crowd-roar.wav', y78 + 0.3, -24);
  // 2 — the finals that got away (two to Côte d'Ivoire)
  const dk = b('in dakar'), lu = b('in luanda'), bt = b('and in bata');
  const AF = K.africaMap(p, { x: 1180, y: 60, w: 640, h: 720, bbox: [-19, -14, 30, 20], hi: [['Ghana', '#F2D27A'], ["Côte d'Ivoire", '#F4C9A8']],
    pins: [{ ll: [-17.45, 14.69], label: 'DAKAR 1992', at: dk + 0.1, color: RED }, { ll: [13.23, -8.84], label: 'LUANDA 2010', at: lu + 0.1, color: RED, left: true }, { ll: [9.77, 1.86], label: 'BATA 2015', at: bt + 0.1, color: RED, left: true }] });
  p.scene(k1, k2, `${AF.html}
    ${card(p, H(p, 'The finals *that got away*', k1 + 0.15, 52), k1 + 0.05, { x: 90, y: 84, w: 760 })}
    ${K.scoreboard(p, dk - 0.05, { x: 90, y: 230, w: 520, home: 'CIV', hf: 'civ', away: 'GHA', af: 'ghana', score: [0, 0], changes: [[b('eleven to ten') + 0.1, 11, 10]], label: 'DAKAR · 26 JAN 1992 · PENS', rot: -1.5 })}
    ${K.scoreboard(p, lu - 0.05, { x: 640, y: 290, w: 500, home: 'EGY', hf: 'egypt', away: 'GHA', af: 'ghana', score: [0, 0], changes: [[b('egypt beat us') + 0.5, 1, 0]], label: 'LUANDA · 31 JAN 2010', rot: 1.5 })}
    ${K.scoreboard(p, bt - 0.05, { x: 90, y: 600, w: 520, home: 'CIV', hf: 'civ', away: 'GHA', af: 'ghana', score: [0, 0], changes: [[b('on penalties with') + 0.2, 9, 8]], label: 'BATA · 8 FEB 2015 · PENS', rot: 1 })}
    ${face(p, 'barry', b('their goalkeeper') - 0.1, { x: 1290, y: 520, w: 300, h: 330, name: 'Boubacar Barry', role: 'CÔTE D’IVOIRE GOALKEEPER', flag: 'civ', rot: 3 })}
    ${face(p, 'gyan', b('egypt beat us') - 0.1, { x: 690, y: 540, w: 250, h: 270, name: 'Asamoah Gyan', role: 'GHANA · 2010 AND 2015 FINALS', flag: 'ghana', rot: -2 })}
    ${p.stamp('CÔTE D’IVOIRE · TWICE', b('look closely at') + 0.4, { x: 640, y: 930, rot: -4, size: 40 })}`, { enter: 'wipeL', drift: 0.015 });
  fx9(p, 'crowd-groan.wav', b('eleven to ten') + 0.3, -18); fx9(p, 'crowd-groan.wav', b('egypt beat us') + 0.6, -20); fx9(p, 'kick.wav', b('score the winning') + 0.2, -10); fx9(p, 'net.wav', b('score the winning') + 0.45, -12); fx9(p, 'crowd-roar.wav', b('kick himself') , -22);
  // 3 — the slide: Cameroon 2022, Côte d'Ivoire 2024 (2–0 up, 2–2 in stoppage time)
  const cm = b('in cameroon'), ci = b('in ctedivoire in january', 'divoire in january');
  p.scene(k2, k3, `${card(p, H(p, 'Then *the slide.*', k2 + 0.1, 88), k2, { x: 90, y: 84, w: 620 })}
    ${pop(p, `<div style="width:520px;background:#E7DDC6;border:5px solid ${INK};box-shadow:12px 14px 0 ${INK};padding:20px 24px"><div style="display:flex;align-items:center;gap:14px">${flagChip(p, 'cameroon', 80)}<div class="mono" style="font-size:28px;font-weight:700;letter-spacing:.14em">2022 · CAMEROON</div></div><div style="font-family:'Playfair Display',serif;font-weight:900;font-size:54px;margin-top:10px">Out in the group</div></div>`, cm, { x: 90, y: 330, rot: -2, snd: S5('thump.wav'), db: -12 })}
    ${fchip(p, 'comoros', 'lost to the Comoros', b('after losing to'), { x: 110, y: 560, kind: 'chip red' })}
    ${place(p, 'comoros-cmr22', b('after losing to') + 0.3, k3 + 0.3, { x: 90, y: 660, w: 500, h: 280, rot: -1.5, caption: 'COMOROS AT THE 2022 CUP OF NATIONS · v CAMEROON' })}
    ${face(p, 'ben-nabouhane', b('the comoros') + 0.3, { x: 630, y: 560, w: 260, h: 260, name: 'El Fardou Ben Nabouhane', role: 'SCORED v GHANA', flag: 'comoros', rot: 2.5 })}
    ${K.scoreboard(p, ci - 0.1, { x: 760, y: 220, w: 760, home: 'GHA', hf: 'ghana', away: 'MOZ', af: 'mozambique', score: [2, 0], changes: [[b('conceded twice') + 0.1, 2, 1], [b('in stoppage time') + 0.1, 2, 2]], minutes: [[ci + 0.3, 'JAN 2024 · ABIDJAN'], [b('conceded twice') + 0.1, '90+'], [b('in stoppage time') + 0.1, '90+ · OUT']], label: 'CÔTE D’IVOIRE 2024 · GROUP', rot: 1.5 })}
    ${face(p, 'ofori', b('in stoppage time') - 0.1, { x: 920, y: 580, w: 280, h: 300, name: 'Richard Ofori', role: 'GOALKEEPER · v MOZ', flag: 'ghana', rot: -2 })}
    ${pop(p, `<div style="width:560px;background:${RED};color:${CREAM};border:4px solid ${INK};box-shadow:8px 9px 0 ${INK};padding:12px 22px;font-family:'Playfair Display',serif;font-weight:900;font-size:36px;line-height:1.15">The corner he conceded led to the equaliser</div>`, b('in stoppage time') + 0.5, { x: 1250, y: 830, rot: -1.5, snd: S5('snip.wav'), db: -14 })}
    ${p.stamp('OUT AGAIN', b('to go out again') + 0.1, { x: 1300, y: 640, rot: -5, size: 64 })}`, { enter: 'push', drift: 0.02 });
  fx9(p, 'crowd-groan.wav', b('in stoppage time') + 0.4, -16); fx6(p, 'drone.wav', k2, -24, 8);
  // 4 — November 2024: Angola, Sudan, Niger; six without a win; bottom; first absence since 2004
  const gw = b('in a group with');
  p.scene(k3, k4, `${dateline(p, k3 + 0.05, 'NOVEMBER 2024 · QUALIFYING', { x: 90, y: 84, w: 900, size: 44 })}
    ${fchip(p, 'angola', 'ANGOLA', gw + 0.3, { x: 110, y: 230 })}${fchip(p, 'sudan', 'SUDAN', b('sudan and niger') + 0.05, { x: 110, y: 330 })}${fchip(p, 'niger', 'NIGER', b('and niger') + 0.1, { x: 110, y: 430 })}
    ${countCard(p, b('without a single') - 0.1, 0, { x: 560, y: 230, w: 300, label: 'WINS', size: 120 })}
    ${countCard(p, b('three draws') - 0.1, 3, { x: 900, y: 230, w: 300, label: 'DRAWS', size: 120 })}
    ${countCard(p, b('and three defeats') - 0.1, 3, { x: 1240, y: 230, w: 300, label: 'DEFEATS', size: 120, color: 'var(--red)' })}
    ${pop(p, tag('GHANA · BOTTOM OF THE GROUP', { bg: INK, col: CREAM, size: 32 }), b('ghana finished bottom'), { x: 560, y: 560, rot: -1.5, snd: S5('hit.wav'), db: -12 })}
    ${pop(p, tag('MISSED THE CUP OF NATIONS · FIRST TIME SINCE 2004', { bg: INK, col: CREAM, size: 32 }), b('missed the cup'), { x: 560, y: 670, rot: 1, snd: S5('hit.wav'), db: -12 })}`, { enter: 'wipeU' });
  // 5 — the thing pain me: the team that once owned Africa watched Morocco on TV
  const tvAt = b('watched the last');
  p.scene(k4, k5, `${card(p, `${H(p, 'Chale, the thing *pain me oo.*', k4 + 0.1, 70)}<div class="sub" style="font-size:40px;margin-top:10px">${p.words(p.id_('pl'), 'But we must say it *plainly.*', b('but we must'), { stagger: 0.07 })}</div>`, k4, { x: 90, y: 90, w: 900 })}
    ${pop(p, K.tv(620, `<img src="${p.asset(K.FLAGF('morocco'))}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.9"><div class="mono" style="position:absolute;left:16px;bottom:14px;background:${CREAM};border:3px solid ${INK};padding:4px 12px;font-size:22px;font-weight:700;letter-spacing:.14em">CUP OF NATIONS · MOROCCO</div>`), tvAt - 0.1, { x: 1140, y: 120, rot: 2, snd: S8('switch.wav'), db: -12 })}
    ${place(p, 'bs-tv', b('the team that once') - 0.05, k5 + 0.4, { x: 100, y: 520, w: 820, h: 400, rot: -1.5, caption: 'BLACK STARS FANS WATCHING A MATCH ON TELEVISION' })}
    ${p.chip('watched it on television', tvAt + 0.3, { kind: 'chip red', x: 1180, y: 860 })}`, { enter: 'push' });
  fx9(p, 'crowd-bed.wav', tvAt, -30, 5);
  // 6 — the bench kept changing: five jackets on five hooks; the faces
  const oa = b('otto addo chris'), ch = b('chris hughton'), oa2 = b('otto addo again'), cq = b('then carlos queiroz'), kl = b('kim lars');
  const fw = 320;
  p.scene(k5, s.dur, `${card(p, H(p, 'The bench *kept changing*', k5 + 0.1, 52), k5, { x: 90, y: 84, w: 700 })}
    ${face(p, 'otto-addo', oa - 0.05, { x: 90, y: 200, w: fw, h: 360, name: 'Otto Addo', role: '2022', flag: 'ghana', rot: -2 })}
    ${face(p, 'hughton', ch - 0.05, { x: 460, y: 220, w: fw, h: 360, name: 'Chris Hughton', role: '2023 – 24', rot: 2 })}
    ${face(p, 'otto-addo-06', oa2 - 0.05, { x: 160, y: 300, w: 290, h: 330, name: 'Otto Addo', role: 'BACK IN 2024 · PICTURED 2006', flag: 'ghana', rot: 3.5, pos: '62% 22%' })}
    ${p.chip('Otto Addo, again', oa2 + 0.1, { kind: 'chip gold', x: 120, y: 860 })}
    ${face(p, 'queiroz-26', cq - 0.05, { x: 830, y: 200, w: fw, h: 360, name: 'Carlos Queiroz', role: '2026 · WORLD CUP', rot: -1.5 })}
    ${p.chip('left · came back in September', b('left came back'), { kind: 'chip light', x: 800, y: 720 })}
    ${p.stamp('LEFT · 1 OCTOBER', b('and left again'), { x: 820, y: 820, rot: -6, size: 46 })}
    ${p.chip('after two qualifying defeats', b('after two qualifying'), { kind: 'chip red', x: 800, y: 950 })}
    ${face(p, 'bjorkegren', kl - 0.05, { x: 1200, y: 220, w: fw, h: 360, name: 'Kim Lars Björkegren', role: 'INTERIM · 2026', rot: 2 })}
    ${p.chip('borrowed from a women’s team', b('borrowed from'), { kind: 'chip gold', x: 1200, y: 740 })}
    ${countCard(p, b('and now an interim') - 0.2, 5, { x: 1560, y: 300, w: 300, label: 'BENCH CHANGES', sub: 'since 2022', size: 110, color: 'var(--red)' })}`, { enter: 'wipeU', drift: 0.015 });
  bed(p, 'drums', 0.2, k4 - 0.3, -27); bed(p, 'tension', k4, s.dur + 0.3, -28);
  return p;
}

// ===============================================================================================================
// THE WIRE — Friday, 19 March 1982, Tripoli
export function wire() {
  const [p, c, s] = make('wire');
  const b = (...q) => cs(c, ...q);
  const k1 = b('back home flight') - 0.1, k2 = b('the road there') - 0.1, k3 = b('so by the final') - 0.1, k4 = b('records describe it') - 0.1, k5 = b('the world that day') - 0.1, k6 = b('on one friday') - 0.1;
  // 1 — the dateline; 11 June Stadium; 50,000 came to watch the hosts win
  p.scene(0, k1, `${dateline(p, 0.05, 'FRIDAY, 19 MARCH 1982 · TRIPOLI, LIBYA', { x: 90, y: 84, w: 1180, size: 50 })}
    ${place(p, 'tripoli-stadium', b('at the june') - 0.1, k1 + 0.4, { x: 1140, y: 250, w: 700, h: 440, rot: 1.5, bw: true, caption: 'THE 11 JUNE STADIUM, TRIPOLI' }) || place(p, 'tripoli', b('at the june') - 0.1, k1 + 0.4, { x: 1140, y: 250, w: 700, h: 440, rot: 1.5, caption: 'TRIPOLI, LIBYA' })}
    ${flag(p, 'libya82', b('in tripoli libya', 'tripoli libya'), { x: 120, y: 300, w: 200, rot: -3 })}
    ${countCard(p, b('about fifty thousand') - 0.1, 50000, { x: 90, y: 520, w: 760, label: 'IN THE STADIUM · ABOUT', size: 120, sub: 'people' })}
    ${p.chip('who came to watch the hosts win', b('who had come'), { kind: 'chip red', x: 400, y: 330 })}`, { enter: 'cut', drift: 0.02 });
  fx9(p, 'crowd-bed.wav', 0.3, -24, Math.min(10, k1)); fx9(p, 'horn.wav', b('about fifty thousand') + 0.6, -22);
  // 2 — back home: Rawlings, 31 December 1981, the curfew, no money
  p.scene(k1, k2, `${face(p, 'rawlings', k1 + 0.1, { x: 90, y: 90, w: 380, h: 460, name: 'Jerry Rawlings', role: 'FLIGHT LIEUTENANT', flag: 'ghana', rot: -2, bw: true })}
    ${card(p, `${mono('BACK HOME')}${H(p, 'Seized power *less than three months earlier*', b('had seized power') - 0.1, 54)}`, k1 + 0.2, { x: 560, y: 90, w: 820 })}
    ${pop(p, calCard('THE LAST DAY OF', '31 DEC', '1981'), b('on the last day'), { x: 1480, y: 90, rot: 4, snd: S5('thump.wav'), db: -10, preset: 'heavy' })}
    ${p.stamp('CURFEW', b('the curfew was'), { x: 640, y: 470, rot: -7, size: 92 })}
    ${p.chip('money was so short…', b('and money was'), { kind: 'chip light', x: 600, y: 690 })}
    ${p.chip('…the team’s trip itself was a struggle', b('the teams trip'), { kind: 'chip red', x: 600, y: 782 })}`, { enter: 'wipeU' });
  fx9(p, 'drumroll.wav', k1 + 0.3, -22); fx9(p, 'radio-tune.wav', b('the curfew was') + 0.3, -24);
  // 3 — the road: 5 March, 2–2 with Libya (Opoku Nti, 89′); the semi in Benghazi, 3–2 v Algeria after extra time
  const od = b('on the opening'), sf = b('and in the semifinal', 'the semifinal');
  p.scene(k2, k3, `${card(p, H(p, 'The road there *had been hard*', k2 + 0.1, 52), k2, { x: 90, y: 84, w: 780 })}
    ${K.scoreboard(p, od, { x: 90, y: 220, w: 640, home: 'LBY', hf: 'libya82', away: 'GHA', af: 'ghana', score: [2, 1], changes: [[b('from opoku') + 0.2, 2, 2]], minutes: [[od + 0.2, '5 MARCH · OPENING DAY'], [b('in the eightyninth', 'eightyninth') + 0.1, '89′']], label: 'TRIPOLI · GROUP', rot: -1.5 })}
    ${face(p, 'opoku-nti', b('from opoku') - 0.1, { x: 780, y: 220, w: 300, name: 'Opoku Nti', role: 'THE EQUALISER · 89′', flag: 'ghana', rot: 2 })}
    ${K.scoreboard(p, sf, { x: 90, y: 600, w: 640, home: 'GHA', hf: 'ghana', away: 'ALG', af: 'algeria', score: [2, 2], changes: [[b('extratime goal') + 0.2, 3, 2]], minutes: [[sf + 0.2, 'SEMI-FINAL'], [b('extratime goal') + 0.2, 'EXTRA TIME']], label: 'BENGHAZI · 16 MARCH', rot: 1.2 })}
    ${face(p, 'alhassan', b('george alhassans') - 0.1, { x: 780, y: 600, w: 300, name: 'George Alhassan', role: 'EXTRA-TIME WINNER', flag: 'ghana', rot: -2 })}
    ${place(p, 'benghazi', sf + 0.2, k3 + 0.4, { x: 1180, y: 520, w: 640, h: 380, rot: 2, bw: true, caption: 'BENGHAZI, LIBYA' })}`, { enter: 'push', drift: 0.015 });
  fx9(p, 'net.wav', b('from opoku') + 0.3, -14); fx9(p, 'crowd-roar.wav', b('from opoku') + 0.4, -22); fx9(p, 'net.wav', b('extratime goal') + 0.3, -14); fx9(p, 'crowd-ooh.wav', b('to beat algeria') + 0.2, -20);
  // 4 — the final: Alhassan 35′, Al-Beshari 70′, extra time, penalties, sudden death, 7–6: the fourth star, in Gaddafi's capital
  const pu = b('he put ghana'), eq = b('equalised'), sd = b('it was sudden'), fs4 = b('the fourth star');
  p.scene(k3, k4, `${card(p, H(p, 'The Libyan crowd *knew exactly who Alhassan was.*', k3 + 0.1, 46), k3, { x: 90, y: 84, w: 1000 })}
    ${K.scoreboard(p, k3 + 0.4, { x: 90, y: 260, w: 900, home: 'GHA', hf: 'ghana', away: 'LBY', af: 'libya82', score: [0, 0], changes: [[pu + 0.4, 1, 0], [eq, 1, 1], [b('seven to six') + 0.1, 7, 6]], minutes: [[k3 + 0.6, 'THE FINAL · KICK-OFF'], [pu + 0.4, '35′ · ALHASSAN'], [eq, '70′ · AL-BESHARI'], [b('after extra time'), 'EXTRA TIME'], [b('went to penalties'), 'PENALTIES'], [sd, 'SUDDEN DEATH'], [b('seven to six') + 0.1, 'GHANA WIN ON PENALTIES']], label: '11 JUNE STADIUM · TRIPOLI · 19 MARCH 1982' })}
    ${p.chip('Ali Al-Beshari equalised, twenty minutes left', eq + 0.1, { kind: 'chip light', x: 90, y: 690 })}
    ${p.chip('the first final ever decided on penalties', b('went to penalties') + 0.2, { kind: 'chip gold', x: 90, y: 782 })}
    ${pop(p, K.star(260), fs4 - 0.05, { x: 1150, y: 230, rot: -6, snd: S5('snip.wav'), db: -10, preset: 'heavy' })}
    ${pop(p, tag('THE FOURTH STAR', { bg: GOLD, size: 34 }), fs4 + 0.2, { x: 1000, y: 520, rot: 3, snd: null })}
    ${place(p, 'ghana82-2', fs4 + 0.3, k4 + 0.4, { x: 1000, y: 640, w: 450, h: 280, rot: -2, bw: true, pos: '50% 40%', caption: 'CHAMPIONS OF AFRICA · 1982' })}
    ${face(p, 'gaddafi', b('in muammar') - 0.1, { x: 1480, y: 300, w: 320, h: 380, name: 'Muammar Gaddafi', role: 'HIS OWN CAPITAL', flag: 'libya82', rot: 3, bw: true })}`, { enter: 'wipeU', drift: 0.015 });
  fx9(p, 'whistle.wav', k3 + 0.5, -18); fx9(p, 'kick.wav', pu + 0.2, -12); fx9(p, 'net.wav', pu + 0.4, -12); fx9(p, 'crowd-roar.wav', pu + 0.5, -20);
  fx9(p, 'crowd-roar.wav', eq + 0.2, -14); fx9(p, 'whistle-final.wav', b('after extra time') + 0.2, -16); fx9(p, 'heartbeat.wav', sd, -12); fx9(p, 'heartbeat.wav', sd + 1.0, -12);
  fx9(p, 'kick.wav', b('and ghana won') + 0.1, -10); fx9(p, 'net.wav', b('and ghana won') + 0.3, -12); fx9(p, 'crowd-roar.wav', b('seven to six') + 0.2, -16); fx9(p, 'trophy.wav', fs4 + 0.1, -16);
  // 5 — records describe it as the first shootout final; 44 years later, still the last star
  p.scene(k4, k5, `${quote(p, k4 + 0.05, 'The first Cup of Nations final *ever settled by a shootout.*', 'AS THE RECORDS DESCRIBE IT', { x: 90, y: 90, w: 1000, size: 54 })}
    ${countCard(p, b('fortyfour years later') - 0.1, 44, { x: 1180, y: 90, w: 600, label: 'YEARS LATER', size: 160, color: 'var(--red)' })}
    ${starRow(p, [k4 + 0.2, k4 + 0.25, k4 + 0.3, k4 + 0.35], { x: 300, y: 620, size: 170, gap: 40, fifth: b('it is still the last', 'the last star') + 0.2, snd: false })}
    ${p.chip('still the last star we have', b('the last star') + 0.1, { kind: 'chip red', x: 1180, y: 520 })}`, { enter: 'push' });
  // 6 — the world that day: South Georgia, Leith, the Argentine flag; two weeks later the Falklands
  const lg = b('landed at the'), rf = b('raised the argentine'), fk = b('two weeks later');
  p.scene(k5, k6, `${dateline(p, k5 + 0.05, 'THE WORLD THAT DAY · SOUTH GEORGIA', { x: 90, y: 84, w: 1100, size: 44 })}
    ${place(p, 'south-georgia', b('on the island') - 0.1, lg + 0.3, { x: 1060, y: 190, w: 760, h: 440, rot: 1.5, caption: 'SOUTH GEORGIA FROM SPACE · ESA SENTINEL, 2018' })}
    ${place(p, 'leith', lg - 0.1, k6 + 0.4, { x: 1040, y: 220, w: 780, h: 470, rot: -1.5, bw: true, caption: 'THE OLD WHALING STATION AT LEITH' })}
    ${p.chip('a party of Argentine scrap-metal workers', b('a party of'), { kind: 'chip light', x: 90, y: 220 })}
    ${flag(p, 'argentina', rf, { x: 120, y: 340, w: 230, rot: -4 })}
    ${p.chip('on British-held territory', b('on britishheld', 'britishheld'), { kind: 'chip red', x: 420, y: 380 })}${flag(p, 'uk', b('on britishheld', 'britishheld') + 0.1, { x: 450, y: 470, w: 170, rot: 3 })}
    ${pop(p, calCard('ARGENTINA INVADES', '2 APR', 'THE FALKLANDS, 1982', { w: 320 }), fk + 0.1, { x: 120, y: 640, rot: -3, snd: S5('thump.wav'), db: -10, preset: 'heavy' })}
    ${place(p, 'falklands', b('invaded the falklands') - 0.05, k6 + 0.4, { x: 520, y: 640, w: 480, h: 300, rot: 2, bw: true, caption: 'HMS BROADSWORD AND HMS HERMES · FALKLANDS WAR, 1982' })}
    ${p.stamp('THE WAR BEGAN', b('and the war') + 0.1, { x: 1120, y: 820, rot: -5, size: 58 })}`, { enter: 'wipeL', drift: 0.015 });
  fx9(p, 'drumroll.wav', b('and the war'), -18); fx8w(p, rf);
  // 7 — one small flag started a war; eleven men in white won a continent
  const el = b('and eleven men');
  p.scene(k6, s.dur, `${card(p, H(p, 'One Friday. *One small flag* started a war…', k6 + 0.1, 54), k6, { x: 90, y: 84, w: 820 })}
    ${flag(p, 'argentina', b('one small flag') + 0.1, { x: 300, y: 420, w: 260, rot: -5 })}
    ${card(p, H(p, '…and *eleven men in white* won a continent.', el - 0.05, 54), el - 0.15, { x: 1000, y: 70, w: 830 })}
    <div style="position:absolute;left:960px;top:400px;width:900px;display:flex;flex-wrap:wrap;gap:6px">${Array.from({ length: 11 }, (_, i) => pop(p, K.jersey(140), el + 0.25 + i * 0.12, { x: 0, y: 0, rot: (i % 2 ? 4 : -4), snd: i % 3 ? null : S5('snip.wav'), db: -18, preset: 'snappy' }).replace('position:absolute;', 'position:relative;')).join('')}</div>`, { enter: 'push' });
  fx9(p, 'crowd-roar.wav', el + 0.3, -18);
  bed(p, 'tension', 0.2, k3 - 0.2, -28); bed(p, 'wait', k5, s.dur + 0.3, -28);
  return p;
}
const fx8w = (p, at) => fx(p, S6f('flag-flap.wav'), at + 0.1, -12);

// ===============================================================================================================
// THE PALAVA DESK — "Who lost the stars?" Round one: the pitch or the system (no verdict). Round two: the maths.
export function palava() {
  const [p, c, s] = make('palava');
  const b = (...q) => cs(c, ...q);
  const k1 = b('round one is') - 0.1, k2 = b('the pitch case') - 0.1, k3 = b('like throwing away') - 0.1, k4 = b('the system case') - 0.1, k5 = b('both cases are') - 0.1, k6 = b('round two can') - 0.1, k10 = b('that is why the') - 0.1;
  const rcard = (t, w = 520) => `<div style="width:${w}px;height:${Math.round(w * 0.6)}px;background:${INK};border:6px solid ${INK};box-shadow:12px 14px 0 rgba(26,22,18,.5);display:flex;align-items:center;justify-content:center"><div class="mono" style="color:${GOLD};font-size:${Math.round(w / 10)}px;font-weight:700;letter-spacing:.24em">${t}</div></div>`;
  // 0 — two cards face-down on the table
  p.scene(0, k1, `${head(p, 'THE PALAVA DESK', 0.1, 'It comes in *two rounds.*', b('and it comes') - 0.1, { size: 84, w: 1000, y: 110 })}
    ${pop(p, rcard('ROUND ONE'), b('two rounds') - 0.2, { x: 240, y: 520, rot: -4, snd: S5('crinkle.wav'), db: -12 })}
    ${pop(p, rcard('ROUND TWO'), b('two rounds') + 0.1, { x: 1060, y: 540, rot: 3, snd: S5('crinkle.wav'), db: -12 })}`, { enter: 'cut' });
  // 1 — round one: coaches and players, or the system? Equal halves.
  const half = (t, col) => `<div style="width:780px;height:420px;background:${CREAM};border:6px solid ${INK};box-shadow:12px 14px 0 ${INK};display:flex;align-items:center;justify-content:center"><div style="font-family:'Playfair Display',serif;font-weight:900;font-size:96px;color:${col}">${t}</div></div>`;
  p.scene(k1, k2, `${card(p, `${mono('ROUND ONE')}${H(p, 'Coaches and players, *or the system?*', k1 + 0.1, 64)}`, k1, { x: 260, y: 60, w: 1400 })}
    ${pop(p, half('THE PITCH', INK), b('on the pitch') - 0.05, { x: 120, y: 420, rot: -1, snd: S5('thump.wav'), db: -12 })}
    ${pop(p, half('THE SYSTEM', INK), b('the system behind') - 0.05, { x: 1010, y: 420, rot: 1, snd: S5('thump.wav'), db: -12 })}`, { enter: 'wipeU' });
  // 2 — the pitch case: two World Cups; this summer; the talent is there
  p.scene(k2, k3, `${card(p, H(p, 'The pitch case', k2 + 0.1, 60), k2, { x: 90, y: 84, w: 600 })}
    ${place(p, 'wc26-xi', b('qualified for two') - 0.1, k3 + 0.4, { x: 90, y: 230, w: 900, h: 500, rot: -1.2, out: b('drew with england') + 0.2, caption: 'GHANA’S STARTING XI v ENGLAND · BOSTON, 23 JUNE 2026' })}
    ${p.chip('two World Cups in a row', b('two world cups'), { kind: 'chip gold', x: 120, y: 840 })}
    ${place(p, 'ayew-kane-26', b('drew with england') + 0.3, k3 + 0.4, { x: 110, y: 240, w: 880, h: 500, rot: 1.2, caption: 'JORDAN AYEW v HARRY KANE · BOSTON, 2026' })}
    ${fchip(p, 'england', 'drew with England · 0–0', b('drew with england'), { x: 1060, y: 160 })}
    ${fchip(p, 'panama', 'beat Panama', b('beat panama'), { x: 1060, y: 270 })}
    ${p.chip('round of 32 · first time since 2010', b('reached the round'), { kind: 'chip red', x: 1060, y: 380 })}
    ${face(p, 'semenyo-26', b('so the talent') - 0.1, { x: 1080, y: 480, w: 280, h: 320, name: 'Antoine Semenyo', role: 'v ENGLAND · 2026', flag: 'ghana', rot: 2 })}
    ${p.chip('the talent is there', b('so the talent') + 0.2, { kind: 'chip gold', x: 1420, y: 520 })}
    <div style="position:absolute;left:1420px;top:620px;display:flex;flex-direction:column;gap:16px">${['selection', 'tactics', 'game management'].map((t, i) => p.chip(t, b(['what has failed', 'tactics and', 'and game management'][i], t) + 0.05, { kind: 'chip red' }).replace('style="', 'style="position:relative;')).join('')}</div>`, { enter: 'push', drift: 0.015 });
  fx9(p, 'crowd-bed.wav', b('drew with england'), -26, 6);
  // 3 — the 2–0 lead thrown away: Ghana 2–4 Gambia, Accra, 29 September
  const tw = b('a twogoal lead', 'twogoal');
  p.scene(k3, k4, `${K.scoreboard(p, k3 + 0.1, { x: 330, y: 160, w: 1000, home: 'GHA', hf: 'ghana', away: 'GAM', af: 'gambia', score: [2, 0], changes: [[tw + 0.9, 2, 1], [tw + 1.3, 2, 2], [tw + 1.7, 2, 3], [tw + 2.1, 2, 4]], label: 'ACCRA · 29 SEPTEMBER 2026', rot: -1 })}
    ${p.chip('a two-goal lead, thrown away at home', tw + 0.1, { kind: 'chip red', x: 400, y: 720 })}`, { enter: 'wipeL' });
  fx9(p, 'crowd-groan.wav', tw + 1.3, -16); fx9(p, 'crowd-groan.wav', tw + 2.1, -14); fx9(p, 'whistle-final.wav', k4 - 1.6, -24);
  // 4 — the system case
  p.scene(k4, k5, `${card(p, H(p, 'The system case', k4 + 0.1, 60), k4, { x: 90, y: 84, w: 600 })}
    ${countCard(p, b('five changes') - 0.1, 5, { x: 90, y: 230, w: 520, label: 'CHANGES ON THE BENCH', sub: 'in four years', size: 160, color: 'var(--red)' })}
    ${p.chip('short contracts', b('short contracts'), { kind: 'chip light', x: 700, y: 240 })}
    ${p.chip('a local league that sells its best players before they mature', b('a local league'), { kind: 'chip light', x: 700, y: 340 })}
    ${p.chip('players raised abroad', b('raised abroad'), { kind: 'chip gold', x: 700, y: 440 })}
    ${pop(p, calCard('THEY MEET', 'DAYS', 'BEFORE KICK-OFF', { w: 300, red: false }), b('only a few days') - 0.1, { x: 700, y: 560, rot: -3, snd: S5('thump.wav'), db: -12 })}
    ${face(p, 'mensah-26', b('a national team') - 0.1, { x: 1120, y: 520, w: 300, h: 340, name: 'Gideon Mensah', role: 'v ENGLAND · 2026', flag: 'ghana', rot: 2 })}
    ${face(p, 'fatawu-26', b('who meet each') - 0.1, { x: 1480, y: 470, w: 300, h: 340, name: 'Abdul Fatawu', role: 'v ENGLAND · 2026', flag: 'ghana', rot: -2 })}`, { enter: 'push' });
  // 5 — both cases, loudly; no verdict
  p.scene(k5, k6, `${pop(p, half('THE PITCH', INK), k5 + 0.05, { x: 120, y: 200, rot: -1, snd: null })}${pop(p, half('THE SYSTEM', INK), k5 + 0.1, { x: 1010, y: 200, rot: 1, snd: null })}
    ${p.chip('made loudly in this country every week', b('made loudly'), { kind: 'chip light', x: 600, y: 900 })}
    ${p.stamp('NO VERDICT', b('no verdict') + 0.05, { x: 600, y: 600, rot: -8, size: 110 }).replace('class="stamp" style="', 'class="stamp" style="z-index:95;')}`, { enter: 'cut' });
  // 6 — round two: the honest maths; the group table, the fixtures, win both, tie-breakers, Somalia
  const tt = b('two teams go'), fx1 = b('ctedivoire at home', 'divoire at home'), fx2 = b('and the gambia in'), wb = b('win both and'), dp = b('drop points'), rm = b('remember too'), sm = b('somalia have lost'), as3 = b('collect those three');
  const GT = K.groupTable(p, tt, [['Côte d’Ivoire', 'civ', 10], ['The Gambia', 'gambia', 7], ['Ghana', 'ghana', 6, true], ['Somalia', 'somalia', 0]], { x: 90, y: 300, w: 860, deltas: [[2, wb + 0.5, 12, '+6'], [0, as3, 13, '+3'], [1, as3 + 0.3, 10, '+3']] });
  p.scene(k6, k10, `${card(p, `${mono('ROUND TWO')}${H(p, 'Can we still *make it?*', k6 + 0.1, 64)}`, k6, { x: 90, y: 84, w: 860 })}
    ${p.chip('here is the honest maths', b('here is the honest'), { kind: 'chip gold', x: 1050, y: 80 })}${GT}
    ${pop(p, tag('TOP TWO GO THROUGH · GROUP C', { bg: GOLD, size: 30 }), tt + 0.3, { x: 1060, y: 640, rot: 1.5, snd: S5('hit.wav'), db: -16, out: fx1 - 0.1 })}
    ${pop(p, tag('TWO GAMES LEFT', { bg: INK, col: CREAM, size: 30 }), b('two games left') - 0.05, { x: 1060, y: 740, rot: -1, snd: S5('thump.wav'), db: -14, out: fx2 + 0.2 })}
    ${pop(p, `<div style="display:inline-block">${tag('WED 24 MAR 2027 · GHANA v CÔTE D’IVOIRE · ACCRA', { size: 21 })}</div>`, fx1, { x: 1060, y: 220, rot: -1, snd: SFX1 + '/pop-2.wav', out: rm - 0.2 })}
    ${pop(p, `<div style="display:inline-block">${tag('SUN 28 MAR 2027 · THE GAMBIA v GHANA · BANJUL', { size: 21 })}</div>`, fx2, { x: 1060, y: 320, rot: 1, snd: SFX1 + '/pop-2.wav', out: rm - 0.2 })}
    ${place(p, 'banjul-stadium', fx2 + 0.3, dp, { x: 1080, y: 440, w: 640, h: 330, rot: 1.5, caption: 'INDEPENDENCE STADIUM, BAKAU · THE GAMBIA' })}
    ${pop(p, tag('WIN BOTH → 12 POINTS · IN OUR HANDS', { bg: GOLD, size: 28 }), wb + 0.2, { x: 1060, y: 820, rot: -1.5, snd: S5('hit.wav'), db: -14, out: dp - 0.1 })}
    ${pop(p, `<div style="width:740px;background:${CREAM};border:5px solid ${INK};box-shadow:12px 14px 0 ${INK};padding:20px 26px"><div class="mono" style="font-size:24px;font-weight:700;letter-spacing:.16em;color:${RED}">DROP POINTS</div><div style="font-family:'Playfair Display',serif;font-weight:900;font-size:46px;line-height:1.1">Counting on others · tie-breakers v a side that beat us in Accra</div></div>`, dp, { x: 1060, y: 470, rot: 1, snd: S5('thump.wav'), db: -12, out: rm - 0.1 })}
    ${pop(p, `<div style="width:740px;background:${CREAM};border:5px solid ${INK};box-shadow:12px 14px 0 ${INK};padding:20px 26px;display:flex;align-items:center;gap:20px">${flagChip(p, 'somalia', 110)}<div><div class="mono" style="font-size:24px;font-weight:700;letter-spacing:.16em;color:${RED}">SOMALIA · LOST EVERY GAME</div><div style="font-family:'Playfair Display',serif;font-weight:900;font-size:44px;line-height:1.1">Still to play The Gambia and Côte d’Ivoire</div></div></div>`, sm - 0.05, { x: 1060, y: 650, rot: -1, snd: S5('thump.wav'), db: -12 })}
    ${fchip(p, 'gambia', 'The Gambia v Somalia', b('both still have') - 0.1, { x: 1060, y: 470 })}
    ${fchip(p, 'civ', 'Côte d’Ivoire v Somalia', b('both still have') + 0.4, { x: 1060, y: 560 })}
    ${p.chip('assume both collect three points', as3 - 0.3, { kind: 'chip red', x: 1080, y: 880 })}`, { enter: 'wipeU', drift: 0.01 });
  fx9(p, 'flaps.wav', sm, -18);
  // 7 — the 24th of March is the season
  p.scene(k10, s.dur, `${pop(p, calCard('WEDNESDAY · MARCH 2027', '24', 'GHANA v CÔTE D’IVOIRE', { w: 420 }), k10 + 0.1, { x: 1340, y: 220, rot: 4, snd: S5('thump.wav'), db: -8, preset: 'heavy' })}
    ${card(p, `${H(p, 'Not just a big game.', b('is not just') - 0.05, 72)}${H(p, '*It is the season.*', b('it is the season') - 0.05, 96)}`, k10 + 0.05, { x: 110, y: 260, w: 1100, pad: '36px 46px' })}`, { enter: 'push' });
  fx9(p, 'horn.wav', b('it is the season') + 0.2, -18); fx9(p, 'clap-chant.wav', b('it is the season') + 0.6, -24);
  bed(p, 'wait', 0.2, k6 - 0.2, -29); bed(p, 'tension', k6, s.dur + 0.3, -28);
  return p;
}

// ===============================================================================================================
// THEN v NOW — Real Republikans (1961–66); now; Côte d'Ivoire's 2024 twist; the original trophy (the 1%)
export function thennow() {
  const [p, c, s] = make('thennow');
  const b = (...q) => cs(c, ...q);
  const k1 = b('in 1961') - 0.1, k2 = b('it died with') - 0.1, k3 = b('now the national') - 0.1, k4 = b('look across the') - 0.1, k5 = b('crisis can turn') - 0.1, k6 = b('that is the team') - 0.1, k7 = b('and here is the') - 0.1, k8 = b('under the rules') - 0.1, k9 = b('the cup of nations has') - 0.1;
  // 0 — then: the state treated football as a national project
  p.scene(0, k1, `${head(p, 'THEN', 0.1, 'The state treated football as *a national project.*', 0.3, { size: 76, w: 1000, y: 150 })}
    ${face(p, 'nkrumah', 0.4, { x: 1300, y: 120, w: 420, h: 500, name: 'Kwame Nkrumah', role: 'THE STATE', flag: 'ghana', rot: 2, bw: true })}
    ${place(p, 'bs-trophies60s', 1.4, k1 + 0.4, { x: 140, y: 560, w: 700, h: 380, rot: -1.5, bw: true, pos: '50% 40%', caption: 'GHANA’S FOOTBALLERS WITH THEIR TROPHIES · 1960s' })}`, { enter: 'cut', drift: 0.02 });
  // 1 — 1961: Ohene Djan's super-club, Real Republikans; the titles of 1963 and 1965 came out of that machine
  const rr = b('real republikans');
  const pennant = `<svg viewBox="0 0 520 300" width="520" style="display:block;overflow:visible"><path d="M10 10 L510 150 L10 290 Z" fill="${RED}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/><path d="M10 10 V290" stroke="${INK}" stroke-width="16"/><text x="40" y="140" font-family="Playfair Display, serif" font-weight="900" font-size="48" fill="${CREAM}">REAL</text><text x="40" y="196" font-family="Playfair Display, serif" font-weight="900" font-size="40" fill="${CREAM}">REPUBLIKANS</text></svg>`;
  p.scene(k1, k2, `${face(p, 'ohene-djan', k1 + 0.4, { x: 90, y: 80, w: 360, h: 430, name: 'Ohene Djan', role: 'NKRUMAH’S SPORTS CHIEF', flag: 'ghana', rot: -2, bw: true })}
    ${pop(p, calCard('FOUNDED', '1961', 'A SUPER-CLUB', { w: 280 }), k1, { x: 540, y: 90, rot: 4, snd: S5('thump.wav'), db: -10 })}
    ${pop(p, pennant, rr - 0.1, { x: 900, y: 80, rot: -4, snd: S6f('flag-flap.wav'), db: -10, preset: 'heavy' })}
    ${p.chip('the country’s best players, drawn from the other clubs', b('drawing the countrys'), { kind: 'chip light', x: 540, y: 480 })}
    ${p.chip('the national team trained together all year', b('would train together'), { kind: 'chip gold', x: 540, y: 572 })}
    ${starRow(p, [b('the titles of') + 0.1, b('and 1965') + 0.1], { x: 560, y: 690, size: 150, gap: 40, labels: ['1963', '1965'] })}
    ${place(p, 'accra-stadium', b('would train together') + 0.3, k2 + 0.4, { x: 1400, y: 680, w: 440, h: 250, rot: 2, bw: true, caption: 'ACCRA SPORTS STADIUM' })}
    ${p.chip('out of that machine', b('out of that'), { kind: 'chip red', x: 940, y: 780 })}`, { enter: 'wipeU', drift: 0.015 });
  fx9(p, 'crowd-bed.wav', k1, -28, 8);
  // 2 — it died with the coup of 1966: genius, or a raid on the clubs?
  p.scene(k2, k3, `${pop(p, calCard('THE COUP', '1966', 'IT DIED WITH IT', { w: 340 }), k2 + 0.05, { x: 120, y: 120, rot: -4, snd: S5('thump.wav'), db: -8, preset: 'heavy' })}
    ${place(p, 'bs-road60s', k2 + 0.6, k3 + 0.4, { x: 90, y: 560, w: 420, h: 300, rot: -2, bw: true, caption: 'THE BLACK STARS ON THE ROAD · 1960s' })}
    ${card(p, H(p, 'Every era since has argued:', b('and every era') - 0.05, 56), b('and every era') - 0.15, { x: 560, y: 120, w: 1200 })}
    ${pop(p, `<div style="width:520px;height:260px;background:${CREAM};border:6px solid ${INK};box-shadow:12px 14px 0 ${INK};display:flex;align-items:center;justify-content:center"><div style="font-family:'Playfair Display',serif;font-weight:900;font-size:86px">genius?</div></div>`, b('it was genius') + 0.1, { x: 560, y: 430, rot: -2, snd: S5('thump.wav'), db: -12 })}
    ${pop(p, `<div style="width:600px;height:260px;background:${CREAM};border:6px solid ${INK};box-shadow:12px 14px 0 ${INK};display:flex;align-items:center;justify-content:center"><div style="font-family:'Playfair Display',serif;font-weight:900;font-size:70px">a raid on the clubs?</div></div>`, b('or a raid') + 0.1, { x: 1160, y: 450, rot: 2, snd: S5('thump.wav'), db: -12 })}`, { enter: 'push' });
  fx9(p, 'drumroll.wav', k2, -22);
  // 3 — now: assembled across Europe for a few days; the bench changes faster than jerseys; the federation's admission
  const jj = b('faster than jerseys');
  p.scene(k3, k4, `${head(p, 'NOW', k3 + 0.05, 'Assembled across Europe *for a few days at a time.*', k3 + 0.2, { size: 60, w: 1040, y: 100 })}
    ${place(p, 'wc26-xi2', b('assembled across') - 0.1, k4 + 0.4, { x: 1180, y: 80, w: 640, h: 380, rot: 2, caption: 'THE BLACK STARS, WORLD CUP 2026' })}
    ${clip(p, 'kicking', b('assembled across') + 0.6, jj - 0.7, { x: 120, y: 330, w: 620, rot: -1.5 })}
    <div style="position:absolute;left:120px;top:440px;display:flex;gap:10px">${[0, 1, 2, 3, 4].map((i) => pop(p, K.jersey(150, { col: i % 2 ? '#F7F4EC' : '#E9C64A', num: ['9', '11', '20', '7', '10'][i] }), jj - 0.6 + i * 0.25, { x: 0, y: 0, rot: (i % 2 ? 5 : -5), snd: S5('rustle.wav'), db: -18, preset: 'snappy', out: i < 4 ? jj + 0.9 + i * 0.05 : null }).replace('position:absolute;', 'position:relative;')).join('')}</div>
    ${p.chip('the bench changes faster than jerseys', jj - 0.3, { kind: 'chip red', x: 120, y: 700 })}
    ${quote(p, b('and the federation') - 0.05, 'It takes *full responsibility* for this campaign’s start.', 'THE GHANA FOOTBALL ASSOCIATION, PUBLICLY · 2026', { x: 860, y: 560, w: 960, size: 44 })}`, { enter: 'wipeL', drift: 0.015 });
  // 4 — the plot twist: Côte d'Ivoire 2024 — 0–4 to Equatorial Guinea, coach sacked, Faé, champions on 11 February
  const lf = b('after losing four'), sk = b('they sacked'), ef = b('emerse'), nf = b('they beat nigeria');
  p.scene(k4, k5, `${dateline(p, k4 + 0.05, 'ACROSS THE BORDER · ABIDJAN, 2024', { x: 90, y: 84, w: 1000, size: 44 })}
    ${flag(p, 'civ', k4 + 0.3, { x: 1200, y: 50, w: 200, rot: 4 })}
    ${K.scoreboard(p, lf - 0.1, { x: 90, y: 200, w: 680, home: 'CIV', hf: 'civ', away: 'EQG', af: 'eqguinea', score: [0, 0], changes: [[lf + 0.4, 0, 1], [lf + 0.6, 0, 2], [lf + 0.8, 0, 3], [lf + 1.0, 0, 4]], label: 'HOSTS · GROUP STAGE · JANUARY 2024', rot: -1.5 })}
    ${p.stamp('COACH SACKED · MID-TOURNAMENT', sk + 0.1, { x: 100, y: 620, rot: -4, size: 34 })}
    ${face(p, 'fae', ef - 0.1, { x: 880, y: 200, w: 340, h: 400, name: 'Emerse Faé', role: 'THE ASSISTANT', flag: 'civ', rot: 2 })}
    ${place(p, 'fae-parade', nf - 0.1, k5 + 0.4, { x: 1270, y: 220, w: 560, h: 380, rot: -2, caption: 'CHAMPIONS’ PARADE, ABIDJAN, FEBRUARY 2024' })}
    ${fchip(p, 'nigeria', 'beat Nigeria in the final · 11 Feb', nf + 0.2, { x: 880, y: 720, kind: 'chip gold' })}
    ${pop(p, tag('COACH SACKED · CHAMPIONS FOUR WEEKS LATER', { bg: INK, col: CREAM, size: 28 }), nf + 1.2, { x: 90, y: 880, rot: -1, snd: S5('hit.wav'), db: -14 })}
    ${K.confetti(p, nf + 0.3, k5 + 0.5, { x: 1270, y: 200, w: 560, h: 460, n: 26, seed: 24 })}`, { enter: 'push', drift: 0.01 });
  fx9(p, 'crowd-groan.wav', lf + 1.1, -20); fx9(p, 'whistle.wav', sk, -20); fx9(p, 'crowd-roar.wav', nf + 0.3, -16); fx9(p, 'horn.wav', nf + 1.0, -22);
  // 5 — crisis can turn — for a country with a stable federation, full stadiums, a youth system
  p.scene(k5, k6, `${big(p, 'Crisis can turn *quickly.*', k5 + 0.05, { y: 90, w: 1200, size: 76 })}
    <div style="position:absolute;left:200px;top:420px;display:flex;flex-direction:column;gap:26px">
      ${p.chip('a stable federation', b('a stable federation'), { kind: 'chip light' }).replace('style="', 'style="position:relative;')}
      ${p.chip('full stadiums', b('full stadiums'), { kind: 'chip gold' }).replace('style="', 'style="position:relative;')}
      ${p.chip('a youth system feeding the team', b('and a youth'), { kind: 'chip red' }).replace('style="', 'style="position:relative;')}</div>
    ${place(p, 'fae-parade', b('full stadiums') - 0.1, k6 + 0.4, { x: 1000, y: 380, w: 800, h: 460, rot: 2, caption: 'CÔTE D’IVOIRE’S CHAMPIONS, ABIDJAN · FEBRUARY 2024' })}`, { enter: 'wipeU' });
  fx9(p, 'crowd-bed.wav', b('full stadiums'), -26, 4);
  // 6 — that is the team we must beat
  p.scene(k6, k7, `${flag(p, 'civ', k6 + 0.05, { x: 1240, y: 200, w: 420, rot: 3 })}
    ${card(p, H(p, 'That is the team *we must beat* on 24 March.', k6 + 0.1, 70), k6, { x: 110, y: 260, w: 1000, pad: '36px 46px' })}`, { enter: 'cut' });
  // 7 — the corner of page one: the original trophy, in a glass cabinet
  p.scene(k7, k8, `${pop(p, `<div style="width:620px;background:#FCF5E8;border:3px dashed ${INK};padding:16px 22px"><div class="mono" style="font-size:20px;letter-spacing:.2em;color:${RED}">CLASSIFIED · THE CORNER</div><div style="font-family:'Playfair Display',serif;font-weight:900;font-size:40px;line-height:1.1">Which African trophy has never left Ghana since 1978?</div></div>`, k7 + 0.05, { x: 90, y: 80, rot: -2, snd: SFX1 + '/paper-slap.wav', db: -12, preset: 'heavy' })}
    <div style="position:absolute;left:1080px;top:60px;width:620px;height:900px;background:linear-gradient(135deg, rgba(220,232,236,.55), rgba(255,255,255,.2));border:8px solid #5A4A30;box-shadow:14px 16px 0 ${INK}"></div>
    ${place(p, 'afcon-trophy57', k7 + 0.5, k8 + 0.4, { x: 1100, y: 150, w: 580, h: 520, rot: 1.5, bw: true, pos: '72% 62%', zoom: 1.0, z: 40, caption: 'THE ORIGINAL TROPHY · EGYPT’S CAPTAIN, 1957' })}
    ${pop(p, tag('KEPT BY GHANA SINCE 1978', { size: 26 }), b('never left ghana') + 0.2, { x: 1150, y: 860, rot: -2, snd: null })}
    ${card(p, H(p, 'The original trophy *never left Ghana* after 1978.', b('the original africa') - 0.05, 54), b('the original africa') - 0.15, { x: 90, y: 420, w: 900 })}`, { enter: 'push' });
  fx9(p, 'trophy.wav', b('the original africa') + 0.2, -16);
  // 8 — the rule: three wins, kept forever; 1963 · 1965 · 1978 (Uganda, Accra, March)
  const tw = b('three times kept');
  p.scene(k8, k9, `${card(p, `${mono('UNDER THE RULES OF THE DAY')}${H(p, 'The first country to win it *three times* kept it for ever.', k8 + 0.1, 54)}`, k8, { x: 90, y: 84, w: 1100 })}
    ${starRow(p, [tw - 0.4, tw, tw + 0.4], { x: 200, y: 440, size: 190, gap: 70, labels: ['1963', '1965', '1978'] })}
    ${fchip(p, 'uganda', 'beat Uganda in Accra, that March', b('when we beat') + 0.1, { x: 200, y: 800, kind: 'chip gold' })}
    ${place(p, 'ghana78-3', b('when we beat') - 0.1, k9 + 0.4, { x: 1000, y: 240, w: 820, h: 540, rot: -1.5, bw: true, caption: 'GHANA’S CHAMPIONS, ACCRA · 1978' })}
    ${place(p, 'ghana78-ach', b('the original trophy became', 'became ours') - 0.4, k9 + 0.4, { x: 1180, y: 150, w: 660, h: 360, rot: 2.5, bw: true, z: 38, pos: '50% 0%', caption: 'GEN. ACHEAMPONG AND CAPTAIN AWULEY QUAYE · 1978' })}
    ${p.stamp('OURS', b('became ours') + 0.2, { x: 1250, y: 800, rot: -8, size: 90 }).replace('class="stamp" style="', 'class="stamp" style="z-index:95;')}`, { enter: 'wipeL' });
  fx9(p, 'crowd-roar.wav', b('became ours'), -22);
  // 9 — a different trophy ever since; we own the first outright; not won the newer ones in 44 years
  p.scene(k9, s.dur, `${card(p, H(p, 'Played for *a different trophy* ever since.', k9 + 0.1, 54), k9, { x: 90, y: 84, w: 1000 })}
    ${place(p, 'ghana78-2', b('we own the') - 0.4, s.dur + 0.4, { x: 140, y: 210, w: 620, h: 500, rot: -2, bw: true, pos: '50% 35%', caption: 'GHANA WITH THE ORIGINAL CUP · 1978' })}
    ${p.chip('we own the first cup of African football outright', b('we own the'), { kind: 'chip gold', x: 160, y: 800 })}
    ${pop(p, tag('SO, WHERE IS THE TROPHY?', { bg: RED, col: CREAM, size: 40 }), b('african football outright') + 0.9, { x: 180, y: 910, rot: -1.5, snd: S5('hit.wav'), db: -14 })}
    ${countCard(p, b('newer ones') - 0.1, 44, { x: 1160, y: 380, w: 620, label: 'THE NEWER ONES · NOT WON IN', suffix: ' yrs', size: 140, color: 'var(--red)' })}`, { enter: 'push' });
  bed(p, 'reflect', 0.2, k4 - 0.2, -28); bed(p, 'drums', k4, k7 - 0.2, -28); bed(p, 'wait', k7, s.dur + 0.3, -28);
  return p;
}

// ===============================================================================================================
// THE TEAM ASIDE — Kwame (The Combative). Hands and objects only, never faces.
export function team() {
  const [p, c, s] = make('team');
  const b = (...q) => cs(c, ...q);
  const k1 = b('kwame the combative') - 0.1, k2 = b('on monday baaba') - 0.1, k3 = b('kwame read every') - 0.1, k4 = b('he cut out') - 0.1, k5 = b('then he did') - 0.1, k6 = b('amo told him') - 0.1, k7 = b('kwame says he') - 0.1, k8 = b('i will tell you') - 0.1;
  // 0 — back at the Nest (full frame)
  const N = livingNest(p, 0, k1, { grade: 'evening', truck: 28, seed: 97, start: { scale: 1.2, x: 80, y: 40 } });
  N.aim([900, 520], 1.1, 0.3);
  p.scene(0, k1, `<div style="position:absolute;inset:0;overflow:hidden;z-index:0">${N.html}</div>
    ${card(p, `${mono('BACK AT THE NEST')}${H(p, 'The whiteboard is *Kwame’s.*', 0.2, 64)}`, 0.1, { x: 110, y: 780, w: 900 })}`, { enter: 'cut', drift: 0 });
  // 1 — the bet: a week of lunch, Ghana to top the group; he wrote the table up himself
  const rows = [['CIV', 10, k1 + 0.3, 'civ'], ['GAM', 7, k1 + 0.5, 'gambia'], ['GHA', 6, k1 + 0.7, 'ghana'], ['SOM', 0, k1 + 0.9, 'somalia']];
  p.scene(k1, k2, `${K.whiteboard(p, { x: 90, y: 84, w: 860, rows })}
    ${pop(p, tag('KWAME · THE COMBATIVE', { bg: INK, col: CREAM }), k1 + 0.1, { x: 1060, y: 90, rot: -2, snd: null })}
    ${pop(p, K.lunch(260), b('a week of lunch') - 0.05, { x: 1080, y: 230, rot: 4, snd: S8('set-down.wav'), db: -12 })}
    ${p.chip('bet Aba a week of lunch', b('has bet aba'), { kind: 'chip light', x: 1380, y: 260 })}
    ${p.chip('not just qualify — top the group', b('would not just'), { kind: 'chip gold', x: 1060, y: 470 })}
    ${pop(p, K.handPt(360, { marker: true, flip: true, skin: '#5A3820' }), b('he wrote the'), { x: 1120, y: 600, rot: -6, snd: S5('squeak.wav'), db: -14 })}
    ${p.chip('so he could stare at it every morning', b('stare at it'), { kind: 'chip light', x: 1060, y: 860 })}`, { enter: 'wipeU' });
  // 2 — Baaba's printout: the record
  const lines = [['NO KNOCKOUT WIN SINCE 2017', b('no cup of nations knockout', 'knockout win')], ['TWO GROUP EXITS', b('two group exits')], ['ONE MISSED TOURNAMENT', b('one missed')], ['A LEAD THROWN AWAY AT HOME', b('a lead thrown')]];
  p.scene(k2, k3, `${pop(p, `<div style="width:900px;background:#FFFFFF;border:4px solid ${INK};box-shadow:14px 16px 0 ${INK};padding:34px 44px"><div class="mono" style="font-size:22px;letter-spacing:.2em;color:${RED};font-weight:700">PRINTED MONDAY · THE RECORD</div>
      ${lines.map(([t, at]) => `<div class="mono" style="font-size:36px;font-weight:700;letter-spacing:.06em;border-bottom:2px solid #D8CDB2;padding:16px 0;min-height:44px">${p.typed('· ' + t, at, { cps: 30, sfx: true })}</div>`).join('')}</div>`, k2 + 0.1, { x: 90, y: 120, rot: -1.5, snd: S5('crinkle.wav'), db: -12 })}
    ${pop(p, K.handPt(380, { skin: '#7A4A2C' }), k2 + 0.2, { x: 1180, y: 300, rot: 4, snd: null })}
    ${p.chip('Baaba printed him the record', k2 + 0.4, { kind: 'chip light', x: 1140, y: 160 })}`, { enter: 'push' });
  fx(p, S8('set-down.wav'), k2 + 0.3, -16);
  // 3 — he read every line; for once he did not shout
  p.scene(k3, k4, `${card(p, `${H(p, 'Kwame read every line.', k3 + 0.1, 70)}${H(p, '*For once, he did not shout.*', b('for once') - 0.05, 70)}`, k3, { x: 260, y: 300, w: 1400, pad: '40px 50px' })}`, { enter: 'wipeL' });
  // 4 — he cut out the four stars himself and left space for a fifth
  const ct = b('he cut out');
  p.scene(k4, k5, `${starRow(p, [ct + 0.5, ct + 1.0, ct + 1.5, b('one for each') + 0.2], { x: 200, y: 360, size: 220, gap: 40, labels: ['1963', '1965', '1978', '1982'], fifth: b('left space') + 0.1 })}
    ${p.chip('one for each title', b('one for each'), { kind: 'chip gold', x: 200, y: 140 })}
    ${p.chip('and space for a fifth', b('left space') + 0.3, { kind: 'chip red', x: 1100, y: 140 })}`, { enter: 'push' });
  fx9(p, 'scissors.wav', ct + 0.2, -12); fx9(p, 'scissors.wav', ct + 0.8, -12); fx9(p, 'scissors.wav', ct + 1.4, -12);
  // 5 — he asked Amo to listen with him: the radio commentary of the Gambia defeat, all ninety minutes
  const clk = p.id_('ck'), nm = b('all ninety');
  p.tl.push(`tl.fromTo("#${clk}", {rotation:0}, {rotation:360, transformOrigin:"50% 100%", duration:${r3(Math.max(2, k6 - nm))}, ease:"none"}, ${r3(nm)});`);
  p.scene(k5, k6, `${card(p, H(p, 'Something none of us expected from *the loudest man in the room*', k5 + 0.1, 48), k5, { x: 90, y: 84, w: 1100 })}
    ${pop(p, K.radio(460), b('the radio commentary') - 0.1, { x: 700, y: 400, rot: -2, snd: S8('set-down.wav'), db: -10 })}
    ${pop(p, K.handPt(320, { skin: '#5A3820' }), b('he asked amo') + 0.1, { x: 330, y: 560, rot: -4, snd: null })}
    ${pop(p, K.handPt(320, { flip: true, skin: '#8A5A3A' }), b('the discerning') + 0.1, { x: 1200, y: 560, rot: 4, snd: null })}
    ${pop(p, tag('AMO · THE DISCERNING', { bg: INK, col: CREAM }), b('the discerning'), { x: 1250, y: 440, rot: 2, snd: null })}
    ${pop(p, `<div style="position:relative;width:220px;height:220px"><svg viewBox="0 0 220 220" width="220" style="display:block;overflow:visible"><circle cx="110" cy="110" r="100" fill="${CREAM}" stroke="${INK}" stroke-width="8"/>${Array.from({ length: 12 }, (_, i) => `<path d="M110 18 V34" stroke="${INK}" stroke-width="5" transform="rotate(${i * 30} 110 110)"/>`).join('')}</svg><div id="${clk}" style="position:absolute;left:106.5px;top:30px;width:7px;height:80px;background:${RED};border-radius:4px;transform-origin:50% 100%"></div><div style="position:absolute;left:101px;top:101px;width:18px;height:18px;border-radius:50%;background:${INK}"></div></div>`, nm - 0.2, { x: 1500, y: 90, snd: S5('tick.wav'), db: -14 })}
    ${p.chip('all ninety minutes', nm + 0.2, { kind: 'chip light', x: 1460, y: 330 })}
    ${p.chip('the moment the crowd stopped believing', b('the exact moment'), { kind: 'chip red', x: 120, y: 330 })}`, { enter: 'push' });
  fx9(p, 'radio-tune.wav', b('the radio commentary'), -18); fx9(p, 'radio-static.wav', b('the radio commentary') + 0.7, -21, Math.min(11.5, k6 + 0.3 - b('the radio commentary') - 0.7));
  // 6 — the sixty-first minute
  p.scene(k6, k7, `<div style="position:absolute;left:0;right:0;top:120px;text-align:center">${pop(p, `<div style="font-family:'Playfair Display',serif;font-weight:900;font-size:340px;line-height:1;color:${RED}">61′</div>`, b('the sixtyfirst', 'sixtyfirst') - 0.05, { x: 0, y: 0, snd: S5('hit.wav'), db: -10, preset: 'heavy' }).replace('position:absolute;left:0px;top:0px;', 'position:relative;display:inline-block;')}</div>
    ${p.chip('long before the final goal', b('long before'), { kind: 'chip light', x: 720, y: 640 })}`, { enter: 'cut' });
  fx9(p, 'crowd-groan.wav', b('the sixtyfirst', 'sixtyfirst') + 0.1, -18);
  // 7 — he has changed the bets: no longer "top the group" — "beat Côte d'Ivoire"; a crowd that believes until the 90th
  const nl = b('he no longer'), hs = b('he says we');
  const st = p.id_('st'); p.tl.push(`tl.fromTo("#${st}", {scaleX:0}, {scaleX:1, duration:0.4, ease:"power1.out"}, ${r3(nl + 0.4)});`); fx(p, S5('squeak.wav'), nl + 0.4, -12);
  const nw = p.id_('nw'); p.tl.push(`tl.fromTo("#${nw}", {clipPath:"inset(0 100% 0 0)"}, {clipPath:"inset(0 0% 0 0)", duration:0.8, ease:"power1.out"}, ${r3(hs + 0.3)});`); p.ev(hs + 0.3); fx(p, S5('squeak.wav'), hs + 0.3, -12);
  p.scene(k7, k8, `<div style="position:absolute;left:90px;top:90px;width:1100px;height:640px;background:#FBFBF7;border:12px solid #9AA0A6;outline:5px solid ${INK};box-shadow:16px 18px 0 ${INK};padding:50px 60px">
      <div class="mono" style="font-size:24px;letter-spacing:.2em;color:#7A8088">KWAME’S BET</div>
      <div style="position:relative;display:inline-block;margin-top:30px"><div class="hand" style="font-size:110px;color:#1C3F8F">GHANA TOP THE GROUP</div><div id="${st}" style="position:absolute;left:-10px;right:-10px;top:52%;height:12px;background:${RED};transform-origin:0 50%"></div></div>
      <div id="${nw}" class="hand" style="font-size:110px;color:${RED};margin-top:30px;clip-path:inset(0 100% 0 0)">BEAT CÔTE D’IVOIRE!</div></div>
    ${p.chip('he has changed the bets', b('changed the bets'), { kind: 'chip gold', x: 1300, y: 140 })}
    ${p.chip('a crowd that believes until the 90th minute', b('a crowd that'), { kind: 'chip red', x: 300, y: 860 })}
    ${pop(p, K.handPt(340, { marker: true, flip: true, skin: '#5A3820' }), hs + 0.2, { x: 1300, y: 460, rot: -6, snd: null })}`, { enter: 'push' });
  fx9(p, 'clap-chant.wav', b('a crowd that') + 0.3, -22);
  // 8 — more about Kwame in good time
  p.scene(k8, s.dur, `${starRow(p, [k8 + 0.05, k8 + 0.1, k8 + 0.15, k8 + 0.2], { x: 330, y: 360, size: 180, gap: 40, fifth: k8 + 0.3, snd: false })}
    ${p.chip('more about Kwame in good time', k8 + 0.2, { kind: 'chip gold', x: 330, y: 720 })}`, { enter: 'cut' });
  bed(p, 'reflect', 0.3, s.dur + 0.4, -28);
  return p;
}

// ===============================================================================================================
// THE EDITOR'S NOTE — learned to lose
export function editor() {
  const [p, c, s] = make('editor');
  const b = (...q) => cs(c, ...q);
  const k2 = b('teams can learn') - 0.1, k3 = b('the cure is not') - 0.1;
  const ul = p.id_('ul'); p.tl.push(`tl.fromTo("#${ul}", {scaleX:0}, {scaleX:1, duration:0.9, ease:"power1.inOut"}, ${r3(b('one idea stayed') + 0.2)});`); p.ev(b('one idea stayed') + 0.2);
  const door = p.id_('dr'); p.tl.push(`tl.fromTo("#${door}", {rotationY:0}, {rotationY:-62, duration:${SP.default}, ease:"sp-default"}, ${r3(b('even when the door', 'the door is') + 0.1)});`);
  p.scene(0, k2, `${pop(p, `<div style="width:820px;background:#F7F1E3;border:5px solid ${INK};box-shadow:12px 14px 0 ${INK};padding:30px 40px"><div class="mono" style="font-size:20px;letter-spacing:.2em;color:#7A6A50">PSYCHOLOGY · CHAPTER 7</div><div style="position:relative;display:inline-block;margin-top:14px"><div style="font-family:'Playfair Display',serif;font-weight:900;font-size:64px">Learned helplessness</div><div id="${ul}" style="position:absolute;left:0;right:0;bottom:-6px;height:5px;background:#5A5A5A;transform-origin:0 50%"></div></div>${[92, 86, 95, 70].map((w) => `<div style="height:14px;width:${w}%;background:#D8CDB2;margin:14px 0"></div>`).join('')}</div>`, 0.1, { x: 90, y: 80, rot: -1.5, snd: '/home/user/gcp/project/media/sfx/page-turn-2.mp3', db: -14 })}
    ${p.chip('fail again and again…', b('that fail again'), { kind: 'chip light', x: 120, y: 560 })}
    ${p.chip('…and learn to stop trying', b('learn to stop'), { kind: 'chip red', x: 120, y: 652 })}
    <div style="position:absolute;left:1220px;top:200px;width:380px;height:620px;background:#2A2018;border:7px solid ${INK};box-shadow:12px 14px 0 ${INK};perspective:1400px"><div style="position:absolute;inset:0;background:linear-gradient(180deg,#FFE9A8,#F3D27A)"></div><div id="${door}" style="position:absolute;inset:0;background:#8A5A2E;border:5px solid ${INK};transform-origin:0 50%"><div style="position:absolute;right:30px;top:300px;width:26px;height:26px;border-radius:50%;background:${GOLD};border:4px solid ${INK}"></div></div></div>
    ${p.chip('even when the door is opened', b('even when the'), { kind: 'chip gold', x: 1180, y: 880 })}`, { enter: 'cut', drift: 0.02 });
  fx(p, '/home/user/gcp/ed5/media/sfx/pencil.wav', b('one idea stayed') + 0.2, -16); fx(p, S5('key-lock.wav'), b('even when the door', 'the door is'), -14);
  p.scene(k2, k3, `${big(p, 'Teams can *learn it too.*', k2 + 0.05, { y: 360, w: 1300, size: 96 })}`, { enter: 'wipeU' });
  // the cure: a run of small wins, remembered on purpose (tally marks)
  const tl0 = b('a run of'), n = 9, tally = Array.from({ length: n }, (_, i) => { const id = p.id_('tm'), t = tl0 + 0.2 + i * 0.32;
    const g = Math.floor(i / 5), j = i % 5; p.tl.push(`tl.fromTo("#${id}", {scaleY:0, rotation:${j === 4 ? -24 : 0}}, {scaleY:1, rotation:${j === 4 ? -24 : 0}, duration:${SP.snappy}, ease:"sp-snappy"}, ${r3(t)});`); p.ev(t); fx(p, S5('pencil.wav'), t, -20);
    return j === 4 ? `<div id="${id}" style="position:absolute;left:${g * 230 - 10}px;top:60px;width:210px;height:12px;background:${GREEN};transform-origin:50% 50%"></div>` : `<div id="${id}" style="position:absolute;left:${g * 230 + j * 44}px;top:0;width:14px;height:150px;background:${GREEN};transform-origin:50% 100%"></div>`; }).join('');
  p.scene(k3, s.dur, `${card(p, `${H(p, 'The cure is not *a famous coach.*', k3 + 0.1, 60)}`, k3, { x: 90, y: 84, w: 1100 })}
    <div style="position:absolute;left:200px;top:460px;width:600px;height:200px">${tally}</div>
    ${p.chip('a run of small wins', tl0, { kind: 'chip gold', x: 900, y: 440 })}
    ${p.chip('remembered on purpose', b('remembered on'), { kind: 'chip light', x: 900, y: 532 })}
    ${card(p, H(p, 'Until winning feels *normal again.*', b('until winning') - 0.05, 64), b('until winning') - 0.15, { x: 200, y: 760, w: 1300 })}`, { enter: 'push' });
  bed(p, 'reflect', 0.2, s.dur + 0.3, -27);
  return p;
}

// ===============================================================================================================
// LETTERS PAGE — a challenge; the pinned comment
export function letters() {
  const [p, c, s] = make('letters');
  const b = (...q) => cs(c, ...q);
  const k2 = b('make your case') - 0.1;
  p.scene(0, k2, `${head(p, 'LETTERS PAGE · THIS WEEK: A CHALLENGE', 0.1, 'Four titles by 1982. *None since.*', b('four titles by') - 0.1, { size: 74, w: 1100, y: 90 })}
    <div style="position:absolute;left:150px;top:420px;display:flex;gap:18px">${p.chip('a missed tournament', b('a missed tournament'), { kind: 'chip light' }).replace('style="', 'style="position:relative;')}${p.chip('two qualifiers left', b('two qualifiers left'), { kind: 'chip red' }).replace('style="', 'style="position:relative;')}</div>
    ${card(p, `${mono('THE QUESTION')}${H(p, 'Coaches and players, or *the system behind them?*', b('is ghanas problem') - 0.1, 48)}`, b('is ghanas problem') - 0.2, { x: 150, y: 560, w: 1100 })}
    ${place(p, 'brixton-fans', b('a missed tournament') - 0.2, k2 + 0.3, { x: 1300, y: 90, w: 540, h: 330, rot: 2, caption: 'GHANA FANS, BRIXTON · JUNE 2026' })}
    ${pop(p, calCard('BEFORE', '24 MAR', 'ONE CHANGE?', { w: 340 }), b('what one change') - 0.1, { x: 1440, y: 560, rot: 4, snd: S5('thump.wav'), db: -10 })}`, { enter: 'cut' });
  const pc = p.id_('pc'); p.grow(pc, k2 + 0.3, { rot: -1, preset: 'default', from: 0.8 }); fx(p, SFX1 + '/pop-3.wav', k2 + 0.4, -14);
  const body = 'Challenge: four AFCON titles by 1982, none since, a missed tournament and two qualifiers left. Coaches and players, or the system? What one change would you make before 24 March 2027?';
  p.scene(k2, s.dur, `${card(p, H(p, 'Make your case *in the comments.*', k2 + 0.1, 60), k2, { x: 110, y: 100, w: 1000 })}
    <div id="${pc}" style="position:absolute;left:150px;top:360px;width:1100px;background:#FFFFFF;border-radius:18px;border:3px solid #E2DCCD;box-shadow:12px 14px 0 rgba(26,22,18,.25);padding:30px 36px">
      <div style="font-family:'GCP Round',sans-serif;font-size:22px;color:#606060">📌 Pinned by Gold Coast Palava</div>
      <div style="display:flex;gap:20px;margin-top:16px"><div style="width:64px;height:64px;border-radius:50%;background:var(--red);color:#FCF5E8;display:flex;align-items:center;justify-content:center;font-family:'Playfair Display',serif;font-weight:900;font-size:34px;flex:none">G</div>
        <div><div style="font-family:'GCP Round',sans-serif;font-weight:700;font-size:24px">@GoldCoastPalava</div><div style="font-family:'GCP Round',sans-serif;font-size:28px;line-height:1.35;margin-top:8px;color:#0F0F0F">${body}</div></div></div></div>
    ${st1(p, 'comments-pin', b('ill pin the', 'pin the strongest'), { x: 1340, y: 420, w: 400, life: 'bob', until: s.dur })}
    ${p.chip('I’ll pin the strongest argument', b('the strongest argument') + 0.1, { kind: 'chip red', x: 1260, y: 860 })}`, { enter: 'push' });
  return p;
}

// ===============================================================================================================
// THE DISPATCH — chips + route (ENDING 1), the four stars and the space for a fifth, then COMBO2 (the banner outro).
export function dispatch() {
  const [p, c, s] = make('dispatch');
  p.css.push(BANNER_CSS);
  const b = (...q) => cs(c, ...q);
  const vEnd = (({ local0, vo_in, vo_out }) => local0 + vo_out - vo_in)(s.pieces[s.pieces.length - 1]);
  const aEnd = b('and dispatched to') - 0.1;
  const sig = p.id_('sg');
  p.tl.push(`tl.fromTo("#${sig}", {strokeDasharray:900, strokeDashoffset:900}, {strokeDashoffset:0, duration:1.3, ease:"power2.inOut"}, ${r3(b('filed and signed') + 0.3)});`); p.ev(b('filed and signed') + 0.3);
  p.sound('pen-2.mp3', b('filed and signed') + 0.3, -10);
  p.scene(0, aEnd, `<div style="position:absolute;left:1280px;top:240px">${K.radio(280)}</div><div style="position:absolute;left:1600px;top:330px">${K.ball(170)}</div>
    ${card(p, `${mono('THE DISPATCH')}${H(p, 'The *ninth edition*, complete.', 0.25, 76)}`, 0.1, { x: 110, y: 110, w: 1000 })}
    <div style="position:absolute;left:110px;top:420px;display:flex;gap:16px">${p.chip('CHECKED', b('checked'), { kind: 'chip light' })}${p.chip('STAMPED', b('stamped'), { kind: 'chip light' })}${p.chip('≈ 50 MB', b('priced at'), { kind: 'chip gold' })}</div>
    ${card(p, `<div class="mono" style="font-size:40px;font-weight:700;line-height:1.5">${p.typed('THE NEST · 266 SANDPIPER LOOP', b('at the nest', 'filed and signed') + 0.6, { cps: 24 })}<br>${p.typed('ONIPA ENCLAVE', b('onipa enclave', 'enclave') - 0.6, { cps: 20, sfx: false })}</div>
      <svg style="display:block;margin-top:10px" width="460" height="120" viewBox="0 0 460 140"><path id="${sig}" d="M10 90 C 40 20, 70 20, 80 80 S 120 120, 140 60 S 180 10, 200 70 S 240 110, 270 50 C 290 20, 320 100, 350 70 S 420 40, 450 60" fill="none" stroke="#1A1612" stroke-width="5" stroke-linecap="round"/></svg>`, b('filed and signed') - 0.2, { x: 110, y: 560, w: 900 })}
    ${p.stamp('FILED', b('filed and signed') + 1.6, { x: 760, y: 820, rot: -10, size: 80 })}`, { enter: 'cut', drift: 0.02 });
  fx(p, S5('thump.wav'), b('stamped') + 0.1, -8); fx(p, S5('thump.wav'), b('filed and signed') + 1.7, -6);
  const stops = [['to accra', 'ACCRA'], ['to kumasi', 'KUMASI'], ['to bunkpurugu', 'BUNKPURUGU'], ['to half assini', 'HALF ASSINI'], ['and to the world', 'THE WORLD']];
  const rt = stops.map(([q, t], i) => p.chip(t, b(q), { kind: i === 4 ? 'chip gold' : 'chip', x: 150 + i * 340, y: 560 + (i % 2) * 120 })).join('');
  stops.forEach(([q]) => fx(p, SFX1 + '/pop-2.wav', b(q), -16));
  const path_ = p.id_('rt');
  p.tl.push(`tl.fromTo("#${path_}", {strokeDashoffset:1800}, {strokeDashoffset:0, duration:${r3(b('and to the world') - b('to accra') + 0.5)}, ease:"none"}, ${r3(b('to accra'))});`);
  const mv = b('menners vim');
  p.scene(aEnd, vEnd + 0.6, `<div class="hl" style="left:150px;top:180px;width:1600px">${p.kicker('…AND DISPATCHED TO', aEnd + 0.1)}<h1 style="font-size:110px">${p.words(p.id_('dp'), 'Menners, *vim dey.*', mv, { stagger: 0.08 })}</h1></div>
    <svg style="position:absolute;left:0;top:0" width="1920" height="1080"><defs><mask id="${path_}-m" maskUnits="userSpaceOnUse" x="0" y="0" width="1920" height="1080"><path id="${path_}" d="M230 600 L570 720 L910 600 L1250 720 L1590 600" fill="none" stroke="#fff" stroke-width="14" pathLength="1800" stroke-dasharray="1800" style="stroke-dashoffset:1800"/></mask></defs><path d="M230 600 L570 720 L910 600 L1250 720 L1590 600" fill="none" stroke="#A4241B" stroke-width="5" stroke-dasharray="14 10" mask="url(#${path_}-m)"/></svg>${rt}
    ${starRow(p, [aEnd + 0.3, aEnd + 0.4, aEnd + 0.5, aEnd + 0.6], { x: 1080, y: 860, size: 110, gap: 18, fifth: aEnd + 0.8, snd: false })}
    ${p.chip('Make we chat later', b('make we chat'), { kind: 'chip red', x: 150, y: 900 })}`);
  fx(p, S8('switch.wav'), b('make we chat') + 0.6, -16);
  const o0 = vEnd + 0.6;
  const bn = banner(p, 'ob', { t0: o0 + 0.2, speed: 1.15, until: s.dur - 3.0 });
  const sub = p.chip('SUBSCRIBE — so the next edition finds you', o0 + 3.2, { kind: 'chip red sub-sm' });
  const fold = s.dur - 3.0;
  p.tl.push(`tl.to("#ob-sym", ${JSON.stringify({ x: 494, y: -95, scale: 3.0, duration: SP.heavy, ease: 'sp-heavy', immediateRender: false })}, ${fold});`);
  p.tl.push(`tl.to("#ob > :not(#ob-sym)", {opacity:0, scale:0.6, duration:0.5, ease:"power2.in", immediateRender:false}, ${fold});`);
  p.ev(fold); p.ev(o0 + 7); p.ev(o0 + 10); p.sound('whoosh-2.mp3', fold, -12);
  p.scene(o0, s.dur, `${bn}<div style="position:absolute;left:0;right:0;top:690px;text-align:center">${sub}</div>`, { drift: 0.03, bg: 'plain' });
  p.mastEnd = o0;
  return p;
}
export const BUILDERS2 = { lead, wire, palava, thennow, team, editor, letters, dispatch };
