// Social reel (9:16) — Special No. 4, "The Men Who Founded Ghana": the client's voice + SFX, no music, ~2:05.
// Opens on Kwame's message (the new GH¢200 note), the headline and the question, the vertical montage, then the
// catchiest beats in order (the fare, the one per cent, the CPP, prison to power with the 1951 newsreel, Danquah's
// death in detention, the 1966 eraser, the apostrophe) and ends on "the facts do not move" and the end card.
import fs from 'node:fs';
import { loadReel, captions, hl, kick, nameCard, counter, tallPic, tallVid, endCard, bannerP, enrichSfx, X0, SP } from './rlib.mjs';
import { Phone, PHONE_CSS } from '/home/user/gcp/sp4/build/phone.mjs';
const M = '/home/user/gcp/sp4/media', E1 = '/home/user/gcp/ed1/media', E5 = '/home/user/gcp/ed5/media/sfx', PS = '/home/user/gcp/project/media/sfx', SC = '/home/user/gcp/sp4/work/score';
const img = (k) => [`${M}/real/${k}.jpg`, `${M}/art/${k}.jpg`, `${M}/drawn/${k}.jpg`, k].find((f) => fs.existsSync(f));
const n3 = (v) => +(+v).toFixed(3);
export const CLIPS = [];

export function build() {
  const { R, p, c, at, win } = loadReel('/home/user/gcp/reels/sp4', 'FULL SPECIAL ON YOUTUBE');
  p.css.push(PHONE_CSS, `@font-face { font-family:'Special Elite'; src:url('assets/special-elite.ttf') format('truetype'); }
    @font-face { font-family:'Noto Color Emoji'; src:url('assets/noto-emoji.ttf') format('truetype'); }
    .tw { font-family:'Special Elite','IBM Plex Mono',monospace; }
    .bigstamp { position:absolute; font-family:'Special Elite',monospace; color:#A4241B; border:12px double #A4241B; padding:10px 40px; letter-spacing:.1em; white-space:nowrap; background:rgba(252,245,232,.4); }
    .apos { position:absolute; font-family:'IBM Plex Mono',monospace; font-weight:700; color:var(--ink); white-space:pre; line-height:1; }`);
  const fx = (f, t, db = -16, len) => p.sfx.push({ file: f.startsWith('/') ? f : `${M}/sfx/${f}`, T: n3(t), db, ...(len ? { len } : {}) });
  const e1 = (f, t, db = -16, len) => fx(`${E1}/sfx/${f}`, t, db, len);
  const e5 = (f, t, db = -16, len) => fx(`${E5}/${f}`, t, db, len);
  const scape = (f, t, db = -20, len) => fx(`${SC}/${f}.wav`, t, db, len);
  const tw = (text, t, size = 54, color = 'var(--red)', cps = 20) => p.typed(text, t, { cps, cls: 'tw' }).replace('class="tw"', `class="tw" style="font-size:${size}px;color:${color}"`);
  const dl = (text, t, { y = 250, size = 44 } = {}) => { fx(`${PS}/syn-suspense.wav`, t - 0.1, -16); const id = p.id_('dl'); p.grow(id, t - 0.05, { from: 0.7, dy: 20, preset: 'snappy' }); return `<div id="${id}" style="position:absolute;left:${X0}px;top:${y}px;border:5px solid var(--red);padding:12px 24px;background:rgba(252,245,232,.95)">${tw(text, t + 0.1, size)}</div>`; };
  const stampBig = (text, t, { x = 90, y = 900, size = 96, rot = -7 } = {}) => { const id = p.id_('of');
    p.tl.push(`tl.fromTo("#${id}", {opacity:0}, {opacity:0.95, duration:0.06, ease:"none"}, ${n3(t)});`);
    p.tl.push(`tl.fromTo("#${id}", {scale:3, rotation:${rot - 14}}, {scale:1, rotation:${rot}, duration:0.22, ease:"power4.in"}, ${n3(t)});`); p.ev(t);
    e1('boom.wav', t + 0.2, -10); fx(`${PS}/stamp-2.mp3`, t + 0.2, -6); fx('pin-thud.wav', t + 0.22, -10);
    return `<div id="${id}" class="bigstamp" style="left:${x}px;top:${y}px;font-size:${size}px">${text}</div>`; };
  const phone = (opts) => new Phone(p, { x: 290, y: 352, scale: 1.16, rot: -1, ...opts });

  // HOOK — 10:14 pm: Kwame's photo of the new note; Afenyo-Markin's line; one man or six?
  let [a, b] = win('hook');
  const pasted = c('under it he pasted'), typed = c('then he typed'), who = c('so who founded'), one = c('one man or'), six = c('or six');
  p.scene(0, pasted - 0.2, `${kick(p, '10:14 PM · KWAME, IN THE TEAM CHAT', 0.1, { y: 170, color: 'var(--gold)' })}`, { enter: 'cut', bg: 'ink' });
  { const ph = phone({ start: 0, end: pasted, enter: 0.05, clock0: '10:14' });
    ph.divider('Today', 0.2);
    ph.msg({ who: 'Kwame', img: img('note200'), text: 'Nkrumah stays. Big Six gone. 👀', time: '10:14 pm', at: 0.35 });
    ph.build(); }
  fx('wa-notify.wav', 0.1, -14); fx('vibrate.wav', 0.15, -16); fx('crickets.wav', 0, -24, pasted);
  p.scene(pasted - 0.2, typed - 0.2, `${kick(p, 'THE HEADLINE · MINORITY LEADER', pasted)}
    ${hl(p, '“…but not from *history.*”', c('but not from'), { size: 96, y: 280 })}
    ${tallPic(p, img('afenyo'), pasted + 0.1, { y: 520, h: 600, until: typed, pos: '50% 25%' })}
    ${nameCard(p, c('afenyo-markin'), 'Alexander Afenyo-Markin', 'Minority Leader', { y: 1150, w: 800 })}`, { enter: 'wipeL' });
  p.scene(typed - 0.2, b, `${kick(p, '70 YEARS OF THE SAME ARGUMENT', typed)}
    ${hl(p, 'So who founded *Ghana?*', who, { size: 120, y: 280 })}
    ${tallPic(p, img('three-busts'), typed, { y: 640, h: 640, until: one - 0.1, pos: '50% 40%' })}
    ${tallPic(p, img('nkrumah-portrait'), one, { x: X0, y: 640, w: 455, h: 640, until: b, pos: '50% 25%' })}
    ${tallPic(p, img('bigsix-plaques'), six, { x: 555, y: 640, w: 455, h: 640, until: b, pos: '50% 40%' })}
    ${p.chip('ONE man…', one + 0.1, { kind: 'chip red', x: X0, y: 1320 })}
    ${p.chip('…or SIX?', six + 0.1, { kind: 'chip gold', x: 555, y: 1320 })}`, { enter: 'iris' });
  fx(`${PS}/syn-suspense.wav`, who - 0.2, -14);

  // THE MONTAGE
  [a, b] = win('brand');
  p.scene(a, b, bannerP(p, 'bnr', { t0: a + 0.1, until: b + 0.4, lockY: 800 }).html, { enter: 'iris', bg: 'paper' });

  // THE FARE — Paa Grant paid; 28 December 1947
  [a, b] = win('fare');
  p.scene(a, b, `${dl('28 DECEMBER 1947', c('twenty-eighth of december'))}
    ${tallPic(p, img('paagrant'), a + 0.1, { x: X0, y: 400, w: 455, h: 620, until: b, pos: '50% 25%' })}
    ${tallPic(p, img('nkrumah-1942'), c('nkrumah was presented'), { x: 555, y: 400, w: 455, h: 620, until: b, pos: '50% 20%' })}
    ${nameCard(p, a + 0.4, 'Paa Grant', 'paid the fare home', { y: 1070, w: 620 })}
    ${p.chip('Nkrumah meets the Working Committee', c('working committee') - 0.3, { kind: 'chip light', x: X0, y: 1300 })}`, { enter: 'wipeU' });
  e5('register.wav', c('paid the fare'), -14); e5('ship.wav', a, -22, 3);

  // THE ONE PER CENT — "Big Six" began as a newspaper caption
  [a, b] = win('big6');
  p.scene(a, b, `${kick(p, 'HERE’S THE ONE PER CENT', a + 0.05)}
    ${hl(p, '“Big Six” was never a *national title.*', c('big six was never'), { size: 92, y: 280 })}
    ${tallPic(p, img('bigsix-plaques'), a + 0.2, { y: 560, h: 480, until: b, pos: '50% 45%' })}
    ${nameCard(p, c('the historian'), 'Yaw Anokye Frimpong', 'Historian', { y: 1080, w: 760 })}
    ${p.chip('it began as a newspaper caption', c('newspaper caption') - 0.2, { kind: 'chip gold', x: X0, y: 1290 })}
    ${p.chip('Paa Grant: not caught in the swoop', c('not caught in the swoop') - 0.4, { kind: 'chip light', x: X0, y: 1380 })}`, { enter: 'wipeL' });
  e5('crinkle.wav', c('newspaper caption'), -16);

  // THE CPP — 12 June 1949, about 60,000, Self-Government Now
  [a, b] = win('cpp');
  p.scene(a, b, `${dl('ACCRA · 12 JUNE 1949', a + 0.1)}
    ${counter(p, 60000, c('sixty thousand'), { size: 190, color: 'var(--red)', y: 400, label: 'IN THE CROWD (ABOUT)' })}
    ${tallPic(p, img('cpp-logo'), c('he launched the'), { x: 300, y: 700, w: 480, h: 480, until: b, pos: '50% 40%', zoom: 1.0 })}
    ${hl(p, '*SELF-GOVERNMENT NOW*', c('self-government now'), { size: 92, y: 1230 })}`, { enter: 'iris' });
  scape('crowd', a, -18, b - a + 0.5); scape('cheer', c('self-government now'), -16, 4);

  // PRISON TO POWER — James Fort, 34 of 38, the 1951 newsreel
  [a, b] = win('jail');
  const mid = c('at about midday'), walk = c('walked out of prison'), lead = c('to lead the government');
  p.scene(a, mid - 0.2, `${dl('JAMES FORT PRISON · 8 FEBRUARY 1951', a + 0.1, { size: 38 })}
    ${tallPic(p, img('jamesfort'), a + 0.2, { y: 380, h: 560, until: mid, pos: '45% 55%' })}
    ${counter(p, 34, c('thirty-four'), { size: 220, color: 'var(--red)', y: 980, suffix: ' / 38', label: 'SEATS · CPP' })}
    ${p.chip('the old Convention: 3 · one of them Danquah’s', c('the old convention'), { kind: 'chip gold', x: X0, y: 1320 })}`, { enter: 'wipeU' });
  e5('key-lock.wav', a + 0.3, -14); e5('ballot.wav', c('thirty-four'), -14);
  p.scene(mid - 0.2, b, `${dl('12 FEBRUARY 1951 · ABOUT MIDDAY', mid, { size: 40 })}
    ${p.chip('walks out of prison…', walk, { kind: 'chip light', x: X0, y: 1220 })}
    ${p.chip('…to lead the government', lead, { kind: 'chip gold', x: X0, y: 1320 })}`, { enter: 'iris' });
  tallVid(p, `${M}/broll/release-1951.mp4`, mid - 0.1, b, { y: 380, h: 780, pos: '50% 50%' });
  fx(`${SC}/clang.wav`, walk - 0.1, -12); scape('crowd', mid - 0.2, -14, b - mid + 0.6); scape('cheer', walk, -12, 5);

  // DANQUAH'S DEATH — Nsawam, 1965, never tried
  [a, b] = win('death');
  p.scene(a, b, `${dl('NSAWAM PRISON · 4 FEBRUARY 1965', a + 0.1, { size: 40 })}
    ${tallPic(p, img('danquah-portrait'), a + 0.3, { x: 200, y: 380, w: 680, h: 720, until: b, pos: '50% 25%' })}
    ${nameCard(p, c('danquah died'), 'J. B. Danquah', 'died in detention · aged 69', { y: 1150, w: 820 })}
    ${p.chip('the condemned block · Nsawam', c('condemned block'), { kind: 'chip light', x: X0, y: 1340 })}
    ${p.stamp('NEVER TRIED', c('without ever facing') - 0.1, { x: 420, y: 960, rot: -8, size: 64 })}`, { enter: 'wipeL' });
  scape('toll', a + 0.2, -16, 6); scape('heart', c('heart attack'), -14, 4);

  // 1966 — the eraser turns
  [a, b] = win('coup');
  const statue = c('his statue');
  p.scene(a, b, `${dl('ACCRA · 24 FEBRUARY 1966', a + 0.1)}
    ${tallPic(p, img('nkrumah-portrait'), a + 0.3, { y: 400, h: 640, until: statue - 0.2, pos: '50% 25%' })}
    ${p.stamp('OVERTHROWN', c('overthrew nkrumah'), { x: 300, y: 900, rot: -7, size: 72 })}
    ${hl(p, 'The eraser turned *the other way.*', c('the eraser'), { size: 84, y: 1100 })}
    ${tallPic(p, img('origstatue'), statue, { x: 200, y: 380, w: 680, h: 680, until: b, pos: '50% 30%' })}`, { enter: 'wipeU' });
  scape('radio', a + 0.2, -18, 3); e5('eraser.wav', c('the eraser'), -12); scape('rumble', statue + 0.6, -10, 3); e1('boom.wav', c('broken up') - 0.2, -12);

  // THE APOSTROPHE — two governments, back and forth
  [a, b] = win('apos');
  { const size = 100, cw = 72, x0 = X0 + 60, y0 = 560, pos = (k) => x0 + k * cw - 6 - 30, id = p.id_('ap');
    const moves = [[c('one apostrophe'), 8], [c('back and'), 7], [c('forth'), 8]];
    moves.forEach(([t, k]) => { p.tl.push(`tl.to("#${id}", {x:${pos(k) - pos(7)}, ${`duration:${SP.snappy}, ease:"sp-snappy"`}, immediateRender:false}, ${n3(t)});`); p.ev(t); e5('tick.wav', t, -10); e5('snap.wav', t + 0.05, -14); });
    p.scene(a, b, `${kick(p, 'TWO GOVERNMENTS · 2019 · 2025', a + 0.05)}
      <div class="apos" style="left:${x0}px;top:${y0}px;font-size:${size}px;letter-spacing:12px">FOUNDERS DAY</div>
      <div id="${id}" class="apos" style="left:${pos(7)}px;top:${y0 - 6}px;font-size:${size}px;color:var(--red)">’</div>
      ${tallPic(p, img('nana'), a + 0.2, { x: X0, y: 820, w: 455, h: 480, until: b, pos: '50% 25%' })}
      ${tallPic(p, img('mahama'), c('one apostrophe'), { x: 555, y: 820, w: 455, h: 480, until: b, pos: '50% 25%' })}`, { enter: 'iris' }); }

  // THE FACTS DO NOT MOVE
  [a, b] = win('facts');
  p.scene(a, b + 0.4, `${hl(p, 'Move the apostrophe *as you like.*', a + 0.05, { size: 100, y: 300 })}
    ${hl(p, 'The facts *do not move.*', c('the facts do'), { size: 110, y: 640 })}
    ${stampBig('ON THE RECORD', b - 1.0, { x: 90, y: 1000, size: 84 })}`, { enter: 'push' });

  endCard(p, at.endcard.T0 - 0.1, R.total, 'GOLD COAST PALAVA · SPECIAL No. 4', { what: 'Special', html: 'Watch the full Special<br><span style="color:var(--red)">on YouTube · link in bio</span>' });
  captions(p, R);
  enrichSfx(p);
  p.html.push('<div class="bottomdeco"></div>');
  return { p, R };
}
