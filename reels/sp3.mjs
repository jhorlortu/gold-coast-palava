// Social reel (9:16) — Special No. 3, "One For Eight": the client's voice + SFX, no music, ~2:14. Opens on the team
// chat (Aba's book page, the C-130, 400 people, one man), the vertical montage, then the catchiest beats in order; ends on
// "kept by two governments, broken by one denial" with the ONE FOR EIGHT stamp and the end card.
import fs from 'node:fs';
import { loadReel, captions, hl, kick, nameCard, counter, tallPic, endCard, bannerP, enrichSfx, X0, SP } from './rlib.mjs';
import { Phone, PHONE_CSS } from '/home/user/gcp/sp3/build/phone.mjs';
const M = '/home/user/gcp/sp3/media', E1 = '/home/user/gcp/ed1/media', E2 = '/home/user/gcp/ed2/media', PS = '/home/user/gcp/project/media/sfx';
const img = (k) => [`${M}/real/${k}.jpg`, `${M}/drawn/${k}.jpg`, `${M}/art/${k}.jpg`, k].find((f) => fs.existsSync(f));
const n3 = (v) => +(+v).toFixed(3);
const spr = (k) => ({ duration: SP[k], ease: `sp-${k}` });
const STK = ['/home/user/gcp/sp2/media/stickers_cut', `${E1}/stickers_cut`, `${E2}/stickers_cut`, '/home/user/gcp/project/media/icons/cut'];
const C130 = (w) => `<svg width="${w}" height="${w}" viewBox="0 0 200 200"><g stroke="#1A1612" stroke-width="2.4" stroke-linejoin="round"><path d="M100 8c7 0 10 8 10 18v120l18 18v10l-20-6-8 22-8-22-20 6v-10l18-18V26c0-10 3-18 8-18z" fill="#6E7458"/><path d="M8 74l84-8h16l84 8v12l-84-4h-16L8 86z" fill="#7C8264"/>${[28, 56, 144, 172].map((cx) => `<rect x="${cx - 5}" y="58" width="10" height="26" rx="4" fill="#5A604A"/>`).join('')}<path d="M62 160l38-6 38 6v8l-38-3-38 3z" fill="#7C8264"/></g></svg>`;
const HEART = (w) => `<svg width="${w}" height="${w}" viewBox="0 0 100 100"><path d="M50 88C18 64 6 46 10 30c4-16 26-22 40-4 14-18 36-12 40 4 4 16-8 34-40 58z" fill="#A4241B" stroke="#1A1612" stroke-width="5" stroke-linejoin="round"/></svg>`;
export const CLIPS = [];

export function build() {
  const { R, p, c, at, win } = loadReel('/home/user/gcp/reels/sp3', 'FULL SPECIAL ON YOUTUBE');
  p.css.push(PHONE_CSS, `@font-face { font-family:'Special Elite'; src:url('assets/special-elite.ttf') format('truetype'); }
    @font-face { font-family:'Noto Color Emoji'; src:url('assets/noto-emoji.ttf') format('truetype'); }
    .tw { font-family:'Special Elite','IBM Plex Mono',monospace; }
    .rcard { position:absolute; background:#FCF5E8; border:6px solid var(--ink); box-shadow:14px 16px 0 var(--ink); padding:34px 40px; }
    .bigstamp { position:absolute; font-family:'Special Elite',monospace; color:#A4241B; border:12px double #A4241B; padding:10px 40px; letter-spacing:.1em; white-space:nowrap; background:rgba(252,245,232,.4); }
    .doc { position:absolute; background:#FBF6EA; border:2px solid #CFC2A2; box-shadow:0 30px 60px -24px rgba(60,40,10,.45); padding:34px 40px; font-family:'Special Elite',monospace; color:#2A221A; }
    .ppl { position:absolute; display:grid; } .ppl i { display:block; border-radius:50% 50% 30% 30%; background:var(--ink); } .ppl i.k { background:var(--red); }`);
  const fx = (f, t, db = -16, len) => p.sfx.push({ file: f.startsWith('/') ? f : `${M}/sfx/${f}`, T: n3(t), db, ...(len ? { len } : {}) });
  const e1 = (f, t, db = -16, len) => fx(`${E1}/sfx/${f}`, t, db, len);
  const st = (name, t, o = {}) => { const dir = STK.find((d) => fs.existsSync(`${d}/${name}.png`)); return p.icon(name, t, { dir, sfx: o.sfx ?? `${E1}/sfx/pop-2.wav`, db: -14, ...o }); };
  const tw = (text, t, size = 54, color = 'var(--red)', cps = 20) => p.typed(text, t, { cps, cls: 'tw' }).replace('class="tw"', `class="tw" style="font-size:${size}px;color:${color}"`);
  const card = (inner, t, { y = 700, x = X0, w = 940 } = {}) => { const id = p.id_('rc'); p.grow(id, t, { from: 0.8, dy: 60 }); return `<div id="${id}" class="rcard" style="left:${x}px;top:${y}px;width:${w}px">${inner}</div>`; };
  const quote = (text, t, { who = '', y = 700, size = 72, cardAt } = {}) => card(`${who ? `<div class="mono" style="font-size:26px;font-weight:700;letter-spacing:.2em;color:var(--red);margin-bottom:12px">${who}</div>` : ''}<div style="font-family:'Playfair Display',serif;font-weight:900;font-size:${size}px;line-height:1.06">${p.words(p.id_('q'), text, t, { stagger: 0.07 })}</div>`, cardAt ?? t - 0.12, { y });
  const dl = (text, t, { y = 280, size = 50, sting = true } = {}) => { if (sting) fx(`${PS}/syn-suspense.wav`, t - 0.1, -16); const id = p.id_('dl'); p.grow(id, t - 0.05, { from: 0.7, dy: 20, preset: 'snappy' }); return `<div id="${id}" style="position:absolute;left:${X0}px;top:${y}px;border:5px solid var(--red);padding:12px 24px;background:rgba(252,245,232,.95)">${tw(text, t + 0.1, size)}</div>`; };
  const phone = (opts) => new Phone(p, { x: 290, y: 352, scale: 1.16, rot: -1, ...opts });
  const stampBig = (text, t, { x = 90, y = 900, size = 96, rot = -7 } = {}) => { const id = p.id_('of');
    p.tl.push(`tl.fromTo("#${id}", {opacity:0}, {opacity:0.95, duration:0.06, ease:"none"}, ${n3(t)});`);
    p.tl.push(`tl.fromTo("#${id}", {scale:3, rotation:${rot - 14}}, {scale:1, rotation:${rot}, duration:0.22, ease:"power4.in"}, ${n3(t)});`); p.ev(t);
    e1('boom.wav', t + 0.2, -10); fx(`${PS}/stamp-2.mp3`, t + 0.2, -6); fx('pin-thud.wav', t + 0.22, -10);
    return `<div id="${id}" class="bigstamp" style="left:${x}px;top:${y}px;font-size:${size}px">${text}</div>`; };
  const people = (t, { y = 640, keepAt, cols = 25, n = 400, size = 26, gap = 8 } = {}) => { const id = p.id_('pp'); const keep = new Set([37, 61, 118, 166, 209, 251, 312, 377]);
    for (let r = 0; r < n / cols; r++) p.tl.push(`tl.fromTo("#${id} i.r${r}", {scale:0}, ${JSON.stringify({ scale: 1, ...spr('snappy') })}, ${n3(t + r * 0.04)});`);
    if (keepAt != null) { p.tl.push(`tl.to("#${id} i:not(.k)", {opacity:0.13, duration:0.35, immediateRender:false}, ${n3(keepAt)});`); p.tl.push(`tl.to("#${id} i.k", {scale:1.6, duration:${SP.playful}, ease:"sp-playful", immediateRender:false}, ${n3(keepAt + 0.1)});`); p.ev(keepAt); e1('bell.wav', keepAt, -18); }
    p.ev(t); fx('/home/user/gcp/ed4/media/sfx/shells-pour.wav', t, -18, 1.5);
    return `<div id="${id}" class="ppl" style="left:${X0 + 20}px;top:${y}px;grid-template-columns:repeat(${cols}, ${size}px);gap:${gap}px">${Array.from({ length: n }, (_, i) => `<i class="r${Math.floor(i / cols)}${keep.has(i) ? ' k' : ''}" style="width:${size}px;height:${Math.round(size * 1.25)}px"></i>`).join('')}</div>`; };

  // HOOK — 10:41 pm: Aba's photo, the plane at Tamale, 400 people, one man
  let [a, b] = win('hook');
  const four = c('about four hundred ghanaians'), one = c('one man the americans');
  p.scene(0, four - 0.2, `${kick(p, '10:41 PM · ABA, IN THE TEAM CHAT', 0.1, { y: 170, color: 'var(--gold)' })}`, { enter: 'cut', bg: 'ink' });
  { const ph = phone({ start: 0, end: four, enter: 0.05, clock0: '10:41' });
    ph.divider('Today', 0.2);
    ph.msg({ who: 'Aba', img: img('book-page'), text: '', time: '10:41 pm', at: 0.35 });
    ph.msg({ who: 'Aba', text: 'Guys. The CIA wanted to land a MILITARY PLANE in TAMALE and fly 400 Ghanaians to America?? 😳', time: '10:42 pm', at: c('military transport plane') - 0.6 });
    ph.build(); }
  fx('wa-notify.wav', 0.1, -14); fx('vibrate.wav', 0.15, -16); fx('props.wav', c('military transport plane'), -18, 4);
  p.scene(four - 0.2, b, `${kick(p, 'TAMALE · 1985', four - 0.1)}
    ${hl(p, '*400* Ghanaians. One flight.', four, { size: 96, y: 280 })}
    ${people(four + 0.2, { y: 540, keepAt: one })}
    <div style="position:absolute;left:720px;top:1150px">${C130(240)}</div>
    ${p.chip('…all for ONE man', one + 0.2, { kind: 'chip red', x: X0, y: 1340 })}`, { enter: 'iris' });

  // ESPIONAGE — "assets": Washington's polite word for spies, for one Ghanaian citizen
  [a, b] = win('espionage');
  p.scene(a, b, `${kick(p, 'AHWOI: AUDACIOUS, DRAMATIC', a + 0.1)}
    ${hl(p, 'America’s Ghanaian *“assets”*…', a + 0.1, { size: 100, y: 280 })}
    ${p.chip('Washington’s polite word for spies', c('washingtons polite word'), { kind: 'chip gold', x: X0, y: 560 })}
    ${tallPic(p, img('reagan-1985'), a + 0.3, { x: X0, y: 680, w: 455, h: 560, until: b, pos: '50% 25%' })}
    ${tallPic(p, img('rawlings-civilian'), a + 0.6, { x: 555, y: 680, w: 455, h: 560, until: b, pos: '50% 30%' })}
    ${p.chip('…for ONE Ghanaian citizen', c('for one ghanaian citizen'), { kind: 'chip red', x: X0, y: 1300 })}`, { enter: 'wipeU' });

  // THE MONTAGE
  [a, b] = win('brand');
  p.scene(a, b, bannerP(p, 'bnr', { t0: a + 0.1, until: b + 0.4, lockY: 800 }).html, { enter: 'iris', bg: 'paper' });

  // THE MAN — Michael Agbotui Soussoudis; the Chairman's first cousin
  [a, b] = win('man');
  const [, b2] = win('cousin');
  p.scene(a, b2, `${kick(p, 'ONE FOR EIGHT · THE ONE MAN', a + 0.1)}
    ${tallPic(p, img('soussoudis-1985'), a + 0.2, { y: 300, h: 720, until: b2, pos: '50% 30%' })}
    ${nameCard(p, a + 0.4, 'Michael Agbotui Soussoudis', 'Born Accra · April 1946', { y: 1040, w: 900 })}
    ${p.chip('born in Accra, 1946', c('born in accra'), { kind: 'chip gold', x: X0, y: 1250 })}
    ${p.chip('the Chairman’s cousin', c('which made him'), { kind: 'chip red', x: X0, y: 1350 })}
    ${p.stamp('RAWLINGS’ FIRST COUSIN', c('first cousin') - 0.2, { x: 120, y: 340, rot: -6, size: 50 })}`, { enter: 'wipeL' });

  // THE CLERK — May 1983, Sharon Scranage; lovers
  [a, b] = win('clerk');
  const [, b3] = win('lovers');
  p.scene(a, b3, `${dl('US EMBASSY, ACCRA · MAY 1983', a + 0.1, { y: 250, size: 44 })}
    ${tallPic(p, img('scranage-portrait-hd'), a + 0.3, { x: X0, y: 380, w: 455, h: 620, until: b3, pos: '50% 30%' })}
    ${tallPic(p, img('soussoudis-1985'), c('she met michael'), { x: 555, y: 380, w: 455, h: 620, until: b3, pos: '50% 30%' })}
    ${nameCard(p, c('sharon scranage'), 'Sharon Scranage', 'CIA clerk · 27', { y: 1030, w: 700 })}
    ${(() => { const id = p.id_('ht'); p.grow(id, c('became lovers'), { from: 0.1, preset: 'playful' }); e1('heartbeat.wav', c('became lovers'), -12); return `<div id="${id}" style="position:absolute;left:400px;top:560px">${HEART(280)}</div>`; })()}`, { enter: 'wipeU' });

  // "Yes you can, you are a CIA agent."
  [a, b] = win('yes');
  p.scene(a, b, `${dl('FBI TESTIMONY · 1985', a + 0.1)}
    ${p.chip('he asked for the names of CIA officers…', a + 0.3, { kind: 'chip light', x: X0, y: 400 })}
    ${p.chip('…and of the Ghanaians reporting to them', c('the ghanaians reporting'), { kind: 'chip light', x: X0, y: 500 })}
    ${quote('“Yes you can, you are a *CIA agent.*”', c('yes you can'), { who: 'HE ANSWERED', y: 680, size: 96 })}`, { enter: 'wipeL' });

  // THE FIRST
  [a, b] = win('first');
  p.scene(a, b, `${kick(p, 'THE CIA’S OWN INTERNAL STUDY', a + 0.1)}
    ${hl(p, 'The *first known* CIA employee to spy for an *African* intelligence service.', a + 0.3, { size: 92, y: 300 })}
    ${p.stamp('FIRST', c('first known') + 0.3, { x: 380, y: 1000, rot: -10, size: 150 })}`, { enter: 'iris' });

  // THE TRAP — the phone call, the Holiday Inn, arrested
  [a, b] = win('trap');
  const arr = c('arrested him');
  p.scene(a, b, `${dl('SPRINGFIELD, VA · 10 JULY 1985', c('on wednesday'), { y: 250, size: 44 })}
    ${st('phone', a + 0.1, { x: 120, y: 380, w: 300, rot: -6, life: 'jiggle', sfx: `${PS}/syn-phone-ring.wav` })}
    ${p.chip('she called him: “meet me”', c('meet her at'), { kind: 'chip gold', x: 460, y: 460 })}
    ${p.chip('the Holiday Inn, northern Virginia', c('springfield holiday inn'), { kind: 'chip light', x: X0, y: 720 })}
    ${p.stamp('SPRINGFIELD, VA', c('northern virginia') + 0.2, { x: 520, y: 600, rot: 6, size: 46, color: '#2350A0' })}
    ${tallPic(p, img('soussoudis-escorted'), c('walked in'), { y: 830, h: 480, until: b, pos: '60% 30%' })}
    ${p.stamp('ARRESTED', arr, { x: 500, y: 1200, rot: -8, size: 80 })}`, { enter: 'wipeU' });

  // 500 MARINES
  [a, b] = win('marines');
  p.scene(a, b, `${kick(p, 'THE SWAP · GHANA SAYS NO', a + 0.05)}
    ${hl(p, '“What if *500 US Marines* popped out of it?”', a + 0.1, { size: 100, y: 280 })}
    <div style="position:absolute;left:200px;top:760px">${C130(620)}</div>`, { enter: 'wipeL' });
  e1('murmur.wav', b - 0.4, -18);

  // THE DEAL — verdicts agreed in advance
  [a, b] = win('deal');
  p.scene(a, b, `${kick(p, 'HEADS OF AGREEMENT · CONFIDENTIAL', a + 0.05)}
    <div class="doc" style="left:${X0}px;top:320px;width:940px"><div style="font-size:40px;line-height:1.7">${p.typed('EVERY ACCUSED: GUILTY.', a + 0.2, { cps: 30, cls: 'tw' })}<br>${p.typed('EVERY ACCUSED: 20 YEARS.', c('exactly twenty years') - 0.6, { cps: 30, cls: 'tw' })}</div></div>
    ${st('gavel', c('exactly twenty years') - 0.3, { x: 330, y: 880, w: 420, rot: -6, life: 'jiggle', sfx: '/home/user/gcp/ed2/media/sfx/thump.wav' })}
    ${p.stamp('VERDICTS AGREED IN ADVANCE', b - 1.0, { x: 80, y: 760, rot: -4, size: 52 })}`, { enter: 'iris' });

  // EIGHT
  [a, b] = win('eight');
  p.scene(a, b, `${kick(p, 'WHO WENT?', a + 0.05)}
    ${counter(p, 8, a + 0.6, { size: 360, color: 'var(--red)', y: 420, label: 'MEN AGREED TO GO' })}`, { enter: 'wipeU' });

  // WHO WON? 400 -> 8; the cost
  [a, b] = win('won');
  p.scene(a, b, `${kick(p, 'THE VERDICT · 1:58 AM', a + 0.05)}
    ${hl(p, 'So, who won?', a + 0.1, { size: 130, y: 280 })}
    ${people(c('intelligence service'), { y: 560, keepAt: c('down to eight men') })}
    ${p.chip('a clerk + a charming cousin: inside the CIA', c('a clerk'), { kind: 'chip gold', x: X0, y: 1280 })}
    ${p.chip('bargained: a demand for 400 people…', c('four hundred people') - 0.3, { kind: 'chip light', x: X0, y: 1370 })}
    ${p.stamp('400 → 8', c('down to eight men') + 0.8, { x: 560, y: 380, rot: -8, size: 72 })}`, { enter: 'wipeL' });
  [a, b] = win('cost');
  p.scene(a, b, `${kick(p, 'THE COST', a + 0.05)}
    ${tallPic(p, img('scranage-escorted'), a + 0.1, { y: 300, h: 560, until: b, pos: '30% 40%' })}
    ${p.chip('Scranage went to prison', c('went to prison'), { kind: 'chip red', x: X0, y: 900 })}
    ${p.chip('8 men lost their country', c('lost their country'), { kind: 'chip light', x: X0, y: 1000 })}
    ${p.chip('families left to follow', c('left to follow'), { kind: 'chip light', x: X0, y: 1100 })}
    ${p.chip('a claimed killing: never answered', c('claim of a killing'), { kind: 'chip gold', x: X0, y: 1200 })}`, { enter: 'wipeU' });

  // DENIAL — kept by two governments, broken by one denial; ONE FOR EIGHT
  [a, b] = win('denial');
  p.scene(a, b + 0.4, `${hl(p, 'Kept by *two governments.*', a + 0.05, { size: 104, y: 300 })}
    ${hl(p, 'Broken by *one denial.*', c('broken by one denial'), { size: 104, y: 560 })}
    ${stampBig('ONE FOR EIGHT', b - 1.2, { x: 90, y: 900, size: 92 })}`, { enter: 'push' });

  endCard(p, at.endcard.T0 - 0.1, R.total, 'GOLD COAST PALAVA · SPECIAL No. 3', { what: 'Special' });
  captions(p, R);
  enrichSfx(p);
  p.html.push('<div class="bottomdeco"></div>');
  return { p, R };
}
