// Social reel (9:16) — Special No. 5, "The Paper and the Throne": the client's voice + SFX, no music, ~1:58.
// Opens on the flag that turned white, then the five coups question, the 1960 paper, Kulungugu, the 1964 amendment,
// the 1966 coup (three portraits), the one per cent, the commissioner over the wall, Rawlings, and the end card.
import fs from 'node:fs';
import { loadReel, captions, hl, kick, nameCard, counter, tallPic, endCard, bannerP, enrichSfx, X0, SP } from './rlib.mjs';
const M = '/home/user/gcp/sp5/media', PS = '/home/user/gcp/project/media/sfx';
const img = (k) => [`${M}/real/${k}.jpg`, `${M}/art/${k}.jpg`, k].find((f) => fs.existsSync(f));
const n3 = (v) => +(+v).toFixed(3);
export const CLIPS = [];
// one star path, centred in the middle band (R=26, centre 150,102.4, band 67–133)
const STAR = 'M150.0,76.5 L155.8,94.4 L174.7,94.4 L159.4,105.6 L165.3,123.5 L150.0,112.4 L134.7,123.5 L140.6,105.6 L125.3,94.4 L144.2,94.4z';
const flag = (mid) => `<svg viewBox="0 0 300 200" style="position:absolute;inset:0;width:100%;height:100%"><rect width="300" height="67" fill="#CE1126"/><rect y="67" width="300" height="66" fill="${mid}"/><rect y="133" width="300" height="67" fill="#006B3F"/><path d="${STAR}" fill="#000"/></svg>`;

export function build() {
  const { R, p, c, at, win } = loadReel('/home/user/gcp/reels/sp5', 'FULL EDITION ON YOUTUBE');
  const fx = (f, t, db = -16, len) => p.sfx.push({ file: f.startsWith('/') ? f : `${PS}/${f}`, T: n3(t), db, ...(len ? { len } : {}) });
  // a flag card: gold band first, the white band lands on cue
  const flagCard = (a, whiteAt, { y = 520, w = 940, until } = {}) => {
    const h = Math.round(w * 2 / 3), id = p.id_('fl'), id2 = p.id_('fw');
    p.grow(id, a, { from: 0.9, dy: 40 });
    p.grow(id2, whiteAt, { from: 1.0, dy: 0, preset: 'snappy' });
    fx('stamp-1.mp3', whiteAt, -10);
    return `<div id="${id}" style="position:absolute;left:${X0 + (940 - w) / 2}px;top:${y}px;width:${w}px;height:${h}px;box-shadow:0 30px 50px -20px rgba(60,40,10,.5);overflow:hidden;border:6px solid var(--ink)">${flag('#FCD116')}</div>
    <div id="${id2}" style="position:absolute;left:${X0 + (940 - w) / 2}px;top:${y}px;width:${w}px;height:${h}px;overflow:hidden;border:6px solid var(--ink)">${flag('#FFFFFF')}</div>`;
  };

  const todayFlag = (t) => { const id = p.id_('tf'); p.grow(id, t, { from: 0.9, dy: 40 });
    return `<div id="${id}" style="position:absolute;left:${X0 + 150}px;top:1000px;width:640px;height:427px;box-shadow:0 30px 50px -20px rgba(60,40,10,.5);overflow:hidden;border:6px solid var(--ink)">${flag('#FCD116')}</div>`; };

  // HOOK
  let [a, b] = win('hook');
  const white = c('white in the place'), one = c('colours of one'), con = c('constitution itself');
  p.scene(0, b, `${kick(p, 'GHANA · THE 1960s', 0.1)}
    ${hl(p, 'It was not a *filter.*', 0.15, { size: 112, y: 280 })}
    ${flagCard(c('flag carried') - 0.1, white, { y: 560 })}
    ${p.chip('one party’s colours', one, { kind: 'chip red', x: X0, y: 1250 })}
    ${p.chip('written into the constitution', con - 0.3, { kind: 'chip gold', x: X0, y: 1340 })}`, { enter: 'cut', bg: 'paper' });
  fx(`${M}/sfx/wa-notify.wav`, 0.1, -14);

  // BRAND
  [a, b] = win('brand');
  p.scene(a, b, bannerP(p, 'bnr', { t0: a + 0.1, until: b + 0.4, lockY: 800 }).html, { enter: 'iris', bg: 'paper' });

  // LOOK — five coups, one constitution since 1993
  [a, b] = win('look');
  p.scene(a, b, `${kick(p, 'THE QUESTION', a + 0.05)}
    ${counter(p, 5, c('five'), { size: 260, color: 'var(--red)', y: 330, label: 'SUCCESSFUL COUPS · 1966–1981' })}
    ${tallPic(p, img('street65'), a + 0.2, { y: 640, h: 420, until: b, pos: '50% 40%' })}
    ${p.chip('one constitution since 1993', c('one constitution'), { kind: 'chip gold', x: X0, y: 1090 })}
    ${hl(p, 'How did we get *here?*', c('how did we'), { size: 92, y: 1170 })}`, { enter: 'wipeL' });

  // PAPER — Article 10
  [a, b] = win('paper');
  p.scene(a, b, `${kick(p, 'THE 1960 CONSTITUTION', a + 0.05)}
    ${hl(p, 'A man’s name *in the law.*', c('mans name'), { size: 96, y: 280 })}
    ${tallPic(p, img('nkrumah-portrait'), a + 0.2, { y: 620, h: 620, until: b, pos: '50% 25%' })}
    ${nameCard(p, c('kwame nkrumah'), 'Kwame Nkrumah', 'appointed first President', { y: 1270, w: 860 })}`, { enter: 'wipeU' });

  // KULUNGUGU
  [a, b] = win('kul');
  p.scene(a, b, `${kick(p, 'KULUNGUGU · 1 AUGUST 1962', a + 0.05)}
    ${hl(p, 'An attack on *the President.*', a + 0.1, { size: 92, y: 280 })}
    ${tallPic(p, img('nkrumah-car'), a + 0.2, { y: 600, h: 480, until: b, pos: '50% 45%' })}
    ${p.chip('talks with Upper Volta’s president', c('returning from'), { kind: 'chip light', x: X0, y: 1110 })}
    ${p.chip('Tenkodogo → Kulungugu', c('tenkodogo'), { kind: 'chip light', x: X0, y: 1200 })}
    ${p.chip('his convoy stopped for schoolchildren', c('convoy stopped'), { kind: 'chip gold', x: X0, y: 1290 })}
    ${p.stamp('HE SURVIVED', c('he survived'), { x: 330, y: 740, rot: -8, size: 60 })}`, { enter: 'iris' });
  fx(`${M}/sfx/siren.wav`, c('a bomb went'), -18, 3);

  // THE 1964 AMENDMENT
  [a, b] = win('refer');
  const stripe = c('middle stripe');
  p.scene(a, b, `${kick(p, '1964 · ACT 224', a + 0.05)}
        ${hl(p, 'The *amendment.*', a + 0.1, { size: 100, y: 280 })}
    ${p.chip('Act 224', c('act twotwofour') - 0.1, { kind: 'chip light', x: X0, y: 440 })}
    ${p.chip('Convention People’s Party = the only party', c('one party', { after: at.refer.T0 }) + 0.1, { kind: 'chip red', x: X0, y: 540 })}
    ${p.chip('any judge removable', c('remove any judge'), { kind: 'chip light', x: X0, y: 630 })}
    ${flagCard(stripe - 1.6, stripe, { y: 800, w: 900 })}`, { enter: 'wipeL' });

  // COUP — Kotoka, Afrifa, Harlley
  [a, b] = win('coup');
  const W3 = 300, G = 20, xs = [X0, X0 + W3 + G, X0 + 2 * (W3 + G)];
  p.scene(a, b, `${kick(p, 'ACCRA · 24 FEBRUARY 1966', a + 0.05)}
    ${hl(p, 'Before *dawn.*', c('before dawn'), { size: 110, y: 280 })}
    ${tallPic(p, img('kotoka'), c('colonel emmanuel kotoka') - 0.1, { x: xs[0], y: 520, w: W3, h: 440, until: b, pos: '50% 20%' })}
    ${tallPic(p, img('afrifa'), c('major akwasi afrifa') - 0.1, { x: xs[1], y: 520, w: W3, h: 440, until: b, pos: '50% 20%' })}
    ${tallPic(p, img('harlley'), c('john harlley') - 0.1, { x: xs[2], y: 520, w: W3, h: 440, until: b, pos: '50% 20%' })}
    ${p.chip('Kotoka', c('colonel emmanuel kotoka'), { kind: 'chip light', x: xs[0], y: 990 })}
    ${p.chip('Afrifa', c('major akwasi afrifa'), { kind: 'chip light', x: xs[1], y: 990 })}
    ${p.chip('Harlley', c('john harlley'), { kind: 'chip light', x: xs[2], y: 990 })}
    ${p.stamp('OPERATION COLD CHOP', c('operation cold chop') - 0.1, { x: 100, y: 1180, rot: -6, size: 62 })}`, { enter: 'wipeU' });
  fx(`${M}/sfx/siren.wav`, a + 0.3, -20, 3);

  // THE ONE PER CENT
  [a, b] = win('onepc');
  p.scene(a, b, `${kick(p, 'HERE’S THE ONE PER CENT', a + 0.05)}
    ${tallPic(p, img('afrifa'), a + 0.2, { x: 200, y: 360, w: 680, h: 760, until: b, pos: '50% 20%' })}
    ${nameCard(p, c('major afrifa'), 'Major Afrifa', 'due before a court-martial', { y: 1150, w: 860 })}
    ${p.chip('the very next morning', c('very next morning') - 0.2, { kind: 'chip red', x: X0, y: 1330 })}`, { enter: 'iris' });

  // THE WALL — Abban
  [a, b] = win('wall');
  p.scene(a, b, `${kick(p, 'THE ELECTORAL COMMISSIONER', a + 0.05)}
    ${nameCard(p, c('justice isaac'), 'Justice I. K. Abban', 'Electoral Commissioner', { y: 400, w: 860 })}
    ${p.stamp('INTO HIDING', c('went into hiding'), { x: 200, y: 700, rot: -6, size: 84 })}
    ${p.chip('rather than declare the regime’s figures', c('rather than declare'), { kind: 'chip light', x: X0, y: 1000 })}
    ${p.chip('over the commission’s wall', c('commissions wall'), { kind: 'chip gold', x: X0, y: 1100 })}`, { enter: 'wipeL' });

  // TWIST — Rawlings
  [a, b] = win('twist');
  p.scene(a, b, `${kick(p, '31 DECEMBER 1981', a + 0.05)}
    ${counter(p, 27, c('twenty seven'), { size: 200, color: 'var(--red)', y: 300, suffix: ' months', label: 'THE THIRD REPUBLIC LASTED' })}
    ${tallPic(p, img('rawlings81'), a + 0.3, { y: 700, h: 600, until: b, pos: '50% 25%' })}
    ${p.stamp('RAWLINGS CAME BACK', c('rawlings came back') - 0.1, { x: 100, y: 1320, rot: -6, size: 60 })}`, { enter: 'wipeU' });
  fx('stamp-2.mp3', c('rawlings came back'), -8);

  // DANGER
  [a, b] = win('danger');
  p.scene(a, b, `${kick(p, 'ACROSS THE RECORD', a + 0.05)}
    ${hl(p, 'Across *the record…*', a + 0.1, { size: 100, y: 280 })}
    ${tallPic(p, img('former-parliament'), a + 0.4, { y: 500, h: 420, until: b, pos: '50% 50%' })}
    ${p.chip('not the long reign', c('not the long') - 0.1, { kind: 'chip light', x: X0, y: 950 })}
    ${hl(p, 'The exit *nobody planned.*', c('the exit nobody'), { size: 92, y: 1040 })}
    ${p.chip('a pattern, not a prophecy', c('that is a pattern'), { kind: 'chip gold', x: X0, y: 1310 })}`, { enter: 'iris' });

  // FELL
  [a, b] = win('fell');
  p.scene(a, b, `${kick(p, 'THE PAPER AND THE THRONE', a + 0.05)}
    ${hl(p, 'The paper *fell.*', a + 0.1, { size: 120, y: 280 })}
    ${tallPic(p, img('origstatue'), a + 0.2, { y: 620, h: 700, until: b, pos: '50% 30%' })}
    ${p.chip('and every throne the soldiers sat on', c('every throne'), { kind: 'chip red', x: X0, y: 1350 })}`, { enter: 'wipeL' });

  // KEEP
  [a, b] = win('keep');
  p.scene(a, b, `${hl(p, 'Whether it is good enough is *your argument.*', a + 0.1, { size: 88, y: 360 })}
    ${hl(p, 'Keep it *in the open.*', c('keep it in'), { size: 120, y: 760 })}
    ${todayFlag(a + 0.3)}`, { enter: 'push' });

  endCard(p, at.endcard.T0 - 0.1, R.total, 'GOLD COAST PALAVA · SPECIAL No. 5', { what: 'Special', html: 'Watch the full edition on YouTube<br><span style="color:var(--red)">— link in bio</span>' });
  captions(p, R);
  enrichSfx(p);
  p.html.push('<div class="bottomdeco"></div>');
  return { p, R };
}
