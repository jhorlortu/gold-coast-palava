// Social reel (9:16) — Edition 6, "The Soul of a Nation": voice + SFX only (no music, client rule), end card CTA only.
// Hook (what did Armstrong see in Accra?) → montage → 23 May 1956: the landing, the Tempos on the tarmac, 100,000 at the
// Old Polo Ground, "a woman like my mother", Black and Blue before Nkrumah → 1971 Soul to Soul → "Ghana's answer to
// Woodstock" → who owns Afrobeats? → Fela names Afrobeat in Accra → London adds the S → both names, Ghanaian company.
// Real verified photos, flags and silent archive clips (Ed6 v3 revision) over the Ed6 scene library re-blocked for portrait.
import { loadReel, captions, endCard, bannerP, enrichSfx, tallVid, X0 } from './rlib.mjs';
import { card, mono, H, fx, SFX1, r3 } from '/home/user/gcp/ed5/build/ed5.mjs';
import { fx6, bandstand, airfield, square, cinema } from '/home/user/gcp/ed6/build/kit6.mjs';
import { face, flag, place, CLIP } from '/home/user/gcp/ed6/build/real6.mjs';
const FONTS = '/home/user/gcp/ed5/build/node_modules/@fontsource';
const S5 = '/home/user/gcp/ed5/media/sfx';

export function build() {
  const { R, p, c: c0, at, win } = loadReel('/home/user/gcp/reels/ed6', 'FULL EDITION ON YOUTUBE');
  const c = (...qs) => { for (const q of qs) { try { return c0(q); } catch {} } throw new Error('no cue: ' + qs.join(' | ')); };
  p.css.push(`@font-face { font-family:'Special Elite'; src:url('${p.asset(FONTS + '/special-elite/files/special-elite-latin-400-normal.woff2')}') format('woff2'); }
.elite { font-family:'Special Elite', monospace; }`);
  // a 1920x1080 depiction filling the tall frame, centred on x = fxp of the landscape drawing
  const land = (html, fxp = 960, s = 1.7778) => `<div style="position:absolute;left:${r3(540 - fxp * s)}px;top:0;width:1920px;height:1080px;transform:scale(${s});transform-origin:0 0">${html}</div>`;
  const head = (kick, text, t, { y = 200, size = 64 } = {}) => card(p, `${mono(kick)}${H(p, text, t + 0.1, size)}`, t, { x: X0, y, w: 940 });
  const shade = (a = 0.3) => `<div style="position:absolute;inset:0;background:rgba(10,8,6,${a})"></div>`;
  const big = (word, t, { y, size = 150, col = 'var(--red)', id = p.id_('bw') } = {}) => { p.tl.push(`tl.fromTo("#${id}", {scale:.3, opacity:0}, {scale:1, opacity:1, duration:1.1, ease:"sp-heavy"}, ${r3(t)});`); p.ev(t); fx(p, SFX1 + '/boom.wav', t, -12);
    return `<div id="${id}" style="position:absolute;left:0;right:0;top:${y}px;display:flex;justify-content:center;opacity:0"><div style="font-family:'Playfair Display',serif;font-weight:900;font-size:${size}px;line-height:1;color:${col};background:#FCF5E8;border:6px solid #1A1612;padding:8px 30px;box-shadow:14px 16px 0 #1A1612">${word}</div></div>`; };

  // HOOK — what did a trumpeter from New Orleans see in Accra?
  let [a, b] = win('hook');
  p.scene(0, b, `${land(bandstand(p, 0, b + 0.6, { players: [['trumpet', 960, 470]], bpm: 96, theme: 'club50', seed: 61 }), 960)}${shade(0.25)}
    ${head('ACCRA · MAY 1956', 'What did a trumpeter from New Orleans *see in Accra?*', 0.1, { size: 66 })}
    ${face(p, 'armstrong', c('trumpeter from new', 'a trumpeter') + 0.2, { x: 250, y: 560, w: 580, h: 500, name: 'Louis Armstrong', role: '“SATCHMO” · NEW ORLEANS', flag: 'usa', rot: -2, pos: '74% 28%' })}
    ${p.chip('…that he finally knew where he came from?', c('where he came from', 'finally knew'), { kind: 'chip red', x: X0, y: 1350 })}`, { enter: 'cut', bg: 'none' });

  // THE MONTAGE
  [a, b] = win('brand');
  p.scene(a, b, bannerP(p, 'bnr', { t0: a + 0.1, until: b + 0.4, lockY: 800 }).html, { enter: 'iris', bg: 'paper' });

  // THE LANDING — 23 May 1956, ten months before Ghana; Louis, Lucille and the All Stars
  [a, b] = win('arrival');
  p.scene(a, b, `${land(airfield(p, a, b + 0.6, { landAt: a + 0.2, stopAt: a + 5 }), 1000)}
    ${head('WEDNESDAY, 23 MAY 1956', 'Touchdown in Accra, *Gold Coast.*', a + 0.1)}
    ${flag(p, 'goldcoast', c('ten months') - 0.05, { x: 700, y: 470, w: 230, rot: 4 })}
    ${face(p, 'lucille', c('his wife') - 0.1, { x: 90, y: 760, w: 900, h: 340, name: 'Louis and Lucille Armstrong', role: 'TOGETHER ON TOUR (1965)', rot: -1.5, pos: '50% 35%' })}`, { enter: 'wipeU', bg: 'none' });

  // THE TARMAC — E.T. Mensah's Tempos play him to the cars: All for You, Louie
  [a, b] = win('tarmac');
  p.scene(a, b, `${land(bandstand(p, a, b + 0.6, { players: [['trumpet', 760, 450], ['trumpet', 1000, 470], ['sax', 1240, 450], ['drums', 1480, 380]], bpm: 112, theme: 'club50', seed: 62 }), 1080)}
    ${head('ON THE TARMAC', 'E.T. Mensah’s Tempos *played him in.*', a + 0.1)}
    ${card(p, `${mono('THE TUNE, RENAMED FOR THE DAY')}<div style="font-family:'Playfair Display',serif;font-style:italic;font-weight:900;font-size:76px;line-height:1.05;color:var(--red)">“All for You, Louie”</div>`, c('all for you') - 0.1, { x: X0, y: 1100, w: 940, rot: -1 })}
    ${p.chip('Armstrong pulled out his trumpet and played along', c('pulled out his', 'played along'), { kind: 'chip gold', x: X0, y: 980 })}`, { enter: 'push', bg: 'none' });
  fx6(p, 'crowd.wav', a + 0.2, -24, Math.min(8, b - a));

  // THE OLD POLO GROUND — real 1957 newsreel of the same ground; about 100,000
  [a, b] = win('polo');
  const clipH = tallVid(p, CLIP('nn_crowd'), c('within hours') + 0.1, b, { x: 70, y: 520, w: 940, h: 700, rot: 1.5 });
  p.scene(a, b, `${head('THE OLD POLO GROUND, ACCRA', 'A free concert for *about 100,000.*', a + 0.1)}${clipH}
    ${card(p, `<div class="mono" style="font-size:26px;letter-spacing:.14em;line-height:1.5">THE SAME GROUND WHERE NKRUMAH WOULD<br><b style="color:var(--red)">DECLARE INDEPENDENCE · 6 MARCH 1957</b></div>`, c('the same ground') - 0.1, { x: X0, y: 1260, w: 940 })}
    ${p.stamp('≈ 100,000', c('a hundred thousand', 'hundred thousand'), { x: 560, y: 420, rot: -6, size: 60 })}`, { enter: 'wipeL' });
  fx6(p, 'crowd.wav', c('within hours'), -18, Math.min(8, b - a));

  // ACHIMOTA — a woman who looked like his late mother: "now I know I came from here"
  [a, b] = win('mother');
  p.scene(a, b, `${land(bandstand(p, a, b + 0.6, { players: [['dancerF', 700, 420], ['dancer', 960, 440], ['dancerF', 1220, 420, true]], bpm: 92, theme: 'dawn71', seed: 63 }), 960)}${shade(0.2)}
    ${head('AT ACHIMOTA', 'A woman who looked *like his late mother.*', a + 0.1)}
    <div id="${(() => { const id = p.id_('qt'); p.grow(id, c('now he knew', 'he told his') - 0.2, { rot: -1, from: 0.7, preset: 'default' }); fx(p, SFX1 + '/paper-slap.wav', c('now he knew', 'he told his'), -12); return id; })()}" class="quote" style="left:${X0}px;top:1000px;width:940px">${mono('HE TOLD HIS HOST, JAMES MOXON')}<div style="font-family:'Playfair Display',serif;font-style:italic;font-weight:900;font-size:72px;line-height:1.06;margin-top:10px">“Now I know <span style="color:var(--red)">I came from here.</span>”</div></div>`, { enter: 'iris', bg: 'none' });
  fx(p, SFX1 + '/heartbeat.wav', c('his late mother') - 0.2, -20, 2.5);

  // THE OPERA CINEMA — Black and Blue, Nkrumah moved
  [a, b] = win('opera');
  p.scene(a, b, `${land(cinema(p, a, b + 0.6, { seed: 64, performer: 'trumpet' }), 960)}
    ${head('THURSDAY, 24 MAY · THE OPERA CINEMA', 'He sang *“Black and Blue.”*', a + 0.1)}
    ${face(p, 'nkrumah', c('kwame nkrumah', 'prime minister') - 0.1, { x: 520, y: 640, w: 440, h: 500, name: 'Kwame Nkrumah', role: 'PRIME MINISTER, 1956', flag: 'goldcoast', rot: 3 })}
    ${face(p, 'murrow', c('murrows cameras', 'cameras caught') - 0.1, { x: 90, y: 760, w: 380, h: 440, name: 'Edward R. Murrow', role: 'CBS CAMERAS', flag: 'usa', rot: -3 })}
    ${p.chip('“what did I do to be so black and blue?”', c('the song that asks', 'what a man did'), { kind: 'chip light', x: X0, y: 520 })}`, { enter: 'push', bg: 'none' });

  // 1971 — Soul to Soul on Black Star Square: Pickett, Ike and Tina
  [a, b] = win('soul');
  p.scene(a, b, `${land(bandstand(p, a, b + 0.6, { players: [['singer', 960, 470], ['guitar', 700, 400], ['bass', 1220, 400], ['drums', 1460, 360]], bpm: 104, theme: 'soul71', seed: 65, crowdY: 960 }), 1000)}
    ${head('BLACK STAR SQUARE · 6 MARCH 1971', 'Soul to Soul: *all night long.*', a + 0.1)}
    ${face(p, 'pickett', c('wilson pickett') + 0.1, { x: 80, y: 560, w: 400, h: 520, name: 'Wilson Pickett', role: '“SOUL BROTHER NUMBER TWO”', flag: 'usa', rot: -3, pos: '48% 9%' })}
    ${face(p, 'iketina', c('ike and tina') - 0.05, { x: 520, y: 700, w: 480, h: 520, name: 'Ike &amp; Tina Turner', role: 'AWAKE AFTER 2 A.M.', flag: 'usa', rot: 3, pos: '50% 25%' })}
    ${p.chip('fans charging the stage', c('charging the stage', 'fans charging'), { kind: 'chip red', x: 520, y: 560 })}
    ${p.chip('a quiet crowd wakes up after 2 a.m.', c('after two in', 'woke up after') - 0.2, { kind: 'chip gold', x: X0, y: 1370 })}`, { enter: 'cut', bg: 'none' });
  fx6(p, 'crowd.wav', c('charging the stage', 'fans charging'), -14, 3);

  // WOODSTOCK — the real square
  [a, b] = win('woodstock');
  p.scene(a, b, `${head('THE DAILY GRAPHIC CALLED IT', 'Ghana’s answer *to Woodstock.*', a + 0.05)}
    ${place(p, 'bss_wide', a + 0.15, b + 0.5, { x: 70, y: 620, w: 940, h: 640, caption: 'BLACK STAR SQUARE, ACCRA', rot: -1.5 })}`, { enter: 'wipeU' });

  // ROUND TWO — who owns Afrobeats? Ghana v Nigeria
  [a, b] = win('round2');
  p.scene(a, b, `${head('ROUND TWO', 'Who owns the story *of Afrobeats?*', a + 0.05, { size: 80 })}
    ${flag(p, 'ghana', a + 0.5, { x: 70, y: 780, w: 420, rot: -4 })}${flag(p, 'nigeria', a + 1.0, { x: 560, y: 820, w: 420, rot: 4 })}
    <div style="position:absolute;left:0;right:0;top:1340px;text-align:center;font-family:'Playfair Display',serif;font-weight:900;font-size:90px;color:var(--red)">v</div>`, { enter: 'push' });
  fx(p, SFX1 + '/bell.wav', a + 0.3, -12); fx(p, SFX1 + '/bell.wav', a + 0.65, -14);

  // FELA — learned his trade in Olaiya's band; in an Accra nightclub he names it Afrobeat
  [a, b] = win('fela');
  p.scene(a, b, `${head('ACCRA · THE LATE 1960s', 'In an Accra nightclub, *Fela names his sound.*', a + 0.1)}
    ${face(p, 'fela', c('a young fela', 'young fela') + 0.1, { x: 270, y: 500, w: 540, h: 470, name: 'Fela Kuti', role: 'LAGOS · LEARNED HIS TRADE IN OLAIYA’S BAND', flag: 'nigeria', rot: 2, pos: '50% 14%' })}
    ${p.chip('learned his trade in Victor Olaiya’s band', c('in olaiyas band', 'learned his trade'), { kind: 'chip gold', x: X0, y: 1110 })}
    ${p.chip('not to be filed under James Brown’s soul', c('james browns', 'would not be filed'), { kind: 'chip light', x: X0, y: 1200 })}
    ${big('AFROBEAT', c('afrobeat') - 0.15, { y: 1290, size: 130 })}`, { enter: 'wipeL' });
  fx6(p, 'pulse.wav', c('fela gave it') - 0.8, -16);

  // LONDON 2011 — a DJ of Ghanaian heritage adds an S
  [a, b] = win('esss');
  const sDrop = p.id_('sd'); const tS = c('added an s') + 0.3;
  p.tl.push(`tl.set("#${sDrop}", {visibility:"hidden"}, 0); tl.set("#${sDrop}", {visibility:"visible"}, ${r3(tS)});`); p.tl.push(`tl.fromTo("#${sDrop}", {y:-900, rotation:-30}, {y:0, rotation:0, duration:${1.2}, ease:"sp-playful"}, ${r3(tS)});`); p.ev(tS); fx(p, S5 + '/thump.wav', tS + 0.3, -6); fx(p, SFX1 + '/pop-3.wav', tS + 0.35, -12);
  p.scene(a, b, `${head('LONDON · APRIL 2011', 'A DJ of Ghanaian heritage *adds an S.*', a + 0.1)}
    ${flag(p, 'uk', c('a london dj') + 0.1, { x: 90, y: 620, w: 400, rot: -4 })}${flag(p, 'ghana', c('ghanaian heritage') + 0.1, { x: 580, y: 650, w: 380, rot: 3 })}
    <div style="position:absolute;left:0;right:0;top:1060px;display:flex;justify-content:center"><div style="display:flex;align-items:baseline;font-family:'Playfair Display',serif;font-weight:900;font-size:150px;line-height:1.1;background:#FCF5E8;border:6px solid #1A1612;box-shadow:14px 16px 0 #1A1612;padding:6px 26px"><span>AFROBEAT</span><span id="${sDrop}" style="display:inline-block;color:var(--red)">S</span></div></div>`, { enter: 'push' });

  // BOTH NAMES — given in Ghanaian company. E no be small thing.
  [a, b] = win('both');
  p.scene(a, b, `${card(p, `<div style="font-family:'Playfair Display',serif;font-weight:900;font-size:110px;line-height:1;color:var(--red)">AFROBEAT</div>${mono('ACCRA · LATE 1960s', { size: 24, color: 'var(--ink)' })}`, a + 0.1, { x: X0, y: 260, w: 940 })}
    ${card(p, `<div style="font-family:'Playfair Display',serif;font-weight:900;font-size:110px;line-height:1;color:var(--red)">AFROBEATS</div>${mono('LONDON · 2011', { size: 24, color: 'var(--ink)' })}`, a + 0.4, { x: X0, y: 560, w: 940 })}
    ${card(p, H(p, 'Both given *in Ghanaian company.*', c('ghanaian company', 'were given in') - 0.3, 66), c('ghanaian company', 'were given in') - 0.4, { x: X0, y: 880, w: 940 })}
    ${p.stamp('E NO BE SMALL THING', c('e no be small', 'small thing') - 0.05, { x: 140, y: 1210, rot: -5, size: 60 })}`, { enter: 'iris' });

  endCard(p, at.endcard.T0 - 0.1, R.total, 'GOLD COAST PALAVA · EDITION 6', { html: 'Watch the full edition on YouTube<br><span style="color:var(--red)">— link in bio</span>' });
  captions(p, R);
  enrichSfx(p);
  p.html.push('<div class="bottomdeco"></div>');
  return { p, R };
}
