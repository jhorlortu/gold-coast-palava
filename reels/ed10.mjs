// Social reel (9:16) — Edition 10, "The Gold in the River" (Season One finale): voice + SFX only (no music, client rule).
// Hook (how did the gold that named this country become the poison in its rivers?) → montage → the brown glass →
// the shovel became the excavator: galamsey → ~60% of water bodies polluted → then v now → California, 1884 → the
// rivers were worth more → fifty thousand ounces / a glass of water → the alarm nobody answers → the last question
// → tell us in the comments → end card. Real photos (Commons, credited in the edition's description) and the Ed10 kit.
import { loadReel, captions, endCard, bannerP, enrichSfx, X0 } from './rlib.mjs';
import { card, mono, H, fx, r3 } from '/home/user/gcp/ed5/build/ed5.mjs';
import { face, place } from '/home/user/gcp/ed10/build/real10.mjs';
import * as K from '/home/user/gcp/ed10/build/kit10.mjs';
import { SP } from '/home/user/gcp/build/lib.mjs';
const FONTS = '/home/user/gcp/ed5/build/node_modules/@fontsource';
const { pop, fx10, RED, GOLD, INK, CREAM, S5, S8, flagChip, loop } = K;

export function build() {
  const { R, p, c: c0, at, win } = loadReel('/home/user/gcp/reels/ed10', 'FULL EDITION ON YOUTUBE');
  const c = (...qs) => { for (const q of qs) { try { return c0(q); } catch {} } throw new Error('no cue: ' + qs.join(' | ')); };
  p.css.push(`@font-face { font-family:'Special Elite'; src:url('${p.asset(FONTS + '/special-elite/files/special-elite-latin-400-normal.woff2')}') format('woff2'); }
.elite { font-family:'Special Elite', monospace; }`);
  const head = (kick, text, t, { y = 200, size = 64 } = {}) => card(p, `${mono(kick)}${H(p, text, t + 0.1, size)}`, t, { x: X0, y, w: 940 });
  const tag = (t, { bg = CREAM, col = INK, size = 30 } = {}) => K.tag(t, { bg, col, size });
  const flg = (k, t, x, y, w = 110, rot = -3) => pop(p, flagChip(p, k, w), t, { x, y, rot, snd: S8('switch.wav'), db: -20 });

  // HOOK — how did the gold that named this country become the poison in its rivers?
  let [a, b] = win('hook');
  p.scene(0, b, `${head('FRONT PAGE · OUR LEAD', 'How did the gold that named this country become *the poison in its rivers?*', 0.05, { size: 60 })}
    ${place(p, 'galamsey-gh', 0.6, b + 0.4, { x: 90, y: 640, w: 900, h: 640, rot: -1.5, caption: 'GALAMSEY · GHANA' })}`, { enter: 'cut' });
  fx10(p, 'mudflow.wav', 0.6, -26, 4.5);

  // THE MONTAGE
  [a, b] = win('brand');
  p.scene(a, b, bannerP(p, 'bnr', { t0: a + 0.1, until: b + 0.4, lockY: 800 }).html, { enter: 'iris', bg: 'paper' });

  // THE BROWN GLASS — the colour of strong cocoa, from a river in the Eastern Region
  [a, b] = win('glass');
  p.scene(a, b, `${head('THE NEST · ON THE TABLE TONIGHT', 'Two glasses. *One is the colour of strong cocoa.*', a + 0.05, { size: 60 })}
    ${pop(p, K.glass(180), a + 0.25, { x: 250, y: 540, rot: -2, snd: `${K.SFX10}/glass-down.wav`, db: -14 })}
    ${pop(p, K.glass(180, { brown: true }), c('the colour of', 'colour of strong'), { x: 610, y: 540, rot: 2, snd: `${K.SFX10}/glass-down.wav`, db: -12 })}
    ${place(p, 'pra', c('from a river', 'a river in') - 0.1, b + 0.4, { x: 90, y: 990, w: 900, h: 360, rot: 1.5, caption: 'A RIVER IN THE EASTERN REGION' })}`, { enter: 'wipeU' });
  fx10(p, 'pour.wav', c('the colour of', 'colour of strong') - 0.4, -18);

  // GALAMSEY — the shovel became the excavator, the pan became the floating dredge
  [a, b] = win('galamsey');
  const sv = c('the shovel became', 'the shovel'), pn = c('the pan became', 'the pan');
  p.scene(a, b, `${head('LEAD STORY · 1989 TO NOW', 'The trade *outran the licences.*', a + 0.05, { size: 66 })}
    ${pop(p, K.shovel(110), sv - 0.1, { x: 110, y: 520, rot: -8, snd: `${K.SFX10}/shovel.wav`, db: -14 })}
    ${pop(p, K.excavator(560), c('became the excavator', 'the excavator'), { x: 400, y: 500, rot: 0, snd: S5('thump.wav'), db: -10, preset: 'heavy' })}
    ${pop(p, K.pan(220), pn - 0.1, { x: 90, y: 1000, rot: 3, snd: `${K.SFX10}/grit.wav`, db: -14 })}
    ${pop(p, K.dredge(560), c('the floating dredge', 'floating dredge'), { x: 400, y: 900, rot: 0, snd: S8('generator.wav'), db: -14, preset: 'heavy' })}
    ${pop(p, `<div style="background:${RED};color:${CREAM};border:5px solid ${INK};box-shadow:12px 14px 0 ${INK};padding:10px 34px 18px;font-family:'Playfair Display',serif;font-style:italic;font-weight:900;font-size:110px;line-height:1">galamsey</div>`, c('now knows galamsey', 'galamsey'), { x: 220, y: 1250, rot: -2, snd: S5('hit.wav'), db: -10, preset: 'heavy' })}`, { enter: 'push' });
  fx10(p, 'engine.wav', c('became the excavator', 'the excavator'), -22, 4);

  // ABOUT SIXTY PER CENT — CSIR Water Research Institute, 2026
  [a, b] = win('sixty');
  const gid = p.id_('gn'), g0 = c('at about sixty', 'about sixty');
  p.tl.push(`tl.fromTo("#${gid}", {rotation:-90}, {rotation:${r3(-90 + 180 * 0.6)}, duration:${SP.heavy}, ease:"sp-heavy"}, ${r3(g0)});`); p.ev(g0);
  p.scene(a, b, `${head('CSIR WATER RESEARCH INSTITUTE · 2026', 'Ghana’s water bodies: *about 60% polluted.*', a + 0.05, { size: 60 })}
    ${place(p, 'bridge-river', a + 0.3, b + 0.4, { x: 90, y: 520, w: 900, h: 470, rot: -1, caption: 'A RIVER IN GHANA · 2026' })}
    ${flg('ghana', c('of ghanas water', 'ghanas water', 'water bodies') - 0.1, 840, 470, 120, 6)}
    ${pop(p, K.gauge(500, { id: gid }), c('put the share', 'the share of') - 0.1, { x: 90, y: 1080, rot: -1.5, snd: S5('thump.wav'), db: -12 })}
    ${pop(p, `<div style="font-family:'Playfair Display',serif;font-weight:900;font-size:150px;line-height:1;color:${RED}">~60%</div>`, g0 + 0.3, { x: 650, y: 1130, snd: S5('hit.wav'), db: -12, preset: 'heavy' })}
    ${pop(p, tag('ILLEGAL MINING', { bg: INK, col: CREAM, size: 30 }), c('a major cause', 'major cause') - 0.1, { x: 650, y: 1310, rot: 1.5, snd: S5('snip.wav'), db: -14 })}`, { enter: 'wipeL' });
  fx10(p, 'stream.wav', a + 0.3, -26, 4);

  // THEN v NOW — the gold left in ships and the rivers ran clear; now in pockets, and the rivers run brown
  [a, b] = win('thennow');
  const nw = c('now the gold', 'now');
  p.scene(a, b, `${head('THEN v NOW', 'The gold left. *The rivers paid.*', a + 0.05, { size: 66 })}
    ${pop(p, K.glass(170), a + 0.3, { x: 190, y: 500, rot: -2, snd: `${K.SFX10}/glass-down.wav`, db: -14 })}
    ${pop(p, tag('THEN · RAN CLEAR', { size: 28 }), c('ran clear') , { x: 90, y: 890, rot: -2, snd: S5('snip.wav'), db: -14 })}
    ${pop(p, K.glass(170, { brown: true }), nw, { x: 690, y: 500, rot: 2, snd: `${K.SFX10}/glass-down.wav`, db: -12 })}
    ${pop(p, tag('NOW · RUN BROWN', { bg: RED, col: CREAM, size: 28 }), c('run brown'), { x: 590, y: 890, rot: 2, snd: S5('snip.wav'), db: -14 })}
    ${place(p, 'galamsey-getto', c('in pockets', 'leaves in pockets') - 0.1, b + 0.4, { x: 90, y: 1010, w: 900, h: 360, rot: 1.2, caption: 'A SMALL-SCALE MINING SITE · GHANA' })}`, { enter: 'push' });
  fx10(p, 'steamer.wav', a + 0.2, -24, 3);

  // CALIFORNIA, 1884 — Judge Lorenzo Sawyer; no more debris in the rivers; hydraulic mining finished
  [a, b] = win('california');
  p.scene(a, b, `${card(p, `${mono('THE WORLD · A PRECEDENT')}<div class="elite" style="font-size:54px;line-height:1.2">${p.typed('Monday, 7 January 1884', a + 0.2, { cps: 22, cls: 'elite' })}</div><div class="elite" style="font-size:54px;line-height:1.2">${p.typed('San Francisco', a + 1.4, { cps: 22, cls: 'elite' })}</div>`, a + 0.05, { x: X0, y: 200, w: 940 })}
    ${face(p, 'sawyer', c('lorenzo sawyer') - 0.2, { x: 90, y: 560, w: 380, h: 440, name: 'Lorenzo Sawyer', role: 'FEDERAL JUDGE', flag: 'usa', rot: -2, pos: '50% 20%' })}
    ${place(p, 'hydraulic-nara', c('one of the biggest', 'biggest mining') - 0.1, b + 0.4, { x: 530, y: 600, w: 460, h: 420, rot: 2, bw: true, caption: 'HYDRAULIC MINING · CALIFORNIA' })}
    ${p.chip('no more debris in the rivers', c('dump its debris', 'its debris'), { kind: 'chip red', x: X0, y: 1170 })}
    ${p.chip('hydraulic mining: effectively finished', c('hydraulic mining in', 'and hydraulic mining'), { kind: 'chip gold', x: X0, y: 1280 })}`, { enter: 'wipeU' });
  fx10(p, 'gavel.wav', c('ruled in a', 'ruled') + 0.1, -10);

  // THE RIVERS WERE WORTH MORE — the balance tips
  [a, b] = win('worth');
  const bal = p.id_('bl'), tip = c('worth more', 'were worth') - 0.3;
  p.tl.push(`tl.fromTo("#${bal}", {rotation:-14}, {rotation:14, duration:${SP.heavy}, ease:"sp-heavy"}, ${r3(tip)});`); p.ev(tip);
  p.scene(a, b, `${head('A COURT CHOSE THE RIVER OVER THE GOLD', 'The gold *did not run out.*', a + 0.05, { size: 70 })}
    ${pop(p, K.balance(640, { id: bal, left: K.dust(120), right: K.glass(90) }), a + 0.3, { x: 220, y: 560, snd: `${K.SFX10}/scale.wav`, db: -14 })}
    ${p.chip('the rivers were worth more', c('the rivers were', 'rivers were'), { kind: 'chip red', x: X0, y: 1260 })}`, { enter: 'wipeL' });

  // THE SEASON — began with fifty thousand ounces, ends with a glass of water
  [a, b] = win('season');
  p.scene(a, b, `${head('THE CORNER OF PAGE ONE', 'Fifty thousand ounces. *A glass of water.*', a + 0.05, { size: 64 })}
    ${place(p, 'goldweight-121', a + 0.2, b + 0.4, { x: 90, y: 500, w: 900, h: 420, rot: -1.5, caption: 'AN AKAN GOLDWEIGHT' })}
    ${pop(p, K.fomena(480), c('fifty thousand ounces', 'fifty thousand') - 0.1, { x: 90, y: 1010, rot: -2, snd: S5('crinkle.wav'), db: -14 })}
    ${pop(p, K.glass(150, { brown: true }), c('glass of water', 'a glass') - 0.1, { x: 720, y: 1020, rot: 2, snd: `${K.SFX10}/glass-down.wav`, db: -12 })}`, { enter: 'push' });

  // THE ALARM NOBODY ANSWERS
  [a, b] = win('alarm');
  const k2 = c('our rivers have', 'our rivers');
  const dome = p.id_('dm'), lamp = p.id_('lp');
  loop(p, `#${dome}`, { rotation: -2.5 }, { rotation: 2.5 }, 0.045, a + 0.2, k2 + 0.4);
  loop(p, `#${lamp}`, { opacity: 1 }, { opacity: 0.2 }, 0.4, a + 0.2, k2 + 0.4);
  p.scene(a, k2 - 0.1, `${head('THE EDITOR’S NOTE', 'An alarm that everybody hears *and nobody answers*', a + 0.05, { size: 60 })}
    ${pop(p, K.bell(440, { id: dome, lamp }), a + 0.3, { x: 320, y: 560, snd: null })}
    ${p.chip('the first lesson of the trade', c('the first lesson', 'first lesson'), { kind: 'chip light', x: X0, y: 1030 })}
    ${p.chip('is not a security system', c('is not a', 'not a security'), { kind: 'chip red', x: X0, y: 1140 })}
    ${pop(p, tag('IT IS JUST NOISE.', { bg: INK, col: CREAM, size: 44 }), c('it is just', 'just noise') , { x: 230, y: 1270, rot: -2, snd: S5('hit.wav'), db: -12 })}`, { enter: 'cut' });
  fx10(p, 'alarm-bell.wav', a + 0.2, -24, k2 - a);
  p.scene(k2 - 0.1, b, `${place(p, 'bridge-river', k2, b + 0.4, { x: 90, y: 200, w: 900, h: 560, rot: -1.5, caption: 'A RIVER IN GHANA' })}
    ${card(p, H(p, 'Our rivers have been *ringing for years.*', k2 + 0.15, 62), k2 + 0.05, { x: X0, y: 870, w: 940 })}
    ${card(p, H(p, 'A nation is judged *by who gets up.*', c('a nation is', 'a nation') + 0.05, 62), c('a nation is', 'a nation') - 0.05, { x: X0, y: 1140, w: 940 })}`, { enter: 'push' });
  fx10(p, 'alarm-far.wav', k2, -28, b - k2);

  // THE LAST QUESTION
  [a, b] = win('question');
  const q0 = c('what connects', 'what connects the');
  p.scene(a, b, `${head('LETTERS PAGE · OUR LAST QUESTION THIS SEASON', 'We want you *to connect.*', a + 0.05, { size: 66 })}
    ${pop(p, K.calCard('BRITAIN DEMANDED', '1874', '50,000 OUNCES OF GOLD', { w: 400 }), a + 0.2, { x: 80, y: 470, rot: -2, snd: S5('thump.wav'), db: -12 })}
    ${flg('uk', a + 0.5, 360, 430, 100, 6)}
    ${pop(p, K.calCard('OUR RIVERS PAY', '2026', 'FOR GOLD AGAIN', { w: 400 }), c('and in 2026', 'in 2026'), { x: 580, y: 470, rot: 2, snd: S5('thump.wav'), db: -12 })}
    ${p.chip('What connects the two?', q0 - 0.05, { kind: 'chip red', x: X0, y: 850 })}
    ${card(p, `${mono('THE QUESTION')}${H(p, 'What would it take for Ghana at 70 to *choose the river over the gold?*', c('what would it', 'would it take') - 0.1, 54)}`, c('what would it', 'would it take') - 0.2, { x: X0, y: 980, w: 940 })}
    ${flg('ghana', c('ghana at seventy', 'ghana at') - 0.05, 860, 940, 100, 5)}`, { enter: 'wipeU' });

  // TELL US IN THE COMMENTS
  [a, b] = win('comments');
  p.scene(a, b, `${card(p, H(p, 'Tell us *in the comments.*', a + 0.1, 84), a, { x: X0, y: 420, w: 940, pad: '44px 50px' })}
    ${pop(p, tag('THE BEST ANSWER GETS PINNED', { bg: GOLD, size: 32 }), c('i will pin', 'best answer') - 0.1, { x: X0, y: 840, rot: -1.5, snd: S5('snip.wav'), db: -12 })}
    ${place(p, 'pra', a + 0.3, b + 0.4, { x: 90, y: 960, w: 900, h: 400, rot: 1.5, caption: 'THE RIVER PRA · 2024' })}`, { enter: 'wipeU' });

  endCard(p, at.endcard.T0 - 0.1, R.total, 'GOLD COAST PALAVA · EDITION 10', { html: 'Watch the full edition on YouTube<br><span style="color:var(--red)">— link in bio</span>' });
  captions(p, R);
  enrichSfx(p);
  p.html.push('<div class="bottomdeco"></div>');
  return { p, R };
}
