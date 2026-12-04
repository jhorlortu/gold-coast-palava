// Social reel (9:16) — Edition 7, "Ghana Must Go": voice + SFX only (no music, client rule), end card CTA only
// (the edition's voiceover has no spoken YouTube line; same as the Ed6 reel).
// Hook (how did a shopping bag end up carrying our name?) → montage → 17 January 1983: two weeks to leave → about half
// were Ghanaians → the bag takes its name → the border shut (Pidgin) → the wait → the country took them in → 1969: turn the
// map around → fourteen days → the Moon that same week → revenge? → the pattern → then v now → the bag's names worldwide.
// Real verified photos and flags; the 1983 scenes are greyscale reconstructions (backs and objects, never faces).
import { loadReel, captions, endCard, bannerP, enrichSfx, counter, X0 } from './rlib.mjs';
import { card, mono, H, fx, SFX1, r3 } from '/home/user/gcp/ed5/build/ed5.mjs';
import { film82 } from '/home/user/gcp/ed5/build/ed5c.mjs';
import { crowdStrip } from '/home/user/gcp/ed5/build/ed5d.mjs';
import { loop } from '/home/user/gcp/ed6/build/kit6.mjs';
import { face, flag } from '/home/user/gcp/ed7/build/real7.mjs';
import * as K from '/home/user/gcp/ed7/build/kit7.mjs';
import { SP } from '/home/user/gcp/build/lib.mjs';
const FONTS = '/home/user/gcp/ed5/build/node_modules/@fontsource';
const S5 = '/home/user/gcp/ed5/media/sfx';
const SFX7 = '/home/user/gcp/ed7/media/sfx';

export function build() {
  const { R, p, c: c0, at, win } = loadReel('/home/user/gcp/reels/ed7', 'FULL EDITION ON YOUTUBE');
  const c = (...qs) => { for (const q of qs) { try { return c0(q); } catch {} } throw new Error('no cue: ' + qs.join(' | ')); };
  p.css.push(`@font-face { font-family:'Special Elite'; src:url('${p.asset(FONTS + '/special-elite/files/special-elite-latin-400-normal.woff2')}') format('woff2'); }
.elite { font-family:'Special Elite', monospace; }`);
  const land = (html, fxp = 960, s = 1.7778) => `<div style="position:absolute;left:${r3(540 - fxp * s)}px;top:0;width:1920px;height:1080px;transform:scale(${s});transform-origin:0 0">${html}</div>`;
  const head = (kick, text, t, { y = 200, size = 64 } = {}) => card(p, `${mono(kick)}${H(p, text, t + 0.1, size)}`, t, { x: X0, y, w: 940 });
  const rel = (h) => h.replace('position:absolute;left:0px;top:0px;', 'position:relative;');
  const stampBig = (text, t, { y = 700, size = 110, rot = -6, fromY = -1600 } = {}) => { const id = p.id_('st');
    p.tl.push(`tl.fromTo("#${id}", {y:${fromY}, rotation:${rot - 10}}, {y:0, rotation:${rot}, duration:${SP.heavy}, ease:"sp-heavy"}, ${r3(t)});`); p.ev(t);
    p.sound('stamp-2.mp3', t + 0.35, -6); fx(p, SFX1 + '/boom.wav', t + 0.3, -12);
    return `<div id="${id}" style="position:absolute;left:0;right:0;top:${y}px;text-align:center;z-index:40"><span style="display:inline-block;font-family:'Special Elite','IBM Plex Mono',monospace;font-size:${size}px;color:#B3221A;border:12px solid #B3221A;padding:6px 34px;background:rgba(252,245,232,.9);white-space:nowrap">${text}</span></div>`; };
  const sand = `<div style="position:absolute;inset:0;background:linear-gradient(180deg,#F6E3B8 0%,#EAC98A 62%,#C9A36A 62%,#B08850 100%)"></div>`;

  // HOOK — how did a shopping bag end up carrying the name of our country?
  let [a, b] = win('hook');
  p.scene(0, b, `${sand}${K.pop(p, `<div style="filter:drop-shadow(24px 30px 26px rgba(60,35,10,.45))">${K.bagImg(p, 700)}</div>`, 0.15, { x: 190, y: 560, rot: -3, preset: 'default', snd: SFX7 + '/zipper.wav' })}
    ${head('FRONT PAGE · OUR LEAD', 'How did a shopping bag end up carrying *the name of our country?*', 0.05, { size: 62 })}
    ${p.chip('KUMASI', c('kumasi'), { kind: 'chip', x: X0, y: 1340 })}${p.chip('→ LONDON', c('london'), { kind: 'chip red', x: 420, y: 1340 })}`, { enter: 'cut', bg: 'none' });

  // THE MONTAGE
  [a, b] = win('brand');
  p.scene(a, b, bannerP(p, 'bnr', { t0: a + 0.1, until: b + 0.4, lockY: 800 }).html, { enter: 'iris', bg: 'paper' });

  // 17 JANUARY 1983 — two weeks to leave, or face arrest
  [a, b] = win('order');
  fx(p, SFX7 + '/jingle60.wav', a + 0.1, -20);
  p.scene(a, b, `${head('MONDAY, 17 JANUARY 1983 · LAGOS', 'Every foreigner without papers: *two weeks to leave.*', a + 0.05, { size: 60 })}
    ${face(p, 'shagari', a + 0.4, { x: 80, y: 540, w: 420, h: 440, name: 'Shehu Shagari', role: 'PRESIDENT OF NIGERIA', flag: 'nigeria', rot: -2, pos: '50% 22%' })}
    ${K.onAir(p, a + 0.6, { x: 600, y: 580, w: 360 })}
    ${K.days(p, 14, c('two weeks'), b - 0.8, { x: 110, y: 1120, cell: 86, cols: 7, label: '14 DAYS' })}
    ${p.stamp('OR FACE ARREST', c('or face arrest'), { x: 330, y: 1350, rot: -5, size: 60 })}`, { enter: 'wipeU' });

  // ABOUT HALF WERE GHANAIANS — teachers, masons, drivers, seamstresses, traders
  [a, b] = win('half');
  const jobs = [['teacher', 'teachers'], ['mason', 'masons'], ['driver', 'drivers'], ['seamstress', 'seamstresses'], ['trader', 'traders']];
  p.scene(a, b, `${counter(p, 2, c('two million') - 0.1, { x: X0 + 10, y: 230, size: 190, suffix: ' million', color: 'var(--red)', label: 'TOLD TO GO · AN ESTIMATE', dur: 0.8 })}
    ${card(p, `<div style="display:flex;align-items:center;gap:20px">${rel(flag(p, 'ghana', c('about half'), { x: 0, y: 0, w: 130 }))}${H(p, 'About half: *Ghanaians.*', c('about half'), 70)}</div>`, c('about half') - 0.1, { x: X0, y: 560, w: 940 })}
    <div style="position:absolute;left:${X0}px;top:870px;width:940px;display:flex;flex-wrap:wrap;gap:24px;justify-content:center">${jobs.map(([k, w]) => rel(K.pop(p, K.job(k, 140, w.toUpperCase()), c(w), { x: 0, y: 0, snd: SFX1 + '/pop-3.wav' }))).join('')}</div>
    ${p.chip('Lagos · Ibadan · Kano', c('in lagos', 'lagos ibadan'), { kind: 'chip red', x: X0, y: 1340 })}`, { enter: 'push' });

  // THE BAG TAKES ITS NAME — the lorry park (greyscale reconstruction), then the weave, stamped
  [a, b] = win('name');
  const mouths = c('and in the mouths', 'in the mouths') - 0.1, named = c('took a new name');
  fx(p, SFX7 + '/lorry.wav', a + 0.2, -20, 6); fx(p, SFX7 + '/rope.wav', c('biggest cheapest', 'the biggest') , -16);
  const lr = p.id_('lr'); p.tl.push(`tl.fromTo("#${lr}", {x:80}, {x:-120, duration:${r3(mouths - a)}, ease:"none"}, ${r3(a)});`);
  p.scene(a, mouths, `<div style="position:absolute;left:0;top:0;width:1080px;height:1920px;overflow:hidden;background:#0B0B0B">${land(film82(p, a, mouths, `<div style="position:absolute;inset:0;background:linear-gradient(180deg,#BDB8AE 0%,#D9D4C8 45%,#8D877C 70%,#6E695F 100%)"></div>
      <div style="position:absolute;left:0;right:0;top:640px">${crowdStrip(3, { y: 0, col: '#3A3631' })}</div>
      <div id="${lr}" style="position:absolute;left:640px;top:330px">${K.lorry(1100)}</div>
      <div style="position:absolute;left:620px;top:820px;width:700px;height:300px">${K.bagStack(p, 8, 150, { gray: true })}</div>`, { seed: 83 }), 960)}</div>
    ${K.pop(p, K.mattress(420), c('they packed whatever') + 0.6, { x: 560, y: 1290, rot: -3, snd: null })}
    ${K.pop(p, K.sandal(160), c('biggest cheapest', 'the biggest') + 0.6, { x: 160, y: 1330, rot: 12, snd: null })}`
    + head('A LORRY PARK · 1983 · RECONSTRUCTION', 'The biggest, *cheapest bag* in the market.', a + 0.05, { size: 62 }), { enter: 'cut', bg: 'none' });
  const wv = p.id_('wv'); K.push(p, wv, mouths, b + 0.4, { from: 1.15, to: 1.0 });
  p.scene(mouths, b, `<div id="${wv}" style="position:absolute;inset:-60px;background:url(${p.asset('/home/user/gcp/ed7/media/real/weave.jpg')}) center/620px"></div><div style="position:absolute;inset:0;background:radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,.45))"></div>
    ${card(p, H(p, 'The crowds watching *gave it a new name.*', mouths + 0.1, 60), mouths, { x: X0, y: 200, w: 940 })}
    ${stampBig('GHANA<br>MUST GO', named + 0.15, { y: 640, size: 150 })}`, { enter: 'cut', bg: 'none' });

  // THE BORDER — "then dem close am"
  [a, b] = win('pidgin');
  const shut = p.id_('bq'), closeAt = c('close am', 'dem close') - 0.15;
  p.tl.push(`tl.fromTo("#${shut}", {rotation:-70}, {rotation:0, duration:${SP.heavy}, ease:"sp-heavy"}, ${r3(closeAt)});`); p.ev(closeAt);
  p.scene(a, b, `${sand}<div style="position:absolute;left:90px;top:1000px">${K.barrierSvg(shut, 900).replace('style="transform-origin:120px 130px"', 'style="transform-origin:120px 130px;transform:rotate(-70deg)"')}</div>
    ${K.note(p, a + 0.05, 'As more of them go catch the border…<br><span style="color:#A4241B">then dem close am.</span>', { x: 110, y: 380, w: 860, size: 78, rot: -3 })}`, { enter: 'wipeL', bg: 'none' });
  fx(p, SFX7 + '/barrier.wav', c('close am', 'dem close') - 0.1, -10);

  // THE WAIT — more than a week in the heat, then Accra reopens and Lomé follows
  [a, b] = win('wait');
  const heat = p.id_('ht'); loop(p, `#${heat}`, { skewX: -0.6 }, { skewX: 0.6 }, 0.9, a, b);
  fx(p, SFX7 + '/cicadas.wav', a + 0.2, -24, 8); fx(p, SFX7 + '/cicadas.wav', a + 7.6, -26, 5);
  const boom = p.id_('bl'), open = c('until accra');
  p.tl.push(`tl.fromTo("#${boom}", {rotation:0}, {rotation:-62, duration:${SP.heavy}, ease:"sp-heavy"}, ${r3(open + 0.2)});`); p.ev(open + 0.2); fx(p, SFX7 + '/barrier.wav', open + 0.1, -10);
  p.scene(a, b, `<div style="position:absolute;left:0;top:0;width:1080px;height:1920px;overflow:hidden;background:#0B0B0B">${land(film82(p, a, b, `<div id="${heat}" style="position:absolute;inset:0;transform-origin:50% 100%"><div style="position:absolute;inset:0;background:linear-gradient(180deg,#F4F1EA 0%,#D9D4C8 50%,#A39D91 60%,#8D877C 100%)"></div>
      <div style="position:absolute;left:1080px;top:60px;width:240px;height:240px;border-radius:50%;background:radial-gradient(circle,#FFFFFF 0%,rgba(255,255,255,.7) 40%,transparent 70%)"></div>
      <div style="position:absolute;left:700px;top:420px;filter:grayscale(1)">${K.barrierSvg(boom, 900)}</div>
      <div style="position:absolute;left:0;right:0;top:700px">${crowdStrip(7, { y: 0, col: '#2E2A26' })}</div>
      <div style="position:absolute;left:0;right:0;top:770px;transform:scale(1.2);transform-origin:50% 0">${crowdStrip(11, { y: 0, col: '#1E1B18' })}</div>
      <div style="position:absolute;left:700px;top:850px;width:600px;height:240px">${K.bagStack(p, 6, 120, { gray: true, seed: 9 })}</div></div>`, { seed: 84 }), 1000)}</div>`
    + head('THE BORDER · MORE THAN A WEEK', 'Tens of thousands. *No water, no shade.*', a + 0.05, { size: 60 })
    + K.days(p, 8, c('tens of thousands'), open - 0.4, { x: 640, y: 450, cell: 80, cols: 4, label: 'DAYS WAITING' })
    + `<div style="position:absolute;left:${X0}px;top:470px;display:flex;flex-direction:row;gap:24px">${rel(flag(p, 'ghana', a + 0.4, { x: 0, y: 0, w: 170 }))}${rel(flag(p, 'togo', c('togos too', 'togo s too', 'togos'), { x: 0, y: 0, w: 170, rot: 3 }))}</div>`
    + p.chip('CLOSED SINCE THE 1982 UPHEAVALS', c('upheavals of 1982', 'the upheavals') + 0.2, { kind: 'chip', x: X0, y: 720 })
    + p.chip('ACCRA REOPENS · LOMÉ FOLLOWS', open + 0.3, { kind: 'chip red', x: X0, y: 800 }), { enter: 'cut', bg: 'none' });

  // AND YET THE COUNTRY TOOK THEM IN
  [a, b] = win('tookin');
  p.scene(a, b, `<div style="position:absolute;inset:0;background:linear-gradient(180deg,#F6E3B8,#EAC98A)"></div>
    ${card(p, H(p, 'And yet the country *took them in.*', a + 0.1, 76), a, { x: X0, y: 200, w: 940 })}
    ${K.pop(p, `<div style="filter:drop-shadow(20px 24px 20px rgba(80,50,10,.35))">${K.bagImg(p, 420)}</div>`, a + 0.4, { x: 110, y: 720, rot: -3, preset: 'default' })}
    ${K.pop(p, `<svg viewBox="0 0 300 260" width="480"><path d="M20 120 L150 20 L280 120" fill="none" stroke="#1A1612" stroke-width="12" stroke-linejoin="round"/><rect x="50" y="120" width="200" height="130" fill="#E7C58C" stroke="#1A1612" stroke-width="8"/><rect x="128" y="170" width="44" height="80" fill="#8B5A2B" stroke="#1A1612" stroke-width="6"/><rect x="72" y="150" width="40" height="36" fill="#9BC1D6" stroke="#1A1612" stroke-width="5"/></svg>`, c('rebuild their lives', 'many of the'), { x: 520, y: 640, snd: SFX1 + '/knock.wav' })}
    ${p.chip('many rebuilt their lives at home', c('rebuild their lives', 'at home'), { kind: 'chip gold', x: X0, y: 1250 })}`, { enter: 'wipeU', bg: 'none' });

  // TURN THE CALENDAR BACK, TURN THE MAP AROUND — 1969
  [a, b] = win('turn');
  const pages = [['1983', 'JANUARY', 'MONDAY · THE 17TH'], ['1975', 'TURN BACK', '·'], ['1972', 'TURN BACK', '·'], ['1969', 'NOVEMBER', 'TUESDAY · THE 18TH']].map(([y, m, sb], i) => { const id = p.id_('cp'); const t = a + 0.3 + i * 0.5;
    if (i < 3) { p.tl.push(`tl.to("#${id}", {y:-1500, rotation:${-12 + i * 9}, duration:${SP.snappy}, ease:"sp-snappy", immediateRender:false}, ${r3(t + 0.4)});`); fx(p, '/home/user/gcp/project/media/sfx/page-turn-2.mp3', t + 0.4, -16); }
    return `<div id="${id}" style="position:absolute;left:0;top:0;z-index:${10 - i}">${K.calPage(560, m, y, sb, { red: i === 3 })}</div>`; }).reverse().join('');
  p.ev(a + 0.3); fx(p, SFX7 + '/radio-tune.wav', a, -18);
  p.scene(a, b, `${head('THIRTEEN YEARS EARLIER', 'Turn the calendar back. *Turn the map around.*', a + 0.05, { size: 62 })}<div style="position:absolute;left:260px;top:600px">${pages}</div>`, { enter: 'push' });

  // 1969 — Busia's Aliens Compliance Order: fourteen days to get a permit or leave
  [a, b] = win('order69');
  p.scene(a, b, `${head('TUESDAY, 18 NOVEMBER 1969 · ACCRA', 'The Aliens *Compliance Order.*', a + 0.05, { size: 66 })}
    ${face(p, 'busia', a + 0.3, { x: 80, y: 560, w: 400, h: 500, name: 'Kofi Abrefa Busia', role: 'PRIME MINISTER', flag: 'ghana', rot: -2, bw: true })}
    ${K.pop(p, K.permitForm(500), c('residence permit', 'valid residence') - 0.2, { x: 520, y: 600, rot: 3, snd: SFX1 + '/paper-slap.wav', preset: 'default' })}
    ${p.stamp('14 DAYS: GET ONE OR LEAVE', c('fourteen days'), { x: 90, y: 1230, rot: -4, size: 44 })}`, { enter: 'wipeL' });

  // THE SAME WEEK — two men walked freely on the Moon
  [a, b] = win('moon');
  fx(p, SFX7 + '/quindar.wav', a + 0.1, -14);
  p.scene(a, b, `<div style="position:absolute;left:0;top:0;width:1080px;height:1920px;overflow:hidden">${land(K.moonScene(p, a, b, { seed: 13 }), 960)}</div>
    ${face(p, 'apollo12crew', a + 0.3, { x: 90, y: 200, w: 900, h: 560, name: 'The Apollo 12 crew', role: 'CONRAD · GORDON · BEAN', flag: 'usa', rot: -1.5, pos: '50% 66%' })}
    ${card(p, H(p, 'Two men *walked freely on the Moon.*', c('walked freely') - 0.3, 60), c('walked freely') - 0.4, { x: X0, y: 1000, w: 940 })}
    ${card(p, H(p, 'Accra was counting who could *walk its own streets.*', c('a west african') , 54), c('a west african') - 0.1, { x: X0, y: 1200, w: 940 })}`, { enter: 'cut', bg: 'none' });

  // ROUND ONE — was 1983 revenge for 1969?
  [a, b] = win('revenge');
  fx(p, SFX1 + '/bell.wav', a + 0.2, -12);
  p.scene(a, b, `${head('THE PALAVA DESK · ROUND ONE', 'Was 1983 revenge *for 1969?*', a + 0.05, { size: 80 })}
    ${card(p, `<div style="display:flex;align-items:center;gap:20px">${rel(flag(p, 'nigeria', a + 0.3, { x: 0, y: 0, w: 150 }))}<div style="font-family:'Playfair Display',serif;font-weight:900;font-size:110px">1983</div></div>`, a + 0.3, { x: X0, y: 620, w: 600 })}
    ${card(p, `<div style="display:flex;align-items:center;gap:20px">${rel(flag(p, 'ghana', c('for 1969'), { x: 0, y: 0, w: 150 }))}<div style="font-family:'Playfair Display',serif;font-weight:900;font-size:110px">1969</div></div>`, c('for 1969') - 0.1, { x: 410, y: 900, w: 600 })}`, { enter: 'push' });

  // THE PATTERN IS OLDER THAN ANY GRUDGE
  [a, b] = win('pattern');
  p.scene(a, b, `${card(p, H(p, 'The pattern is older than *any one grudge.*', a + 0.1, 82) + H(p, 'That should *worry us more.*', c('and that should', 'that should worry') - 0.05, 82), a, { x: X0, y: 420, w: 940, pad: '40px 46px' })}
    <div style="position:absolute;left:${X0}px;top:1150px;display:flex;gap:20px">${['1954', '1969', '1983', '1985'].map((y, i) => rel(K.pop(p, `<div class="mono" style="background:#1A1612;color:#FCF5E8;font-size:44px;font-weight:700;padding:10px 20px">${y}</div>`, a + 0.6 + i * 0.35, { x: 0, y: 0, snd: S5 + '/thump.wav', db: -14, preset: 'snappy' }))).join('')}</div>`, { enter: 'wipeU' });

  // THEN — a two-week deadline and a borrowed bag (greyscale)
  [a, b] = win('then');
  p.scene(a, b, `<div style="position:absolute;left:0;top:0;width:1080px;height:1920px;overflow:hidden;background:#0B0B0B">${land(film82(p, a, b, `<div style="position:absolute;inset:0;background:linear-gradient(180deg,#D9D4C8 0%,#BDB8AE 55%,#8D877C 55%,#6E695F 100%)"></div><div style="position:absolute;left:700px;top:300px;transform:scaleX(-1)">${K.lorry(1000)}</div>`, { seed: 85 }), 1000)}</div>
    ${head('THEN · 1983', 'A two-week deadline, *a borrowed bag.*', a + 0.05, { size: 66 })}
    ${K.pop(p, `<div style="filter:grayscale(1) drop-shadow(16px 20px 18px rgba(0,0,0,.5))">${K.bagImg(p, 300, { gray: true })}</div>`, c('a borrowed bag', 'borrowed bag') - 0.1, { x: 640, y: 1060, rot: -4, snd: SFX7 + '/zipper.wav', preset: 'default' })}
    ${p.chip('14 DAYS', c('two-week', 'two week', 'deadline') , { kind: 'chip red', x: X0, y: 1250 })}`, { enter: 'cut', bg: 'none' });
  fx(p, SFX7 + '/lorry.wav', a + 0.2, -22, 5);

  // NOW — visas, contracts, boarding passes; and many more are thinking about it
  [a, b] = win('now');
  p.scene(a, b, `<div style="position:absolute;inset:0;background:linear-gradient(180deg,#DCE6EE,#B8C8D6)"></div>
    ${K.departures(p, c('visas') - 0.1, [['LONDON', '21:40', 'B4'], ['TORONTO', '22:15', 'A2'], ['ST JOHN’S', '23:05', 'B1'], ['DUBAI', '23:50', 'A6']], { x: X0, y: 500, w: 940, blur: 0 })}
    ${head('NOW', 'Ghanaians leave with *visas, contracts, boarding passes.*', a + 0.05, { size: 60 })}
    ${K.pop(p, `<div style="filter:drop-shadow(16px 20px 18px rgba(30,40,60,.4))">${K.bagImg(p, 440)}</div>`, c('contracts'), { x: 300, y: 820, rot: 3, snd: SFX7 + '/zipper.wav' })}
    ${p.chip('many more are thinking about it', c('many more are'), { kind: 'chip red', x: X0, y: 1340 })}`, { enter: 'wipeL', bg: 'none' });
  fx(p, SFX7 + '/jet.wav', a + 0.6, -24, 5);

  // THE BAG'S NAMES — every country names it after the people it pushed out; only West Africa named it after us
  [a, b] = win('names');
  const lbl = (t, f, at, y) => K.pop(p, `<div style="display:flex;align-items:center;gap:16px;background:#FCF5E8;border:5px solid #1A1612;box-shadow:10px 12px 0 #1A1612;padding:14px 24px">${rel(flag(p, f, at, { x: 0, y: 0, w: 110 }))}<span style="font-family:'Playfair Display',serif;font-weight:900;font-size:54px;white-space:nowrap">${t}</span></div>`, at, { x: X0, y, snd: S5 + '/thump.wav', db: -14 });
  p.scene(a, b, `${K.pop(p, `<div style="filter:drop-shadow(24px 28px 22px rgba(60,35,10,.4))">${K.bagImg(p, 480)}</div>`, a + 0.2, { x: 540, y: 560, rot: 4, preset: 'default', snd: SFX7 + '/zipper.wav' })}
    ${card(p, H(p, 'The bag has names *all over the world.*', a + 0.1, 66), a, { x: X0, y: 200, w: 940 })}
    ${lbl('Chinatown tote', 'usa', c('americans call it'), 540)}${lbl('Türkenkoffer', 'germany', c('germans call it'), 720)}${lbl('Guyanese Samsonite', 'guyana', c('a guyanese', 'guyanese a'), 900)}
    ${card(p, H(p, 'Every country names it after *the people it pushed out.*', c('every country names') - 0.05, 50), c('every country names') - 0.15, { x: X0, y: 1110, w: 940 })}
    ${stampBig('GHANA MUST GO', c('only west africa'), { y: 1270, size: 100, rot: -4 })}`, { enter: 'push' });

  endCard(p, at.endcard.T0 - 0.1, R.total, 'GOLD COAST PALAVA · EDITION 7', { html: 'Watch the full edition on YouTube<br><span style="color:var(--red)">— link in bio</span>' });
  captions(p, R);
  enrichSfx(p);
  p.html.push('<div class="bottomdeco"></div>');
  return { p, R };
}
