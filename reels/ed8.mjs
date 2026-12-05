// Social reel (9:16) — Edition 8, "The Dam That Made a Lake": voice + SFX only (no music, client rule).
// Hook (why did Ghana build the largest man-made lake on earth?) → montage → VALCO, the buyer → the gates close: 740
// villages, 80,000 people → the thing pain me → 33 days later, the coup → then v now → April: the dam shut down → an act of
// God → the drowned forest, the divers, Notre-Dame → Ghana's greatest forest is at the bottom of a lake → Chale, I go see
// you → end card. Real verified photos (Wikimedia Commons, credits in the edition's description) and drawn maps/props.
import { loadReel, captions, endCard, bannerP, enrichSfx, counter, X0 } from './rlib.mjs';
import { card, mono, H, fx, SFX1, r3 } from '/home/user/gcp/ed5/build/ed5.mjs';
import { face, place } from '/home/user/gcp/ed8/build/real8.mjs';
import * as K from '/home/user/gcp/ed8/build/kit8.mjs';
import { SP } from '/home/user/gcp/build/lib.mjs';
const FONTS = '/home/user/gcp/ed5/build/node_modules/@fontsource';
const S5 = '/home/user/gcp/ed5/media/sfx';
const { pop, fx8, note, RED, GOLD, INK, CREAM } = K;

export function build() {
  const { R, p, c: c0, at, win } = loadReel('/home/user/gcp/reels/ed8', 'FULL EDITION ON YOUTUBE');
  const c = (...qs) => { for (const q of qs) { try { return c0(q); } catch {} } throw new Error('no cue: ' + qs.join(' | ')); };
  p.css.push(`@font-face { font-family:'Special Elite'; src:url('${p.asset(FONTS + '/special-elite/files/special-elite-latin-400-normal.woff2')}') format('woff2'); }
.elite { font-family:'Special Elite', monospace; }`);
  const land = (html, fxp = 960, s = 1.7778) => `<div style="position:absolute;left:${r3(540 - fxp * s)}px;top:0;width:1920px;height:1080px;transform:scale(${s});transform-origin:0 0">${html}</div>`;
  const head = (kick, text, t, { y = 200, size = 64 } = {}) => card(p, `${mono(kick)}${H(p, text, t + 0.1, size)}`, t, { x: X0, y, w: 940 });
  const quote = (t, text, who, { y = 260, size = 80 } = {}) => card(p, `<div style="font-family:'Playfair Display',serif;font-weight:900;font-size:${size * 1.5}px;line-height:.6;color:var(--red)">“</div>${H(p, text, t + 0.1, size)}<div class="mono" style="font-size:24px;font-weight:700;letter-spacing:.16em;margin-top:14px">${who}</div>`, t, { x: X0, y, w: 940, pad: '36px 44px' });
  const stampBig = (text, t, { y = 700, size = 100, rot = -6 } = {}) => { const id = p.id_('st');
    p.tl.push(`tl.fromTo("#${id}", {y:-1600, rotation:${rot - 10}}, {y:0, rotation:${rot}, duration:${SP.heavy}, ease:"sp-heavy"}, ${r3(t)});`); p.ev(t);
    p.sound('stamp-2.mp3', t + 0.35, -6); fx(p, SFX1 + '/boom.wav', t + 0.3, -12);
    return `<div id="${id}" style="position:absolute;left:0;right:0;top:${y}px;text-align:center;z-index:60"><span style="display:inline-block;font-family:'Special Elite','IBM Plex Mono',monospace;font-size:${size}px;color:#B3221A;border:12px solid #B3221A;padding:6px 34px;background:rgba(252,245,232,.92);white-space:nowrap">${text}</span></div>`; };
  const numCard = (kick, html, t, { x, y, w = 440, size = 110, col = INK } = {}) => card(p, `${mono(kick)}<div class="bignum" style="font-size:${size}px;color:${col};margin-top:6px">${p.words(p.id_('nm'), html, t, { stagger: 0.05 })}</div>`, t - 0.1, { x, y, w });

  // HOOK — why did Ghana build the largest man-made lake on earth, and who was it really built for?
  let [a, b] = win('hook');
  const LM0 = K.lakeMap(p, { x: 100, y: 520, w: 880, h: 940, fillAt: 0.6, fillDur: 3.4 });
  p.scene(0, b, `${LM0.html}
    ${head('FRONT PAGE · OUR LEAD', 'Why did Ghana build the *largest man-made lake on earth?*', 0.05, { size: 62 })}
    ${p.chip('and who was it really built for?', c('and who was it'), { kind: 'chip red', x: X0, y: 1370 })}`, { enter: 'cut' });

  // THE MONTAGE
  [a, b] = win('brand');
  p.scene(a, b, bannerP(p, 'bnr', { t0: a + 0.1, until: b + 0.4, lockY: 800 }).html, { enter: 'iris', bg: 'paper' });

  // THE BUYER — VALCO, 90% Kaiser, half the dam's output for thirty years
  [a, b] = win('valco');
  p.scene(a, b, `${head('THE BUYER', 'The Volta Aluminium Company: *VALCO.*', a + 0.05, { size: 64 })}
    ${place(p, 'kaiser-stack', a + 0.4, b + 0.4, { x: 100, y: 530, w: 880, h: 500, rot: -1.5, bw: true, caption: 'A KAISER ALUMINUM PLANT, USA' })}
    ${p.chip('90% owned by Kaiser', c('ninety per cent', 'ninety'), { kind: 'chip red', x: X0, y: 1120 })}
    ${p.chip('½ of the dam’s output', c('about half of'), { kind: 'chip light', x: X0, y: 1210 })}
    ${pop(p, K.calPage(300, 'CONTRACT', '30', 'YEARS'), c('for thirty years') - 0.1, { x: 660, y: 1090, rot: 4, snd: S5 + '/thump.wav', db: -12, preset: 'heavy' })}`, { enter: 'wipeU' });
  fx8(p, 'coin.wav', c('about half of') + 0.1, -16);

  // THE GATES CLOSE — 3.6% of the country, 400 km, 740 villages, 80,000 people
  [a, b] = win('gates');
  const LM = K.lakeMap(p, { x: 60, y: 480, w: 600, h: 700, fillAt: a + 1.0, fillDur: 4.5 });
  p.scene(a, b, `${LM.html}
    ${head('1964 – 1965 · THE GATES CLOSE', 'As the gates closed, *the water rose.*', a + 0.05, { size: 62 })}
    ${numCard('OF THE COUNTRY', '3.6%', c('three point six'), { x: 640, y: 520, w: 380, size: 96 })}
    ${numCard('A LAKE · LONG', '400 km', c('four hundred kilometres', 'four hundred'), { x: 640, y: 760, w: 380, size: 96 })}
    ${counter(p, 740, c('seven hundred and forty', 'seven hundred'), { x: X0, y: 1210, size: 120, color: 'var(--red)', label: 'VILLAGES', dur: 1.0 })}
    ${counter(p, 80000, c('eighty thousand'), { x: 520, y: 1210, size: 120, label: 'PEOPLE MOVED', dur: 1.0 })}
    ${K.villages(p, 24, c('seven hundred and forty', 'seven hundred') + 0.2, { x: 700, y: 1000, cols: 8, cell: 30, goneAt: c('and the homes', 'the homes of') , goneDur: 2, seed: 7 })}`, { enter: 'push' });

  // THE THING PAIN ME — the last to get the lights
  [a, b] = win('pain');
  const far = p.id_('fl'); p.tl.push(`tl.fromTo("#${far}", {opacity:0}, {opacity:1, duration:0.12, ease:"none"}, ${r3(c('to get the lights', 'get the lights') + 0.2)});`); fx8(p, 'switch.wav', c('to get the lights', 'get the lights') + 0.15, -14);
  p.scene(a, b, `${note(p, a + 0.05, 'The thing pain me <span style="color:#A4241B">oo.</span>', { x: 240, y: 230, w: 600, size: 84, rot: -3 })}
    ${card(p, H(p, 'The people who gave up the most were among *the last to get the lights.*', c('the people who gave') - 0.1, 58), c('the people who gave') - 0.2, { x: X0, y: 640, w: 940 })}
    <div style="position:absolute;left:170px;top:1010px">${K.lantern(200)}</div>
    <div style="position:absolute;left:700px;top:1020px"><div id="${far}" style="position:absolute;left:-160px;top:-140px;width:480px;height:480px;border-radius:50%;background:radial-gradient(circle, rgba(255,227,138,.9), rgba(255,227,138,0) 62%);opacity:0"></div><div style="position:relative">${K.bulb(170)}</div></div>`, { enter: 'wipeL' });

  // 33 DAYS LATER — the coup; the man who opened the dam never ran the country it lit
  [a, b] = win('coup');
  p.scene(a, b, `${head('THE WIRE · 24 FEBRUARY 1966', '*Thirty-three days* later…', a + 0.05, { size: 66 })}
    ${face(p, 'nkrumah-wave62', a + 0.3, { x: 90, y: 470, w: 520, h: 600, name: 'Kwame Nkrumah', role: 'AT THE VOLTA DAM · 1962', rot: -2, bw: true, pos: '50% 20%' })}
    ${pop(p, K.calPage(300, 'THURSDAY', '24', 'FEBRUARY 1966', { red: true }), c('on the twentyfourth', 'twenty-fourth of february') - 0.1, { x: 680, y: 500, rot: 4, snd: S5 + '/thump.wav', db: -12, preset: 'heavy' })}
    ${p.chip('on his way to Hanoi', c('on his way'), { kind: 'chip light', x: 640, y: 860 })}
    ${p.stamp('COUP · ACCRA', c('the soldiers took'), { x: 620, y: 960, rot: -7, size: 40 })}
    ${card(p, H(p, 'The man who opened the dam *never ran the country it lit.*', c('and the man who') - 0.1, 52), c('and the man who') - 0.2, { x: X0, y: 1210, w: 940 })}`, { enter: 'push' });
  fx(p, S5 + '/hit.wav', c('the soldiers took'), -12);

  // THEN v NOW — the pride of a new nation; the single point everyone notices only when it fails
  [a, b] = win('thennow');
  p.scene(a, b, `${place(p, 'crest62', a + 0.15, b + 0.4, { x: 100, y: 200, w: 880, h: 430, rot: -1.5, bw: true, caption: 'THEN · AKOSOMBO, 1962' })}
    ${p.chip('the pride of a new nation', c('the pride of'), { kind: 'chip gold', x: X0, y: 700 })}
    ${place(p, 'akosombo-hotel', c('now it is', 'now'), b + 0.4, { x: 100, y: 800, w: 880, h: 430, rot: 1.5, caption: 'NOW · AKOSOMBO' })}
    ${p.chip('noticed only when it fails', c('only when it fails'), { kind: 'chip red', x: X0, y: 1300 })}`, { enter: 'wipeU' });

  // THE DAM SHUT DOWN — 23 April: 1,000 MW off the grid, lights out from Accra to Tamale
  [a, b] = win('dark');
  const GO = K.gridOut(p, a + 0.2, { x: 140, y: 470, w: 640, h: 760, offAt: c('and the lights went', 'the lights went') });
  p.scene(a, b, `${head('THURSDAY, 23 APRIL · THIS YEAR', 'The dam had been *completely shut down.*', a + 0.05, { size: 62 })}
    ${GO.html ?? GO}
    ${pop(p, K.pylon(170), a + 0.6, { x: 800, y: 560, rot: 3, snd: S5 + '/thump.wav', db: -16 })}
    ${counter(p, 1000, c('more than a thousand'), { x: X0, y: 1250, size: 120, suffix: ' MW', color: 'var(--red)', label: 'OFF THE NATIONAL GRID', dur: 1.0 })}
    ${p.chip('Accra → Tamale', c('from accra'), { kind: 'chip', x: 640, y: 1390 })}`, { enter: 'cut' });
  fx8(p, 'switch-big.wav', c('and the lights went', 'the lights went'), -10);

  // AN ACT OF GOD — under investigation
  [a, b] = win('god');
  p.scene(a, b, `${quote(a + 0.05, 'An act *of God.*', 'THE PRESIDENT · ON HIS VISIT', { y: 230, size: 96 })}
    ${place(p, 'plant', a + 0.4, b + 0.4, { x: 100, y: 640, w: 880, h: 520, rot: 1.5, caption: 'AKOSOMBO GENERATING STATION' })}
    ${stampBig('UNDER INVESTIGATION', c('the cause is still', 'under investigation'), { y: 1250, size: 70, rot: -4 })}`, { enter: 'wipeL' });

  // THE DROWNED FOREST — nobody cut it first; divers cut it underwater; the wood offered for Notre-Dame
  [a] = win('forest'); b = win('divers')[1];
  const flt = c('and float them', 'float them');
  p.scene(a, b, `<div style="position:absolute;left:0;top:0;width:1080px;height:1920px;overflow:hidden">${land(K.drowned(p, a, b + 0.4, { seed: 9, n: 14, diverAt: c('today divers', 'today') + 0.3, floatAt: flt }), 960)}</div>
    ${card(p, H(p, 'When the lake rose, *nobody cut the forest first.*', a + 0.1, 60), a, { x: X0, y: 200, w: 940 })}
    ${p.chip('Kete Krachi Timber Recovery', c('kete krachi'), { kind: 'chip gold', x: X0, y: 1180 })}
    ${place(p, 'notredame-fire', c('in 2019', 'offered the wood') - 0.1, b + 0.4, { x: 480, y: 440, w: 500, h: 330, rot: 2, caption: 'NOTRE-DAME, PARIS · 2019' })}
    ${p.chip('offered the wood for the roof', c('offered the wood', 'to rebuild'), { kind: 'chip red', x: X0, y: 1270 })}`, { enter: 'cut', bg: 'paper' });
  fx8(p, 'river.wav', a + 0.2, -22, 4);

  // GHANA'S GREATEST FOREST IS AT THE BOTTOM OF A LAKE
  [a, b] = win('bottom');
  p.scene(a, b, `<div style="position:absolute;left:0;top:0;width:1080px;height:1920px;overflow:hidden">${land(K.drowned(p, a, b + 0.4, { seed: 10, n: 12 }), 700)}</div>
    ${card(p, H(p, 'Ghana’s greatest forest is *at the bottom of a lake.*', a + 0.1, 76), a, { x: X0, y: 260, w: 940, pad: '40px 46px' })}`, { enter: 'cut', bg: 'paper' });
  fx(p, S5 + '/hit.wav', a + 0.1, -14);

  // CHALE, I GO SEE YOU
  [a, b] = win('bye');
  p.scene(a, b, `${note(p, a + 0.05, 'Chale, I go see you <span style="color:#A4241B">for the next one.</span>', { x: 150, y: 600, w: 780, size: 84, rot: -3 })}
    <div style="position:absolute;left:380px;top:1080px">${K.pot(320)}</div>`, { enter: 'wipeU' });

  endCard(p, at.endcard.T0 - 0.1, R.total, 'GOLD COAST PALAVA · EDITION 8', { html: 'Watch the full edition on YouTube<br><span style="color:var(--red)">— link in bio</span>' });
  captions(p, R);
  enrichSfx(p);
  p.html.push('<div class="bottomdeco"></div>');
  return { p, R };
}
