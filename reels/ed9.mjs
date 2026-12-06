// Social reel (9:16) — Edition 9, "The Last Time": voice + SFX only (no music, client rule).
// Hook (how did four-time champions end up needing to beat Côte d'Ivoire?) → montage → four stars → the slide (Comoros,
// Mozambique) → November 2024, first miss since 2004 → the thing pain me → Tripoli, 19 March 1982 → sudden death, 7–6 →
// still the last star → round one: pitch or system? → win both → the 24th of March is the season → the original trophy
// → we own it outright → this week's question → make your case → end card. Real photos (Commons, credited in the
// edition's description; producer-supplied archive photos) and the Ed9 kit (scoreboards, stars, flags, table).
import { loadReel, captions, endCard, bannerP, enrichSfx, counter, X0 } from './rlib.mjs';
import { card, mono, H, fx, SFX1, r3 } from '/home/user/gcp/ed5/build/ed5.mjs';
import { face, place } from '/home/user/gcp/ed9/build/real9.mjs';
import { starRow } from '/home/user/gcp/ed9/build/ed9.mjs';
import * as K from '/home/user/gcp/ed9/build/kit9.mjs';
import { note } from '/home/user/gcp/ed8/build/kit8.mjs';
import { SP } from '/home/user/gcp/build/lib.mjs';
const FONTS = '/home/user/gcp/ed5/build/node_modules/@fontsource';
const { pop, fx9, RED, GOLD, INK, CREAM, S5, S8, flagChip } = K;

export function build() {
  const { R, p, c: c0, at, win } = loadReel('/home/user/gcp/reels/ed9', 'FULL EDITION ON YOUTUBE');
  const c = (...qs) => { for (const q of qs) { try { return c0(q); } catch {} } throw new Error('no cue: ' + qs.join(' | ')); };
  p.css.push(`@font-face { font-family:'Special Elite'; src:url('${p.asset(FONTS + '/special-elite/files/special-elite-latin-400-normal.woff2')}') format('woff2'); }
.elite { font-family:'Special Elite', monospace; }`);
  const head = (kick, text, t, { y = 200, size = 64 } = {}) => card(p, `${mono(kick)}${H(p, text, t + 0.1, size)}`, t, { x: X0, y, w: 940 });
  const tag = (t, { bg = CREAM, col = INK, size = 30 } = {}) => `<div class="mono" style="background:${bg};color:${col};border:4px solid ${INK};padding:8px 18px;font-size:${size}px;font-weight:700;letter-spacing:.14em;box-shadow:6px 7px 0 ${INK};white-space:nowrap">${t}</div>`;
  const fchip = (key, text, t, { x, y, kind = 'chip' } = {}) => `<div style="position:absolute;left:${x}px;top:${y}px;display:flex;align-items:center;gap:14px">${pop(p, flagChip(p, key, 74), t - 0.05, { x: 0, y: 0, rot: 0, snd: null }).replace('position:absolute;', 'position:relative;')}${p.chip(text, t, { kind }).replace('style="', 'style="position:relative;')}</div>`;
  const half = (t, label, x) => pop(p, `<div style="width:440px;height:300px;background:${CREAM};border:6px solid ${INK};box-shadow:12px 14px 0 ${INK};display:flex;align-items:center;justify-content:center"><div style="font-family:'Playfair Display',serif;font-weight:900;font-size:${label.length > 10 ? 54 : 64}px;text-align:center">${label}</div></div>`, t, { x, y: 620, rot: x < 300 ? -2 : 2, snd: S5 + '/thump.wav', db: -12 });

  // HOOK — how did four-time champions end up needing to beat Côte d'Ivoire just to reach the next Cup of Nations?
  let [a, b] = win('hook');
  p.scene(0, b, `${head('FRONT PAGE · OUR LEAD', 'How did *four-time champions of Africa* end up here?', 0.05, { size: 66 })}
    ${starRow(p, [0.4, 0.65, 0.9, 1.15], { x: 100, y: 620, size: 190, gap: 40, labels: ['1963', '1965', '1978', '1982'] })}
    ${fchip('civ', 'must beat Côte d’Ivoire', c('to beat cte', 'beat ctedivoire', 'needing to beat'), { x: X0, y: 1060, kind: 'chip red' })}
    ${p.chip('just to reach the next Cup of Nations', c('just to reach'), { kind: 'chip light', x: X0, y: 1170 })}`, { enter: 'cut' });

  // THE MONTAGE
  [a, b] = win('brand');
  p.scene(a, b, bannerP(p, 'bnr', { t0: a + 0.1, until: b + 0.4, lockY: 800 }).html, { enter: 'iris', bg: 'paper' });

  // FOUR STARS — four titles in under twenty years
  [a, b] = win('stars');
  p.scene(a, b, `${head('LEAD STORY · THE STARS', 'Four titles in *under twenty years.*', a + 0.05, { size: 70 })}
    ${place(p, 'bs-trophies60s', a + 0.3, b + 0.4, { x: 90, y: 480, w: 900, h: 470, rot: -1.5, bw: true, caption: 'GHANA’S FOOTBALLERS WITH THEIR TROPHIES · 1960s' })}
    ${place(p, 'ghana82-1', c('for a long time') - 0.2, b + 0.4, { x: 220, y: 1000, w: 760, h: 300, rot: 2, bw: true, caption: 'THE BLACK STARS · 1982' })}
    ${p.chip('no country in Africa had more', c('no country in'), { kind: 'chip gold', x: X0, y: 1390 })}`, { enter: 'wipeU' });

  // THE SLIDE — Comoros 2022; Mozambique 2024, 2–0 up, 2–2 in stoppage time
  [a, b] = win('slide');
  const ci = c('in ctedivoire in january', 'divoire in january', 'in january 2024');
  p.scene(a, ci - 0.1, `${head('THEN THE SLIDE · 2022', 'Out in the group in Cameroon', a + 0.05, { size: 64 })}
    ${place(p, 'comoros-cmr22', c('in cameroon') + 0.2, ci + 0.3, { x: 90, y: 470, w: 900, h: 520, rot: -1.5, caption: 'COMOROS AT THE 2022 CUP OF NATIONS · v CAMEROON' })}
    ${fchip('comoros', 'lost to the Comoros', c('after losing to'), { x: X0, y: 1120, kind: 'chip red' })}
    ${face(p, 'ben-nabouhane', c('the comoros') + 0.2, { x: 640, y: 1030, w: 300, h: 300, name: 'Ben Nabouhane', role: 'SCORED v GHANA', flag: 'comoros', rot: 2.5 })}`, { enter: 'push' });
  p.scene(ci - 0.1, b, `${head('CÔTE D’IVOIRE · JANUARY 2024', 'Two up. *Then stoppage time.*', ci, { size: 64 })}
    ${K.scoreboard(p, ci + 0.2, { x: 70, y: 470, w: 940, home: 'GHA', hf: 'ghana', away: 'MOZ', af: 'mozambique', score: [2, 0], changes: [[c('conceded twice') + 0.1, 2, 1], [c('in stoppage time') + 0.1, 2, 2]], minutes: [[ci + 0.4, 'JAN 2024 · ABIDJAN'], [c('conceded twice') + 0.1, '90+'], [c('in stoppage time') + 0.1, '90+ · OUT']], label: 'CÔTE D’IVOIRE 2024 · GROUP', rot: 1.2 })}
    ${face(p, 'ofori', c('in stoppage time') - 0.1, { x: 90, y: 900, w: 380, h: 380, name: 'Richard Ofori', role: 'GHANA GOALKEEPER', flag: 'ghana', rot: -2 })}
    ${pop(p, `<div style="width:450px;background:${RED};color:${CREAM};border:4px solid ${INK};box-shadow:8px 9px 0 ${INK};padding:14px 22px;font-family:'Playfair Display',serif;font-weight:900;font-size:40px;line-height:1.15">The corner he conceded led to the equaliser</div>`, c('in stoppage time') + 0.6, { x: 540, y: 960, rot: 1.5, snd: S5 + '/snip.wav', db: -14 })}
    ${p.stamp('OUT AGAIN', c('to go out again') + 0.1, { x: 560, y: 1230, rot: -5, size: 64 })}`, { enter: 'cut' });
  fx9(p, 'crowd-groan.wav', c('in stoppage time') + 0.4, -16);

  // NOVEMBER 2024 — Angola, Sudan, Niger; 0 wins, 3 draws, 3 defeats; bottom; first miss since 2004
  [a, b] = win('nov24');
  p.scene(a, b, `${head('NOVEMBER 2024 · QUALIFYING', 'Six games. *Not one win.*', a + 0.05, { size: 66 })}
    ${fchip('angola', 'ANGOLA', c('with angola') + 0.1, { x: X0, y: 480 })}${fchip('sudan', 'SUDAN', c('sudan and niger', 'sudan') + 0.05, { x: 400, y: 480 })}${fchip('niger', 'NIGER', c('and niger') + 0.1, { x: 720, y: 480 })}
    ${counter(p, 0, c('without a single'), { x: X0, y: 640, size: 150, label: 'WINS', dur: 0.4 })}
    ${counter(p, 3, c('three draws'), { x: 400, y: 640, size: 150, label: 'DRAWS', dur: 0.6 })}
    ${counter(p, 3, c('and three defeats'), { x: 720, y: 640, size: 150, color: 'var(--red)', label: 'DEFEATS', dur: 0.6 })}
    ${pop(p, tag('GHANA · BOTTOM OF THE GROUP', { bg: INK, col: CREAM, size: 34 }), c('ghana finished bottom'), { x: X0, y: 1000, rot: -1.5, snd: S5 + '/hit.wav', db: -12 })}
    ${pop(p, `<div class="mono" style="width:900px;background:${INK};color:${CREAM};border:4px solid ${INK};padding:14px 22px;font-size:34px;font-weight:700;letter-spacing:.14em;line-height:1.35;box-shadow:6px 7px 0 ${INK}">MISSED THE CUP OF NATIONS · FIRST TIME SINCE 2004</div>`, c('missed the cup'), { x: X0, y: 1140, rot: 1, snd: S5 + '/hit.wav', db: -12 })}`, { enter: 'wipeU' });

  // THE THING PAIN ME — the team that once owned Africa watched Morocco on television
  [a, b] = win('pain');
  const tvAt = c('watched the last');
  p.scene(a, b, `${note(p, a + 0.05, 'Chale, the thing pain me <span style="color:#A4241B">oo.</span>', { x: 200, y: 220, w: 680, size: 78, rot: -3 })}
    ${pop(p, K.tv(700, `<img src="${p.asset(K.FLAGF('morocco'))}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.9"><div class="mono" style="position:absolute;left:16px;bottom:14px;background:${CREAM};border:3px solid ${INK};padding:4px 12px;font-size:24px;font-weight:700;letter-spacing:.14em">CUP OF NATIONS · MOROCCO</div>`), tvAt - 0.1, { x: 190, y: 640, rot: 2, snd: S8 + '/switch.wav', db: -12 })}
    ${p.chip('the team that once owned Africa', c('the team that once'), { kind: 'chip gold', x: X0, y: 1220 })}
    ${p.chip('watched it on television', tvAt + 0.3, { kind: 'chip red', x: X0, y: 1320 })}`, { enter: 'wipeL' });
  fx9(p, 'crowd-bed.wav', tvAt, -30, 4);

  // THE LAST TIME — Friday, 19 March 1982, the 11 June Stadium, Tripoli; 50,000 came to watch the hosts win
  [a, b] = win('tripoli');
  p.scene(a, b, `${card(p, `${mono('THE WIRE · THE LAST TIME')}<div class="elite" style="font-size:54px;line-height:1.2">${p.typed('Friday, 19 March 1982', a + 0.2, { cps: 22, cls: 'elite' })}</div><div class="elite" style="font-size:54px;line-height:1.2">${p.typed('Tripoli, Libya', a + 1.3, { cps: 22, cls: 'elite' })}</div>`, a + 0.05, { x: X0, y: 200, w: 940 })}
    ${place(p, 'tripoli-stadium', c('at the june', 'june eleventh') - 0.1, b + 0.4, { x: 90, y: 520, w: 900, h: 520, rot: 1.5, bw: true, caption: 'THE 11 JUNE STADIUM, TRIPOLI' })}
    ${counter(p, 50, c('fifty thousand'), { x: X0, y: 1150, size: 130, suffix: ',000', label: 'CAME TO WATCH THE HOSTS WIN', dur: 1.0 })}`, { enter: 'cut' });
  fx9(p, 'crowd-bed.wav', c('fifty thousand'), -24, 4);

  // SUDDEN DEATH — 7–6, the fourth star, in Gaddafi's own capital
  [a, b] = win('sudden');
  p.scene(a, b, `${K.scoreboard(p, a + 0.05, { x: 70, y: 200, w: 940, home: 'GHA', hf: 'ghana', away: 'LBY', af: 'libya82', score: [1, 1], changes: [[c('seven to six') + 0.1, 7, 6]], minutes: [[a + 0.2, 'AFTER EXTRA TIME'], [c('sudden death') + 0.1, 'SUDDEN DEATH'], [c('seven to six') + 0.1, 'GHANA WIN ON PENALTIES']], label: '11 JUNE STADIUM · TRIPOLI · 19 MARCH 1982', rot: -1 })}
    ${place(p, 'ghana82-2', c('the fourth star') - 0.1, b + 0.4, { x: 90, y: 680, w: 900, h: 520, rot: -1.5, bw: true, caption: 'CHAMPIONS OF AFRICA · 1982' })}
    ${pop(p, tag('THE FOURTH STAR', { bg: GOLD, size: 40 }), c('the fourth star') + 0.2, { x: 300, y: 1310, rot: 2, snd: S5 + '/snip.wav', db: -10 })}`, { enter: 'push' });
  fx9(p, 'heartbeat.wav', a + 0.3, -14); fx9(p, 'kick.wav', c('and ghana won') + 0.1, -10); fx9(p, 'net.wav', c('and ghana won') + 0.3, -12); fx9(p, 'crowd-roar.wav', c('seven to six') + 0.2, -16);

  // STILL THE LAST STAR — 44 years later
  [a, b] = win('laststar');
  p.scene(a, b, `${card(p, H(p, 'Forty-four years later, it is still *the last star we have.*', a + 0.1, 76), a, { x: X0, y: 240, w: 940, pad: '40px 46px' })}
    ${starRow(p, [a + 0.3, a + 0.45, a + 0.6, a + 0.75], { x: 100, y: 760, size: 190, gap: 40, labels: ['1963', '1965', '1978', '1982'] })}
    ${pop(p, tag('44 YEARS', { bg: RED, col: CREAM, size: 44 }), c('fortyfour years', 'years later') + 0.3, { x: 360, y: 1150, rot: -2, snd: S5 + '/hit.wav', db: -14 })}`, { enter: 'cut' });

  // ROUND ONE — the people on the pitch, or the system behind them?
  [a, b] = win('round1');
  p.scene(a, b, `${head('THE PALAVA DESK · ROUND ONE', 'The pitch, or *the system behind it?*', a + 0.05, { size: 66 })}
    ${half(c('the people on'), 'THE PITCH', 70)}${half(c('or the system'), 'THE SYSTEM', 560)}
    ${p.chip('made loudly in this country every week', c('or the system') + 0.6, { kind: 'chip light', x: X0, y: 1100 })}`, { enter: 'wipeL' });

  // WIN BOTH — twelve points, qualification in our hands
  [a, b] = win('winboth');
  const GT = K.groupTable(p, a + 0.1, [['Côte d’Ivoire', 'civ', 10], ['The Gambia', 'gambia', 7], ['Ghana', 'ghana', 6, true], ['Somalia', 'somalia', 0]], { x: 70, y: 480, w: 860, deltas: [[2, c('ghana reaches') + 0.3, 12, '+6']] });
  p.scene(a, b, `${head('THE HONEST MATHS', 'Win both: *twelve points.*', a + 0.05, { y: 200, size: 60 })}
    ${GT}
    ${p.chip('qualification is in our hands', c('in our hands', 'qualification is'), { kind: 'chip gold', x: X0, y: 1200 })}`, { enter: 'push' });

  // THE SEASON — 24 March
  [a, b] = win('season');
  p.scene(a, b, `${card(p, `${mono('GHANA v CÔTE D’IVOIRE · ACCRA')}<div style="font-family:'Playfair Display',serif;font-weight:900;font-size:150px;line-height:1.05;color:${RED}">24 March</div>`, a + 0.05, { x: X0, y: 240, w: 940 })}
    <div style="position:absolute;left:160px;top:640px;display:flex;gap:60px;align-items:center">${pop(p, flagChip(p, 'ghana', 300), a + 0.4, { x: 0, y: 0, rot: -3, snd: S5 + '/thump.wav', db: -14 }).replace('position:absolute;', 'position:relative;')}<div style="font-family:'Playfair Display',serif;font-weight:900;font-size:80px">v</div>${pop(p, flagChip(p, 'civ', 300), a + 0.7, { x: 0, y: 0, rot: 3, snd: S5 + '/thump.wav', db: -14 }).replace('position:absolute;', 'position:relative;')}</div>
    ${card(p, H(p, 'Not just a big game. *It is the season.*', c('not just a') - 0.05, 66), c('not just a') - 0.15, { x: X0, y: 1000, w: 940 })}`, { enter: 'wipeU' });

  // THE ORIGINAL TROPHY — never left Ghana after 1978
  [a, b] = win('trophy');
  p.scene(a, b, `${head('THE CORNER OF PAGE ONE', 'The original trophy *never left Ghana.*', a + 0.05, { size: 64 })}
    ${place(p, 'afcon-trophy57', a + 0.4, b + 0.4, { x: 90, y: 470, w: 900, h: 680, rot: 1.5, bw: true, pos: '72% 62%', zoom: 1.0, caption: 'THE ORIGINAL CUP OF NATIONS TROPHY · 1957' })}`, { enter: 'cut' });
  fx9(p, 'trophy.wav', a + 0.6, -16);

  // WE OWN IT — outright; not won the newer ones in 44 years; so where is it?
  [a, b] = win('own');
  p.scene(a, b, `${place(p, 'ghana78-ach', a + 0.05, b + 0.4, { x: 90, y: 200, w: 900, h: 520, rot: -1.5, bw: true, pos: '50% 0%', caption: 'GEN. ACHEAMPONG AND CAPTAIN AWULEY QUAYE · 1978' })}
    ${card(p, H(p, 'We own the first cup of African football *outright.*', a + 0.2, 60), a + 0.1, { x: X0, y: 850, w: 940 })}
    ${pop(p, tag('SO, WHERE IS THE TROPHY?', { bg: RED, col: CREAM, size: 40 }), c('and we have not') + 0.3, { x: X0, y: 1230, rot: -1.5, snd: S5 + '/hit.wav', db: -14 })}`, { enter: 'wipeL' });

  // THIS WEEK'S QUESTION
  [a, b] = win('question');
  p.scene(a, b, `${head('LETTERS PAGE · THIS WEEK’S QUESTION', 'Is Ghana’s problem *the coaches and players,* or the system?', a + 0.05, { size: 58 })}
    ${half(c('the coaches and'), 'THE PLAYERS', 70)}${half(c('or the system'), 'THE SYSTEM', 560)}
    ${card(p, H(p, 'What *one change* would you make before 24 March?', c('what one change') - 0.05, 52), c('what one change') - 0.15, { x: X0, y: 1060, w: 940 })}`, { enter: 'push' });

  // MAKE YOUR CASE
  [a, b] = win('comments');
  p.scene(a, b, `${card(p, H(p, 'Make your case *in the comments.*', a + 0.1, 84), a, { x: X0, y: 420, w: 940, pad: '44px 50px' })}
    ${pop(p, tag('THE STRONGEST ARGUMENT GETS PINNED', { bg: GOLD, size: 30 }), c('pin the') - 0.1, { x: X0, y: 840, rot: -1.5, snd: S5 + '/snip.wav', db: -12 })}
    ${place(p, 'brixton-fans', a + 0.3, b + 0.4, { x: 90, y: 960, w: 900, h: 400, rot: 1.5, caption: 'GHANA FANS, BRIXTON · JUNE 2026' })}`, { enter: 'wipeU' });

  endCard(p, at.endcard.T0 - 0.1, R.total, 'GOLD COAST PALAVA · EDITION 9', { html: 'Watch the full edition on YouTube<br><span style="color:var(--red)">— link in bio</span>' });
  captions(p, R);
  enrichSfx(p);
  p.html.push('<div class="bottomdeco"></div>');
  return { p, R };
}
