// Edition 6 sections: Lead Story, The Wire, The Palava Desk, Then v Now, Team Aside, Editor's Note, Letters, Dispatch.
// Music moments: wherever the voice names a style, the mix carries an original in that style (plan.py "music") and the
// screen shows it being played (bandstand / turntable / meters). At each break the music swells and a "now playing" tag
// names the style.
import { SP } from '/home/user/gcp/build/lib.mjs';
import { livingNest } from '/home/user/gcp/ed2/build/nestlive.mjs';
import { film82 } from '/home/user/gcp/ed5/build/ed5c.mjs';
import { soldier } from '/home/user/gcp/ed5/build/ed5d.mjs';
import { art, head, nameCard as nameCard0, counter, card, mono, H, nestBed, pin, fx, cs, SFX1, r3, TABLE, timeline, split, st1 } from '/home/user/gcp/ed5/build/ed5.mjs';
// ed5's nameCard slides from xPercent:-120, which leaves narrow cards peeking at the left edge before they enter: hide until the slide starts
const nameCard = (p, at, o) => { const h = nameCard0(p, at, o); const id = h.match(/id="([^"]+)"/)[1]; p.tl.push(`tl.set("#${id}", {visibility:"hidden"}, 0); tl.set("#${id}", {visibility:"visible"}, ${r3(at)});`); return h; };
import { make, brk, playing, suspense, note, qcard, SEGMENTS, P as PARTS } from './ed6.mjs';
import { banner, BANNER_CSS } from '/home/user/gcp/build/banner.mjs';
import { face, flag, place, clip } from './real6.mjs';
import { fx6, SFX6, mul, loop, bandstand, turntable, meters, coastMap, traveller, trumpetIcon, airfield, square, tv56, clockFace, console_, ADINKRA, carGrid, hand, shellac, phoneBack, cassette, reelDeck, cinema, musician, PLACES6 } from './kit6.mjs';

const S5 = '/home/user/gcp/ed5/media/sfx/';
const svgF = (inner) => `<svg style="position:absolute;left:0;top:0;overflow:visible" width="1920" height="1080" viewBox="0 0 1920 1080">${inner}</svg>`;
// a roadside place board with a pulsing pin (like Ed5's, with a free second line)
const sign = (p, at, name, sub, { x = 1300, y = 300, w = 520 } = {}) => {
  const id = p.id_('rs'), sg = p.id_('sg');
  p.tl.push(`tl.fromTo("#${id}", {scaleY:0}, {scaleY:1, duration:${SP.default}, ease:"sp-default"}, ${r3(at)});`); p.ev(at);
  p.tl.push(`tl.fromTo("#${id}-b", {rotation:-14, y:-60}, {rotation:-2, y:0, duration:${SP.snappy}, ease:"sp-snappy"}, ${r3(at + 0.18)});`);
  fx(p, SFX1 + '/knock.wav', at + 0.2, -16); fx(p, 'pin.wav', at + 0.5, -14);
  const rings = [0, 1, 2].map((k) => { const rid = `${sg}-r${k}`;
    p.tl.push(`tl.fromTo("#${rid}", {scale:.2, opacity:.9}, {scale:2.6, opacity:0, duration:1.5, ease:"none", repeat:6}, ${r3(at + 0.6 + k * 0.5)});`);
    return `<div id="${rid}" style="position:absolute;left:-40px;top:-40px;width:80px;height:80px;border-radius:50%;border:5px solid #E9C46A;opacity:0"></div>`; }).join('');
  p.tl.push(`tl.fromTo("#${sg}", {scale:0, y:-40}, {scale:1, y:0, duration:${SP.snappy}, ease:"sp-snappy"}, ${r3(at + 0.5)});`);
  return `<div id="${id}" style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${Math.round(w * 1.0)}px;transform-origin:50% 100%">
    <div style="position:absolute;left:${w / 2 - 12}px;top:120px;width:24px;bottom:0;background:linear-gradient(90deg,#5C5F63,#9EA2A6,#5C5F63)"></div>
    <div id="${id}-b" style="position:absolute;left:0;top:90px;width:${w}px;padding:18px 20px;background:#1F6B3A;border:6px solid #F2F2F2;border-radius:10px;box-shadow:0 18px 30px -10px rgba(0,0,0,.7);text-align:center;transform-origin:50% 0">
      <div style="font-family:'GCP Round',sans-serif;font-weight:700;font-size:${Math.round(Math.min(w / 7.4, w * 1.18 / name.length))}px;letter-spacing:.06em;color:#FFFFFF;line-height:1;white-space:nowrap">${name}</div>
      <div class="mono" style="font-size:20px;color:#DDEBDD;letter-spacing:.3em;margin-top:6px">${sub}</div></div>
    <div id="${sg}" style="position:absolute;left:${w / 2}px;top:20px">${rings}<svg width="70" height="90" viewBox="0 0 70 90" style="position:absolute;left:-35px;top:-80px"><path d="M35 88 C 20 60, 4 46, 4 32 A31 31 0 1 1 66 32 C 66 46, 50 60, 35 88 Z" fill="#A4241B" stroke="#FCF5E8" stroke-width="5"/><circle cx="35" cy="32" r="11" fill="#FCF5E8"/></svg></div></div>`;
};
// pops in (spring) — for any html block
// a block that rises into place inside a card when it is said (spring, no fade-only enter)
const rise = (p, html, at) => { const id = p.id_('rs'); p.tl.push(`tl.fromTo("#${id}", {y:46, opacity:0}, {y:0, opacity:1, duration:${SP.default}, ease:"sp-default"}, ${r3(at)});`); p.ev(at); fx(p, SFX1 + '/pop-1.wav', at, -22); return `<div id="${id}" style="opacity:0">${html}</div>`; };
const pop = (p, html, at, { x, y, w, rot = 0, snd = SFX1 + '/pop-2.wav', db = -16, preset = 'playful' } = {}) => { const id = p.id_('pp');
  p.tl.push(`tl.fromTo("#${id}", {opacity:0}, {opacity:1, duration:0.08, ease:"none"}, ${r3(at)});`);
  p.tl.push(`tl.fromTo("#${id}", {scale:0.3, rotation:${rot + (p.uid % 2 ? -14 : 14)}, y:40}, {scale:1, rotation:${rot}, y:0, duration:${SP[preset]}, ease:"sp-${preset}"}, ${r3(at)});`);
  p.ev(at); if (snd) fx(p, snd, at + 0.03, db);
  return `<div id="${id}" style="position:absolute;left:${x}px;top:${y}px;${w ? `width:${w}px;` : ''}opacity:0;transform-origin:50% 70%">${html}</div>`; };
// a silhouette player as an inline svg (for cards)
const fig = (kind, w = 160, col = '#1A1612') => `<svg viewBox="-160 -340 320 350" width="${w}" style="display:block;overflow:visible">${musician(kind, col)}</svg>`;
// lights out over a whole frame at t (padlock / dead stop)
const blackout = (p, at, op = 0.92) => { const id = p.id_('bo'); p.tl.push(`tl.set("#${id}", {opacity:${op}}, ${r3(at)});`); p.ev(at); return `<div id="${id}" style="position:absolute;inset:0;background:#000;opacity:0;pointer-events:none"></div>`; };
// the walking brass band: walkers cross the frame from right to left, bobbing in step
const march = (p, t0, t1, { y = 900, h = 330, n = 6, from = 1900, to = -300, col = '#141210' } = {}) => {
  const id = p.id_('mr'), beat = 60 / 112;
  p.tl.push(`tl.fromTo("#${id}", {x:${from}}, {x:${to}, duration:${r3(t1 - t0 + 0.6)}, ease:"none"}, ${r3(t0)});`);
  const ws = Array.from({ length: n }, (_, i) => { const wid = `${id}-w${i}`; loop(p, `#${wid}`, { y: 0 }, { y: -9 }, beat / 2, t0 + (i % 2) * beat / 2, t1);
    return `<g transform="translate(${i * 190} ${y}) scale(${r3(-h / 300)} ${r3(h / 300)})"><g id="${wid}">${musician(i % 2 ? 'walkerHorn' : 'walkerTrumpet', col)}</g></g>`; }).join('');
  return `<svg id="${id}" style="position:absolute;left:0;top:0;overflow:visible" width="1920" height="1080">${ws}</svg>`;
};
// a typed list card (ledger, passenger list, setlist): rows appear typed at their cues; optional red mark per row
const ledger = (p, title, rows, { x, y, w = 820, size = 34, mark = null, at = null, hand6 = false } = {}) => {
  const body = rows.map(([txt, t, red]) => { const id = p.id_('lg'); if (t != null) { p.tl.push(`tl.fromTo("#${id}", {opacity:0, x:-20}, {opacity:1, x:0, duration:${SP.snappy}, ease:"sp-snappy"}, ${r3(t)});`); p.ev(t); fx(p, S5 + 'key.wav', t, -20); if (mark) fx6(p, 'stamp-ink.wav', t + 0.35, -18); }
    return `<div id="${id}" style="display:flex;align-items:center;justify-content:space-between;border-bottom:2px dashed rgba(26,22,18,.35);padding:8px 0;${t != null ? 'opacity:0' : ''}"><span class="${red && hand6 ? 'hand' : 'elite'}" style="font-size:${red && hand6 ? size * 1.5 : size}px;color:${red ? 'var(--red)' : '#1A1612'}">${txt}</span>${mark ? `<span style="font-family:'IBM Plex Mono',monospace;font-weight:700;font-size:18px;letter-spacing:.14em;color:var(--red);border:3px solid var(--red);padding:2px 10px;transform:rotate(-6deg)">${mark}</span>` : ''}</div>`; }).join('');
  return card(p, `${mono(title)}<div style="margin-top:10px">${body}</div>`, at, { x, y, w });
};

// ===============================================================================================================
// LEAD STORY — "The sound before the state"
export function lead() {
  const [p, c, s] = make('lead');
  const b = (...q) => cs(c, ...q);
  const [bh, bhd] = brk(s, 'highlife'), [bp, bpd] = brk(s, 'padlock');
  const k2 = b('the dance bands and') - 0.3, k3 = b('and its great carrier') - 0.1, k4 = b('the tempos in 1948') - 0.2, k5 = b('from 1950 the tempos') - 0.1,
    k6 = b('lagos dance bands') - 0.1, k7 = b('and by the'), k8 = b('then politics found') - 0.1, k9 = b('and cut records') - 0.1, k10 = b('the state put highlife') - 0.1,
    k11 = b('it took bands along') - 0.1, k12 = b('and in 1962') - 0.05, k13 = b('in 1961 it even') - 0.1, k14 = b('but the thing be say') - 0.1, k15 = bp + bpd, k16 = b('kept touring concert') - 0.1, k17 = b('and the police briefly') - 0.1;
  // 1 — the sound: a 1950s club bandstand, highlife bed comes up under the voice
  p.scene(0, k2, `${bandstand(p, 0, k2, { players: [['guitar', 620, 400], ['trumpet', 960, 440], ['conga', 1300, 400, true]], bpm: 118, theme: 'club50', seed: 11 })}
    ${card(p, `${mono('LEAD STORY')}${H(p, 'The sound *before the state.*', 0.25, 76)}`, 0.1, { x: 110, y: 120, w: 980 })}
    ${p.chip('early twentieth century · along our coast', b('highlife grew up'), { kind: 'chip gold', x: 110, y: 420 })}
    ${flag(p, 'ghana', b('along our coast', 'our coast'), { x: 110, y: 520, w: 170 })}`, { bg: 'none', enter: 'cut', drift: 0.03 });
  // 2 — the coast: Cape Coast, Sekondi, Accra
  const cm = coastMap(p, { bbox: [-3.3, 4.0, 1.4, 7.0], countries: ['Ghana', 'Togo', "Côte d'Ivoire"], pins: [
    { place: 'Cape Coast', at: b('of cape coast', 'cape coast') }, { place: 'Sekondi', at: b('sekondi'), dy: 20 }, { place: 'Accra', at: b('and accra') }] });
  p.scene(k2, k3, `${cm.html}
    ${card(p, `${mono('DANCE BANDS · GUITAR BANDS')}<div style="display:flex;gap:20px;align-items:flex-end;margin-top:8px">${fig('trumpet', 150)}${fig('guitar', 170)}${fig('conga', 150)}</div>${H(p, 'Brass and guitars learned *to swing.*', b('where brass and'), 40)}`, b('where brass and') - 0.2, { x: 1180, y: 560, w: 620 })}`, { bg: 'none', enter: 'wipeL', drift: 0.03 });
  // 3 — E.T. Mensah of Ussher Town (no photograph: a trumpeter in the spot)
  p.scene(k3, k4, `${bandstand(p, k3, k4 + 0.6, { players: [['trumpet', 1000, 520]], bpm: 118, theme: 'club50', seed: 12, crowd: false })}
    ${sign(p, b('from ussher town', 'ussher town'), 'USSHER TOWN', 'ACCRA', { x: 1340, y: 130, w: 460 })}
    ${place(p, 'jamestown_1950s', b('from ussher town', 'ussher town') + 0.5, k4, { x: 1250, y: 330, w: 560, caption: 'OLD ACCRA · 1950s', rot: 2 })}
    ${nameCard(p, b('named emmanuel', 'emmanuel tettey'), { x: 110, y: 560, role: 'THE GREAT CARRIER · TRUMPETER', name: 'Emmanuel Tettey Mensah', note: 'E.T. to everybody' })}`, { bg: 'none', enter: 'push', drift: 0.02 });
  // 4 — the Tempos, 1948: full band, jazz touch → the music swells (break)
  const poster = p.id_('po'); p.grow(poster, k4 + 0.15, { rot: -3, preset: 'heavy', from: 0.6 }); fx(p, S5 + 'thump.wav', k4 + 0.3, -12);
  p.scene(k4, k5, `${bandstand(p, k4, k5 + 0.6, { players: [['sax', 420, 380], ['trumpet', 700, 400], ['guitar', 980, 390], ['bass', 1240, 400], ['drums', 1540, 380]], bpm: 118, theme: 'club50', seed: 13, sign: 'The Tempos' })}
    <div id="${poster}" style="position:absolute;left:110px;top:200px;width:430px;background:#F1E2B8;border:5px solid #1A1612;box-shadow:12px 14px 0 #1A1612;padding:24px 22px;text-align:center;transform:rotate(-3deg)">
      <div class="mono" style="font-size:20px;letter-spacing:.24em;color:var(--red);font-weight:700">TONIGHT · DANCE</div>
      <div style="font-family:'Playfair Display',serif;font-weight:900;font-size:50px;line-height:1">E.T. MENSAH</div><div style="font-family:'Playfair Display',serif;font-style:italic;font-size:30px">and his</div>
      <div style="font-family:'Playfair Display',serif;font-weight:900;font-size:66px;line-height:1;color:var(--red)">TEMPOS</div><div class="elite" style="font-size:26px;margin-top:8px">ACCRA · 1948</div></div>
    ${p.chip('+ a jazz touch', b('its jazz touch', 'jazz touch'), { kind: 'chip red', x: 150, y: 700 })}
    ${playing(p, bh + 0.05, 'Highlife', 'ACCRA · 1950s', { x: 1290, y: 880 })}`, { bg: 'none', enter: 'cut', drift: 0.03 });
  // 5 — toured Nigeria from 1950, again and again
  const rp = coastMap(p, { bbox: [-3.0, 4.0, 5.2, 8.6], countries: ['Ghana', 'Togo', 'Benin', 'Nigeria', "Côte d'Ivoire"], hi: ['Ghana', 'Nigeria'],
    pins: [{ place: 'Accra', at: k5 + 0.1 }, { place: 'Lagos', at: k5 + 1.4, left: true }],
    routes: [{ pts: ['Accra', 'Lagos'], at: k5 + 0.4, dur: 1.4 }, { pts: [[-0.2, 5.5], [3.3, 6.45]], at: b('again and again') - 0.1, dur: 0.9, w: 5 }, { pts: [[-0.15, 5.6], [3.4, 6.6]], at: b('again and again') + 0.4, dur: 0.9, w: 5 }] });
  const [ax, ay] = rp.P(PLACES6.Accra), [lx, ly] = rp.P(PLACES6.Lagos);
  p.scene(k5, k6, `${rp.html}${traveller(p, trumpetIcon(110), [[ax, ay - 40], [(ax + lx) / 2, Math.min(ay, ly) - 140], [lx, ly - 40]], k5 + 0.4, k5 + 1.9, { w: 110 })}
    ${card(p, `${mono('FROM 1950')}${H(p, 'The Tempos tour *Nigeria.*', k5 + 0.2, 56)}`, k5 + 0.1, { x: 110, y: 110, w: 760 })}
    ${flag(p, 'ghana', k5 + 0.2, { x: 110, y: 300, w: 150 })}${flag(p, 'nigeria', b('toured nigeria', 'nigeria again') , { x: 320, y: 300, w: 150, rot: 3 })}`, { bg: 'none', enter: 'wipeL', drift: 0.02 });
  // 6 — Lagos still played swing and ballroom → by the mid-fifties highlife joins the setlist
  p.scene(k6, k8, `${bandstand(p, k6, k8, { players: [['dancer', 520, 380], ['dancerF', 640, 360, true], ['dancer', 1240, 380], ['dancerF', 1360, 360, true]], bpm: 138, theme: 'club50', seed: 14, sign: 'Lagos · Ballroom', crowd: false })}
    ${ledger(p, 'A LAGOS BAND’S SETLIST', [['Swing', b('swing and ballroom')], ['Ballroom · foxtrot', b('and ballroom') + 0.3], ['+ Highlife', b('adding highlife'), true]], { x: 110, y: 330, w: 560, mark: null, at: k7, hand6: true })}
    ${p.chip('just to keep their dancers', b('just to keep'), { kind: 'chip gold', x: 110, y: 800 })}
    ${flag(p, 'nigeria', b('nigerian bands'), { x: 1620, y: 150, w: 170, rot: 4 })}`, { bg: 'none', enter: 'push', drift: 0.02 });
  fx(p, SFX1 + '/pop-3.wav', b('adding highlife') + 0.1, -14);
  // 7 — politics finds the music: a CPP rally, then the record
  p.scene(k8, k9, `${bandstand(p, k8, k9 + 0.6, { players: [['singer', 1240, 420], ['trumpet', 1500, 400, true], ['guitar', 1720, 380, true]], bpm: 118, theme: 'day50', seed: 21, crowdY: 960 })}
    <div style="position:absolute;left:0;top:0;width:1920px;height:1080px">${svgF(Array.from({ length: 16 }, (_, i) => `<path d="M${i * 128} 80 L ${i * 128 + 64} 150 L ${i * 128 + 128} 80 Z" fill="${['#A4241B', '#C8962F', '#2E7D32'][i % 3]}" stroke="#1A1612" stroke-width="3"/>`).join('') + `<path d="M0 80 L1920 80" stroke="#1A1612" stroke-width="4"/>`)}</div>
    ${card(p, H(p, 'Then politics *found the music.*', k8 + 0.1, 66), k8, { x: 110, y: 200, w: 960 })}
    ${p.chip('Convention People’s Party rallies', b('convention peoples', 'convention'), { kind: 'chip red', x: 110, y: 470 })}`, { bg: 'none', enter: 'wipeU', drift: 0.03 });
  fx6(p, 'crowd.wav', k8 + 0.5, -24, 5);
  p.scene(k9, k10, `${TABLE([960, 520])}${turntable(p, k9, k10 + 0.6, { x: 560, y: 160, w: 800, label: ['Ghana Freedom Highlife', 'E.T. MENSAH · TEMPOS'], armAt: k9 + 0.5 })}
    ${card(p, H(p, 'A whole *cultural machine.*', b('cultural machine', 'whole cultural') - 0.1, 52), b('nkrumah repaid') - 0.1, { x: 110, y: 820, w: 820, pad: '18px 28px' })}
    ${face(p, 'nkrumah', b('nkrumah repaid') - 0.1, { x: 110, y: 120, w: 300, name: 'Kwame Nkrumah', role: 'PRIME MINISTER', flag: 'ghana', rot: -2 })}
    ${clip(p, 'nn_cheer', b('after independence') - 0.2, k10, { x: 1340, y: 170, w: 500, rot: 3, caption: 'GHANA · 6 MARCH 1957' })}`, { bg: 'none', enter: 'cut', drift: 0.03 });
  // 8 — on the books: a ledger of state employers, each stamped
  const inst = [['Cocoa Marketing Board', 'cocoa marketing'], ['Black Star Line', 'the black star line'], ['State Hotels', 'the state hotels'], ['Armed Forces', 'the armed forces'], ['Workers Brigade', 'the workers brigade'], ['Farmers Council', 'the farmers council']];
  p.scene(k10, k11, `${ledger(p, 'ON THE BOOKS · BANDS AND CONCERT PARTIES', inst.map(([t, q]) => [t, b(q)]), { x: 110, y: 130, w: 1000, size: 50, mark: 'BAND', at: k10 + 0.1 })}
    ${pop(p, fig('trumpet', 220), b('highlife bands') , { x: 1300, y: 200 })}${pop(p, fig('dancerF', 200), b('and concert parties', 'concert parties'), { x: 1560, y: 230 })}
    ${meters(p, k10, k11 + 0.6, { x: 1240, y: 700, w: 560, h: 220, n: 14, bpm: 118, seed: 8 })}`, { enter: 'wipeL' });
  // 9 — trips abroad, a recording studio, radio and television
  const pl = `<svg viewBox="0 0 300 120" width="360"><path d="M10 60 L 260 54 Q 296 58 296 64 Q 290 72 260 72 L 10 70 Z" fill="#1A1612"/><path d="M110 64 L 170 64 L 120 118 L 96 118 Z M120 58 L 170 58 L 130 4 L 106 4 Z M14 62 L 4 26 L 30 26 L 50 62 Z" fill="#1A1612"/></svg>`;
  const plid = p.id_('pl'); p.tl.push(`tl.fromTo("#${plid}", {x:-500, y:60}, {x:0, y:0, duration:${SP.heavy}, ease:"sp-heavy"}, ${r3(k11 + 0.1)});`); fx6(p, 'prop.wav', k11, -20, 3);
  p.scene(k11, k12, `${card(p, `${mono('OFFICIAL TRIPS ABROAD')}<div id="${plid}" style="margin:30px 0 10px">${pl}</div><div style="display:flex;gap:12px">${fig('trumpet', 80)}${fig('guitar', 90)}${fig('drums', 90)}</div>`, k11, { x: 110, y: 220, w: 500 })}
    ${card(p, `${mono('A GOVERNMENT RECORDING STUDIO')}<div style="position:relative;height:440px">${reelDeck(p, b('built a government'), k12 + 0.6, { x: 0, y: 20, w: 500 })}</div>`, b('built a government') - 0.1, { x: 690, y: 220, w: 560 })}
    ${card(p, `${mono('RADIO · TELEVISION')}<div style="display:flex;align-items:flex-end;gap:10px;margin-top:20px">${art(p, 'radio', b('put local music'), { abs: false, w: 190, life: 'bob', until: k12 })}<div style="position:relative;width:240px;height:220px">${tv56(p, b('and television'), k12 + 0.6, { x: 0, y: 0, w: 240 })}</div></div>`, b('put local music') - 0.1, { x: 1330, y: 220, w: 520 })}`, { enter: 'push' });
  // 10 — Ghana Dance Ensemble, Legon, 1962
  p.scene(k12, k13, `${bandstand(p, k12, k13 + 0.6, { players: [['conga', 360, 360], ['dancerF', 700, 380], ['dancer', 940, 400], ['dancerF', 1180, 380, true], ['conga', 1540, 360, true]], bpm: 126, theme: 'day50', seed: 15, crowd: false })}
    ${place(p, 'balme', b('at legon', 'legon') - 0.1, k13, { x: 1180, y: 120, w: 620, caption: 'UNIVERSITY OF GHANA · LEGON', rot: 2 })}
    ${card(p, `${mono('1962')}${H(p, 'The Ghana *Dance Ensemble.*', b('founded the ghana') - 0.1, 54)}`, k12 + 0.1, { x: 110, y: 130, w: 780 })}`, { bg: 'none', enter: 'wipeU', drift: 0.03 });
  // 11 — 1961: it poured the concrete — Black Star Square rises
  p.scene(k13, k14, `${square(p, k13, k14, { buildAt: b('poured the concrete') - 0.2, seed: 22 })}
    ${card(p, `${mono('1961')}${H(p, 'It even poured *the concrete.*', k13 + 0.1, 56)}`, k13, { x: 110, y: 110, w: 820 })}
    ${p.chip('Black Star Square', b('black star square'), { kind: 'chip red', x: 110, y: 830 })}
    ${p.chip('finished in time for the Queen’s visit', b('finished in time'), { kind: 'chip gold', x: 110, y: 930 })}
    ${place(p, 'bss_arch', b('black star square') - 0.1, k14, { x: 1060, y: 110, w: 560, caption: 'BLACK STAR SQUARE · ACCRA', rot: -2 })}
    ${face(p, 'queen', b('the queens visit', 'queens visit') - 0.1, { x: 1560, y: 430, w: 250, name: 'Queen Elizabeth II', role: 'VISIT · NOV 1961', flag: 'uk', rot: 3 })}`, { bg: 'none', enter: 'cut', drift: 0.03 });
  fx(p, S5 + 'grind.wav', b('poured the concrete'), -18); fx(p, S5 + 'thump.wav', b('poured the concrete') + 1.8, -12);
  // 12 — a stage built by one government can be locked by the next: the padlock snaps shut, the music dies
  const lk = b('can be locked', 'locked by the next');
  p.scene(k14, k15, `${bandstand(p, k14, bp, { players: [['sax', 520, 380], ['trumpet', 820, 400], ['guitar', 1100, 390], ['drums', 1420, 380]], bpm: 118, theme: 'club50', seed: 16 })}
    ${blackout(p, bp, 0.86)}
    ${card(p, H(p, 'A stage built by one government…', k14 + 0.4, 50), k14 + 0.2, { x: 110, y: 110, w: 960 })}
    ${art(p, 'padlock', lk - 0.1, { x: 760, y: 330, w: 400, rot: -4, life: 'jiggle', until: bp, sfx: null })}
    ${card(p, H(p, '…can be locked *by the next.*', lk, 56), lk - 0.1, { x: 820, y: 860, w: 960 })}`, { bg: 'none', enter: 'cut', drift: 0.02 });
  fx6(p, 'padlock.wav', bp - 0.02, -6); fx6(p, 'hush.wav', bp + 0.3, -18); fx(p, SFX1 + '/heartbeat.wav', bp + 0.4, -18);
  // 13 — the coup, 24 February 1966 (suspense)
  suspense(p, k15 - 0.6, s.dur + 0.2, -19);
  p.scene(k15, k16, `<div style="position:absolute;inset:0;background:radial-gradient(ellipse 60% 55% at 78% 72%, #8A6A3A 0%, #3A3428 40%, #0B0D12 80%)"></div><div style="position:absolute;left:0;right:0;top:980px;bottom:0;background:#08090C"></div>
    ${svgF([soldier(1300, 980, 520), soldier(1520, 980, 500, { flip: true }), soldier(1720, 980, 470)].join(''))}
    ${card(p, `<div class="elite" style="font-size:48px">${p.typed('24 FEBRUARY 1966 · THE COUP', k15 + 0.1, { cps: 20, cls: 'elite' })}</div>`, k15, { x: 110, y: 120, w: 1060 })}
    ${ledger(p, 'ORDERS OF THE NEW REGIME', [['Two entertainment unions: dissolved', b('the soldiers dissolved', 'dissolved the two')]], { x: 110, y: 400, w: 1000, size: 36 })}`, { bg: 'none', enter: 'cut', drift: 0.03 });
  fx(p, S5 + 'boots-wet.wav', k15 + 1.0, -20); fx(p, S5 + 'hit.wav', k15 + 0.15, -12);
  // 14 — touring concert parties off the roads for three weeks: a lorry stopped at a barrier, a calendar
  const lorry = `<svg viewBox="0 0 560 300" width="620"><rect x="10" y="60" width="380" height="170" rx="10" fill="#C8962F" stroke="#1A1612" stroke-width="6"/><text x="200" y="130" text-anchor="middle" font-family="Caveat, cursive" font-weight="700" font-size="44" fill="#A4241B">Concert Party</text><text x="200" y="180" text-anchor="middle" font-family="Caveat, cursive" font-weight="700" font-size="34" fill="#1A1612">Tonight!</text><path d="M390 110 L 480 110 L 540 170 L 540 230 L 390 230 Z" fill="#7A2E24" stroke="#1A1612" stroke-width="6"/><path d="M410 124 L 470 124 L 510 168 L 410 168 Z" fill="#9FB4C4" stroke="#1A1612" stroke-width="4"/><circle cx="110" cy="240" r="44" fill="#1A1612"/><circle cx="460" cy="240" r="44" fill="#1A1612"/><circle cx="110" cy="240" r="16" fill="#8C8F96"/><circle cx="460" cy="240" r="16" fill="#8C8F96"/></svg>`;
  const bar = p.id_('br'); p.tl.push(`tl.fromTo("#${bar}", {rotation:-80}, {rotation:0, duration:${SP.snappy}, ease:"sp-snappy"}, ${r3(k16 + 0.6)});`); fx(p, S5 + 'kachunk.wav', k16 + 0.7, -12);
  p.scene(k16, k17, `<div style="position:absolute;inset:0;background:linear-gradient(180deg,#C9B48A 0%,#E2CFA2 55%,#8A7A5E 56%,#6B5A3E 100%)"></div>
    ${pop(p, lorry, k16 + 0.1, { x: 250, y: 420, snd: null, preset: 'default' })}
    <div style="position:absolute;left:1000px;top:560px;width:30px;height:200px;background:#5C5F63"></div>
    <div id="${bar}" style="position:absolute;left:1015px;top:570px;width:700px;height:40px;transform-origin:0 50%;background:repeating-linear-gradient(90deg,#A4241B 0 70px,#F7F1E3 70px 140px);border:4px solid #1A1612"></div>
    ${card(p, `${mono('CONCERT PARTIES OFF THE ROADS')}<div style="font-family:'Playfair Display',serif;font-weight:900;font-size:120px;line-height:1">${counter(p, b('for three weeks', 'three weeks'), 3, { size: 120, sfx: 'tick.wav' })} weeks</div>`, b('off the roads') - 0.2, { x: 1160, y: 140, w: 640 })}`, { bg: 'none', enter: 'wipeL', drift: 0.03 });
  // 15 — the comedian behind bars: a jester's hat in a cell
  const jester = `<svg viewBox="0 0 400 300" width="440"><path d="M60 250 Q 70 120 130 60 Q 150 150 200 160 Q 250 150 270 60 Q 330 120 340 250 Z" fill="#A4241B" stroke="#1A1612" stroke-width="7"/><path d="M200 160 L 200 40" stroke="#1A1612" stroke-width="7"/><circle cx="130" cy="56" r="20" fill="#C8962F" stroke="#1A1612" stroke-width="5"/><circle cx="270" cy="56" r="20" fill="#C8962F" stroke="#1A1612" stroke-width="5"/><circle cx="200" cy="32" r="20" fill="#C8962F" stroke="#1A1612" stroke-width="5"/><rect x="50" y="240" width="300" height="34" rx="8" fill="#C8962F" stroke="#1A1612" stroke-width="6"/></svg>`;
  const bars = p.id_('cb'); p.tl.push(`tl.fromTo("#${bars}", {y:-1100}, {y:0, duration:${SP.heavy}, ease:"sp-heavy"}, ${r3(b('locked up ajax', 'briefly locked'))});`); fx(p, S5 + 'key-lock.wav', b('locked up ajax', 'briefly locked') + 0.4, -10);
  p.scene(k17, s.dur, `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 40% 40%, #3A3A40, #121216)"></div>
    ${pop(p, jester, k17 + 0.1, { x: 540, y: 300, snd: SFX1 + '/bell.wav', db: -22, preset: 'default' })}
    <div id="${bars}" style="position:absolute;left:300px;top:140px;width:900px;height:800px;background:repeating-linear-gradient(90deg, transparent 0 80px, #2A2C30 80px 104px);border-top:24px solid #2A2C30;border-bottom:24px solid #2A2C30"></div>
    ${nameCard(p, b('ajax bukana'), { x: 1080, y: 640, role: 'COMEDIAN · NKRUMAH’S “COURT JESTER”', name: 'Ajax Bukana', note: 'briefly locked up by the police' })}`, { bg: 'none', enter: 'cut', drift: 0.03 });
  return p;
}

// ===============================================================================================================
// THE WIRE — Wednesday, 23 May 1956, Accra
export function wire() {
  const [p, c, s] = make('wire');
  const b = (...q) => cs(c, ...q);
  const [bt, btd] = brk(s, 'tarmac'), [bb, bbd] = brk(s, 'blackandblue'), [bl, bld] = brk(s, 'lugano');
  const k2 = b('a plane carrying') - 0.1, k3 = b('the trip was not') - 0.1, k3b = b('detour from a tour', 'two-day detour') - 0.1, k4 = b('mensahs tempos met') - 0.5, k5 = b('within hours') - 0.1,
    k6 = b('and the next day') - 0.1, k7 = b('at achimota') - 0.1, k8 = b('among the dancers') - 0.1, k9 = b('on thursday the twenty-fourth') - 0.1, k10 = bb + bbd,
    k11 = b('the world that week') - 0.1, k12 = bl + bld;
  // 1 — dateline (suspense)
  suspense(p, 0, k2 + 0.5, -20); fx6(p, 'suspense.wav', 0.2, -14);
  p.scene(0, k2, `${film82(p, 0, k2, airfield(p, 0, k2, { crowdN: false, seed: 31, plane: false }), { seed: 61 })}
    ${card(p, `<div class="elite" style="font-size:50px;line-height:1.2">${p.typed('WEDNESDAY, 23 MAY 1956 · ACCRA, GOLD COAST', 0.4, { cps: 18, cls: 'elite' })}</div>`, 0.2, { x: 110, y: 130, w: 1300 })}
    ${p.chip('ten months before there was a Ghana', b('ten months before'), { kind: 'chip red', x: 110, y: 420 })}
    ${flag(p, 'goldcoast', 2.2, { x: 1500, y: 290, w: 230, rot: -4 })}
    ${flag(p, 'ghana', b('there was a ghana', 'was a ghana'), { x: 110, y: 540, w: 230, rot: 3 })}`, { bg: 'none', enter: 'cut', drift: 0.02 });
  // 2 — the plane touches down; tens of thousands waiting
  p.scene(k2, k3, `${film82(p, k2, k3, airfield(p, k2, k3, { landAt: k2, stopAt: k2 + 5.5, seed: 32 }), { seed: 62 })}
    ${ledger(p, 'PASSENGER LIST', [['Louis Armstrong', b('louis armstrong')], ['his wife, Lucille', b('his wife')], ['his All Stars', b('his all stars', 'all stars')]], { x: 110, y: 110, w: 600, size: 34, at: k2 + 0.1 })}
    ${p.chip('tens of thousands were waiting', b('and tens of thousands', 'tens of thousands'), { kind: 'chip gold', x: 110, y: 420 })}
    ${face(p, 'armstrong', b('louis armstrong') - 0.1, { x: 800, y: 110, w: 300, name: 'Louis Armstrong', role: '“SATCHMO” · NEW ORLEANS', flag: 'usa', rot: -2, pos: '74% 28%' })}
    ${face(p, 'lucille', b('his wife') - 0.1, { x: 1200, y: 170, w: 560, h: 370, name: 'Louis and Lucille Armstrong', role: 'TOGETHER ON TOUR (1965)', rot: 2, pos: '50% 35%' })}
    ${place(p, 'accra_station_rd_1957', b('touched down in accra', 'down in accra') - 0.1, k3, { x: 110, y: 560, w: 560, caption: 'ACCRA, GOLD COAST · 1957', rot: -2 })}`, { bg: 'none', enter: 'cut', drift: 0.02 });
  fx6(p, 'crowd.wav', b('tens of thousands') - 0.2, -18, 4);
  // 3 — not a government's idea: Murrow and the CBS cameras
  const cam = `<svg viewBox="0 0 300 380" width="300"><rect x="60" y="40" width="170" height="120" rx="10" fill="#1A1612"/><circle cx="100" cy="30" r="40" fill="none" stroke="#1A1612" stroke-width="14"/><circle cx="190" cy="30" r="40" fill="none" stroke="#1A1612" stroke-width="14"/><rect x="230" y="80" width="60" height="44" fill="#1A1612"/><circle cx="292" cy="102" r="20" fill="#3A3A40" stroke="#1A1612" stroke-width="6"/><path d="M145 160 L 60 370 M145 160 L 150 370 M145 160 L 240 370" stroke="#1A1612" stroke-width="12" stroke-linecap="round"/></svg>`;
  p.scene(k3, k3b, `${card(p, H(p, 'Not a government’s *idea at all.*', k3 + 0.1, 66), k3, { x: 110, y: 130, w: 980 })}
    ${nameCard(p, b('edward r', 'edward'), { x: 110, y: 560, role: 'AMERICAN BROADCASTER · CBS', name: 'Edward R. Murrow', note: 'talked Armstrong into the trip' })}
    ${pop(p, cam, b('edward r') + 0.9, { x: 1440, y: 360, snd: S5 + 'shutter.wav', db: -14 })}
    ${face(p, 'murrow', b('edward r', 'edward') - 0.1, { x: 1020, y: 250, w: 320, role: 'CBS · BROADCASTER', flag: 'usa', rot: 2 })}`, { enter: 'wipeU' });
  const eu = coastMap(p, { bbox: [-14, 2, 16, 61], countries: ['United Kingdom', 'Ireland', 'France', 'Spain', 'Portugal', 'Morocco', 'Algeria', 'Mali', 'Mauritania', 'Niger', 'Ghana', "Côte d'Ivoire", 'Burkina Faso', 'Nigeria', 'Libya', 'Italy', 'Germany'], hi: ['Ghana', 'United Kingdom'],
    pins: [{ place: 'London', ll: [-0.12, 51.5], label: 'BRITAIN · ON TOUR', at: k3b + 0.1 }, { place: 'Accra', at: k3b + 1.5, label: 'ACCRA · 2 DAYS' }], routes: [{ pts: [[-0.12, 51.5], 'Accra'], at: k3b + 0.4, dur: 1.4 }] });
  p.scene(k3b, k4, `${eu.html}
    ${flag(p, 'uk', b('a tour of britain', 'of britain') - 0.1, { x: 110, y: 200, w: 170, rot: -3 })}
    ${card(p, `${mono('MURROW’S IDEA')}${H(p, 'A two-day detour *from a tour of Britain.*', k3b + 0.2, 46)}`, k3b + 0.1, { x: 110, y: 380, w: 560 })}
    ${p.chip('so his CBS cameras could film it', b('his cbs cameras', 'cbs cameras'), { kind: 'chip gold', x: 110, y: 700 })}
    ${card(p, `${mono('A DOCUMENTARY, 1957')}<div style="display:flex;gap:24px;align-items:center;margin-top:10px"><svg width="150" height="150" viewBox="0 0 150 150"><circle cx="75" cy="75" r="70" fill="#3A3A40" stroke="#1A1612" stroke-width="6"/>${[0, 60, 120, 180, 240, 300].map((d) => `<circle cx="75" cy="30" r="14" fill="#C9CCD1" transform="rotate(${d} 75 75)"/>`).join('')}<circle cx="75" cy="75" r="12" fill="#C9CCD1"/></svg><div style="font-family:'Playfair Display',serif;font-weight:900;font-style:italic;font-size:54px;line-height:1">Satchmo<br>the Great</div></div>`, b('satchmo the great', 'satchmo') - 0.2, { x: 1100, y: 640, w: 680 })}`, { bg: 'none', enter: 'wipeL', drift: 0.02 });
  // 4 — the Tempos on the tarmac: the brass walks him to the cars (break: brass)
  p.scene(k4, k5, `${film82(p, k4, k5, `${airfield(p, k4, k5, { landAt: k4, stopAt: k4 + 0.01, crowdN: true, seed: 33 })}${march(p, b('walked him to', 'as the brass') - 2.5, k5, { y: 1000, h: 360 })}`, { seed: 63 })}
    ${card(p, `${mono('ON THE TARMAC · A TUNE RENAMED FOR THE DAY')}<div style="font-family:'Playfair Display',serif;font-weight:900;font-style:italic;font-size:64px;line-height:1.05;margin-top:6px">${p.words(p.id_('af'), '“All for You, *Louie*”', b('all for you') - 0.05, { stagger: 0.12 })}</div>`, k4 + 0.1, { x: 110, y: 110, w: 900 })}
    ${pop(p, fig('trumpet', 300, '#0A0908'), b('pulled out his trumpet', 'pulled out'), { x: 1450, y: 300, snd: SFX1 + '/pop-3.wav', db: -16 })}
    ${playing(p, bt + 0.05, 'Brass band', 'ACCRA AIRPORT · 1956', { x: 1290, y: 880 })}`, { bg: 'none', enter: 'cut', drift: 0.02 });
  // 5 — the Old Polo Ground: a crowd of about a hundred thousand
  p.scene(k5, k6, `${film82(p, k5, k6, `<div style="position:absolute;inset:0;background:linear-gradient(180deg,#D9CBA8 0%,#EADDBF 40%,#9A9478 41%,#7A7458 100%)"></div>${svgF('<rect x="760" y="360" width="400" height="60" fill="#3A3426"/>' + `<g transform="translate(960 360) scale(0.6)">${musician('trumpet', '#1A1612')}</g>`)}
      <div style="position:absolute;left:0;top:-300px;width:1920px;height:1080px">${crowdShift(5)}</div><div style="position:absolute;left:0;top:-150px;width:1920px;height:1080px">${crowdShift(6)}</div>${crowdShift(7)}`, { seed: 64 })}
    ${sign(p, b('the old polo', 'old polo ground'), 'OLD POLO GROUND', 'ACCRA · FREE CONCERT', { x: 1320, y: 120, w: 500 })}
    ${card(p, `${mono('6 MARCH 1957')}${H(p, 'Here, Nkrumah would *declare independence.*', b('the same ground') + 0.1, 44)}`, b('the same ground') - 0.1, { x: 110, y: 110, w: 860 })}
    ${clip(p, 'nn_crowd', b('the same ground') + 0.2, b('the same ground') + 4.3, { x: 1060, y: 330, w: 740, rot: 2, caption: 'THE OLD POLO GROUND · 6 MARCH 1957' })}
    ${card(p, `${mono('A CROWD COUNTED AT ABOUT')}${counter(p, b('about a hundred thousand', 'a hundred thousand'), 100000, { size: 120, sfx: 'tick.wav' })}`, b('before a crowd', 'a crowd counted') - 0.1, { x: 110, y: 560, w: 760 })}`, { bg: 'none', enter: 'push', drift: 0.02 });
  fx6(p, 'crowd.wav', b('before a crowd', 'a crowd counted'), -16, 4);
  // 6 — jammed with E.T. at the Paramount club (two trumpets facing)
  p.scene(k6, k7, `${bandstand(p, k6, k7 + 0.6, { players: [['trumpet', 780, 480], ['trumpet', 1180, 480, true], ['bass', 1500, 400], ['drums', 400, 380]], bpm: 126, theme: 'club50', seed: 17, sign: 'Paramount' })}
    ${card(p, `${mono('THE NEXT DAY')}${H(p, 'He jammed *with E.T.*', k6 + 0.2, 60)}`, k6 + 0.1, { x: 110, y: 280, w: 620 })}
    ${place(p, 'people2/etm_invite', b('own paramount', 'paramount club') - 0.3, k7, { x: 1220, y: 150, w: 580, h: 437, caption: 'THE REAL INVITATION · PARAMOUNT, MAY 1956', rot: 3, zoom: 1.05 })}`, { bg: 'none', enter: 'cut', drift: 0.03 });
  // 7 — Achimota: the dancers came out; Lucille danced beside an old man from the north (drums 12/8 under)
  p.scene(k7, k8, `${bandstand(p, k7, k8 + 0.6, { players: [['conga', 300, 360], ['dancer', 640, 400], ['dancerF', 820, 380, true], ['dancer', 1120, 400, true], ['dancerF', 1300, 380], ['conga', 1640, 360, true]], bpm: 126, theme: 'day50', seed: 18, crowd: false })}
    ${sign(p, k7 + 0.1, 'ACHIMOTA', 'ACCRA', { x: 110, y: 120, w: 420 })}
    ${pin(p, 'Lucille', 820, 520, b('and lucille') + 0.1, 30, -90)}${pin(p, 'an old man from the north', 1120, 500, b('an old man') , 30, -90)}`, { bg: 'none', enter: 'wipeU', drift: 0.03 });
  fx6(p, 'crowd.wav', k7 + 0.4, -26, 4);
  // 8 — a woman who looked exactly like his late mother
  const fade = p.id_('fd'); p.tl.push(`tl.to("#${fade}", {opacity:.75, duration:1.2, ease:"power1.inOut", immediateRender:false}, ${r3(b('a woman who'))});`);
  const lit = p.id_('lt'); p.tl.push(`tl.fromTo("#${lit}", {opacity:0, scale:.6}, {opacity:1, scale:1, duration:${SP.heavy}, ease:"sp-heavy"}, ${r3(b('a woman who') + 0.2)});`); p.ev(b('a woman who'));
  p.scene(k8, k9, `${bandstand(p, k8, k9 + 0.6, { players: [['dancer', 380, 400], ['dancerF', 640, 380, true], ['dancer', 1240, 400, true], ['dancerF', 1500, 380]], bpm: 126, theme: 'day50', seed: 19, crowd: false })}
    <div id="${fade}" style="position:absolute;inset:0;background:#1A120A;opacity:0"></div>
    <div id="${lit}" style="position:absolute;left:700px;top:240px;width:520px;height:760px;background:radial-gradient(ellipse 50% 50% at 50% 60%, rgba(255,220,150,.75), transparent 70%)">${svgF(`<g transform="translate(260 680) scale(1.4)">${musician('dancerF', '#2A1A0E')}</g>`).replace('width="1920" height="1080" viewBox="0 0 1920 1080"', 'width="520" height="760" viewBox="0 0 520 760"')}</div>
    ${nameCard(p, b('james moxon', 'his host'), { x: 110, y: 110, role: 'HIS HOST', name: 'James Moxon' })}
    ${card(p, H(p, 'Now he knew he had come *from here, way back.*', b('that now he knew', 'now he knew'), 50), b('that now he knew', 'now he knew') - 0.15, { x: 1160, y: 640, w: 700 })}`, { bg: 'none', enter: 'cut', drift: 0.03 });
  fx(p, SFX1 + '/heartbeat.wav', b('a woman who') + 0.4, -20);
  // 9 — the Opera Cinema, Thursday: Black and Blue; the Prime Minister in the audience, moved (break: blues)
  const warm = p.id_('wm'); p.tl.push(`tl.fromTo("#${warm}", {opacity:0}, {opacity:1, duration:1.4, ease:"power1.inOut"}, ${r3(b('visibly moved') - 0.4)});`); p.ev(b('visibly moved'));
  p.scene(k9, k10, `${cinema(p, k9, k10, { performer: 'singer', bpm: 66 })}
    <div id="${warm}" style="position:absolute;left:740px;top:700px;width:440px;height:300px;background:radial-gradient(ellipse at 50% 50%, rgba(255,210,140,.45), transparent 70%);opacity:0"></div>
    ${card(p, `<div class="elite" style="font-size:40px">${p.typed('THURSDAY, 24 MAY · THE OPERA CINEMA', k9 + 0.2, { cps: 22, cls: 'elite' })}</div>`, k9 + 0.05, { x: 110, y: 110, w: 1000 })}
    ${pin(p, 'Prime Minister Kwame Nkrumah, in the audience', 940, 820, b('with prime minister') + 0.2, -200, 60)}
    ${face(p, 'nkrumah', b('with prime minister') - 0.1, { x: 110, y: 290, w: 280, name: 'Kwame Nkrumah', role: 'PRIME MINISTER, 1956', flag: 'goldcoast', rot: -3, out: b('sang black and blue', 'black and blue') + 2.5 })}
    ${card(p, `${mono('HE SANG')}<div style="font-family:'Playfair Display',serif;font-weight:900;font-style:italic;font-size:64px;line-height:1">“Black and Blue”</div>`, b('sang black and blue', 'black and blue'), { x: 1220, y: 280, w: 580 })}
    ${playing(p, bb + 0.05, 'Blues', 'OPERA CINEMA · 1956', { x: 1290, y: 600 })}`, { bg: 'none', enter: 'wipeU', drift: 0.02 });
  fx6(p, 'murmur2.wav', k9 + 0.3, -26, 3);
  // 10 — flew out on the 25th
  p.scene(k10, k11, `${film82(p, k10, k11, airfield(p, k10, k11, { landAt: k10 + 0.2, stopAt: k11 + 0.3, takeoff: true, crowdN: true, seed: 34 }), { seed: 65 })}
    ${card(p, `${mono('FRIDAY, 25 MAY 1956')}${H(p, 'Armstrong *flies out.*', k10 + 0.2, 60)}`, k10 + 0.1, { x: 110, y: 110, w: 700 })}`, { bg: 'none', enter: 'cut', drift: 0.02 });
  // 11 — the world that week: Lugano, the first Eurovision Song Contest, on one live broadcast (break: chanson)
  const tvAt = b('sang into one', 'one live television') - 0.2;
  p.scene(k11, k12, `${card(p, `${mono('THE WORLD THAT WEEK · THURSDAY, 24 MAY 1956')}${H(p, 'Lugano, *Switzerland.*', b('in lugano') - 0.1, 60)}`, k11 + 0.05, { x: 110, y: 110, w: 900 })}
    ${sign(p, b('in lugano'), 'LUGANO', 'SWITZERLAND', { x: 110, y: 330, w: 380 })}
    ${flag(p, 'switzerland', b('switzerland') - 0.1, { x: 540, y: 330, w: 120, rot: 4 })}
    ${['netherlands', 'switzerland', 'belgium', 'germany', 'france', 'luxembourg', 'italy'].map((k, i) => flag(p, k, b('seven european') + i * 0.16, { x: 110 + i * 132, y: 800, w: 92, rot: (i % 2 ? 3 : -3), db: -22 })).join('')}
    ${face(p, 'assia', b('lys assia', 'assia') - 0.1, { x: 690, y: 262, w: 200, name: 'Lys Assia', role: 'SWITZERLAND · 1957', flag: 'switzerland', rot: 3 })}
    <div style="position:absolute;left:1100px;top:150px;width:700px;height:620px">${tv56(p, k11, k12 + 0.6, { x: 0, y: 0, w: 680, liveAt: tvAt })}</div>
    ${p.chip('7 countries · 1 live broadcast · the first Eurovision Song Contest', b('seven european') , { kind: 'chip gold', x: 110, y: 960 })}
    ${card(p, `${mono('WINNER · THE HOST COUNTRY')}<div style="font-family:'Playfair Display',serif;font-weight:900;font-size:46px;line-height:1.05">Lys Assia · <i>“Refrain”</i></div>`, b('lys assia', 'assia won', 'won with a song'), { x: 560, y: 660, w: 500, pad: '16px 26px' })}
    ${playing(p, bl + 0.05, 'Chanson', 'LUGANO · 1956', { x: 1290, y: 800 })}`, { enter: 'push' });
  // 12 — Europe stitching nations back together; Accra imagining one that did not exist yet
  const stitch = p.id_('stt'), dots = p.id_('dt'), gh = coastMap(p, { w: 420, h: 440, bbox: [-3.4, 4.6, 1.3, 11.3], countries: ['Ghana'], hi: [], sea: '#FCF5E8', land: '#FCF5E8' });
  p.tl.push(`tl.fromTo("#${stitch}", {strokeDashoffset:1000}, {strokeDashoffset:0, duration:1.8, ease:"power1.inOut"}, ${r3(b('to stitch nations', 'stitch nations'))});`);
  p.tl.push(`tl.fromTo("#${dots}", {opacity:0}, {opacity:1, duration:1.2, ease:"power1.inOut"}, ${r3(b('to imagine a nation', 'imagine a nation'))});`);
  fx(p, S5 + 'pencil.wav', b('stitch nations') + 0.1, -18, 1.6);
  p.scene(k12, s.dur, `${card(p, `${mono('EUROPE', { color: 'var(--ink)' })}${H(p, 'Music to *stitch nations back together.*', b('europe was using') - 0.05, 40)}<svg width="660" height="260" viewBox="0 0 660 260" style="margin-top:20px"><path d="M20 130 Q 160 60 330 130 T 640 130" fill="none" stroke="#1A1612" stroke-width="5" stroke-dasharray="4 10"/><path id="${stitch}" pathLength="1000" d="M20 110 L40 150 L60 110 L80 150 L100 110 L120 150 L140 110 L160 150 L180 110 L200 150 L220 110 L240 150 L260 110 L280 150 L300 110 L320 150 L340 110 L360 150 L380 110 L400 150 L420 110 L440 150 L460 110 L480 150 L500 110 L520 150 L540 110 L560 150 L580 110 L600 150 L620 110 L640 150" fill="none" stroke="#A4241B" stroke-width="7" stroke-dasharray="1000" style="stroke-dashoffset:1000"/></svg>`, b('europe was using') - 0.2, { x: 110, y: 160, w: 780 })}
    ${card(p, `${mono('ACCRA', { color: 'var(--ink)' })}${H(p, 'Music to imagine *a nation not yet born.*', b('accra was using') - 0.05, 40)}<div id="${dots}" style="position:relative;width:420px;height:440px;margin:10px auto 0;opacity:0">${gh.html.replace('stroke-width="2"', 'stroke-width="5" stroke-dasharray="10 12"')}</div>`, b('accra was using') - 0.2, { x: 1010, y: 160, w: 780 })}`, { enter: 'wipeL' });
  return p;
}
// stacked crowd strips (Polo Ground), drawn with seeds
import { crowdStrip } from '/home/user/gcp/ed5/build/ed5d.mjs';
const crowdShift = (seed) => crowdStrip(seed, { y: 900, col: '#1E1A14' });

// ===============================================================================================================
// THE PALAVA DESK — two rounds
const roundCard = (p, at, n, q, { x = 110, y = 170, w = 1300 } = {}) => { fx(p, SFX1 + '/bell.wav', at, -10); fx(p, SFX1 + '/bell.wav', at + 0.35, -14);
  return card(p, `<div style="display:flex;align-items:center;gap:30px"><div style="background:var(--red);color:#FCF5E8;font-family:'IBM Plex Mono',monospace;font-weight:700;font-size:34px;letter-spacing:.2em;padding:12px 24px">ROUND ${n}</div></div>${H(p, q, at + 0.2, 90)}`, at, { x, y, w }); };
export function palava() {
  const [p, c, s] = make('palava');
  const b = (...q) => cs(c, ...q);
  const [bw, bwd] = brk(s, 'woodstock'), [ba, bad] = brk(s, 'azonto');
  const k2 = b('round one') - 0.1, k3 = b('fifteen years after') - 0.1, k4 = b('under prime minister') - 0.1, k5 = b('it was advertised') - 0.1, k5b = b('and because the square') - 0.1,
    k6 = b('wilson pickett') - 0.1, k7 = b('ghana sent up') - 0.1, k8 = b('and the voices') - 0.1, k9 = b('the daily graphic') - 0.1, k10 = bw + bwd, k11 = b('the case against') - 0.1,
    k12 = b('while hiplife') - 0.1, k13 = b('and azonto spread') - 0.1, k14 = ba + bad, k15 = b('ghanas case') - 0.1, k16 = b('nigerias case') - 0.1, k17 = b('both cases are') - 0.1;
  // 1 — two rounds
  const rc = (n, x, at, rot) => { const id = p.id_('rn'); p.grow(id, at, { rot, from: 0.6, preset: 'heavy' }); fx(p, SFX1 + '/bell.wav', at + 0.1, -12);
    return `<div id="${id}" style="position:absolute;left:${x}px;top:360px;width:640px;height:380px;background:#FCF5E8;border:6px solid #1A1612;box-shadow:14px 16px 0 #1A1612;display:flex;flex-direction:column;align-items:center;justify-content:center;transform:rotate(${rot}deg)"><div class="mono" style="font-size:30px;letter-spacing:.3em;color:var(--red);font-weight:700">ROUND</div><div style="font-family:'Playfair Display',serif;font-weight:900;font-size:220px;line-height:1">${n}</div></div>`; };
  p.scene(0, k2, `${head(p, 'THE PALAVA DESK', 0.1, 'It comes in *two rounds.*', 0.3, { size: 84, w: 1500, y: 110 })}${rc('1', 220, b('two rounds') - 0.1, -3)}${rc('2', 1060, b('two rounds') + 0.4, 2)}`, { enter: 'cut' });
  // 2 — Round one
  p.scene(k2, k3, `${roundCard(p, k2 + 0.05, 'ONE', 'Can a government *make a culture?*')}`, { enter: 'wipeU' });
  // 3 — Saturday 6 March 1971, Black Star Square
  p.scene(k3, k4, `${square(p, k3, k4, { seed: 23 })}
    ${card(p, `<div class="elite" style="font-size:46px;line-height:1.2">${p.typed('SATURDAY, 6 MARCH 1971 · BLACK STAR SQUARE', k3 + 0.6, { cps: 20, cls: 'elite' })}</div>`, k3 + 0.3, { x: 110, y: 110, w: 1250 })}
    ${p.chip('another government borrowed Nkrumah’s concrete', b('borrowed nkrumahs', 'another government'), { kind: 'chip red', x: 110, y: 900 })}
    ${place(p, 'bss_wide', k3 + 1.2, k4 + 0.5, { x: 1160, y: 330, w: 650, caption: 'BLACK STAR SQUARE, ACCRA', rot: 2 })}`, { bg: 'none', enter: 'cut', drift: 0.03 });
  // 4 — eight days; Soul to Soul; the Mosks; the Arts Council printed the programme
  const days = Array.from({ length: 8 }, (_, i) => { const id = p.id_('dy'), at = b('an eight-day', 'eight-day celebration') + i * 0.12; p.tl.push(`tl.fromTo("#${id}", {scale:0, opacity:0}, {scale:1, opacity:1, duration:${SP.snappy}, ease:"sp-snappy"}, ${r3(at)});`); fx(p, SFX1 + '/pop-1.wav', at, -26);
    return `<div id="${id}" style="width:96px;height:110px;background:${i === 0 ? 'var(--red)' : '#FCF5E8'};border:4px solid #1A1612;display:flex;flex-direction:column;align-items:center;justify-content:center;opacity:0"><div class="mono" style="font-size:16px;color:${i === 0 ? '#FCF5E8' : 'var(--red)'}">DAY</div><div style="font-family:'Playfair Display',serif;font-weight:900;font-size:50px;color:${i === 0 ? '#FCF5E8' : '#1A1612'}">${i + 1}</div></div>`; }).join('');
  const prog = p.id_('pg'); p.grow(prog, b('soul to soul') - 0.1, { rot: 3, preset: 'heavy', from: 0.6 }); fx(p, S5 + 'rustle.wav', b('soul to soul'), -14);
  p.scene(k4, k5, `${card(p, `${mono('UNDER PRIME MINISTER BUSIA · GHANA’S 14TH INDEPENDENCE DAY')}<div style="display:flex;gap:12px;margin-top:20px">${days}</div>`, k4 + 0.05, { x: 110, y: 120, w: 1100 })}
    <div id="${prog}" style="position:absolute;left:1230px;top:300px;width:560px;height:700px;background:linear-gradient(170deg,#E8572A,#A4241B);border:6px solid #1A1612;box-shadow:14px 16px 0 #1A1612;transform:rotate(3deg);padding:40px 36px;color:#FCF5E8">
      <div class="mono" style="font-size:22px;letter-spacing:.3em;font-weight:700">OFFICIAL PROGRAMME</div><div style="font-family:'Playfair Display',serif;font-weight:900;font-style:italic;font-size:110px;line-height:.9;margin-top:20px">Soul<br>to Soul</div>
      <div style="font-family:'Playfair Display',serif;font-size:32px;margin-top:22px;line-height:1.2">An all-night concert<br>Black Star Square<br>6 March 1971</div>
      <svg width="200" height="200" viewBox="0 0 200 200" style="position:absolute;right:30px;bottom:30px"><circle cx="100" cy="100" r="90" fill="#1A1612"/><circle cx="100" cy="100" r="30" fill="#F2D643"/></svg></div>
    ${p.chip('put together by the Mosks, an American family of producers', b('the mosks', 'american family'), { kind: 'chip gold', x: 110, y: 520 })}
    ${face(p, 'busia', k4 + 0.25, { x: 1350, y: 140, w: 250, name: 'Kofi Abrefa Busia', role: 'PRIME MINISTER, 1969–72', flag: 'ghana', rot: 3, out: b('soul to soul') - 0.35 })}
    ${flag(p, 'usa', b('american family', 'the mosks') + 0.1, { x: 110, y: 620, w: 140, rot: -4 })}
    ${p.stamp('PRINTED BY THE ARTS COUNCIL OF GHANA', b('printing the programme', 'arts council'), { x: 1100, y: 860, rot: -6, size: 26 })}`, { enter: 'wipeL' });
  // 5 — advertised for three; began about half past five; the night turned cold and windy
  p.scene(k5, k5b, `${card(p, `${mono('ADVERTISED · BEGAN')}<div style="position:relative;height:420px">${clockFace(p, { x: 80, y: 20, w: 400, start: [3, 0], moves: [[b('began at about', 'half past five'), 5, 30, 1.6]] })}</div>`, k5, { x: 640, y: 160, w: 640 })}
    ${p.chip('3:00 pm on the posters', b('three in the afternoon'), { kind: 'chip light', x: 110, y: 400 })}${p.chip('about 5:30 pm on the stage', b('half past five'), { kind: 'chip red', x: 1320, y: 520 })}`, { enter: 'push' });
  p.scene(k5b, k6, `${square(p, k5b, k6 + 0.6, { night: true, wind: true, crowd: true, stage: true, seed: 24 })}
    ${card(p, H(p, 'The square sits *on the sea.*', k5b + 0.1, 58), k5b, { x: 110, y: 110, w: 820 })}
    ${p.chip('cold and windy', b('cold and windy'), { kind: 'chip gold', x: 110, y: 330 })}`, { bg: 'none', enter: 'cut', drift: 0.03 });
  fx6(p, 'wind.wav', k5b + 0.3, -14, Math.min(8, k6 - k5b + 1));
  // 6 — Pickett: fans charging the stage; Ike and Tina: a quiet crowd wakes after two (soul under)
  const surge = p.id_('sg'); p.tl.push(`tl.to("#${surge}", {y:-90, scale:1.08, duration:${SP.default}, ease:"sp-default", immediateRender:false}, ${r3(b('charging the stage', 'had fans charging'))});`); fx6(p, 'crowd.wav', b('had fans charging'), -12, 3);
  p.scene(k6, k7, `<div id="${surge}" class="wrap" style="transform-origin:50% 100%">${bandstand(p, k6, k7 + 0.6, { players: [['singer', 960, 470], ['guitar', 620, 400], ['bass', 1320, 400], ['drums', 1600, 360], ['keys', 340, 380]], bpm: 104, theme: 'soul71', seed: 25, crowdY: 960 })}</div>
    ${card(p, `${mono('WILSON PICKETT · BILLED IN GHANA AS')}${H(p, '“Soul Brother *Number Two”*', b('soul brother'), 52)}`, k6 + 0.05, { x: 110, y: 110, w: 840 })}
    ${face(p, 'pickett', b('wilson pickett') + 0.2, { x: 140, y: 420, w: 250, name: 'Wilson Pickett', role: 'SOUL · USA', flag: 'usa', rot: -3, out: b('ike and tina') + 2.2 , pos: '48% 9%'})}
    ${face(p, 'iketina', b('ike and tina') + 0.4, { x: 1420, y: 470, w: 380, h: 300, pos: '50% 30%', name: 'Ike &amp; Tina Turner', role: 'SOUL · USA', flag: 'usa', rot: 2 })}
    ${card(p, `${mono('IKE AND TINA TURNER')}<div style="display:flex;align-items:center;gap:26px;margin-top:6px"><div style="position:relative;width:200px;height:200px">${clockFace(p, { x: 0, y: 0, w: 200, start: [11, 0], moves: [[b('after two in', 'woke up after'), 2, 0, 1.4]] })}</div><div style="font-family:'Playfair Display',serif;font-size:34px;line-height:1.2">a quiet crowd<br><b>wakes after two</b></div></div>`, b('ike and tina'), { x: 1100, y: 110, w: 700 })}`, { bg: 'none', enter: 'cut', drift: 0.02 });
  // 7 — Ghana sent up Kwaa Mensah, Charlotte Dada and the Aliens
  p.scene(k7, k8, `${bandstand(p, k7, k8 + 0.6, { players: [['guitar', 700, 420], ['singer', 1000, 440], ['conga', 1300, 380, true], ['bass', 420, 400]], bpm: 112, theme: 'soul71', seed: 26 })}
    ${flag(p, 'ghana', k7 + 0.2, { x: 780, y: 120, w: 150, rot: 3 })}
    ${face(p, 'kwaamensah', b('kwaa mensah') - 0.05, { x: 1500, y: 110, w: 230, name: 'Kwaa Mensah', role: 'PALM-WINE GUITAR', flag: 'ghana', rot: 3 , card: false})}
    ${face(p, 'dada', b('charlotte dada') - 0.05, { x: 1180, y: 150, w: 230, name: 'Charlotte Dada', role: 'SINGER', flag: 'ghana', rot: -2 , card: false})}
    ${card(p, `${mono('GHANA SENT UP')}<div style="font-family:'Playfair Display',serif;font-weight:900;font-size:46px;line-height:1.15">${p.words(p.id_('gs'), 'Kwaa Mensah', b('kwaa mensah'), { stagger: 0.08 })}<br>${p.words(p.id_('gs'), 'Charlotte Dada', b('charlotte dada'), { stagger: 0.08 })}<br>${p.words(p.id_('gs'), 'the Aliens', b('and the aliens', 'the aliens'), { stagger: 0.08 })}</div>`, k7 + 0.05, { x: 110, y: 110, w: 620 })}`, { bg: 'none', enter: 'wipeU', drift: 0.02 });
  // 8 — the Voices of East Harlem close with gospel at a quarter to seven; about fourteen hours
  p.scene(k8, k9, `${bandstand(p, k8, k9 + 0.6, { players: [['choir', 560, 380], ['choir', 760, 400], ['choir', 960, 410], ['choir', 1160, 400], ['choir', 1360, 380]], bpm: 64, theme: 'dawn71', seed: 27 })}
    ${flag(p, 'usa', k8 + 0.25, { x: 1000, y: 120, w: 140, rot: 4 })}
    ${face(p, 'voices', b('east harlem', 'the voices') + 0.3, { x: 1260, y: 130, w: 520, h: 330, pos: '50% 40%', name: 'The Voices of East Harlem', role: 'GOSPEL · NEW YORK', rot: 2 , card: false})}
    ${card(p, `${mono('THE VOICES OF EAST HARLEM · GOSPEL')}<div style="display:flex;align-items:center;gap:26px;margin-top:6px"><div style="position:relative;width:220px;height:220px">${clockFace(p, { x: 0, y: 0, w: 220, start: [2, 0], moves: [[b('a quarter to seven', 'quarter to seven') - 0.2, 6, 45, 1.6]] })}</div><div style="position:relative;width:420px;height:150px">${pop(p, `${counter(p, b('about fourteen hours', 'fourteen hours'), 14, { size: 110, suffix: ' hours', sfx: 'tick.wav' })}<div class="mono" style="font-size:20px">AFTER THE START</div>`, b('about fourteen hours', 'fourteen hours') - 0.1, { x: 0, y: 0, snd: null, preset: 'snappy' })}</div></div>`, k8 + 0.05, { x: 110, y: 110, w: 860 })}`, { bg: 'none', enter: 'cut', drift: 0.02 });
  // 9 — "Ghana's answer to Woodstock" (break: soul)
  p.scene(k9, k10, `${bandstand(p, k9, k10 + 0.6, { players: [['singer', 960, 480], ['sax', 640, 400], ['guitar', 1280, 400], ['drums', 1580, 360], ['keys', 340, 380]], bpm: 104, theme: 'soul71', seed: 28, crowdY: 940 })}
    ${card(p, `${mono('THE DAILY GRAPHIC CALLED IT')}${H(p, 'Ghana’s answer *to Woodstock.*', b('ghanas answer', 'answer to woodstock') - 0.1, 66)}`, k9 + 0.05, { x: 110, y: 110, w: 1000 })}
    ${playing(p, bw + 0.05, 'Soul', 'BLACK STAR SQUARE · 1971', { x: 1290, y: 120 })}`, { bg: 'none', enter: 'cut', drift: 0.03 });
  // 10 — the case for the state
  p.scene(k10, k11, `${card(p, `${mono('ROUND ONE', { color: '#2E7D32' })}${H(p, 'The case *for the state.*', k10 + 0.2, 60)}`, k10 + 0.05, { x: 110, y: 110, w: 900 })}
    ${p.chip('it gave our music a home', b('gave our music', 'a home') - 0.1, { kind: 'chip', x: 1080, y: 170 })}
    ${card(p, `<div style="display:flex;gap:10px;align-items:flex-end;justify-content:center">${fig('trumpet', 120)}${fig('sax', 120)}${fig('drums', 130)}</div>${mono('NKRUMAH’S BANDS', { size: 18 })}`, b('nkrumahs bands'), { x: 110, y: 460, w: 500 })}
    ${card(p, `<div style="display:flex;gap:10px;align-items:flex-end;justify-content:center">${fig('dancerF', 120)}${fig('dancer', 130)}${fig('dancerF', 120)}</div>${mono('THE DANCE ENSEMBLE', { size: 18 })}`, b('the dance ensemble'), { x: 700, y: 460, w: 500 })}
    ${card(p, `<svg viewBox="660 160 600 560" width="440" style="display:block;margin:0 auto"><path d="M700 700 L700 330 L 1220 330 L 1220 700 L 1110 700 L 1110 440 Q 960 360 810 440 L 810 700 Z" fill="#EDE6D4" stroke="#1A1612" stroke-width="10"/><rect x="680" y="300" width="560" height="40" fill="#EDE6D4" stroke="#1A1612" stroke-width="10"/><path d="M960 196 L 978 250 L 1036 250 L 989 284 L 1007 340 L 960 306 L 913 340 L 931 284 L 884 250 L 942 250 Z" fill="#111"/></svg>${mono('THAT VERY SQUARE', { size: 18 })}`, b('that very square'), { x: 1290, y: 460, w: 500 })}`, { enter: 'wipeL' });
  // 11 — the case against: the state bands lost their patron the day the state changed hands
  p.scene(k11, k12, `${bandstand(p, k11, k12 + 0.6, { players: [], bpm: 60, theme: 'club50', seed: 29, crowd: false, extra: svgF([380, 700, 1020, 1340].map((x) => `<g transform="translate(${x} 860)"><rect x="-40" y="-120" width="80" height="16" fill="#0B0A0C"/><path d="M-34 -104 L-40 0 M34 -104 L40 0 M-30 -60 L30 -60" stroke="#0B0A0C" stroke-width="8"/><path d="M60 0 L 64 -170 M40 -170 L90 -150" stroke="#0B0A0C" stroke-width="6"/></g>`).join('')) })}
    ${blackout(p, b('changed hands', 'the state changed') + 0.2, 0.5)}
    ${card(p, `${mono('THE CASE AGAINST', { color: 'var(--red)' })}${H(p, 'The bands lost their patron *the day the state changed hands.*', b('those state bands') - 0.1, 50)}`, k11 + 0.05, { x: 110, y: 110, w: 1100 })}`, { bg: 'none', enter: 'cut', drift: 0.02 });
  fx6(p, 'hush.wav', b('changed hands') + 0.2, -18);
  // 12 — hiplife in the nineties: Reggie Rockstone and his peers, no ministry behind them (hiplife under)
  p.scene(k12, k13, `${bandstand(p, k12, k13 + 0.6, { players: [['dj', 700, 400], ['singer', 1100, 440], ['dancer', 1420, 400]], bpm: 92, theme: 'hiplife', seed: 30 })}
    ${card(p, `${mono('THE NINETIES · HIPLIFE')}${H(p, 'Reggie Rockstone *and his peers.*', b('reggie rockstone') - 0.1, 50)}`, k12 + 0.05, { x: 110, y: 110, w: 900 })}
    ${p.chip('no ministry behind them', b('no ministry'), { kind: 'chip red', x: 110, y: 380 })}
    ${face(p, 'rockstone', b('reggie rockstone') + 0.1, { x: 1040, y: 150, w: 300, name: 'Reggie Rockstone', role: 'HIPLIFE · ACCRA', flag: 'ghana', rot: -3 , card: false})}
    ${pop(p, cassette(320, 'hiplife ’97'), b('rose in the nineties', 'the nineties'), { x: 1460, y: 130, rot: 6, snd: SFX6 + '/cassette.wav' })}`, { bg: 'none', enter: 'push', drift: 0.02 });
  // 13 — Azonto 2011: school compounds, phones, YouTube (break: azonto)
  const phoneScreen = (t0, t1) => `<div style="position:relative;width:360px;height:700px;border-radius:50px;background:#111;border:8px solid #2A2A2E;overflow:hidden"><div style="position:absolute;inset:14px;border-radius:38px;overflow:hidden;background:linear-gradient(180deg,#3A0E5A,#0E1A3A)">${svgF(`<g transform="translate(166 560) scale(1.1)"><g id="${p.id_('az')}">${musician('dancer', '#0A0A0A')}</g></g>`).replace('width="1920" height="1080" viewBox="0 0 1920 1080"', 'width="332" height="672" viewBox="0 0 332 672"')}<div style="position:absolute;left:20px;right:20px;bottom:30px;height:8px;background:rgba(255,255,255,.3)"><i style="display:block;width:40%;height:100%;background:#FF3B3B"></i></div></div></div>`;
  p.scene(k13, k14, `${bandstand(p, k13, k14 + 0.6, { players: [['dancer', 520, 420], ['dancerF', 760, 400, true], ['dancer', 1000, 420], ['dancerF', 1240, 400]], bpm: 124, theme: 'neon', seed: 31 })}
    ${card(p, `${mono('2011 · ACCRA')}${H(p, 'Azonto spreads *by itself.*', k13 + 0.1, 54)}`, k13 + 0.05, { x: 110, y: 110, w: 760 })}
    ${flag(p, 'ghana', k13 + 0.3, { x: 900, y: 120, w: 140, rot: 4 })}
    ${p.chip('school compounds · phones · YouTube', b('through school compounds', 'school compounds'), { kind: 'chip gold', x: 110, y: 330 })}
    ${pop(p, phoneScreen(), b('phones and youtube', 'phones and'), { x: 1440, y: 200, rot: 4, snd: SFX6 + '/phone-tap.wav' })}
    ${playing(p, ba + 0.05, 'Azonto', 'ACCRA · 2011', { x: 110, y: 880 })}`, { bg: 'none', enter: 'cut', drift: 0.02 });
  // 14 — Round two
  p.scene(k14, k15, `${roundCard(p, k14 + 0.05, 'TWO', 'Who owns the story *of Afrobeats?*')}`, { enter: 'wipeU' });
  // 15 — Ghana's case
  const cas = (kick, items, at, x, col) => card(p, `${mono(kick, { color: col, size: 26 })}${items.map(([pic, txt, t]) => { const id = p.id_('ci'); p.tl.push(`tl.fromTo("#${id}", {opacity:0, x:-30}, {opacity:1, x:0, duration:${SP.snappy}, ease:"sp-snappy"}, ${r3(t)});`); p.ev(t); fx(p, SFX1 + '/pop-3.wav', t, -20);
    return `<div id="${id}" style="display:flex;align-items:center;gap:22px;margin-top:18px;opacity:0"><div style="width:150px;display:flex;justify-content:center">${pic}</div><div style="font-family:'Playfair Display',serif;font-size:34px;line-height:1.15">${txt}</div></div>`; }).join('')}`, at, { x, y: 110, w: 840 });
  const disc = (lbl, col) => `<svg width="130" height="130" viewBox="0 0 130 130"><circle cx="65" cy="65" r="62" fill="#1A1612"/><circle cx="65" cy="65" r="40" fill="none" stroke="#333" stroke-width="2"/><circle cx="65" cy="65" r="24" fill="${col}"/><text x="65" y="70" text-anchor="middle" font-family="IBM Plex Mono" font-size="11" font-weight="700" fill="#FCF5E8">${lbl}</text></svg>`;
  const mic = `<svg width="120" height="140" viewBox="0 0 120 140"><rect x="38" y="6" width="44" height="74" rx="22" fill="#1A1612"/><path d="M24 54 Q 24 100 60 100 Q 96 100 96 54" fill="none" stroke="#1A1612" stroke-width="8"/><path d="M60 100 L60 132 M36 132 L84 132" stroke="#1A1612" stroke-width="8"/></svg>`;
  p.scene(k15, k16, `${cas('GHANA’S CASE', [[disc('HIGHLIFE', '#A4241B'), 'Highlife is <b>the root</b>', b('highlife is the root')], [fig('dancer', 110), 'Azonto was <b>born in Accra</b>', b('azonto was born')], [mic, 'London DJ <b>Abrantee</b>, of Ghanaian heritage, credited with the name (2011)', b('the london dj', 'london dj most')]], k15 + 0.05, 110, '#2E7D32')}
    ${meters(p, k15, k16 + 0.6, { x: 1080, y: 300, w: 700, h: 600, n: 18, bpm: 104, seed: 12, col: '#2E7D32' })}
    ${flag(p, 'ghana', k15 + 0.3, { x: 990, y: 110, w: 150, rot: 4 })}
    ${clip(p, 'dancers', b('azonto was born') - 0.1, b('the london dj', 'london dj most') - 0.2, { x: 1080, y: 290, w: 720, rot: 2, caption: 'STREET DANCE · GHANA' })}
    ${flag(p, 'uk', b('the london dj', 'london dj most') + 0.1, { x: 1000, y: 280, w: 150, rot: -3 })}
    ${face(p, 'abrantee', b('the london dj', 'london dj most') + 0.1, { x: 1300, y: 320, w: 300, name: 'DJ Abrantee', role: 'LONDON DJ · GHANAIAN HERITAGE', flag: 'uk', rot: 3 , card: false})}`, { enter: 'wipeL' });
  // 16 — Nigeria's case
  const stadium = svgF(`<path d="M1000 900 Q 1440 640 1880 900 Z" fill="#1A1612"/>${Array.from({ length: 6 }, (_, i) => `<g transform="translate(${1060 + i * 150} ${560 - Math.sin(i / 5 * Math.PI) * 120})"><rect x="-4" y="0" width="8" height="${300 + Math.sin(i / 5 * Math.PI) * 120}" fill="#1A1612"/><rect x="-40" y="-30" width="80" height="34" fill="#FCF5E8" stroke="#1A1612" stroke-width="4"/></g>`).join('')}`);
  p.scene(k16, k17, `${cas('NIGERIA’S CASE', [[fig('singer', 110), 'Wizkid, Davido, Burna Boy: <b>the carrying</b>', b('nigerian stars', 'wizkid')], [disc('#1', '#2E7D32'), 'the world’s <b>charts and stadiums</b>', b('charts and stadiums', 'the worlds charts')], [mic, 'Rapper <b>Ice Prince</b>: the name came <b>from his team</b>', b('ice prince')]], k16 + 0.05, 110, '#2E7D32')}
    ${pop(p, stadium, b('charts and stadiums', 'stadiums'), { x: 0, y: 0, snd: null, preset: 'default' })}
    ${flag(p, 'nigeria', k16 + 0.3, { x: 990, y: 110, w: 150, rot: 4 })}
    ${face(p, 'wizkid', b('wizkid') - 0.05, { x: 1080, y: 300, w: 220, name: 'Wizkid', flag: 'nigeria', rot: -3, out: b('ice prince') - 0.3 })}
    ${face(p, 'davido', b('davido') - 0.05, { x: 1340, y: 290, w: 220, name: 'Davido', flag: 'nigeria', rot: 2, out: b('ice prince') - 0.25 })}
    ${face(p, 'burna', b('burna boy', 'burna') - 0.05, { x: 1600, y: 310, w: 220, name: 'Burna Boy', flag: 'nigeria', rot: -2, out: b('ice prince') - 0.2 })}
    ${face(p, 'iceprince', b('ice prince') + 0.15, { x: 1340, y: 300, w: 260, name: 'Ice Prince', role: 'RAPPER', flag: 'nigeria', rot: 2 , pos: '42% 28%'})}
    ${p.chip('…and Abrantee simply used it on air', b('and that abrantee', 'simply used it'), { kind: 'chip gold', x: 1060, y: 960 })}`, { enter: 'push' });
  fx6(p, 'crowd.wav', b('charts and stadiums', 'stadiums'), -20, 3);
  // 17 — no verdict
  p.scene(k17, s.dur, `${st1(p, 'scales-balance', k17 + 0.1, { x: 660, y: 200, w: 600, life: 'sway', until: s.dur })}
    ${card(p, H(p, 'Both cases are *on the record.*', k17 + 0.15, 54), k17 + 0.05, { x: 110, y: 110, w: 560 })}
    ${p.stamp('NO VERDICT', b('no verdict'), { x: 1240, y: 640, rot: -6, size: 72 })}`, { enter: 'cut' });
  return p;
}

// ===============================================================================================================
// THEN v NOW
const theatre = (col = '#EDE6D4') => `<svg viewBox="0 0 900 420" width="900"><path d="M40 360 Q 160 120 300 200 Q 380 80 460 180 Q 560 40 680 170 Q 780 110 860 360 Z" fill="${col}" stroke="#1A1612" stroke-width="8"/><path d="M300 200 L 300 360 M460 180 L 460 360 M680 170 L 680 360" stroke="#1A1612" stroke-width="6"/><rect x="20" y="356" width="860" height="30" fill="#8A8270" stroke="#1A1612" stroke-width="6"/>${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<rect x="${110 + i * 90}" y="300" width="40" height="56" fill="#2A3A4A"/>`).join('')}</svg>`;
export function thennow() {
  const [p, c, s] = make('thennow');
  const b = (...q) => cs(c, ...q);
  const [bh, bhd] = brk(s, 'hallyu'), [ba, bad] = brk(s, 'afrobeat'), [bs, bsd] = brk(s, 'afrobeats');
  const k2 = b('on the tenth') - 0.1, k3 = b('on the eighth') - 0.1, k3b = b('one that as', 'as the government') - 0.1, k4 = b('on the second of august') - 0.1, k5 = b('and in july') - 0.1,
    k6 = b('look east') - 0.1, k7 = b('that same year') - 0.1, k8 = bh + bhd, k9 = b('and here is the item') - 0.1, k9b = b('follow one trumpet') - 0.1, k10 = ba + bad, k11 = bs + bsd;
  // 1 — then: the state built the stage and paid the band; now: something else
  const coins = Array.from({ length: 5 }, (_, i) => `<circle cx="${60 + i * 46}" cy="40" r="30" fill="#C8962F" stroke="#1A1612" stroke-width="5"/>`).join('');
  p.scene(0, k2, `${card(p, `${mono('THEN', { color: 'var(--ink)', size: 26 })}<div style="display:flex;gap:14px;align-items:flex-end;margin-top:14px">${fig('trumpet', 120)}${fig('sax', 120)}${fig('drums', 130)}</div><svg width="300" height="80">${coins}</svg>${H(p, 'The state built the stage *and paid the band.*', 0.3, 40)}`, 0.1, { x: 110, y: 140, w: 780 })}
    ${card(p, `${mono('NOW', { color: 'var(--red)', size: 26 })}${H(p, 'Trying *something else.*', b('now it is trying') + 0.1, 64)}`, b('now it is trying') - 0.1, { x: 1010, y: 300, w: 780 })}`, { enter: 'cut' });
  fx(p, SFX1 + '/coins.wav', b('paid the band') + 0.1, -14);
  // 2 — UNESCO inscribes highlife (10 Dec 2025)
  p.scene(k2, k3, `${card(p, `${mono('10 DECEMBER 2025 · UNESCO')}${rise(p, `<div style="font-family:'Playfair Display',serif;font-style:italic;font-size:44px;color:var(--red);margin-top:18px">Highlife music and dance · Ghana</div>`, b('highlife music and') - 0.1)}${rise(p, `<div style="border-top:3px solid #1A1612;margin-top:20px;padding-top:14px;font-family:'Playfair Display',serif;font-size:34px">Inscribed on the list of the</div><div style="font-family:'Playfair Display',serif;font-weight:900;font-size:62px;line-height:1.05">Intangible Cultural Heritage of Humanity</div>`, b('intangible cultural') - 0.2)}`, k2 + 0.1, { x: 110, y: 150, w: 1080, pad: '40px 50px' })}
    ${turntable(p, k2, k3 + 0.6, { x: 1260, y: 260, w: 560, label: ['Highlife', 'GHANA'], armAt: k2 + 0.5 })}
    ${p.stamp('INSCRIBED', b('unesco inscribed', 'inscribed') + 0.1, { x: 820, y: 640, rot: -8, size: 48 })}
    ${flag(p, 'ghana', b('highlife music and') + 0.2, { x: 1280, y: 110, w: 150, rot: -4 })}`, { enter: 'wipeU' });
  fx6(p, 'stamp-ink.wav', b('inscribed') + 0.2, -14);
  // 3 — the revised Cultural Policy at the National Theatre (8 June 2026)
  p.scene(k3, k3b, `<div style="position:absolute;inset:0;background:linear-gradient(180deg,#9CC4DC,#E9E0C8 70%)"></div>
    ${place(p, 'ntheatre2', k3 + 0.2, k3b + 0.5, { x: 300, y: 430, w: 980, h: 520, caption: 'THE NATIONAL THEATRE, ACCRA', rot: -1.5 }) || pop(p, theatre(), k3 + 0.2, { x: 520, y: 520, snd: S5 + 'thump.wav', preset: 'default' })}
    ${card(p, `${mono('8 JUNE 2026 · THE NATIONAL THEATRE, ACCRA')}${H(p, 'A revised national *Cultural Policy.*', b('launched a revised', 'revised national') - 0.1, 50)}`, k3 + 0.1, { x: 110, y: 110, w: 1000 })}
    ${face(p, 'opoku', b('vice president') - 0.05, { x: 1420, y: 120, w: 340, name: 'Jane Naana Opoku-Agyemang', role: 'VICE PRESIDENT OF GHANA', flag: 'ghana', rot: 2 }) || nameCard(p, b('vice president'), { x: 1180, y: 110, role: 'VICE PRESIDENT', name: 'Jane Naana Opoku-Agyemang' })}`, { bg: 'none', enter: 'cut', drift: 0.03 });
  // 4 — less as heritage, more as infrastructure: the balance tips
  const beam = p.id_('bm'); p.tl.push(`tl.fromTo("#${beam}", {rotation:0}, {rotation:10, duration:${SP.heavy}, ease:"sp-heavy"}, ${r3(b('more as infrastructure', 'infrastructure'))});`); p.ev(b('infrastructure')); fx(p, S5 + 'kachunk.wav', b('infrastructure') + 0.2, -14);
  const pan = (lbl, pic, x) => `<div style="position:absolute;left:${x}px;top:30px;width:340px;text-align:center"><div style="height:200px;display:flex;align-items:flex-end;justify-content:center">${pic}</div><div style="height:16px;background:#1A1612;border-radius:8px"></div>${mono(lbl, { size: 22, color: 'var(--ink)' })}</div>`;
  const vase = `<svg viewBox="0 0 120 180" width="130"><path d="M40 10 L80 10 L76 40 Q 116 80 100 140 Q 90 176 60 176 Q 30 176 20 140 Q 4 80 44 40 Z" fill="#C8962F" stroke="#1A1612" stroke-width="6"/><path d="M24 100 L96 100 M28 124 L92 124" stroke="#A4241B" stroke-width="8"/></svg>`;
  const crane = `<svg viewBox="0 0 220 200" width="220"><path d="M60 196 L60 30 L210 30 M60 30 L20 60 M60 50 L190 30 M180 30 L180 110" stroke="#1A1612" stroke-width="10" fill="none"/><rect x="160" y="110" width="40" height="30" fill="#C8962F" stroke="#1A1612" stroke-width="5"/><path d="M20 196 L120 196" stroke="#1A1612" stroke-width="12"/></svg>`;
  p.scene(k3b, k4, `${card(p, H(p, 'Culture less as heritage, *more as infrastructure.*', k3b + 0.1, 50), k3b, { x: 110, y: 110, w: 1200 })}
    <div style="position:absolute;left:460px;top:420px;width:1000px;height:520px"><div style="position:absolute;left:480px;top:100px;width:40px;height:420px;background:#1A1612"></div><div style="position:absolute;left:430px;top:500px;width:140px;height:24px;background:#1A1612"></div>
      <div id="${beam}" style="position:absolute;left:0;top:80px;width:1000px;height:300px;transform-origin:500px 30px"><div style="position:absolute;left:60px;top:22px;width:880px;height:16px;background:#1A1612"></div>
        ${pan('HERITAGE', vase, -80)}${pan('INFRASTRUCTURE', crane, 740)}</div></div>`, { enter: 'wipeL' });
  // 5 — Highlife to the World, Barcelona (2 Aug 2026), ahead of Ghana at Seventy
  const bc = coastMap(p, { bbox: [-14, 2, 12, 46], countries: ['Spain', 'Portugal', 'France', 'Morocco', 'Algeria', 'Mali', 'Mauritania', 'Niger', 'Ghana', "Côte d'Ivoire", 'Burkina Faso', 'Togo', 'Benin', 'Nigeria', 'Italy', 'Libya', 'Tunisia'], hi: ['Ghana', 'Spain'],
    pins: [{ place: 'Accra', at: k4 + 0.3 }, { place: 'Barcelona', ll: [2.17, 41.39], label: 'BARCELONA · 2 AUG 2026', at: b('in barcelona') }], routes: [{ pts: ['Accra', [2.17, 41.39]], at: b('in barcelona') + 0.1, dur: 1.4 }] });
  p.scene(k4, k5, `${bc.html}
    ${flag(p, 'ghana', k4 + 0.4, { x: 800, y: 870, w: 140, rot: -4 })}${flag(p, 'spain', b('in barcelona') + 0.2, { x: 840, y: 40, w: 140, rot: 3 })}
    ${card(p, `${mono('A CAMPAIGN')}${H(p, 'Highlife *to the World.*', b('highlife to the world') - 0.1, 60)}`, b('a campaign called') - 0.1, { x: 1060, y: 600, w: 760 })}
    ${pop(p, `<div style="width:220px;height:220px;border-radius:50%;background:var(--red);border:6px solid #1A1612;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#FCF5E8;box-shadow:10px 12px 0 #1A1612"><div class="mono" style="font-size:20px;letter-spacing:.2em">GHANA</div><div style="font-family:'Playfair Display',serif;font-weight:900;font-size:90px;line-height:1">@70</div></div>`, b('ghana at seventy', 'at seventy'), { x: 1580, y: 180, snd: SFX1 + '/bell.wav', db: -18 })}`, { bg: 'none', enter: 'push', drift: 0.02 });
  // 6 — Adinkra symbols and indigenous crafts built into the anniversary's brand
  const ad = (k, i, at) => { const id = p.id_('ad'); p.tl.push(`tl.fromTo("#${id}", {scale:2, opacity:0, rotation:-12}, {scale:1, opacity:1, rotation:0, duration:${SP.snappy}, ease:"sp-snappy"}, ${r3(at)});`); p.ev(at); fx6(p, 'stamp-ink.wav', at + 0.1, -14);
    return `<div id="${id}" style="position:absolute;left:${170 + i * 330}px;top:420px;opacity:0">${ADINKRA[k](260, '#1A1612')}<div class="mono" style="text-align:center;font-size:20px;letter-spacing:.2em;margin-top:6px">${k === 'gyenyame' ? 'GYE NYAME' : k.toUpperCase()}</div></div>`; };
  const adt = b('adinkra symbols');
  const kente = p.id_('kt'); p.tl.push(`tl.fromTo("#${kente}", {scaleX:0}, {scaleX:1, duration:${SP.heavy}, ease:"sp-heavy"}, ${r3(b('indigenous crafts', 'our indigenous'))});`); p.ev(b('indigenous crafts'));
  p.scene(k5, k6, `${card(p, `${mono('JULY 2026 · VOICES IN THE ARTS')}${H(p, 'Build it into *the very brand.*', k5 + 0.15, 54)}`, k5 + 0.05, { x: 110, y: 110, w: 900 })}
    ${pop(p, `<div style="width:1180px;height:520px;background:#FCF5E8;border:5px solid #1A1612;box-shadow:12px 14px 0 #1A1612"></div>`, k5 + 0.7, { x: 110, y: 360, snd: SFX1 + '/paper-slap.wav', db: -16, preset: 'default' })}
    ${ad('sankofa', 0, adt)}${ad('dwennimmen', 1, adt + 0.35)}${ad('gyenyame', 2, adt + 0.7)}
    <div id="${kente}" class="kente top" style="position:absolute;left:110px;top:900px;width:1180px;height:40px;transform-origin:0 50%"></div>
    ${pop(p, `<div style="width:300px;height:300px;border-radius:50%;background:var(--red);border:6px solid #1A1612;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#FCF5E8"><div class="mono" style="font-size:24px;letter-spacing:.2em">GHANA</div><div style="font-family:'Playfair Display',serif;font-weight:900;font-size:120px;line-height:1">@70</div></div>`, b('the anniversarys', 'very brand'), { x: 1420, y: 420, snd: SFX1 + '/pop-2.wav' })}`, { enter: 'wipeU' });
  // 7 — look east: Seoul, 1994 — one film earned about as much as 1.5 million cars
  const reel = `<svg viewBox="0 0 220 220" width="220"><circle cx="110" cy="110" r="104" fill="#3A3A40" stroke="#1A1612" stroke-width="6"/>${[0, 60, 120, 180, 240, 300].map((d) => `<circle cx="110" cy="46" r="22" fill="#C9CCD1" transform="rotate(${d} 110 110)"/>`).join('')}<circle cx="110" cy="110" r="18" fill="#C9CCD1"/></svg>`;
  p.scene(k6, k7, `${card(p, `${mono('SEOUL · 1994 · A REPORT TO THE PRESIDENT')}${H(p, 'Look east for *the other model.*', k6 + 0.1, 50)}`, k6 + 0.05, { x: 110, y: 110, w: 900 })}
    ${flag(p, 'korea', k6 + 0.3, { x: 1040, y: 120, w: 150, rot: 4 })}
    ${card(p, `${mono('ONE FILM')}<div style="display:flex;justify-content:center;margin:20px 0">${reel}</div><div style="font-family:'Playfair Display',serif;font-style:italic;font-size:36px;text-align:center">Jurassic Park</div>`, b('one film'), { x: 110, y: 420, w: 420 })}
    ${pop(p, `<div style="font-family:'Playfair Display',serif;font-weight:900;font-size:90px">≈</div>`, b('exporting one and', 'one and a half') - 0.3, { x: 580, y: 590, snd: null, preset: 'snappy' })}
    ${pop(p, `<div style="width:400px;padding:26px 28px;background:#FCF5E8;border:5px solid #1A1612;box-shadow:10px 12px 0 #1A1612"><div class="mono" style="font-size:18px;letter-spacing:.18em;color:var(--red)">CONFIDENTIAL · 1994</div><div style="font-family:'Playfair Display',serif;font-weight:900;font-size:34px;line-height:1.1;margin:10px 0 14px">Report to the President</div>${[1, 0.8, 0.92, 0.6].map((f) => `<div style="height:10px;width:${f * 100}%;background:#CFC6B2;margin:9px 0"></div>`).join('')}</div>`, b('a report to', 'report to south') - 0.1, { x: 1380, y: 690, rot: -4, snd: SFX1 + '/paper-slap.wav', preset: 'default' })}
   ${carGrid(p, b('exporting one and', 'one and a half') - 0.2, 2.2, { x: 700, y: 400, cols: 14, rows: 8, w: 820 })}
    ${card(p, `${counter(p, b('one and a half million', 'a half million'), 1500000, { size: 80, sfx: 'tick.wav' })}<div class="mono" style="font-size:20px">HYUNDAI CARS EXPORTED</div>`, b('one and a half million', 'a half million') - 0.1, { x: 1260, y: 110, w: 560 })}`, { enter: 'wipeL' });
  // 8 — the same year: a Cultural Industry Bureau; the wave the world calls Hallyu (break: K-pop)
  const wave = p.id_('wv'); p.tl.push(`tl.fromTo("#${wave}", {y:500}, {y:0, duration:${SP.heavy}, ease:"sp-heavy"}, ${r3(b('and the wave', 'the wave the world'))});`); p.ev(b('the wave the world')); fx(p, S5 + 'waves.wav', b('the wave the world'), -16);
  p.scene(k7, bh, `<div style="position:absolute;inset:0;background:#E9E0C8"></div>
    <div style="position:absolute;left:660px;top:180px;width:600px;height:640px;background:#7A5A3A;border:8px solid #1A1612"><div style="position:absolute;left:60px;top:80px;width:480px;padding:20px;background:#F4EEDF;border:4px solid #1A1612;text-align:center"><div class="mono" style="font-size:22px;letter-spacing:.2em">1994</div><div style="font-family:'Playfair Display',serif;font-weight:900;font-size:42px;line-height:1.1">Cultural Industry Bureau</div></div><div style="position:absolute;left:470px;top:330px;width:40px;height:40px;border-radius:50%;background:#C8962F;border:4px solid #1A1612"></div></div>
    <svg id="${wave}" style="position:absolute;left:0;top:620px" width="1920" height="460" viewBox="0 0 1920 460"><path d="M0 120 Q 240 0 480 120 T 960 120 T 1440 120 T 1920 120 L1920 460 L0 460 Z" fill="#2350A0"/><path d="M0 200 Q 240 90 480 200 T 960 200 T 1440 200 T 1920 200 L1920 460 L0 460 Z" fill="#3A6AC0"/></svg>
    ${flag(p, 'korea', k7 + 0.4, { x: 1340, y: 220, w: 170, rot: 4 })}
    ${card(p, H(p, 'The wave the world calls *Hallyu.*', b('the wave the world') + 0.1, 54), b('the wave the world'), { x: 110, y: 110, w: 820 })}`, { bg: 'none', enter: 'push', drift: 0.02 });
  p.scene(bh, k8, `${bandstand(p, bh, k8 + 0.6, { players: [['dancerF', 560, 400], ['dancer', 760, 420], ['singer', 960, 440], ['dancer', 1160, 420, true], ['dancerF', 1360, 400, true]], bpm: 126, theme: 'kpop', seed: 32 })}
    ${playing(p, bh + 0.05, 'K-pop', 'SEOUL · NOW', { x: 110, y: 880 })}
    ${clip(p, 'seoul', bh + 0.5, k8 - 0.1, { x: 1290, y: 120, w: 520, rot: 2, caption: 'SEOUL · TODAY' })}`, { bg: 'none', enter: 'cut', drift: 0.03 });
  // 9 — what kind of stage this time? (a stage drawn as a blueprint)
  const bp = p.id_('bp'); p.tl.push(`tl.fromTo("#${bp}", {strokeDashoffset:1000}, {strokeDashoffset:0, duration:3.2, ease:"power1.inOut"}, ${r3(k8 + 0.3)});`); fx(p, S5 + 'pencil.wav', k8 + 0.3, -18, 3);
  p.scene(k8, k9, `<div style="position:absolute;inset:0;background:#1F4A7A"></div><div style="position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.08) 2px, transparent 2px),linear-gradient(90deg, rgba(255,255,255,.08) 2px, transparent 2px);background-size:60px 60px"></div>
    <svg style="position:absolute;left:0;top:0" width="1920" height="1080"><path id="${bp}" pathLength="1000" d="M560 860 L1700 860 L1700 760 L560 760 Z M560 760 L560 380 L1700 380 L1700 760 M600 380 Q 1130 300 1660 380 M760 860 L760 1000 M1500 860 L1500 1000 M620 760 L620 420 M1640 760 L1640 420 M900 560 L1360 560" fill="none" stroke="#EAF2FF" stroke-width="6" stroke-dasharray="1000" style="stroke-dashoffset:1000"/></svg>
    ${card(p, `${mono('THE QUESTION FOR US')}${H(p, 'What kind of stage *does it build this time?*', b('but what kind') - 0.1, 50)}`, k8 + 0.1, { x: 110, y: 110, w: 980 })}
    ${p.chip('not whether a state should help', b('is not whether'), { kind: 'chip gold', x: 110, y: 470 })}`, { bg: 'none', enter: 'wipeU', drift: 0.02 });
  // 10 — the item in the corner of page one returns; follow one trumpet line
  p.scene(k9, k9b, `${qcard(p, k9 + 0.1, { x: 420, y: 260, w: 1080, h: 330, tag: 'THE CORNER', q: 'Which two names on the world’s dance floors were both given <i style="color:var(--red)">in Ghanaian company?</i>', rot: -2, classified: true, fs: 48 })}`, { enter: 'cut' });
  const tm = coastMap(p, { bbox: [-3.2, 3.8, 5.0, 8.6], countries: ['Ghana', 'Togo', 'Benin', 'Nigeria', "Côte d'Ivoire"], hi: ['Ghana', 'Nigeria'],
    pins: [{ place: 'Accra', at: b('mensahs tempos toured') }, { place: 'Lagos', label: 'LAGOS · Victor Olaiya’s Cool Cats', at: b('victor olaiya'), left: true },
      { place: 'Lagos', label: 'Fela Kuti learns his trade', at: b('a young fela'), left: true, dy: 30 }, { place: 'Accra', label: 'ACCRA · a nightclub, late 1960s', at: b('in an accra'), dy: 30 }],
    routes: [{ pts: ['Accra', 'Lagos'], at: b('mensahs tempos toured') + 0.2, dur: 1.5 }, { pts: ['Lagos', 'Accra'], at: b('in the late sixties', 'late sixties'), dur: 1.5 }] });
  const [ax, ay] = tm.P(PLACES6.Accra), [lx, ly] = tm.P(PLACES6.Lagos);
  const word = p.id_('ab'); p.tl.push(`tl.fromTo("#${word}", {scale:.3, opacity:0}, {scale:1, opacity:1, duration:${SP.heavy}, ease:"sp-heavy"}, ${r3(b('afrobeat') - 0.1)});`); p.ev(b('afrobeat')); fx(p, SFX1 + '/boom.wav', b('afrobeat'), -12);
  p.scene(k9b, ba, `${tm.html}${traveller(p, trumpetIcon(110), [[ax, ay - 40], [(ax + lx) / 2, Math.min(ay, ly) - 140], [lx, ly - 40]], b('mensahs tempos toured') + 0.2, b('mensahs tempos toured') + 1.7, { w: 110 })}
    ${card(p, `${mono('FOLLOW ONE TRUMPET LINE')}${H(p, 'From the Tempos *to a name.*', k9b + 0.1, 50)}`, k9b + 0.05, { x: 110, y: 110, w: 760 })}
    ${pop(p, `<div style="display:flex;align-items:center;gap:14px;background:#FCF5E8;border:4px solid #1A1612;padding:10px 18px;box-shadow:8px 10px 0 #1A1612">${fig('sax', 90)}<div style="font-family:'Playfair Display',serif;font-size:32px">a Ghanaian<br>on saxophone</div></div>`, b('with a ghanaian', 'on saxophone'), { x: 1320, y: 140 })}
    ${face(p, 'olaiya', b('victor olaiya') + 0.1, { x: 110, y: 430, w: 240, name: 'Victor Olaiya', role: 'BANDLEADER · LAGOS', flag: 'nigeria', rot: -3, out: b('a young fela') - 0.3 , card: false})}
    ${face(p, 'fela', b('a young fela') + 0.1, { x: 110, y: 430, w: 250, name: 'Fela Kuti', role: 'LAGOS', flag: 'nigeria', rot: 3, out: b('afrobeat') - 0.4 , pos: '50% 14%'})}
    ${face(p, 'jamesbrown', b('james browns', 'would not be filed', 'not be filed') - 0.1, { x: 1500, y: 430, w: 240, name: 'James Brown', role: 'SOUL · USA', flag: 'usa', rot: -3, out: b('afrobeat') - 0.35 })}
    ${p.chip('not to be filed under James Brown’s soul', b('would not be filed', 'not be filed'), { kind: 'chip light', x: 110, y: 330 })}
    <div id="${word}" style="position:absolute;left:300px;top:760px;opacity:0;font-family:'Playfair Display',serif;font-weight:900;font-size:150px;color:var(--red);letter-spacing:.02em;line-height:1;background:#FCF5E8;border:6px solid #1A1612;padding:6px 30px;box-shadow:14px 16px 0 #1A1612">AFROBEAT</div>`, { bg: 'none', enter: 'wipeL', drift: 0.02 });
  p.scene(ba, k10, `${bandstand(p, ba, k10 + 0.6, { players: [['sax', 400, 400], ['keys', 680, 400], ['singer', 960, 450], ['guitar', 1240, 410], ['conga', 1540, 380, true]], bpm: 112, theme: 'afro70', seed: 33 })}
    ${playing(p, ba + 0.05, 'Afrobeat', 'ACCRA · LAGOS · LATE 1960s', { x: 110, y: 880 })}`, { bg: 'none', enter: 'cut', drift: 0.03 });
  // 11 — April 2011, London: an S added for a radio show (break: Afrobeats)
  const lm = coastMap(p, { bbox: [-14, 2, 16, 56], countries: ['United Kingdom', 'Ireland', 'France', 'Spain', 'Portugal', 'Morocco', 'Algeria', 'Mali', 'Mauritania', 'Niger', 'Ghana', "Côte d'Ivoire", 'Burkina Faso', 'Nigeria', 'Libya', 'Italy', 'Germany'], hi: ['Ghana', 'United Kingdom'],
    pins: [{ place: 'Accra', at: k10 + 0.2 }, { place: 'London', ll: [-0.12, 51.5], label: 'LONDON · APRIL 2011', at: b('a london dj') }], routes: [{ pts: ['Accra', [-0.12, 51.5]], at: b('a london dj') - 0.6, dur: 1.4 }] });
  const sDrop = p.id_('sd'); p.tl.push(`tl.fromTo("#${sDrop}", {y:-700, rotation:-30}, {y:0, rotation:0, duration:${SP.playful}, ease:"sp-playful"}, ${r3(b('added an s') + 0.3)});`); p.ev(b('added an s')); fx(p, S5 + 'thump.wav', b('added an s') + 0.55, -6); fx(p, SFX1 + '/pop-3.wav', b('added an s') + 0.6, -12);
  p.scene(k10, bs, `${lm.html}
    ${flag(p, 'uk', b('a london dj') + 0.1, { x: 120, y: 760, w: 160, rot: -4 })}${flag(p, 'ghana', b('ghanaian heritage', 'of ghanaian') + 0.1, { x: 340, y: 760, w: 160, rot: 3 })}
    ${face(p, 'abrantee', b('a london dj') + 0.3, { x: 1480, y: 120, w: 280, name: 'DJ Abrantee', role: 'LONDON · 2011', flag: 'uk', rot: 3 })}
    ${card(p, `${mono('A LONDON DJ OF GHANAIAN HERITAGE · A NEW RADIO SHOW')}<div style="display:flex;align-items:baseline;font-family:'Playfair Display',serif;font-weight:900;font-size:130px;line-height:1.1;margin-top:8px"><span>AFROBEAT</span><span id="${sDrop}" style="display:inline-block;color:var(--red)">S</span></div>`, b('by most accounts', 'then in april') + 0.2, { x: 860, y: 640, w: 940 })}`, { bg: 'none', enter: 'push', drift: 0.02 });
  p.scene(bs, k11, `${bandstand(p, bs, k11 + 0.6, { players: [['dj', 960, 400], ['singer', 640, 440], ['dancerF', 1280, 400, true], ['dancer', 1500, 420]], bpm: 104, theme: 'neon', seed: 34 })}
    ${playing(p, bs + 0.05, 'Afrobeats', 'LONDON · LAGOS · ACCRA · NOW', { x: 110, y: 880 })}`, { bg: 'none', enter: 'cut', drift: 0.03 });
  // 12 — both names given in Ghanaian company. E no be small thing.
  p.scene(k11, s.dur, `${card(p, `<div style="font-family:'Playfair Display',serif;font-weight:900;font-size:100px;line-height:1;color:var(--red)">AFROBEAT</div>${mono('ACCRA · LATE 1960s', { size: 22, color: 'var(--ink)' })}`, k11 + 0.2, { x: 110, y: 160, w: 760 })}
    ${card(p, `<div style="font-family:'Playfair Display',serif;font-weight:900;font-size:100px;line-height:1;color:var(--red)">AFROBEATS</div>${mono('LONDON · 2011', { size: 22, color: 'var(--ink)' })}`, k11 + 0.6, { x: 990, y: 160, w: 820 })}
    ${card(p, H(p, 'Both given *in Ghanaian company.*', b('were given in', 'ghanaian company') - 0.3, 54), b('were given in', 'ghanaian company') - 0.4, { x: 110, y: 480, w: 1000 })}
    ${note(p, b('e no be small'), 'E no be<br>small thing.', { x: 1300, y: 540, w: 460, size: 66 })}`, { enter: 'wipeU' });
  return p;
}

// ===============================================================================================================
// THE TEAM ASIDE — hands only (script rule)
export function team() {
  const [p, c, s] = make('team');
  const b = (...q) => cs(c, ...q);
  const [bl, bld] = brk(s, 'listen');
  const k2 = b('you met him') - 0.1, k3 = b('aba the restless') - 0.1, k4 = b('amo played them') - 0.1, k5 = b('kwame the combative') - 0.1, k6 = b('amo asked him') - 0.1, k7 = bl + bld, k8 = b('amo says he hears') - 0.1;
  // 1 — the Nest: screens off because Amo asked
  const N = livingNest(p, 0, k2, { grade: 'haze', truck: 30, seed: 71, start: { scale: 1.2, x: 0, y: 0 } });
  N.aim('laptop', 1.6, 0.3); N.aim([900, 560], 1.15, b('asked for them off') - 0.2);
  p.scene(0, k2, `${N.html}
    ${card(p, `${mono('BACK AT THE NEST')}${H(p, 'The screens are off *because Amo asked.*', 0.3, 52)}`, 0.1, { x: 110, y: 120, w: 900 })}
    ${nameCard(p, b('amo the discerning', 'the discerning') - 0.3, { x: 110, y: 640, role: 'THE DISCERNING', name: 'Amo' })}`, { bg: 'none', enter: 'cut', drift: 0 });
  nestBed(p, 0, k2 + 0.4, -23);
  // 2 — he read a map with his fingers (Edition 3); tonight it was his ears
  const gm = coastMap(p, { bbox: [-4.2, 4.4, 2.2, 11.4], countries: ['Ghana', 'Togo', "Côte d'Ivoire", 'Burkina Faso'], sea: '#E9E0C8' });
  const rings = [0, 1, 2].map((k) => { const id = p.id_('ri'); p.tl.push(`tl.fromTo("#${id}", {scale:.2, opacity:.9}, {scale:3, opacity:0, duration:1.4, ease:"none", repeat:2}, ${r3(b('tonight it was') + k * 0.45)});`); return `<div id="${id}" style="position:absolute;left:1380px;top:440px;width:200px;height:200px;border-radius:50%;border:10px solid var(--red);opacity:0"></div>`; }).join('');
  p.ev(b('tonight it was')); fx6(p, 'tap.wav', b('reading a map') + 0.3, -18);
  p.scene(k2, k3, `<div style="position:absolute;left:0;top:0;width:1000px;height:1080px;overflow:hidden">${gm.html.replace('width="1920" height="1080" viewBox="0 0 1920 1080"', 'width="1000" height="1080" viewBox="460 0 1000 1080"')}</div>
    ${traveller(p, hand(300, { flip: true }), [[900, 300], [760, 520], [880, 760], [700, 860]], k2 + 0.3, b('tonight it was') - 0.2, { w: 300 })}
    ${card(p, `${mono('EDITION 3')}${H(p, 'He read a map *with his fingers.*', k2 + 0.2, 46)}`, k2 + 0.1, { x: 1060, y: 110, w: 760 })}
    ${card(p, H(p, 'Tonight: *his ears.*', b('tonight it was') - 0.05, 60), b('tonight it was') - 0.15, { x: 1060, y: 760, w: 760 })}${rings}`, { enter: 'wipeL' });
  // 3 — Aba laid the table in order of age (hands only: her bracelet)
  const aa = b('the shellac tempos', 'shellac tempos'), bb = b('a hiplife cassette'), cc = b('an afrobeats track');
  const hd = p.id_('hd'); p.tl.push(`tl.fromTo("#${hd}", {x:600, y:200, opacity:0}, {keyframes:[{x:0, y:0, opacity:1, duration:.5, ease:"power2.out"}, {x:0, y:0, duration:.4}, {x:700, y:300, opacity:0, duration:.5, ease:"power2.in"}]}, ${r3(cc - 0.35)});`); p.ev(cc);
  p.scene(k3, k4, `${TABLE([960, 560])}
    ${pop(p, `<div style="width:520px">${turntable(p, aa, k4 + 0.6, { x: 0, y: 0, w: 520, label: ['Tempos', 'SHELLAC 78'], spinFrom: aa + 0.3 })}</div><div class="hand" style="text-align:center;font-size:56px;color:#F2D643">1950s</div>`, aa, { x: 110, y: 300, snd: SFX6 + '/vinyl.wav', preset: 'default' })}
    ${pop(p, `${cassette(400, 'hiplife')}<div class="hand" style="text-align:center;font-size:56px;color:#F2D643">1990s</div>`, bb, { x: 760, y: 420, rot: -4, snd: SFX6 + '/cassette.wav', preset: 'default' })}
    ${pop(p, `<div style="width:210px;height:420px;border-radius:34px;background:#111;border:6px solid #2A2A2E;padding:12px"><div style="width:100%;height:100%;border-radius:24px;background:linear-gradient(180deg,#3A0E5A,#0E1A3A);display:flex;flex-direction:column;align-items:center;justify-content:center;color:#FCF5E8"><svg width="70" height="70" viewBox="0 0 70 70"><circle cx="35" cy="35" r="33" fill="#FF4FC8"/><path d="M27 20 L52 35 L27 50 Z" fill="#FCF5E8"/></svg><div class="mono" style="font-size:16px;margin-top:12px">AFROBEATS</div></div></div><div class="hand" style="text-align:center;font-size:56px;color:#F2D643">2010s</div>`, cc, { x: 1320, y: 330, rot: 6, snd: SFX6 + '/phone-tap.wav', preset: 'default' })}
    <div id="${hd}" style="position:absolute;left:1240px;top:640px;opacity:0">${hand(420, { bracelet: ['#C8962F', '#A4241B', '#2E7D32', '#C8962F', '#A4241B', '#2E7D32'], flip: true })}</div>
    ${nameCard(p, k3 + 0.1, { x: 110, y: 110, role: 'THE RESTLESS · SHE LAID THE TABLE', name: 'Aba', note: 'in order of age' })}`, { bg: 'none', enter: 'wipeU', drift: 0.02 });
  // 4 — Amo played them one after the other, tapping each rhythm with two fingers
  const tapAt = b('tapping each'), beat = 60 / 104;
  const fingers = [0, 1].map((k) => { const id = p.id_('fg'); loop(p, `#${id}`, { y: 0 }, { y: 36 }, beat / 2, tapAt + k * beat / 2, k5);
    return `<div id="${id}" style="position:absolute;left:${640 + k * 300}px;top:380px">${hand(460, { flip: k === 0 })}</div>`; }).join('');
  for (let t = tapAt + beat / 2; t < k5 - 0.2; t += beat / 2) fx6(p, 'tap.wav', t, -16);
  p.scene(k4, k5, `${TABLE([960, 520])}${fingers}
    ${card(p, H(p, 'One after the other, *tapping each rhythm.*', k4 + 0.1, 48), k4, { x: 110, y: 110, w: 1000 })}
    ${meters(p, tapAt, k5 + 0.6, { x: 1360, y: 700, w: 440, h: 240, n: 12, bpm: 104, seed: 21 })}`, { bg: 'none', enter: 'cut', drift: 0.02 });
  // 5 — Kwame insisted: Afrobeats belongs to Lagos, full stop
  p.scene(k5, k6, `${TABLE([960, 560])}
    ${nameCard(p, k5 + 0.1, { x: 110, y: 120, role: 'THE COMBATIVE', name: 'Kwame', note: 'all afternoon' })}
    ${note(p, b('belongs to lagos', 'to lagos'), 'Afrobeats belongs to Lagos.<br><span style="color:#A4241B">Full stop.</span>', { x: 1060, y: 300, w: 620, size: 70, rot: -3 })}`, { bg: 'none', enter: 'push', drift: 0.02 });
  // 6 — play them again, and tell me where one ends and the next begins
  p.scene(k6, bl, `${TABLE([960, 560])}
    ${card(p, `${mono('AMO ASKED HIM FOR ONE THING')}`, k6 + 0.05, { x: 110, y: 110, w: 760 })}
    ${card(p, `${H(p, '“Play them again, and tell me *where one ends and the next begins.*”', b('play them again') - 0.1, 56)}`, b('play them again') - 0.3, { x: 110, y: 230, w: 1500 })}`, { bg: 'none', enter: 'wipeU', drift: 0.03 });
  fx6(p, 'drone.wav', b('play them again'), -24, 5);
  // 7 — the listening test (break: shellac highlife → cassette hiplife → phone afrobeats → all together → dead stop)
  const lamp = (i, at, until) => { const id = p.id_('lp'); p.tl.push(`tl.fromTo("#${id}", {opacity:0}, {opacity:1, duration:0.12, ease:"none"}, ${r3(at)});`); if (until) p.tl.push(`tl.to("#${id}", {opacity:0, duration:0.12, ease:"none", immediateRender:false}, ${r3(until)});`);
    return `<div id="${id}" style="position:absolute;left:${80 + i * 600}px;top:200px;width:560px;height:760px;background:radial-gradient(ellipse 50% 50% at 50% 55%, rgba(255,214,140,.65), transparent 70%);opacity:0"></div>`; };
  const objs = [[`<div style="width:460px">${turntable(p, bl, k7 + 0.6, { x: 0, y: 0, w: 460, label: ['Tempos', '1950s'], spinFrom: bl })}</div>`, 140], [cassette(420, 'hiplife'), 690], [`<div style="width:210px;height:420px;border-radius:34px;background:#111;border:6px solid #2A2A2E;padding:12px"><div style="width:100%;height:100%;border-radius:24px;background:linear-gradient(180deg,#3A0E5A,#0E1A3A)"></div></div>`, 1400]];
  const jump = objs.map(([html, x], i) => { const id = p.id_('ob'), at = bl + i * 1.6; p.tl.push(`tl.fromTo("#${id}", {y:0, scale:1}, {y:-40, scale:1.08, duration:${SP.snappy}, ease:"sp-snappy"}, ${r3(at)});`); p.tl.push(`tl.to("#${id}", {y:0, scale:1, duration:${SP.snappy}, ease:"sp-snappy", immediateRender:false}, ${r3(at + 1.5)});`); p.ev(at);
    return `<div id="${id}" style="position:absolute;left:${x}px;top:${i === 1 ? 470 : 380}px">${html}</div>`; }).join('');
  const all = bl + 4.8, stop = bl + 6.35;
  p.scene(bl, k7, `${TABLE([960, 560])}${lamp(0, bl, bl + 1.6)}${lamp(1, bl + 1.6, bl + 3.2)}${lamp(2, bl + 3.2, bl + 4.8)}${lamp(0, all, stop)}${lamp(1, all, stop)}${lamp(2, all, stop)}${jump}${blackout(p, stop, 0.9)}`, { bg: 'none', enter: 'cut', drift: 0.02 });
  // 8 — Kwame listened, then again… and for once did not answer quickly (his drumming hand stops)
  const kw = p.id_('kw'); loop(p, `#${kw}`, { y: 0 }, { y: 28 }, 0.18, k7, b('for once he') - 0.3);
  p.scene(k7, k8, `<div class="wrap" style="filter:brightness(.6)">${TABLE([960, 560])}</div><div id="${kw}" style="position:absolute;left:760px;top:420px">${hand(480)}</div>
    ${card(p, `${mono('KWAME LISTENED. THEN AGAIN.')}${H(p, 'For once, he did not *answer quickly.*', b('for once he') - 0.1, 54)}`, k7 + 0.1, { x: 110, y: 110, w: 1000 })}`, { bg: 'none', enter: 'cut', drift: 0.02 });
  for (let t = k7 + 0.1; t < b('for once he') - 0.3; t += 0.36) fx6(p, 'tap.wav', t, -20);
  // 9 — Amo hears a city before anybody describes it; the whole Nest learned to listen his way
  const N2 = livingNest(p, k8, s.dur, { grade: 'haze', truck: 26, seed: 72, start: { scale: 1.1, x: 0, y: 0 } });
  N2.aim('window', 1.4, k8 + 0.4); N2.aim([960, 540], 1.05, b('the whole nest', 'whole nest') - 0.2);
  p.scene(k8, s.dur, `${N2.html}
    ${card(p, H(p, 'He hears a city *before anybody describes it.*', k8 + 0.15, 48), k8 + 0.05, { x: 110, y: 120, w: 960 })}
    ${card(p, H(p, 'More about Amo *in good time.*', b('i will tell you') - 0.05, 52), b('i will tell you') - 0.15, { x: 110, y: 820, w: 860 })}`, { bg: 'none', enter: 'wipeU', drift: 0 });
  nestBed(p, k8, s.dur + 0.4, -23);
  return p;
}

// ===============================================================================================================
// THE EDITOR'S NOTE — the mixing desk
export function editor() {
  const [p, c, s] = make('editor');
  const b = (...q) => cs(c, ...q);
  const k2 = b('you build the stage') - 0.1, k3 = b('that is the deal') - 0.1;
  const mv = [[0.6, 2, 520], [1.1, 5, 560], [b('the first rule') , 7, 500], [b('you build the stage'), 0, 470], [b('you build the stage') + 0.3, 1, 470], [b('you get the sound right', 'the sound right'), 4, 500], [b('the sound right') + 0.3, 6, 500], [b('the sound right') + 0.5, 8, 480]];
  const hd = p.id_('hd'); p.tl.push(`tl.fromTo("#${hd}", {y:300, x:200}, {y:0, x:0, duration:${SP.default}, ease:"sp-default"}, ${r3(b('you build the stage') - 0.3)});`); p.tl.push(`tl.to("#${hd}", {y:700, x:500, duration:${SP.snappy}, ease:"sp-snappy", immediateRender:false}, ${r3(b('out of the artists', 'get out of') + 0.1)});`); p.ev(b('get out of'));
  p.scene(0, k3, `${console_(p, 0, k3, { faders: 10, moves: mv, bpm: 96, seed: 4 })}
    <div id="${hd}" style="position:absolute;left:820px;top:700px">${hand(520, { flip: true })}</div>
    ${card(p, `${mono('BEFORE I EDITED A PAPER · A SOUND ENGINEER')}`, 0.2, { x: 110, y: 110, w: 980 })}
    ${card(p, `${H(p, 'The best work is the work *nobody notices.*', b('the engineers best', 'best work is') - 0.1, 54)}`, b('the engineers best', 'best work is') - 0.25, { x: 110, y: 230, w: 1100 })}
    ${p.chip('build the stage · get the sound right · get out of the artist’s way', k2 + 0.1, { kind: 'chip gold', x: 110, y: 940 })}`, { bg: 'none', enter: 'cut', drift: 0.02 });
  p.scene(k3, s.dur, `${card(p, `${mono('THE EDITOR’S NOTE')}${H(p, 'That is the deal a state should strike *with its culture.*', k3 + 0.15, 74)}`, k3 + 0.05, { x: 210, y: 300, w: 1500, pad: '40px 50px' })}`, { enter: 'wipeU' });
  return p;
}

// ===============================================================================================================
// LETTERS PAGE
export function letters() {
  const [p, c, s] = make('letters');
  const b = (...q) => cs(c, ...q);
  const k2 = b('should ghanas') - 0.1, k3 = b('make your case') - 0.1;
  p.scene(0, k2, `${head(p, 'LETTERS PAGE · THIS WEEK’S CHALLENGE', 0.1, 'Nkrumah put bands *on the books.* Korea built *an industry on purpose.*', b('nkrumah put bands') - 0.1, { size: 72, w: 1600, y: 200 })}`, { enter: 'cut' });
  p.scene(k2, k3, `${card(p, H(p, 'Should Ghana’s government…', k2 + 0.1, 54), k2, { x: 110, y: 110, w: 1000 })}
    ${split(p, b('pay for music'), ['PAY DIRECTLY', 'for music and the arts'], ['OR BUILD THE STAGE', '…and step aside'], { y: 360, atB: b('or only build') })}`, { enter: 'wipeL' });
  fx(p, SFX1 + '/coins.wav', b('pay for music') + 0.3, -16);
  p.scene(k3, s.dur, `${card(p, H(p, 'Make your case *in the comments.*', k3 + 0.1, 66), k3, { x: 110, y: 160, w: 1000 })}
    ${st1(p, 'comments-pin', b('i will pin', 'pin the strongest'), { x: 1240, y: 220, w: 500, life: 'bob', until: s.dur })}
    ${p.chip('I will pin the strongest argument', b('i will pin', 'pin the strongest') + 0.2, { kind: 'chip red', x: 110, y: 480 })}`, { enter: 'push' });
  return p;
}

// ===============================================================================================================
// THE DISPATCH
export function dispatch() {
  const [p, c, s] = make('dispatch');
  const b = (...q) => cs(c, ...q);
  const k2 = b('at the nest', 'filed and signed') - 0.1, k3 = b('and dispatched') - 0.1, k4 = b('menners') - 0.1;
  const N = livingNest(p, 0, k2, { grade: 'haze', truck: 30, seed: 81, start: { scale: 1.15, x: 0, y: 0 } });
  N.aim('typewriter', 1.5, 0.4);
  const ticks = [['complete', 'complete'], ['checked', 'checked'], ['stamped', 'stamped']].map(([t, q], i) => [t, b(q)]);
  p.scene(0, k2, `${N.html}
    ${card(p, `${mono('THE SIXTH EDITION OF THE GOLD COAST PALAVA')}${ticks.map(([t, at]) => { const id = p.id_('tk'); p.tl.push(`tl.fromTo("#${id}", {opacity:0, scale:.5}, {opacity:1, scale:1, duration:${SP.snappy}, ease:"sp-snappy"}, ${r3(at)});`); p.ev(at); fx6(p, 'stamp-ink.wav', at + 0.05, -16);
      return `<div style="display:flex;align-items:center;gap:18px;margin-top:10px"><span id="${id}" style="opacity:0;font-size:46px;color:var(--red);font-weight:900">✓</span><span style="font-family:'Playfair Display',serif;font-weight:900;font-size:52px">${t}</span></div>`; }).join('')}`, 0.2, { x: 110, y: 120, w: 760 })}
    ${p.chip('priced at about 50 MB', b('priced at'), { kind: 'chip red', x: 110, y: 640 })}`, { bg: 'none', enter: 'cut', drift: 0 });
  nestBed(p, 0, k2 + 0.4, -23);
  p.scene(k2, k3, `${card(p, `${mono('FILED AND SIGNED AT')}<div class="elite" style="font-size:54px;line-height:1.25;margin-top:10px">${p.typed('The Nest', k2 + 0.3, { cps: 16, cls: 'elite' })}<br>${p.typed('266 Sandpiper Loop', b('266'), { cps: 18, cls: 'elite' })}<br>${p.typed('Onipa Enclave', b('onipa enclave', 'onipa'), { cps: 18, cls: 'elite' })}</div><div class="hand" style="font-size:64px;color:#2350A0;margin-top:14px">— Kofi</div>`, k2, { x: 460, y: 160, w: 1000, pad: '40px 50px' })}`, { enter: 'wipeU' });
  // DISPATCH ENDING 2 — the map close, with colour: Ghana in gold, a coloured route out of Accra to each town as it is
  // named (red, gold, green, the flag's colours), a Ghana flag on the Accra pin, a kente band, then paper planes leave
  // Accra for the world and the DISPATCHED card lands under the flag's stripes and a globe.
  const tA = b('to accra'), tK = b('to kumasi'), tB = b('to bunkpurugu'), tH = b('to half assini'), tW = b('and to the world', 'to the world');
  const gm = coastMap(p, { bbox: [-4.6, 4.3, 2.6, 11.4], countries: ['Ghana', 'Togo', "Côte d'Ivoire", 'Burkina Faso'], hiFill: '#F3D58A', sea: '#BFD6DA', pins: [
    { place: 'Accra', at: tA, color: '#1A1612' }, { place: 'Kumasi', at: tK, color: '#C8962F' }, { place: 'Bunkpurugu', at: tB, left: true, dy: 60, color: '#2E7D32' }, { place: 'Half Assini', at: tH, dy: -40, color: '#A4241B' }],
    routes: [{ pts: ['Accra', 'Kumasi'], at: tK - 0.35, dur: 0.6, color: '#C8962F', w: 9 }, { pts: ['Accra', 'Bunkpurugu'], at: tB - 0.4, dur: 0.7, color: '#2E7D32', w: 9 }, { pts: ['Accra', 'Half Assini'], at: tH - 0.4, dur: 0.6, color: '#A4241B', w: 9 }] });
  const [gax, gay] = gm.P(PLACES6.Accra), ax2 = gax - 410;
  const plane = (col) => `<svg viewBox="0 0 120 80" width="120"><path d="M4 40 L116 6 L72 76 L56 50 Z" fill="${col}" stroke="#1A1612" stroke-width="4" stroke-linejoin="round"/><path d="M56 50 L116 6" stroke="#1A1612" stroke-width="3"/></svg>`;
  const planes = [['#A4241B', -80, 0], ['#C8962F', 60, 0.18], ['#2E7D32', 200, 0.36]].map(([col, dy, d]) => { const t0 = tW - 0.2 + d; p.sound('whoosh-2.mp3', t0, -20);
    return traveller(p, plane(col), [[ax2, gay - 20], [ax2 + 420, 260 + dy * 0.4], [1240, 60 + dy * 0.3], [2150, -140 + dy * 0.3]], t0, t0 + 1.6, { w: 120 }); }).join('');
  const globe = p.id_('gl'); p.grow(globe, tW - 0.1, { rot: -4, from: 0.5, preset: 'heavy' }); fx(p, SFX1 + '/bell.wav', tW + 0.1, -16);
  const kband = p.id_('kb'); p.tl.push(`tl.fromTo("#${kband}", {scaleX:0}, {scaleX:1, duration:${SP.heavy}, ease:"sp-heavy"}, ${r3(k3 + 0.2)});`); p.ev(k3 + 0.2); p.sound('whoosh-2.mp3', k3 + 0.2, -22);
  p.scene(k3, k4, `<div style="position:absolute;left:0;top:0;width:1100px;height:1080px;overflow:hidden">${gm.html.replace('width="1920" height="1080" viewBox="0 0 1920 1080"', 'width="1100" height="1080" viewBox="410 0 1100 1080"')}</div>
    <div id="${kband}" class="kente top" style="position:absolute;left:0;top:1036px;width:1100px;height:44px;transform-origin:0 50%"></div>
    ${flag(p, 'ghana', tA + 0.15, { x: Math.round(ax2 + 30), y: Math.round(gay - 190), w: 110, rot: -5 })}
    <div id="${globe}" style="position:absolute;left:1290px;top:90px;width:400px;height:400px"><svg viewBox="-110 -110 220 220" width="400"><circle r="100" fill="#BFD6DA" stroke="#1A1612" stroke-width="6"/>
      ${[-60, -20, 20, 60].map((y) => `<path d="M${-Math.sqrt(10000 - y * y)} ${y} L ${Math.sqrt(10000 - y * y)} ${y}" stroke="#1A1612" stroke-width="2" opacity=".35"/>`).join('')}<ellipse rx="45" ry="100" fill="none" stroke="#1A1612" stroke-width="2" opacity=".35"/><ellipse rx="80" ry="100" fill="none" stroke="#1A1612" stroke-width="2" opacity=".35"/><path d="M0 -100 L0 100" stroke="#1A1612" stroke-width="2" opacity=".35"/>
      <circle cx="-6" cy="22" r="7" fill="#A4241B" stroke="#1A1612" stroke-width="2"/></svg></div>
    ${card(p, `<div style="display:flex;height:22px;margin:-6px 0 14px"><i style="flex:1;background:#A4241B"></i><i style="flex:1;background:#E8B92E;position:relative"><b style="position:absolute;left:50%;top:-4px;transform:translateX(-50%);color:#1A1612;font-size:24px;line-height:1">★</b></i><i style="flex:1;background:#2E7D32"></i></div>${mono('DISPATCHED')}${H(p, '…and *to the world.*', tW, 70)}`, tW - 0.3, { x: 1140, y: 420, w: 680 })}
    ${[['ACCRA', tA, '#1A1612'], ['KUMASI', tK, '#C8962F'], ['BUNKPURUGU', tB, '#2E7D32'], ['HALF ASSINI', tH, '#A4241B']].map(([t, at, col], i) => pop(p, `<div style="padding:12px 22px;background:#FCF5E8;border:5px solid ${col};box-shadow:7px 8px 0 #1A1612;font-family:'IBM Plex Mono',monospace;font-weight:700;font-size:30px;letter-spacing:.12em;color:${col}">✓ ${t}</div>`, at + 0.1, { x: 1180 + (i % 2) * 330, y: 720 + Math.floor(i / 2) * 120, rot: i % 2 ? 2 : -2, snd: SFX6 + '/stamp-ink.wav', db: -17, preset: 'snappy' })).join('')}
    ${planes}`, { enter: 'push' });
  // the Nest, night: the tone arm returns, the lamp goes off, a monitor wakes
  p.css.push(BANNER_CSS);
  const o0 = r3(PARTS.outro.T0 - s.T0);
  const N2 = livingNest(p, k4, o0, { grade: 'night', truck: 20, seed: 82, start: { scale: 1.08, x: 0, y: 0 } });
  const off = b('make we chat') + 0.6;
  p.scene(k4, o0, `${N2.html}${note(p, k4 + 0.05, 'Menners,<br>vim dey.', { x: 1300, y: 200, w: 420, size: 72 })}
    ${card(p, H(p, 'Make we *chat later.*', b('make we chat') - 0.05, 60), b('make we chat') - 0.15, { x: 110, y: 760, w: 760 })}${blackout(p, off, 0.45)}`, { bg: 'none', enter: 'wipeU', drift: 0 });
  fx6(p, 'arm.wav', k4 + 0.3, -18); fx6(p, 'lamp.wav', off - 0.05, -14); fx6(p, 'monitor.wav', off + 0.5, -20);
  // outro: the banner assembles on the soundtrack's ending (COMBO2), folds into the symbol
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
