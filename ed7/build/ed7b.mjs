// Gold Coast Palava — Edition 7 "Ghana Must Go": Lead Story (Two weeks to leave), The Wire (18 November 1969),
// The Palava Desk (two rounds), Then v Now, Team Aside (Aba: hands only), Editor's Note, Letters, Dispatch (ENDING 1).
// Client (Ed7): real photographs where they exist (Commons, free licence, verified), everything else drawn in code.
// 1983 reconstructions: greyscale, details only, backs and objects, never faces (script).
import { SP } from '/home/user/gcp/build/lib.mjs';
import { banner, BANNER_CSS } from '/home/user/gcp/build/banner.mjs';
import { art, stack, head, counter, card, mono, H, nestBed, pin, fx, cs, SFX1, r3, TABLE, timeline, split, st1 } from '/home/user/gcp/ed5/build/ed5.mjs';
import { film82 } from '/home/user/gcp/ed5/build/ed5c.mjs';
import { crowdStrip } from '/home/user/gcp/ed5/build/ed5d.mjs';
import * as M from '/home/user/gcp/ed5/build/maps.mjs';
import { livingNest } from '/home/user/gcp/ed2/build/nestlive.mjs';
import { fx6, SFX6, mul, loop, hand, coastMap, traveller, PLACES6 } from '/home/user/gcp/ed6/build/kit6.mjs';
import { make, suspense, note, qcard, SEGMENTS, P as PARTS, CORNER } from './ed7.mjs';
import { face, flag, place } from './real7.mjs';
import * as K from './kit7.mjs';
const { sign, pop, rise, ledger, blackout, svgF, fx7, S5, mk } = K;
const PL = { ...PLACES6, Lagos: [3.38, 6.52], Ibadan: [3.9, 7.38], Kano: [8.52, 12.0], Cotonou: [2.42, 6.37], Lomé: [1.22, 6.13], Aflao: [1.19, 6.11], Accra: [-0.19, 5.6] };
const WA = ['Ghana', 'Togo', 'Benin', 'Nigeria', "Côte d'Ivoire", 'Burkina Faso', 'Niger', 'Mali'];
const nameCard = (p, at, { x, y, role, name, note: nt = '', flag: fk, out }) => face(p, '__none__', at, { x, y, w: 380, name, role: role + (nt ? ` · ${nt.toUpperCase()}` : ''), flag: fk, out });
const S = (f) => S5 + f;
const scorebed = []; // filled by builders: [style, T0abs, T1abs, db]
const bed = (p, style, t0, t1, db = -23) => scorebed.push([style, r3(p.T0 + t0), r3(p.T0 + t1), db]);
export const SCORE = scorebed;
// a big centred statement card
const big = (p, html, at, { y = 330, w = 1400, size = 72 } = {}) => card(p, H(p, html, at + 0.1, size), at, { x: (1920 - w) / 2, y, w, pad: '36px 46px' });
// a split pair of equal neutral cards
const pair = (p, at, [la, ta], [lb, tb], { y = 300, atB, h = 300 } = {}) => card(p, `${mono(la, { size: 24, color: 'var(--ink)' })}<div style="font-family:'Playfair Display',serif;font-size:40px;line-height:1.2;margin-top:14px;min-height:${h - 120}px">${ta}</div>`, at, { x: 150, y, w: 780, pad: '30px 36px' })
  + card(p, `${mono(lb, { size: 24, color: 'var(--ink)' })}<div style="font-family:'Playfair Display',serif;font-size:40px;line-height:1.2;margin-top:14px;min-height:${h - 120}px">${tb}</div>`, atB ?? at + 0.4, { x: 990, y, w: 780, pad: '30px 36px' });
// a dated typed card
const dateline = (p, at, text, { x = 150, y = 120, w = 1300, size = 50 } = {}) => card(p, `<div class="elite" style="font-size:${size}px;line-height:1.2">${p.typed(text, at + 0.1, { cps: 24, cls: 'elite' })}</div>`, at, { x, y, w });
// a plain counter card
const countCard = (p, at, to, { x, y, w = 620, label = '', sub = '', prefix = '', suffix = '', size = 150, color = 'var(--ink)' }) => card(p, `${mono(label)}<div style="font-family:'Playfair Display',serif;font-weight:900;font-size:${size}px;line-height:1.05;color:${color};padding-bottom:6px">${counter(p, at + 0.2, to, { size, prefix, suffix, color })}</div>${sub ? `<div style="font-family:'Playfair Display',serif;font-style:italic;font-size:34px">${sub}</div>` : ''}`, at, { x, y, w });

// ===============================================================================================================
// LEAD STORY — "Two weeks to leave"
export function lead() {
  const [p, c, s] = make('lead');
  const b = (...q) => cs(c, ...q);
  const k2 = b('nigeria had grown rich') - 0.1, k3 = b('the government said illegal') - 0.1, k4 = b('of the estimated two') - 0.1, k5 = b('they packed whatever') - 0.1,
    k6 = b('on the twentyfifth of january') - 0.1, k7 = b('the thing be say') - 0.1, k8 = b('ghanas own borders') - 0.1, k9 = b('and for more than a week') - 0.1,
    k10 = b('until accra reopened') - 0.1, k11 = b('they came home to') - 0.1, k12 = b('and yet the country') - 0.1;
  bed(p, 'tension', 0.2, k12 - 0.5, -24); bed(p, 'wait', k7 - 0.4, k11, -23); bed(p, 'reflect', k12 - 0.4, s.dur + 0.4, -25);
  // 1 — Monday 17 January 1983: on air in Lagos
  const ann = b('went on air'), shag = b('president shehu shagaris');
  p.scene(0, k2, `${dateline(p, 0.1, 'MONDAY, 17 JANUARY 1983 · LAGOS', { x: 110, y: 110, w: 940, size: 46 })}
    ${K.onAir(p, ann - 0.1, { x: 1380, y: 120, w: 400 })}
    ${nameCard(p, b('alhaji ali baba') - 0.2, { x: 110, y: 290, role: 'MINISTER OF INTERNAL AFFAIRS', name: 'Alhaji Ali Baba', flag: 'nigeria', out: shag - 0.3 })}
    ${face(p, 'shagari', shag, { x: 110, y: 250, w: 330, name: 'Shehu Shagari', role: 'PRESIDENT OF NIGERIA', flag: 'nigeria', rot: -2, pos: '50% 20%', out: b('every foreigner living') + 2.6 })}
    ${card(p, `${mono('THE ORDER · EVERY FOREIGNER WITHOUT PAPERS')}${H(p, 'Two weeks *to leave.*', b('had two weeks') - 0.1, 76)}`, b('every foreigner living') - 0.1, { x: 560, y: 300, w: 780 })}
    ${p.stamp('OR FACE ARREST', b('or face arrest'), { x: 640, y: 640, rot: -6, size: 56 })}
    ${timeline(p, [['17 JAN 1983', 'order announced', 0.4], ['31 JAN', 'deadline', b('by the thirtyfirst')]], { y: 900, t0: 0.4 })}`, { enter: 'cut' });
  fx7(p, 'jingle60.wav', 0.2, -20);
  // 2 — oil boom, oil glut, an election
  p.scene(k2, k3, `${K.oilChart(p, b('drowning in oil') - 0.4, { x: 980, y: 140, w: 820, h: 440 })}
    ${card(p, `${mono('NIGERIA · THE SEVENTIES')}${H(p, 'Rich on oil,', k2 + 0.15, 56)}${H(p, '*pulling in workers.*', b('pulled in workers') - 0.05, 56)}`, k2 + 0.05, { x: 110, y: 120, w: 800 })}
    <div style="position:absolute;left:520px;top:440px;display:flex;gap:14px">${['ghana', 'togo', 'benin'].map((f, i) => flag(p, f, b('all over west africa') + i * 0.15, { x: 0, y: 0, w: 110 }).replace('position:absolute;left:0px;top:0px;', 'position:relative;')).join('')}</div>
    ${pop(p, K.barrel(150), k2 + 0.5, { x: 140, y: 420, rot: -6 })}${pop(p, K.barrel(150), k2 + 0.8, { x: 320, y: 440, rot: 5 })}
    ${p.chip('1983: prices fall · production cut', b('prices had fallen'), { kind: 'chip light', x: 110, y: 660 })}
    ${pop(p, K.ballotBox(220), b('an election was coming'), { x: 1180, y: 660, rot: -3, snd: S('ballot.wav') })}
    ${p.chip('an election that year', b('an election was coming') + 0.2, { kind: 'chip gold', x: 1440, y: 760 })}`, { enter: 'wipeL' });
  // 3 — what the government said; what its critics say
  p.scene(k3, k4, `${pair(p, k3 + 0.05, ['THE GOVERNMENT SAID', `${mk(p, 'Illegal aliens', b('illegal aliens'), '#1A1612')} were a threat <i style="color:var(--red)">${mk(p, 'to security', b('to security'), '#1A1612')} and ${mk(p, 'to jobs.', b('and to jobs'), '#1A1612')}</i>`], ['ITS CRITICS, THEN AND NOW', `The migrants ${mk(p, 'were blamed', b('were blamed'), '#1A1612')} for <i style="color:var(--red)">an economy the government ${mk(p, 'could not fix.', b('could not fix'), '#1A1612')}</i>`], { y: 300, atB: b('its critics then') })}`, { enter: 'push' });
  // 4 — two million told to go; about half Ghanaians; the trades; Lagos, Ibadan, Kano
  const half = b('about half were');
  const dots = (() => { const R = mul(5); let h = ''; for (let i = 0; i < 200; i++) { const x = 1040 + (i % 20) * 38, y = 200 + Math.floor(i / 20) * 38, id = p.id_('pd'); if (i < 100) p.tl.push(`tl.fromTo("#${id}", {backgroundColor:"#8E8A82"}, {backgroundColor:"#A4241B", duration:0.2, ease:"none"}, ${r3(half + 0.2 + (i % 20) * 0.03)});`); h += `<div id="${id}" style="position:absolute;left:${x}px;top:${y}px;width:28px;height:28px;border-radius:50%;background:#8E8A82"></div>`; } return h; })();
  p.ev(half + 0.2);
  const jobs = [['teacher', 'teachers'], ['mason', 'masons'], ['driver', 'drivers'], ['seamstress', 'seamstresses'], ['trader', 'traders']];
  p.scene(k4, b('lagos ibadan') - 0.1, `${countCard(p, k4 + 0.05, 2000000, { x: 110, y: 120, w: 820, label: 'TOLD TO GO · AN ESTIMATE', size: 130 })}
    ${dots}${card(p, `<div style="display:flex;align-items:center;gap:16px">${flag(p, 'ghana', half, { x: 0, y: 0, w: 90 }).replace('position:absolute;left:0px;top:0px;', 'position:relative;')}${H(p, 'About half: *Ghanaians.*', half, 52)}</div>`, half - 0.1, { x: 110, y: 420, w: 820 })}
    <div style="position:absolute;left:110px;top:690px;display:flex;gap:30px">${jobs.map(([k, w]) => pop(p, K.job(k, 120, w.toUpperCase()), b(w), { x: 0, y: 0, snd: SFX1 + '/pop-3.wav' }).replace('position:absolute;left:0px;top:0px;', 'position:relative;')).join('')}</div>`, { enter: 'wipeU' });
  const nm = coastMap(p, { bbox: [-1.5, 4.0, 10.5, 13.4], countries: WA, hi: ['Nigeria'], pins: [{ place: 'Lagos', ll: PL.Lagos, at: b('lagos ibadan') }, { place: 'Ibadan', ll: PL.Ibadan, at: b('ibadan') }, { place: 'Kano', ll: PL.Kano, at: b('and kano') }] });
  p.scene(b('lagos ibadan') - 0.1, k5, `${nm.html}${card(p, H(p, 'Whole lives, *built in Nigeria.*', b('who had built whole') , 52), b('lagos ibadan') - 0.05, { x: 110, y: 110, w: 760 })}`, { bg: 'none', enter: 'cut', drift: 0.02 });
  // 5 — the lorry park at dawn (greyscale reconstruction): the biggest, cheapest bag in the market
  const name = b('that bag took a new name', 'took a new name');
  const lr = p.id_('lr'); p.tl.push(`tl.fromTo("#${lr}", {x:120}, {x:-60, duration:${r3(name - k5)}, ease:"none"}, ${r3(k5)});`);
  const rope = b('the biggest cheapest'); fx7(p, 'rope.wav', rope, -16); fx7(p, 'lorry.wav', k5 + 0.2, -20, 6);
  p.scene(k5, name - 0.1, film82(p, k5, name - 0.1, `<div style="position:absolute;inset:0;background:linear-gradient(180deg,#BDB8AE 0%,#D9D4C8 45%,#8D877C 70%,#6E695F 100%)"></div>
      <div style="position:absolute;left:0;right:0;top:640px">${crowdStrip(3, { y: 0, col: '#3A3631' })}</div>
      <div id="${lr}" style="position:absolute;left:640px;top:330px">${K.lorry(1100)}</div>
      <div style="position:absolute;left:120px;top:800px;width:700px;height:300px">${K.bagStack(p, 8, 190, { gray: true })}</div>
      ${pop(p, K.sandal(140), b('the biggest cheapest') + 0.8, { x: 980, y: 960, rot: 12, snd: null })}
      ${pop(p, K.mattress(420), b('they packed whatever') + 0.5, { x: 860, y: 260, rot: -2, snd: null })}`, { seed: 83 })
    + card(p, `${mono('A LORRY PARK AT DAWN · 1983 · RECONSTRUCTION')}${H(p, 'The biggest, *cheapest bag* in the market.', b('the biggest cheapest') - 0.1, 50)}`, k5 + 0.1, { x: 110, y: 100, w: 920 })
    + p.chip('chequered · woven plastic · a holdall', b('a chequered'), { kind: 'chip light', x: 110, y: 400 }) + p.chip('the crowds watched them leave', b('the crowds that'), { kind: 'chip red', x: 110, y: 490 }), { bg: 'none', enter: 'cut', drift: 0.02 });
  // the bag takes its name: the weave fills the frame, the words are stamped across it
  const stmp = p.id_('gm'); p.tl.push(`tl.fromTo("#${stmp}", {scale:2.4, opacity:0, rotation:-14}, {scale:1, opacity:1, rotation:-6, duration:${SP.heavy}, ease:"sp-heavy"}, ${r3(name + 0.25)});`); p.ev(name + 0.25);
  p.sound('stamp-2.mp3', name + 0.5, -6); fx(p, SFX1 + '/boom.wav', name + 0.45, -12);
  const wv = p.id_('wv'); K.push(p, wv, name - 0.1, k6 + 0.4, { from: 1.15, to: 1.0 });
  p.scene(name - 0.1, k6, `<div id="${wv}" style="position:absolute;inset:-40px;background:url(${p.asset('/home/user/gcp/ed7/media/real/weave.jpg')}) center/560px;filter:saturate(1.15) contrast(1.05)"></div><div style="position:absolute;inset:0;background:radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,.45))"></div>
    <div id="${stmp}" style="position:absolute;left:0;right:0;top:360px;text-align:center;opacity:0"><span style="display:inline-block;font-family:'Special Elite','IBM Plex Mono',monospace;font-size:170px;color:#B3221A;border:14px solid #B3221A;padding:10px 50px;background:rgba(252,245,232,.82);letter-spacing:.04em">GHANA MUST GO</span></div>`, { bg: 'none', enter: 'cut', drift: 0 });
  // 6 — 25 January: softened for skilled workers; the roads west already full
  const rm = coastMap(p, { bbox: [-1.4, 4.3, 4.6, 8.2], countries: WA, hi: ['Ghana', 'Nigeria'],
    pins: [{ place: 'Lagos', ll: PL.Lagos, at: k6 + 0.2, left: true }, { place: 'Accra', ll: PL.Accra, at: b('the roads west') }],
    routes: [{ pts: [PL.Lagos, PL.Cotonou, PL.Lomé, PL.Aflao, PL.Accra], at: b('the roads west'), dur: 2.4, color: '#A4241B' }] });
  p.scene(k6, k7, `${rm.html}${card(p, `${mono('25 JANUARY 1983 · THE ORDER SOFTENED')}<div style="display:flex;gap:26px;align-items:center;margin-top:12px">${K.job('nurse', 90)}${K.job('teacher', 90)}${H(p, '+ four more weeks for *skilled workers.*', b('giving skilled workers'), 40)}</div>`, k6 + 0.05, { x: 110, y: 100, w: 1060 })}
    ${card(p, H(p, 'But the roads west were *already full.*', b('but by then') - 0.05, 50), b('but by then') - 0.15, { x: 110, y: 820, w: 920 })}`, { bg: 'none', enter: 'wipeL', drift: 0.02 });
  fx7(p, 'lorry.wav', b('the roads west'), -22, 5);
  // 7 — the Pidgin aside: they reached the border and it was shut
  const bm = coastMap(p, { bbox: [-0.6, 5.2, 3.0, 7.4], countries: WA, hi: ['Ghana', 'Togo'],
    pins: [{ place: 'Aflao', ll: PL.Aflao, at: k7 + 0.6 }],
    routes: [{ pts: [PL.Cotonou, PL.Lomé, [1.4, 6.12]], at: k7 + 0.1, dur: 1.2, color: '#A4241B' }] });
  const [bx, by] = bm.P(PL.Aflao);
  p.scene(k7, k8, `${bm.html}<div style="position:absolute;left:${r3(bx - 10)}px;top:${r3(by - 220)}px">${pop(p, `<div style="width:260px">${K.barrierSvg(p.id_('bq'), 260)}</div>`, b('then dem close', 'close am') - 0.2, { x: 0, y: 0, snd: '/home/user/gcp/ed7/media/sfx/barrier.wav', db: -12, preset: 'heavy' })}</div>
    ${note(p, k7 + 0.1, 'As more of them go catch the border…<br><span style="color:#A4241B">then dem close am.</span>', { x: 110, y: 140, w: 620, size: 58, rot: -4 })}`, { bg: 'none', enter: 'cut', drift: 0.02 });
  // 8 — Ghana's borders closed after 1982; Togo's too
  p.scene(k8, k9, `<div style="position:absolute;inset:0;background:linear-gradient(180deg,#E7D5AE 0%,#E3C892 58%,#C9A36A 58%,#B08850 100%)"></div>
    <div style="position:absolute;left:520px;top:470px">${K.barrierSvg(p.id_('bz'), 1100)}</div>
    ${card(p, `${mono('AFTER THE UPHEAVALS OF 1982')}${H(p, 'Ghana’s borders: *closed.*', k8 + 0.15, 64)}`, k8 + 0.05, { x: 110, y: 110, w: 860 })}
    ${flag(p, 'ghana', k8 + 0.4, { x: 1040, y: 120, w: 170 })}${flag(p, 'togo', b('togos too'), { x: 1260, y: 130, w: 170, rot: 4 })}
    ${p.chip('Togo’s too', b('togos too') + 0.1, { kind: 'chip red', x: 1480, y: 170 })}`, { bg: 'none', enter: 'wipeU', drift: 0.02 });
  // 9 — more than a week in the heat, no water, no shade (greyscale; backs, not faces)
  const heat = p.id_('ht'); loop(p, `#${heat}`, { skewX: -0.6, scaleY: 1 }, { skewX: 0.6, scaleY: 1.01 }, 0.9, k9, k10);
  fx7(p, 'cicadas.wav', k9 + 0.2, -24, 8); fx7(p, 'cicadas.wav', k9 + 7.5, -26, 4);
  p.scene(k9, k10, film82(p, k9, k10, `<div id="${heat}" style="position:absolute;inset:0;transform-origin:50% 100%"><div style="position:absolute;inset:0;background:linear-gradient(180deg,#F4F1EA 0%,#D9D4C8 50%,#A39D91 60%,#8D877C 100%)"></div>
      <div style="position:absolute;left:1500px;top:60px;width:240px;height:240px;border-radius:50%;background:radial-gradient(circle,#FFFFFF 0%,rgba(255,255,255,.7) 40%,transparent 70%)"></div>
      <div style="position:absolute;left:760px;top:420px;filter:grayscale(1)">${K.barrierSvg(p.id_('bw'), 900)}</div>
      <div style="position:absolute;left:0;right:0;top:700px">${crowdStrip(7, { y: 0, col: '#2E2A26' })}</div>
      <div style="position:absolute;left:0;right:0;top:770px;transform:scale(1.2);transform-origin:50% 0">${crowdStrip(11, { y: 0, col: '#1E1B18' })}</div>
      <div style="position:absolute;left:150px;top:850px;width:600px;height:240px">${K.bagStack(p, 6, 150, { gray: true, seed: 9 })}</div></div>`, { seed: 84 })
    + card(p, `${mono('THE BORDER · FOR MORE THAN A WEEK · RECONSTRUCTION')}${H(p, 'Tens of thousands. *No water, no shade.*', b('tens of thousands') - 0.1, 50)}`, k9 + 0.1, { x: 110, y: 100, w: 940 })
    + K.days(p, 8, b('tens of thousands'), k10 - 0.4, { x: 1150, y: 300, cell: 74, cols: 4, label: 'DAYS WAITING' }), { bg: 'none', enter: 'cut', drift: 0.02 });
  // 10 — Accra reopens, Lomé follows: the boom lifts, the line crosses into Ghana
  const boom = p.id_('bl');
  p.tl.push(`tl.fromTo("#${boom}", {rotation:0}, {rotation:-62, duration:${SP.heavy}, ease:"sp-heavy"}, ${r3(b('until accra reopened') + 0.3)});`); p.ev(b('until accra reopened') + 0.3); fx7(p, 'barrier.wav', b('until accra reopened') + 0.2, -10);
  const cross = coastMap(p, { x: 0, y: 0, bbox: [-0.9, 5.3, 2.6, 7.3], countries: WA, hi: ['Ghana'], pins: [{ place: 'Accra', ll: PL.Accra, at: b('until accra reopened') + 0.6 }, { place: 'Lomé', ll: PL.Lomé, at: b('and lom followed'), left: true }],
    routes: [{ pts: [PL.Lomé, PL.Aflao, PL.Accra], at: b('until accra reopened') + 0.8, dur: 1.6, color: '#A4241B' }] });
  p.scene(k10, k11, `<div style="position:absolute;left:0;top:0;width:1920px;height:1080px">${cross.html}</div>
    <div style="position:absolute;left:1060px;top:150px;width:760px;background:#E3C892;border:5px solid #1A1612;box-shadow:12px 14px 0 #1A1612;padding:20px 0 0">${K.barrierSvg(boom, 760)}</div>
    ${card(p, H(p, 'Accra reopened. *Lomé followed.*', b('until accra reopened') + 0.1, 56), b('until accra reopened'), { x: 110, y: 110, w: 820 })}
    ${flag(p, 'ghana', b('until accra reopened') + 0.5, { x: 110, y: 330, w: 150 })}${flag(p, 'togo', b('and lom followed'), { x: 300, y: 330, w: 150, rot: 3 })}`, { bg: 'none', enter: 'push', drift: 0.02 });
  // 11 — home to a hard year: drought, bushfires, empty markets; a million extra mouths
  p.scene(k11, k12, `${card(p, `${mono('GHANA · 1983 · ONE OF ITS HARDEST YEARS')}`, k11 + 0.05, { x: 110, y: 110, w: 1000 })}
    <div style="position:absolute;left:110px;top:260px;display:flex;gap:40px">
      ${pop(p, `<div style="text-align:center"><svg viewBox="0 0 200 200" width="230"><circle cx="100" cy="70" r="44" fill="#E8A33D" stroke="#1A1612" stroke-width="6"/>${Array.from({ length: 10 }, (_, i) => `<path d="M100 10 L100 -6" stroke="#E8A33D" stroke-width="8" transform="rotate(${i * 36} 100 70)"/>`).join('')}<path d="M10 170 L190 170 M40 170 L60 140 L90 172 M110 170 L130 136 L160 172" stroke="#8A5A2B" stroke-width="7" fill="none"/></svg><div class="mono" style="font-size:24px;font-weight:700;letter-spacing:.2em">DROUGHT</div></div>`, b('a year of drought'), { x: 0, y: 0 }).replace('position:absolute;left:0px;top:0px;', 'position:relative;')}
      ${pop(p, `<div style="text-align:center"><svg viewBox="0 0 200 200" width="230"><path d="M100 20 C 130 70, 170 90, 160 140 C 152 180, 120 190, 100 190 C 70 190, 40 175, 40 135 C 40 100, 70 90, 75 55 C 90 75, 95 90, 100 20 Z" fill="#D9541E" stroke="#1A1612" stroke-width="6"/><path d="M100 95 C 115 120, 135 135, 125 160 C 118 178, 82 178, 76 160 C 70 140, 92 125, 100 95 Z" fill="#E8A33D"/><path d="M10 192 L190 192" stroke="#8A5A2B" stroke-width="8"/></svg><div class="mono" style="font-size:24px;font-weight:700;letter-spacing:.2em">BUSHFIRES</div></div>`, b('and bushfires'), { x: 0, y: 0, snd: S('fire.wav') }).replace('position:absolute;left:0px;top:0px;', 'position:relative;')}
      ${pop(p, `<div style="text-align:center"><svg viewBox="0 0 200 200" width="230"><path d="M20 90 L180 90 L160 170 L40 170 Z" fill="#C8962F" stroke="#1A1612" stroke-width="6"/><path d="M20 90 Q 100 60 180 90" fill="none" stroke="#1A1612" stroke-width="6"/></svg><div class="mono" style="font-size:24px;font-weight:700;letter-spacing:.2em">EMPTY MARKETS</div></div>`, b('and empty markets'), { x: 0, y: 0 }).replace('position:absolute;left:0px;top:0px;', 'position:relative;')}</div>
    ${card(p, `${mono('ABOUT A MILLION EXTRA MOUTHS')}<div style="display:flex;align-items:flex-end;gap:10px;margin-top:16px;height:150px">${(() => { const id = p.id_('mo'); p.tl.push(`tl.fromTo("#${id}", {scaleY:0}, {scaleY:1, duration:${SP.default}, ease:"sp-default"}, ${r3(b('about a million') + 0.2)});`); p.ev(b('about a million') + 0.2); return `<div style="width:620px;height:140px;background:#8E8A82;position:relative"><div class="mono" style="position:absolute;left:12px;top:10px;color:#FCF5E8;font-size:22px">≈ 12,000,000 · GHANA</div></div><div id="${id}" style="width:56px;height:140px;background:#A4241B;transform-origin:50% 100%"></div><div class="mono" style="font-size:22px;color:#A4241B;font-weight:700">+1,000,000</div>`; })()}</div>`, b('about a million') - 0.1, { x: 110, y: 640, w: 1000 })}`, { enter: 'wipeU' });
  // 12 — and yet the country took them in
  const hm = p.id_('hm');
  p.scene(k12, s.dur, `<div style="position:absolute;inset:0;background:linear-gradient(180deg,#F6E3B8,#EAC98A)"></div>
    <div id="${hm}" style="position:absolute;left:1080px;top:240px">${pop(p, `<div style="filter:drop-shadow(20px 24px 20px rgba(80,50,10,.35))">${K.bagImg(p, 360)}</div>`, k12 + 0.3, { x: 0, y: 160, rot: -3, preset: 'default' })}${pop(p, `<svg viewBox="0 0 300 260" width="420"><path d="M20 120 L150 20 L280 120" fill="none" stroke="#1A1612" stroke-width="12" stroke-linejoin="round"/><rect x="50" y="120" width="200" height="130" fill="#E7C58C" stroke="#1A1612" stroke-width="8"/><rect x="128" y="170" width="44" height="80" fill="#8B5A2B" stroke="#1A1612" stroke-width="6"/><rect x="72" y="150" width="40" height="36" fill="#9BC1D6" stroke="#1A1612" stroke-width="5"/></svg>`, b('rebuild their lives'), { x: 300, y: 40, snd: SFX1 + '/knock.wav' })}</div>
    ${card(p, H(p, 'And yet the country *took them in.*', k12 + 0.1, 66), k12, { x: 110, y: 200, w: 900 })}
    ${p.chip('many rebuilt their lives at home', b('many of the returnees'), { kind: 'chip gold', x: 110, y: 560 })}`, { bg: 'none', enter: 'wipeU', drift: 0.03 });
  return p;
}

// ===============================================================================================================
// THE WIRE — Tuesday, 18 November 1969, Accra
export function wire() {
  const [p, c, s] = make('wire');
  const b = (...q) => cs(c, ...q);
  const k2 = b('on tuesday the eighteenth') - 0.1, k3 = b('every foreigner in ghana') - 0.1, k4 = b('the governments case') - 0.1, k5 = b('estimates of the number') - 0.1,
    k6 = b('between that november') - 0.1, k7 = b('defenders of busia') - 0.1, k8 = b('the world that week') - 0.1, k9 = b('the same week two') - 0.1;
  bed(p, 'tension', 0.3, k8 - 0.4, -26);
  // 1 — turn the calendar back, turn the map around
  const pages = [['1983', 'JANUARY'], ['1975', ''], ['1972', ''], ['1969', 'NOVEMBER']].map(([y, m], i) => { const id = p.id_('cp'); const at = 0.5 + i * 0.55;
    if (i < 3) { p.tl.push(`tl.to("#${id}", {y:-900, rotation:${-12 + i * 9}, duration:${SP.snappy}, ease:"sp-snappy", immediateRender:false}, ${r3(at + 0.5)});`); fx(p, '/home/user/gcp/project/media/sfx/page-turn-2.mp3', at + 0.5, -16); }
    return `<div id="${id}" style="position:absolute;left:0;top:0;z-index:${10 - i}">${K.calPage(420, m || 'TURN BACK', y, i === 3 ? 'TUESDAY · THE 18TH' : '', { red: i === 3 })}</div>`; }).reverse().join('');
  p.ev(0.5); fx7(p, 'radio-tune.wav', 0.05, -16); fx7(p, 'jingle60.wav', 1.2, -14);
  const arrow = p.id_('ar'); p.tl.push(`tl.fromTo("#${arrow}", {rotation:0}, {rotation:180, duration:${SP.heavy}, ease:"sp-heavy"}, ${r3(b('turn the map') )});`); p.ev(b('turn the map'));
  p.scene(0, k2, `<div style="position:absolute;left:180px;top:220px">${pages}</div>
    ${card(p, `${mono('THIRTEEN YEARS EARLIER')}${H(p, 'Turn the calendar back. *Turn the map around.*', 0.3, 52)}`, 0.15, { x: 820, y: 140, w: 960 })}
    <div style="position:absolute;left:880px;top:520px;display:flex;align-items:center;gap:30px">${flag(p, 'nigeria', 0.6, { x: 0, y: 0, w: 200 }).replace('position:absolute;left:0px;top:0px;', 'position:relative;')}<svg id="${arrow}" viewBox="0 0 300 80" width="300"><path d="M10 40 L250 40 M220 10 L280 40 L220 70" stroke="#A4241B" stroke-width="14" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>${flag(p, 'ghana', 0.9, { x: 0, y: 0, w: 200 }).replace('position:absolute;left:0px;top:0px;', 'position:relative;')}</div>`, { enter: 'cut' });
  // 2 — Busia, three months in office: the Aliens Compliance Order (a press release typed, a ministry stamp)
  const rel = p.id_('pr'); p.grow(rel, b('issued what history') - 0.2, { rot: 2, preset: 'default', from: 0.8 }); fx(p, '/home/user/gcp/project/media/sfx/typewriter-1.mp3', b('issued what history'), -16);
  p.scene(k2, k3, `${dateline(p, k2, 'TUESDAY, 18 NOVEMBER 1969 · ACCRA', { x: 110, y: 100, w: 1000, size: 46 })}
    ${face(p, 'busia', b('kofi abrefa busia') - 0.3, { x: 110, y: 270, w: 340, name: 'Kofi Abrefa Busia', role: 'PRIME MINISTER · 3 MONTHS IN OFFICE', flag: 'ghana', rot: -2, bw: true })}
    <div id="${rel}" style="position:absolute;left:640px;top:280px;width:1120px;background:#F4EEDC;border:3px solid #1A1612;box-shadow:14px 16px 0 rgba(26,22,18,.7);padding:36px 44px">
      <div class="mono" style="font-size:22px;letter-spacing:.24em;font-weight:700">GOVERNMENT OF GHANA · PRESS RELEASE</div>
      <div style="font-family:'Playfair Display',serif;font-weight:900;font-size:76px;line-height:1.05;margin-top:14px">THE ALIENS<br>COMPLIANCE ORDER</div>
      <div class="elite" style="font-size:28px;margin-top:16px">18 November 1969</div></div>
    ${p.stamp('MINISTRY OF THE INTERIOR', b('aliens compliance order', 'compliance order') + 0.6, { x: 880, y: 700, rot: -8, size: 46 })}`, { enter: 'wipeL' });
  // 3 — fourteen days to get a permit or leave
  p.scene(k3, k4, `${K.pop(p, K.permitForm(620), k3 + 0.1, { x: 110, y: 110, rot: -2, snd: SFX1 + '/paper-slap.wav', preset: 'default' })}
    ${K.days(p, 14, b('had fourteen days') , k4 - 0.6, { x: 900, y: 200, cell: 104, cols: 7, label: '14 DAYS · GET ONE OR LEAVE' })}
    ${timeline(p, [['18 NOV 1969', 'order', k3 + 0.2], ['2 DEC 1969', 'deadline', b('or leave') ]], { y: 900, x0: 900, x1: 1770, t0: k3 + 0.2 })}`, { enter: 'push' });
  // 4 — the government's case (economic): a ledger, each line ticked
  p.scene(k4, k5, `${ledger(p, 'THE GOVERNMENT’S CASE · ECONOMIC', [['Ghana’s economy was struggling', b('ghanas economy was')], ['Unemployment was rising', b('unemployment was rising')], ['Foreigners held too much petty trade', b('held too much')], ['…and too many jobs', b('and too many of')], ['…living outside the law', b('while living outside'), true]], { x: 110, y: 130, w: 1100, size: 42, at: k4 + 0.05 })}
    ${pop(p, `<div style="width:300px">${K.job('trader', 220)}</div>`, b('petty trade'), { x: 1400, y: 300 })}`, { enter: 'wipeU' });
  // 5 — who left: 200,000 to far more; Nigerians, Togolese, Upper Volta (now Burkina Faso), Malians, Nigeriens
  const who = [['nigeria', 'Nigerians', b('nigerians togolese', 'nigerians')], ['togo', 'Togolese', b('togolese')], ['uppervolta', 'Upper Volta · now Burkina Faso', b('people from upper volta', 'upper volta'), 'burkina'], ['mali', 'Malians', b('malians')], ['niger', 'Nigeriens', b('and nigeriens', 'nigeriens')]];
  p.scene(k5, k6, `${countCard(p, k5 + 0.05, 200000, { x: 110, y: 110, w: 760, label: 'WHO LEFT · AN ESTIMATE', suffix: '+', size: 130, sub: '…to far more' })}
    ${ledger(p, 'FROM', who.map(([f, t, at, f2]) => [t, at, false, `<span style="display:inline-flex;gap:8px">${[f, f2].filter(Boolean).map((k, i) => flag(p, k, at + i * 0.5, { x: 0, y: 0, w: 90, db: -20 }).replace('position:absolute;left:0px;top:0px;', 'position:relative;')).join('')}</span>`]), { x: 960, y: 110, w: 850, size: 34, at: who[0][2] - 0.2 })}
    ${card(p, H(p, 'Many had lived here *for decades* — or were *born here.*', b('many of whom') - 0.05, 46), b('many of whom') - 0.15, { x: 110, y: 760, w: 1000 })}`, { enter: 'wipeL' });
  // 6 — only about 40,000 permits issued (Nov 1969 → June 1970)
  const bar = (id, w, col) => `<div id="${id}" style="height:90px;width:${w}px;background:${col};transform-origin:0 50%;border:4px solid #1A1612"></div>`;
  const b1 = p.id_('b1'), b2 = p.id_('b2');
  p.tl.push(`tl.fromTo("#${b1}", {scaleX:0}, {scaleX:1, duration:${SP.default}, ease:"sp-default"}, ${r3(k6 + 0.3)});`); p.tl.push(`tl.fromTo("#${b2}", {scaleX:0}, {scaleX:1, duration:${SP.default}, ease:"sp-default"}, ${r3(b('only about forty'))});`); p.ev(k6 + 0.3); p.ev(b('only about forty'));
  p.scene(k6, k7, `${card(p, `${mono('NOVEMBER 1969 → JUNE 1970')}${H(p, 'Residence permits *issued.*', k6 + 0.15, 56)}`, k6 + 0.05, { x: 110, y: 110, w: 900 })}
    <div style="position:absolute;left:150px;top:420px;display:flex;flex-direction:column;gap:40px">
      <div><div class="mono" style="font-size:24px;font-weight:700;letter-spacing:.18em;margin-bottom:8px">PEOPLE WHO LEFT · ABOUT 200,000+</div>${bar(b1, 1500, '#8E8A82')}</div>
      <div><div class="mono" style="font-size:24px;font-weight:700;letter-spacing:.18em;margin-bottom:8px;color:#A4241B">PERMITS ISSUED · ABOUT 40,000</div>${bar(b2, 300, '#A4241B')}</div></div>
    ${p.stamp('APPROVED', b('permits were issued') , { x: 520, y: 760, rot: -10, size: 60 })}`, { enter: 'push' });
  // 7 — defenders and critics; a country that preached African unity under Nkrumah
  p.scene(k7, k8, `${pair(p, k7 + 0.05, ['BUSIA’S DEFENDERS', `He was ${mk(p, 'only enforcing', b('only enforcing'), '#1A1612')} laws <i style="color:var(--red)">${mk(p, 'already on the books.', b('already on the books'), '#1A1612')}</i>`], ['HIS CRITICS', `The order ${mk(p, 'broke families', b('broke families'), '#1A1612')} and ${mk(p, 'shamed a country', b('and shamed'), '#1A1612')} that <i style="color:var(--red)">${mk(p, 'preached African unity.', b('preached african unity'), '#1A1612')}</i>`], { y: 140, atB: b('his critics say') })}
    ${face(p, 'nkrumah', b('under nkrumah') - 0.3, { x: 1400, y: 560, w: 260, name: 'Kwame Nkrumah', role: 'AFRICAN UNITY', flag: 'ghana', rot: 3, bw: true })}`, { enter: 'wipeU' });
  // 8 — the world that week: Apollo 12 (lightning at launch; the Ocean of Storms)
  const moon = b('landed on the moons'), bolt = b('struck by lightning');
  fx7(p, 'quindar.wav', k8 + 0.1, -14); fx7(p, 'quindar.wav', moon, -16);
  p.scene(k8, bolt - 0.8, `${K.moonScene(p, k8, bolt - 0.8, { footAt: moon + 0.6, flagAt: moon + 1.4 })}
    ${card(p, `${mono('THE WORLD THAT WEEK')}${H(p, 'Wednesday, 19 November 1969: *the Moon.*', k8 + 0.2, 50)}`, k8 + 0.1, { x: 110, y: 90, w: 980 })}
    ${face(p, 'apollo12crew', b('two american astronauts') - 0.1, { x: 1300, y: 90, w: 480, h: 360, name: 'Conrad · Gordon · Bean', role: 'APOLLO 12 CREW', flag: 'usa', rot: 2, pos: '50% 66%' })}
    ${p.chip('the very next day', b('the very next day'), { kind: 'chip red', x: 110, y: 330 })}${p.chip('the Ocean of Storms', moon + 0.2, { kind: 'chip gold', x: 110, y: 420 })}
    ${p.chip('PETE CONRAD', b('pete conrad'), { kind: 'chip light', x: 1300, y: 600 })}${p.chip('ALAN BEAN', b('alan bean'), { kind: 'chip light', x: 1300, y: 690 })}`, { bg: 'none', enter: 'cut', drift: 0 });
  p.scene(bolt - 0.8, k9, `${K.stormSky(6)}${K.rocket(p, bolt - 0.8, { x: 1240, y: 160, boltsAt: [bolt + 0.2, b('twice as it') ] })}
    ${card(p, `${mono('14 NOVEMBER 1969 · FLORIDA · FIVE DAYS EARLIER')}${H(p, 'Struck by lightning *twice.*', bolt, 66)}`, bolt - 0.7, { x: 110, y: 130, w: 900 })}`, { bg: 'none', enter: 'cut', drift: 0.02 });
  // 9 — the same week: two men walked freely on the Moon; a government counting who may walk its streets
  p.scene(k9, s.dur, `<div style="position:absolute;left:0;top:0;width:960px;height:1080px;overflow:hidden">${K.moonScene(p, k9, s.dur, { seed: 13 })}</div>
    <div style="position:absolute;left:960px;top:0;width:960px;height:1080px;background:linear-gradient(180deg,#E8DDC2,#D2C19A)"></div>
    <div style="position:absolute;left:955px;top:0;width:10px;height:1080px;background:#1A1612"></div>
    <div class="mono" style="position:absolute;left:60px;top:110px;color:#FCF5E8;font-size:30px;font-weight:700;letter-spacing:.24em">THE MOON</div><div class="mono" style="position:absolute;left:1020px;top:110px;font-size:30px;font-weight:700;letter-spacing:.24em">ACCRA · SAME WEEK</div>
    ${card(p, H(p, 'Two men *walked freely.*', k9 + 0.2, 52), k9 + 0.1, { x: 80, y: 760, w: 760 })}
    ${K.pop(p, K.permitForm(520), b('a west african government') - 0.1, { x: 1180, y: 160, rot: 3, snd: SFX1 + '/paper-slap.wav', preset: 'default' })}
    ${card(p, H(p, 'Counting who could *walk its own streets.*', b('was counting who') - 0.1, 46), b('a west african government') , { x: 1010, y: 760, w: 840 })}`, { bg: 'none', enter: 'wipeL', drift: 0.02 });
  return p;
}

// ===============================================================================================================
// THE PALAVA DESK — two rounds
const flipCard = (p, at, front, back, { x, y, w = 760, h = 300, rot = 0 }) => { const id = p.id_('fc');
  p.tl.push(`tl.fromTo("#${id}-f", {rotationY:0}, {rotationY:90, duration:0.25, ease:"power2.in"}, ${r3(at)});`);
  p.tl.push(`tl.fromTo("#${id}-b", {rotationY:-90}, {rotationY:0, duration:${SP.snappy}, ease:"sp-snappy"}, ${r3(at + 0.25)});`); p.ev(at); fx(p, SFX1 + '/whip.wav', at, -16);
  return `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;transform:rotate(${rot}deg);perspective:1400px">
    <div id="${id}-f" style="position:absolute;inset:0;background:#1A1612;border:6px solid #1A1612;box-shadow:14px 16px 0 rgba(26,22,18,.5);display:flex;align-items:center;justify-content:center"><span class="mono" style="color:#C8962F;font-size:46px;font-weight:700;letter-spacing:.3em">${front}</span></div>
    <div id="${id}-b" style="position:absolute;inset:0;background:#FCF5E8;border:6px solid #1A1612;box-shadow:14px 16px 0 #1A1612;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:20px 30px;text-align:center;transform:rotateY(-90deg)"><span class="mono" style="color:#A4241B;font-size:24px;font-weight:700;letter-spacing:.3em">${front}</span><div style="font-family:'Playfair Display',serif;font-weight:900;font-size:56px;line-height:1.05;margin-top:12px">${back}</div></div></div>`; };
export function palava() {
  const [p, c, s] = make('palava');
  const b = (...q) => cs(c, ...q);
  const k2 = b('round one') - 0.1, k3 = b('but the historians') - 0.1, k4 = b('nigeria expelled migrants') - 0.1, k5 = b('and remember what') - 0.1, k6 = b('the pattern is older') - 0.1,
    k7 = b('round two') - 0.1, k8 = b('the governments case') - 0.1, k9 = b('ministers say') - 0.1, k10 = b('the concerns') - 0.1, k11 = b('both cases are') - 0.1;
  // 1 — two cards face down
  p.scene(0, k2, `${TABLE([960, 520])}${pop(p, `<div style="width:620px;height:280px;background:#1A1612;border:6px solid #1A1612;box-shadow:14px 16px 0 rgba(0,0,0,.4);display:flex;align-items:center;justify-content:center"><span class="mono" style="color:#C8962F;font-size:46px;font-weight:700;letter-spacing:.3em">ROUND ONE</span></div>`, 0.3, { x: 200, y: 380, rot: -3, snd: SFX1 + '/paper-slap.wav' })}
    ${pop(p, `<div style="width:620px;height:280px;background:#1A1612;border:6px solid #1A1612;box-shadow:14px 16px 0 rgba(0,0,0,.4);display:flex;align-items:center;justify-content:center"><span class="mono" style="color:#C8962F;font-size:46px;font-weight:700;letter-spacing:.3em">ROUND TWO</span></div>`, 0.7, { x: 1100, y: 400, rot: 3, snd: SFX1 + '/paper-slap.wav' })}
    ${card(p, H(p, 'Now the palava: *two rounds.*', 0.2, 66), 0.1, { x: 110, y: 110, w: 900 })}`, { bg: 'none', enter: 'cut', drift: 0.02 });
  // 2 — Round one: was it revenge?
  p.scene(k2, k3, `${flipCard(p, k2 + 0.2, 'ROUND ONE', 'Was 1983 revenge <i style="color:var(--red)">for 1969?</i>', { x: 580, y: 90, w: 760, h: 300 })}
    ${card(p, `<div style="display:flex;align-items:center;gap:20px;min-height:110px;margin-bottom:10px">${flag(p, 'nigeria', b('was 1983 revenge') + 0.3, { x: 0, y: 0, w: 110 }).replace('position:absolute;left:0px;top:0px;', 'position:relative;')}<div style="font-family:'Playfair Display',serif;font-weight:900;font-size:64px">1983</div></div>${mono('NIGERIA EXPELS', { color: 'var(--ink)' })}`, b('was 1983 revenge') + 0.3, { x: 300, y: 480, w: 560 })}
    ${card(p, `<div style="display:flex;align-items:center;gap:20px;min-height:110px;margin-bottom:10px">${flag(p, 'ghana', b('for 1969') , { x: 0, y: 0, w: 110 }).replace('position:absolute;left:0px;top:0px;', 'position:relative;')}<div style="font-family:'Playfair Display',serif;font-weight:900;font-size:64px">1969</div></div>${mono('GHANA EXPELS', { color: 'var(--ink)' })}`, b('for 1969'), { x: 1060, y: 480, w: 560 })}
    ${p.chip('many Ghanaians believe so', b('many ghanaians believe'), { kind: 'chip light', x: 300, y: 800 })}${p.chip('children of the 1969 returnees grew up with that story', b('children of the'), { kind: 'chip red', x: 300, y: 890 })}`, { enter: 'cut' });
  // 3 — what the historians point out
  p.scene(k3, k4, `${card(p, `${mono('THE HISTORIANS WHO STUDIED BOTH ORDERS')}${H(p, 'Something *less satisfying:*', b('something less') - 0.1, 56)}`, k3 + 0.05, { x: 110, y: 110, w: 1000 })}
    ${ledger(p, 'IN BOTH CASES', [['Neither government said so', b('neither government said')], ['Both blamed hard times on foreigners', b('both blamed hard')], ['Both moved as their economies sank', b('and both moved'), true]], { x: 110, y: 420, w: 1160, size: 44, mark: '✓', at: b('neither government said') - 0.2 })}`, { enter: 'wipeL' });
  // 4 — a list of years
  const yrs = [['GHANA', '1954', b('nigeria expelled migrants') - 0.2, 'ghana'], ['GHANA', '1969', b('nigeria expelled migrants'), 'ghana'], ['NIGERIA', '1983', b('nigeria expelled migrants') + 0.3, 'nigeria'], ['NIGERIA', '1985', b('again in 1985', 'in 1985'), 'nigeria']];
  p.scene(k4, k5, `${card(p, H(p, 'Nigeria expelled migrants *again in 1985.*', k4 + 0.1, 56), k4, { x: 110, y: 110, w: 1100 })}
    <div style="position:absolute;left:150px;top:400px;display:flex;gap:40px">${yrs.map(([cn, y, at, f]) => pop(p, `<div style="width:370px;background:#FCF5E8;border:5px solid #1A1612;box-shadow:12px 14px 0 #1A1612;padding:22px;text-align:center">${flag(p, f, at, { x: 0, y: 0, w: 120 }).replace('position:absolute;left:0px;top:0px;', 'position:relative;display:inline-block;')}<div style="font-family:'Playfair Display',serif;font-weight:900;font-size:110px;line-height:1.1;${y === '1985' ? 'color:#A4241B' : ''}">${y}</div>${mono(cn + ' EXPELS', { color: 'var(--ink)' })}</div>`, at, { x: 0, y: 0, snd: '/home/user/gcp/ed5/media/sfx/thump.wav', db: -14 }).replace('position:absolute;left:0px;top:0px;', 'position:relative;')).join('')}</div>`, { enter: 'push' });
  // 5 — our third edition: lines drawn by people who never asked
  const P3 = M.projection([-4.2, 4.2, 4.4, 13.6], 1920, 1080);
  const lines = [[[-0.15, 11.1], [-0.05, 8.2], [0.6, 6.1]], [[1.6, 11.0], [1.62, 6.2]], [[3.75, 11.5], [2.72, 9.0], [2.7, 6.4]]];
  const strings = lines.map((pts, i) => { const id = p.id_('ln'); p.tl.push(`tl.fromTo("#${id}", {strokeDashoffset:1200}, {strokeDashoffset:0, duration:1.1, ease:"power2.inOut"}, ${r3(b('were drawn by') + i * 0.5)});`); return `<path id="${id}" d="${M.linePath(P3, pts)}" pathLength="1200" stroke="#A4241B" stroke-width="9" fill="none" stroke-dasharray="1200" style="stroke-dashoffset:1200" stroke-linecap="round"/>`; }).join('');
  p.ev(b('were drawn by')); fx(p, S('snip.wav'), b('were drawn by') + 0.4, -16); fx(p, S('pencil.wav'), b('were drawn by'), -18, 2);
  p.scene(k5, k6, `<div style="position:absolute;inset:0;background:#E9E0C8"></div>${svgF(`${['Ghana', 'Togo', 'Benin', 'Nigeria', 'Burkina Faso', 'Niger', "Côte d'Ivoire"].map((cn) => `<path d="${M.countryPath(P3, cn)}" fill="#F3EBD7" stroke="rgba(26,22,18,.25)" stroke-width="2"/>`).join('')}${strings}`)}
    ${card(p, `${mono('EDITION 3 · THE LINES ON THE MAP')}${H(p, 'Drawn by people who *never asked* who lived on either side.', b('the lines between') - 0.1, 46)}`, k5 + 0.1, { x: 110, y: 100, w: 1000 })}
    ${p.chip('who live on the other side', b('never asked') + 0.2, { kind: 'chip light', x: 110, y: 790 })}${p.chip('foreign in one decade', b('foreign in one'), { kind: 'chip red', x: 110, y: 880 })}${p.chip('at home in the next', b('at home in'), { kind: 'chip gold', x: 620, y: 880 })}`, { bg: 'none', enter: 'wipeU', drift: 0.02 });
  // 6 — the pattern is older than any grudge
  p.scene(k6, k7, `${card(p, H(p, 'The pattern is older than any grudge.', k6 + 0.1, 70) + H(p, '*That should worry us more.*', b('and that should worry', 'that should worry') - 0.05, 70), k6 + 0.05, { x: 260, y: 340, w: 1400, pad: '36px 46px' })}`, { enter: 'wipeL' });
  // 7 — Round two
  p.scene(k7, k8, `${flipCard(p, k7 + 0.2, 'ROUND TWO', 'Should Ghana send its nurses <i style="color:var(--red)">abroad on purpose?</i>', { x: 480, y: 260, w: 960, h: 360 })}`, { enter: 'cut' });
  // 8 — the government's case: the Ghana Labour Exchange Programme deployments
  const am = coastMap(p, { bbox: [-90, -8, 10, 30], countries: ['Ghana', "Côte d'Ivoire", 'Togo', 'Burkina Faso', 'Nigeria', 'Mali', 'Senegal', 'Mauritania', 'Guinea', 'Liberia', 'Sierra Leone', 'Brazil', 'Venezuela', 'Colombia', 'Guyana', 'Jamaica', 'Cuba', 'Haiti', 'Mexico'], hi: ['Ghana'], sea: '#D7DCD2',
    pins: [{ place: 'Accra', ll: PL.Accra, at: k8 + 0.3 }, { place: 'Antigua', ll: [-61.8, 17.1], label: 'ANTIGUA & BARBUDA · 121', at: b('flew to antigua') }, { place: 'St Kitts', ll: [-62.7, 17.3], label: 'ST KITTS & NEVIS · 47', at: b('saint kitts'), dy: 40 }, { place: 'Grenada', ll: [-61.7, 12.1], label: 'GRENADA · 61', at: b('sixtyone to grenada', 'to grenada'), dy: 30 }, { place: 'Jamaica', ll: [-77.3, 18.1], label: 'JAMAICA · ~400', at: b('a deal with jamaica', 'deal with jamaica'), dy: 40 }],
    routes: [{ pts: [PL.Accra, [-61.8, 17.1]], at: b('flew to antigua') - 0.6, dur: 1.2 }, { pts: [PL.Accra, [-62.7, 17.3]], at: b('saint kitts') - 0.3, dur: 1.0 }, { pts: [PL.Accra, [-61.7, 12.1]], at: b('to grenada') - 0.3, dur: 1.0 }, { pts: [PL.Accra, [-77.3, 18.1]], at: b('deal with jamaica') - 0.3, dur: 1.2 }] });
  p.scene(k8, k9, `${am.html}
    ${card(p, `${mono('THE GOVERNMENT’S CASE · GHANA LABOUR EXCHANGE PROGRAMME')}${H(p, 'Nurses, midwives and allied workers, *2026.*', k8 + 0.4, 44)}`, k8 + 0.1, { x: 110, y: 90, w: 1200 })}
    ${p.chip('the first group: 121', b('the first group'), { kind: 'chip red', x: 1300, y: 830 })}${p.chip('January this year', b('in january this year', 'in january'), { kind: 'chip light', x: 1300, y: 920 })}
    <div style="position:absolute;left:110px;top:870px;display:flex;gap:16px">${[['antigua', b('flew to antigua')], ['stkitts', b('saint kitts')], ['grenada', b('to grenada')], ['jamaica', b('deal with jamaica')]].map(([f, at]) => flag(p, f, at, { x: 0, y: 0, w: 120 }).replace('position:absolute;left:0px;top:0px;', 'position:relative;')).join('')}</div>`, { bg: 'none', enter: 'wipeL', drift: 0.02 });
  fx7(p, 'jet.wav', b('flew to antigua') - 0.6, -22, 4);
  // 9 — tens of thousands trained, no postings; two-year contracts: earn, learn, send money home
  const caps = Array.from({ length: 24 }, (_, i) => pop(p, K.nurseCap(110), k9 + 0.4 + i * 0.06, { x: 1020 + (i % 6) * 135, y: 180 + Math.floor(i / 6) * 100, snd: i % 6 === 0 ? SFX1 + '/pop-1.wav' : null })).join('');
  p.scene(k9, k10, `${card(p, `${mono('MINISTERS SAY')}${H(p, 'Tens of thousands of trained nurses', k9 + 0.2, 48)}${H(p, '*sit at home without postings.*', b('sit at home') - 0.05, 48)}`, k9 + 0.05, { x: 110, y: 110, w: 840 })}${caps}
    <div style="position:absolute;left:110px;top:640px;display:flex;gap:24px">${[['EARN', b('let them earn', 'them earn')], ['LEARN', b('learn')], ['SEND MONEY HOME', b('and send money')]].map(([t, at], i) => p.chip(t, at, { kind: i === 2 ? 'chip gold' : 'chip light', x: 0, y: 0 }).replace(/left:0px;top:0px;/, 'position:relative;')).join('')}</div>
    ${pop(p, K.envelope('HOME', 260), b('and send money'), { x: 1380, y: 640, rot: -4, snd: '/home/user/gcp/ed7/media/sfx/envelope.wav' })}
    ${p.chip('two-year contracts', b('twoyear contract', 'contract lets'), { kind: 'chip red', x: 110, y: 540 })}`, { enter: 'wipeU' });
  // 10 — the concerns: critical-care staff leaving; 1,400 surveyed, nearly two in three thought of quitting
  const three = [0, 1, 2].map((i) => { const id = p.id_('nf'); if (i < 2) p.tl.push(`tl.fromTo("#${id} path", {fill:"#FCF5E8"}, {fill:"#A4241B", duration:0.3, ease:"none"}, ${r3(b('nearly two in three') + 0.2 + i * 0.3)});`);
    return `<svg id="${id}" viewBox="0 0 120 220" width="200" style="display:block"><circle cx="60" cy="40" r="30" fill="#FCF5E8" stroke="#1A1612" stroke-width="6"/><path d="M20 210 L 20 120 Q 20 80 60 80 Q 100 80 100 120 L 100 210 Z" fill="#FCF5E8" stroke="#1A1612" stroke-width="6"/></svg>`; }).join('');
  p.ev(b('nearly two in three') + 0.2);
  p.scene(k10, k11, `${card(p, `${mono('THE CONCERNS · THE NURSES’ OWN ASSOCIATIONS')}${H(p, 'Experienced critical-care staff', b('experienced criticalcare', 'experienced') - 0.05, 46)}${H(p, 'are *already leaving.*', b('already leaving') - 0.05, 46)}`, k10 + 0.05, { x: 110, y: 110, w: 1000 })}
    ${countCard(p, b('and a 2026 survey'), 1400, { x: 110, y: 470, w: 640, label: '2026 SURVEY · NURSES AND MIDWIVES', prefix: '', suffix: '+', size: 130 })}
    <div style="position:absolute;left:900px;top:470px;display:flex;gap:26px">${three}</div>
    ${p.chip('nearly 2 in 3', b('nearly two in three'), { kind: 'chip red', x: 900, y: 730 })}${p.chip('had thought about quitting', b('thought about quitting'), { kind: 'chip light', x: 900, y: 820 })}`, { enter: 'push' });
  // 11 — NO VERDICT across both halves
  p.scene(k11, s.dur, `${pair(p, k11 + 0.05, ['THE GOVERNMENT’S CASE', 'Postings abroad: <i style="color:var(--red)">earn, learn, send money home.</i>'], ['THE NURSES’ CONCERNS', 'The wards lose <i style="color:var(--red)">experienced staff.</i>'], { y: 260, atB: k11 + 0.25 })}
    ${p.stamp('NO VERDICT', b('no verdicts from', 'no verdicts') , { x: 680, y: 560, rot: -6, size: 110 })}`, { enter: 'cut' });
  fx(p, '/home/user/gcp/ed5/media/sfx/thump.wav', b('no verdicts') + 0.1, -6);
  return p;
}

// ===============================================================================================================
// THEN v NOW
export function thennow() {
  const [p, c, s] = make('thennow');
  const b = (...q) => cs(c, ...q);
  const k2 = b('an afrobarometer survey') - 0.1, k3 = b('and those who go') - 0.1, k4 = b('in april of this') - 0.1, k5 = b('and the old tension') - 0.1,
    k6 = b('look east for') - 0.1, k7 = b('twenty years later') - 0.1, k8 = b('the lesson is cheap') - 0.1, k9 = b('and here is the item') - 0.1, k10 = b('and the bag itself') - 0.1, k11 = b('every country names') - 0.1;
  bed(p, 'reflect', 0.3, k6 - 0.4, -26); bed(p, 'tension', k6 - 0.2, k8, -26);
  // 1 — then: a lorry piled with bags (greyscale); now: a departures board, a bag on a trolley
  const nowAt = b('now ghanaians leave');
  p.scene(0, k2, `<div style="position:absolute;left:0;top:0;width:960px;height:1080px;overflow:hidden">${film82(p, 0, k2, `<div style="position:absolute;inset:0;background:linear-gradient(180deg,#D9D4C8 0%,#BDB8AE 55%,#8D877C 55%,#6E695F 100%)"></div><div style="position:absolute;left:-120px;top:300px;transform:scaleX(-1)">${K.lorry(1000)}</div>`, { seed: 85 })}</div>
    <div style="position:absolute;left:960px;top:0;width:960px;height:1080px;background:linear-gradient(180deg,#DCE6EE,#B8C8D6)"></div>
    ${K.departures(p, nowAt, [['LONDON', '21:40', 'B4'], ['TORONTO', '22:15', 'A2'], ['ST JOHN’S', '23:05', 'B1'], ['DUBAI', '23:50', 'A6']], { x: 1010, y: 120, w: 860, blur: 1.2 })}
    ${pop(p, `<div style="position:relative;width:240px"><div style="position:absolute;left:14px;right:14px;bottom:-30px;height:30px;background:#3A3A3E;border-radius:8px"></div>${K.bagImg(p, 240)}</div>`, nowAt + 0.4, { x: 1640, y: 440, rot: 2, snd: '/home/user/gcp/ed7/media/sfx/zipper.wav' })}
    <div style="position:absolute;left:955px;top:0;width:10px;height:1080px;background:#1A1612"></div>
    ${card(p, `${mono('THEN · 1983')}${H(p, 'A two-week deadline,', b('twoweek deadline', 'deadline') - 0.1, 42)}${H(p, '*a borrowed bag.*', b('borrowed bag') - 0.1, 42)}`, 0.1, { x: 60, y: 80, w: 760 })}
    ${card(p, `${mono('NOW')}${H(p, 'Visas, contracts, *boarding passes.*', b('visas') - 0.05, 42)}`, nowAt - 0.1, { x: 1010, y: 820, w: 860 })}
    ${p.chip('many more are thinking about it', b('many more are'), { kind: 'chip red', x: 1010, y: 560 })}`, { bg: 'none', enter: 'cut', drift: 0.02 });
  fx7(p, 'jet.wav', nowAt + 0.5, -26, 5);
  // 2 — Afrobarometer: a majority have considered emigrating
  const maj = p.id_('mj'); p.tl.push(`tl.fromTo("#${maj}", {scaleX:0}, {scaleX:1, duration:1.2, ease:"power2.out"}, ${r3(b('found that a majority') + 0.2)});`); p.ev(b('found that a majority') + 0.2);
  p.scene(k2, k3, `${card(p, `${mono('AFROBAROMETER · MARCH 2025')}${H(p, 'A majority of Ghanaians have *considered emigrating.*', k2 + 0.2, 52)}<div style="margin-top:30px;height:70px;background:#E3D9C2;border:4px solid #1A1612;position:relative"><div id="${maj}" style="position:absolute;left:0;top:0;bottom:0;width:56%;background:#A4241B;transform-origin:0 50%"></div><div style="position:absolute;left:50%;top:-14px;bottom:-14px;width:4px;background:#1A1612"></div></div>${mono('MORE THAN HALF · ILLUSTRATIVE', { size: 18, color: 'var(--ink)' })}`, k2 + 0.05, { x: 110, y: 120, w: 1100 })}
    ${p.chip('the young and the educated most likely to look abroad', b('with the young'), { kind: 'chip gold', x: 110, y: 640 })}
    ${pop(p, `<div style="display:flex;gap:30px">${K.job('teacher', 120)}${K.job('nurse', 120)}</div>`, b('and the educated'), { x: 1300, y: 560 })}`, { enter: 'wipeL' });
  // 3 — those who go keep thinking about home: envelopes from five cities
  const cities = ['LONDON', 'NEW YORK', 'TORONTO', 'HAMBURG', 'DUBAI'];
  p.scene(k3, k4, `${TABLE([960, 520])}${cities.map((ct, i) => pop(p, K.envelope(ct, 300), k3 + 0.4 + i * 0.45, { x: 200 + i * 320, y: 380 + (i % 2) * 200, rot: -8 + i * 4, snd: '/home/user/gcp/ed7/media/sfx/envelope.wav', db: -14 })).join('')}
    ${card(p, H(p, 'Those who go *do not stop thinking about home.*', k3 + 0.1, 48), k3, { x: 110, y: 90, w: 1100 })}`, { bg: 'none', enter: 'push', drift: 0.02 });
  // 4 — remittances: $4.6bn (2024) → $7.8bn (2025) vs ~$2.6bn new foreign investment; ~6% of the economy
  const bars = [['2024 · MONEY HOME', 4.6, b('up from about'), '#8E8A82'], ['2025 · MONEY HOME', 7.8, b('reached nearly'), '#A4241B'], ['2025 · NEW FOREIGN INVESTMENT', 2.6, b('two and a half'), '#2350A0']];
  const bh = bars.map(([l, v, at, col]) => { const id = p.id_('rb'); p.tl.push(`tl.fromTo("#${id}", {scaleX:0}, {scaleX:1, duration:${SP.default}, ease:"sp-default"}, ${r3(at)});`); p.ev(at); fx(p, SFX1 + '/coins.wav', at + 0.1, -18);
    return `<div style="margin-bottom:34px"><div class="mono" style="font-size:24px;font-weight:700;letter-spacing:.16em;margin-bottom:8px">${l}</div><div style="display:flex;align-items:center;gap:20px"><div id="${id}" style="height:84px;width:${r3(v * 150)}px;background:${col};border:4px solid #1A1612;transform-origin:0 50%"></div>${pop(p, `<span style="font-family:'Playfair Display',serif;font-weight:900;font-size:64px;white-space:nowrap">$${v}bn</span>`, at + 0.25, { x: 0, y: 0, snd: null, preset: 'snappy' }).replace('position:absolute;left:0px;top:0px;', 'position:relative;')}</div></div>`; }).join('');
  p.scene(k4, k5, `${p.chip('the Governor, Bank of Ghana', b('the governor'), { kind: 'chip light', x: 1300, y: 330 })}${card(p, `${mono('BANK OF GHANA · APRIL 2026')}${H(p, 'Money sent home *beat new foreign investment.*', b('money sent home') - 0.05, 46)}`, k4 + 0.05, { x: 110, y: 90, w: 1100 })}
    <div style="position:absolute;left:150px;top:380px">${bh}</div>
    ${p.chip('≈ 6% of our economy', b('about six per cent', 'six per cent'), { kind: 'chip gold', x: 1440, y: 470 })}`, { enter: 'wipeU' });
  // 5 — the old tension: GUTA and foreign retailers at Kwame Nkrumah Circle; Nigerian traders say the shops are legal
  p.scene(k5, k6, `${sign(p, b('at kwame nkrumah') - 0.2, 'CIRCLE', 'KWAME NKRUMAH CIRCLE · ACCRA', { x: 1340, y: 170, w: 480 })}
    ${card(p, `${mono('JUNE 2026')}${H(p, 'The old tension *has not gone away.*', k5 + 0.2, 50)}`, k5 + 0.05, { x: 110, y: 100, w: 1000 })}
    ${pair(p, b('in june the ghana', 'the ghana union'), ['GHANA UNION OF TRADERS ASSOCIATIONS', `${mk(p, 'Shut the shops', b('calling for'), '#1A1612')} run by <i style="color:var(--red)">${mk(p, 'foreign retailers.', b('foreign retailers'), '#1A1612')}</i>`], ['NIGERIAN TRADERS', 'Many of those shops <i style="color:var(--red)">are legal.</i>'], { y: 560, atB: b('while nigerian traders'), h: 260 })}`, { enter: 'wipeL' });
  // 6 — Kampala, 4 August 1972: ninety days
  p.scene(k6, k7, `${dateline(p, k6 + 0.05, 'KAMPALA · 4 AUGUST 1972', { x: 110, y: 100, w: 900, size: 46 })}${p.chip('the hardest version', b('hardest version'), { kind: 'chip red', x: 1060, y: 130 })}${flag(p, 'uganda', b('fourth of august') , { x: 1560, y: 110, w: 150 })}
    ${face(p, 'amin', b('ugandas ruler') - 0.1, { x: 110, y: 280, w: 320, name: 'Idi Amin', role: 'UGANDA’S RULER', flag: 'uganda', rot: -2, bw: true })}
    ${K.clock90(p, b('ninety days') - 0.1, 6, { x: 560, y: 300, w: 400 })}
    ${countCard(p, b('about twentyseven thousand'), 27000, { x: 1060, y: 280, w: 740, label: 'TO BRITAIN', size: 110 })}
    ${flag(p, 'uk', b('to britain') - 0.1, { x: 1600, y: 300, w: 160 })}
    ${p.chip('tens of thousands went', b('tens of thousands went'), { kind: 'chip light', x: 1060, y: 600 })}
    ${p.chip('the economy fell apart behind them', b('and ugandas economy'), { kind: 'chip red', x: 1060, y: 700 })}`, { enter: 'push' });
  // 7 — twenty years later: inviting them back
  p.scene(k7, k8, `${card(p, H(p, 'Twenty years later, Uganda was *inviting them back*', k7 + 0.1, 62) + H(p, '— and *returning their property.*', b('returning their property') - 0.05, 62), k7 + 0.05, { x: 260, y: 300, w: 1400, pad: '36px 46px' })}`, { enter: 'wipeU' });
  // 8 — the lesson: cheap to say, expensive to learn
  p.scene(k8, k9, `${card(p, `${mono('THE LESSON · CHEAP TO SAY, EXPENSIVE TO LEARN')}${H(p, 'You can expel people in ninety days.', b('you can expel'), 56)}${H(p, '*Not their skills and capital*', b('but you cannot'), 56)}${H(p, '— without losing them too.', b('without losing'), 56)}`, k8 + 0.05, { x: 150, y: 260, w: 1620, pad: '40px 50px' })}`, { enter: 'cut' });
  // 9 — the 1%: the classified ad from page one; a border crossed in anger from both sides (1954, 1969 → 1983)
  const arrowL = p.id_('al'), arrowR = p.id_('arr');
  p.tl.push(`tl.fromTo("#${arrowL}", {x:-500}, {x:0, duration:${SP.default}, ease:"sp-default"}, ${r3(b('ghana had expelled') )});`); p.tl.push(`tl.fromTo("#${arrowR}", {x:500}, {x:0, duration:${SP.default}, ease:"sp-default"}, ${r3(b('crossed in anger') )});`);
  p.ev(b('ghana had expelled')); p.ev(b('crossed in anger')); fx(p, SFX1 + '/whip.wav', b('ghana had expelled'), -14); fx(p, SFX1 + '/whip.wav', b('crossed in anger'), -14);
  p.scene(k9, k10, `${qcard(p, k9 + 0.1, { x: 520, y: 110, w: 880, h: 220, tag: 'THE CORNER', q: 'Which border has been crossed <i style="color:var(--red)">in anger from both sides?</i>', rot: -2, classified: true, fs: 40 })}
    <div style="position:absolute;left:955px;top:360px;width:10px;height:600px;background:repeating-linear-gradient(180deg,#1A1612 0 30px,transparent 30px 50px)"></div>
    <div style="position:absolute;left:600px;top:340px" class="mono"><span style="font-size:30px;font-weight:700;letter-spacing:.2em">GHANA</span></div><div style="position:absolute;left:1060px;top:340px" class="mono"><span style="font-size:30px;font-weight:700;letter-spacing:.2em">NIGERIA</span></div>
    <div id="${arrowL}" style="position:absolute;left:520px;top:460px;display:flex;align-items:center;gap:20px"><svg viewBox="0 0 700 120" width="700"><path d="M10 60 L640 60 M590 10 L680 60 L590 110" stroke="#A4241B" stroke-width="18" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
    ${pop(p, '<div class="mono" style="font-size:30px;font-weight:700;color:#A4241B;white-space:nowrap">GHANA EXPELS NIGERIANS · 1954</div>', b('in 1954'), { x: 200, y: 560, preset: 'snappy' })}${pop(p, '<div class="mono" style="font-size:30px;font-weight:700;color:#A4241B">· 1969</div>', b('again in 1969'), { x: 760, y: 560, preset: 'snappy' })}
    ${p.chip('the border at the heart of the story', b('heart of the story', 'the heart of'), { kind: 'chip red', x: 110, y: 870 })}${p.chip('before Nigeria ever told Ghanaians to go', b('before nigeria ever'), { kind: 'chip light', x: 110, y: 960 })}
    <div id="${arrowR}" style="position:absolute;left:660px;top:700px"><svg viewBox="0 0 700 120" width="700" style="transform:scaleX(-1)"><path d="M10 60 L640 60 M590 10 L680 60 L590 110" stroke="#2350A0" stroke-width="18" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
    ${pop(p, '<div class="mono" style="font-size:30px;font-weight:700;color:#2350A0;white-space:nowrap">NIGERIA EXPELS GHANAIANS · 1983</div>', b('crossed in anger') + 0.3, { x: 1000, y: 800, preset: 'snappy' })}`, { enter: 'cut' });
  // 10 — the bag has names all over the world; labels drop beside it with their flags
  const lbl = (t, f, at, y) => pop(p, `<div style="display:flex;align-items:center;gap:14px;background:#FCF5E8;border:4px solid #1A1612;box-shadow:8px 10px 0 #1A1612;padding:12px 20px">${flag(p, f, at, { x: 0, y: 0, w: 90 }).replace('position:absolute;left:0px;top:0px;', 'position:relative;')}<span style="font-family:'Playfair Display',serif;font-weight:900;font-size:44px">${t}</span></div>`, at, { x: 110, y, snd: '/home/user/gcp/ed5/media/sfx/thump.wav', db: -14 });
  const gm = p.id_('gn'); p.tl.push(`tl.fromTo("#${gm}", {y:-1200, rotation:-12}, {y:0, rotation:-4, duration:${SP.heavy}, ease:"sp-heavy"}, ${r3(b('only west africa'))});`); p.ev(b('only west africa')); fx(p, SFX1 + '/boom.wav', b('only west africa') + 0.3, -12);
  p.scene(k10, s.dur, `${pop(p, `<div style="filter:drop-shadow(26px 30px 24px rgba(60,35,10,.4))">${K.bagImg(p, 620)}</div>`, b('names all over') - 0.1, { x: 1120, y: 180, preset: 'default', snd: '/home/user/gcp/ed7/media/sfx/zipper.wav' })}
    ${card(p, H(p, 'The bag has names *all over the world.*', k10 + 0.1, 50), k10, { x: 110, y: 90, w: 940 })}
    ${lbl('Chinatown tote', 'usa', b('americans call it'), 320)}${lbl('Türkenkoffer', 'germany', b('germans call it'), 450)}${lbl('Guyanese Samsonite', 'guyana', b('guyanese a guyanese', 'a guyanese'), 580)}
    ${card(p, H(p, 'Every country names it after *the people it pushed out.*', k11, 40), k11 - 0.05, { x: 110, y: 730, w: 940 })}
    <div id="${gm}" style="position:absolute;left:1080px;top:620px;z-index:40"><span style="display:inline-block;font-family:'Special Elite','IBM Plex Mono',monospace;font-size:84px;color:#B3221A;border:10px solid #B3221A;padding:4px 26px;background:rgba(252,245,232,.92)">GHANA MUST GO</span></div>`, { enter: 'wipeL' });
  return p;
}

// ===============================================================================================================
// THE TEAM ASIDE — Aba's bag (hands only; her bracelet from Edition 5; Amo's Braille notebook)
const BRACELET = ['#C8962F', '#A4241B', '#2E7D32', '#C8962F', '#A4241B', '#2E7D32'];
export function team() {
  const [p, c, s] = make('team');
  const b = (...q) => cs(c, ...q);
  const k2 = b('you met her') - 0.1, k3 = b('she packed that bag') - 0.1, k4 = b('this week she read') - 0.1, k5 = b('amo asked her') - 0.1, k6 = b('she has not unpacked') - 0.1, k7 = b('and aba says') - 0.1;
  bed(p, 'reflect', 0.2, s.dur + 0.4, -26);
  // 1 — the Nest, later, desk lamp only: the bag in the corner belongs to Aba
  const N = livingNest(p, 0, k2, { grade: 'night', truck: 26, seed: 77, start: { scale: 1.2, x: 0, y: 0 } });
  N.aim('lampdesk', 1.55, 0.3); N.aim('left', 1.3, b('belongs to aba') - 0.3);
  p.scene(0, k2, `${N.html}
    ${card(p, `${mono('BACK AT THE NEST · LATER')}${H(p, 'The bag in the corner *belongs to Aba.*', 0.3, 52)}`, 0.1, { x: 110, y: 120, w: 900 })}
    ${face(p, '__none__', b('the restless') - 0.2, { x: 110, y: 640, w: 380, name: 'Aba', role: 'THE RESTLESS' })}`, { bg: 'none', enter: 'cut', drift: 0 });
  nestBed(p, 0, k2 + 0.4, -24);
  // 2 — Edition 5; she has always wanted to leave
  p.scene(k2, k3, `${CORNER}<div class="wrap" style="filter:brightness(.75)"><div style="position:absolute;left:1040px;top:160px;width:680px">${K.bagImg(p, 680)}</div></div>
    ${card(p, `${mono('EDITION 5 · YOU MET HER')}${H(p, 'Aba has wanted to leave', b('aba has wanted') - 0.05, 50)}${H(p, '*for as long as she has worked here.*', b('for as long') - 0.05, 50)}`, k2 + 0.1, { x: 110, y: 160, w: 860 })}`, { bg: 'none', enter: 'wipeL', drift: 0.03 });
  // 3 — packed in October after a recruiter answered; carried to work and back; always ready
  const tr = p.id_('tr'); p.tl.push(`tl.fromTo("#${tr}", {x:-700}, {x:1900, duration:3.2, ease:"sine.inOut"}, ${r3(b('carrying it to work') )});`); p.ev(b('carrying it to work'));
  p.scene(k3, k4, `${card(p, `${mono('OCTOBER')}${H(p, 'A recruiter abroad *answered her email.*', k3 + 0.3, 50)}`, k3 + 0.05, { x: 110, y: 110, w: 900 })}
    ${pop(p, `<div style="width:640px;background:#FFFFFF;border:4px solid #1A1612;box-shadow:10px 12px 0 #1A1612;padding:22px 26px"><div style="display:flex;gap:16px;align-items:center"><div style="width:56px;height:56px;border-radius:50%;background:#2350A0"></div><div><div style="font-family:'GCP Round',sans-serif;font-weight:700;font-size:26px">Re: your application</div><div style="filter:blur(4px);font-family:'GCP Round',sans-serif;font-size:22px">recruitment@ · · · · · · · ·</div></div></div><div style="filter:blur(5px);margin-top:14px">${[90, 80, 95, 60].map((v) => `<div style="height:14px;background:#C8CDD6;width:${v}%;margin:10px 0"></div>`).join('')}</div></div>`, b('after a recruiter'), { x: 1100, y: 150, rot: 2, snd: '/home/user/gcp/ed7/media/sfx/envelope.wav' })}
    <div id="${tr}" style="position:absolute;left:0;top:560px;width:420px">${K.bagImg(p, 380)}</div>
    ${note(p, b('in her words'), '“Always ready.”', { x: 1240, y: 640, w: 480, size: 72, rot: 5 })}`, { enter: 'push' });
  // 4 — she read the 1983 stories aloud to Amo (Braille notebook); at the closed border at Aflao she stopped reading
  const stopAt = b('she stopped reading');
  const ah = p.id_('ah'); p.tl.push(`tl.fromTo("#${ah}", {y:300, x:200}, {y:0, x:0, duration:${SP.default}, ease:"sp-default"}, ${r3(k4 + 0.2)});`); p.ev(k4 + 0.2);
  p.scene(k4, k5, `${TABLE([960, 520])}
    <div id="${ah}" style="position:absolute;left:300px;top:220px">${K.newspaper83(620)}<div style="position:absolute;left:420px;top:560px">${hand(300, { bracelet: BRACELET, flip: true })}</div></div>
    ${pop(p, `<div style="position:relative">${K.braille(420)}<div style="position:absolute;left:60px;top:200px">${hand(320, { skin: '#4A2E1C' })}</div></div>`, b('to amo the discerning', 'amo the discerning'), { x: 1260, y: 300, rot: 3, snd: SFX6 + '/tap.wav', preset: 'default' })}
    ${face(p, '__none__', b('amo the discerning') + 0.3, { x: 1300, y: 90, w: 380, name: 'Amo', role: 'THE DISCERNING' })}
    ${pop(p, `<div class="mono" style="background:#A4241B;color:#FCF5E8;padding:8px 18px;font-size:30px;font-weight:700;letter-spacing:.2em">AFLAO · BORDER CLOSED</div>`, b('the closed border'), { x: 320, y: 140, rot: -3 })}
    ${blackout(p, stopAt + 0.1, 0.35)}`, { bg: 'none', enter: 'wipeU', drift: 0.02 });
  fx(p, '/home/user/gcp/project/media/sfx/page-turn-1.mp3', k4 + 0.3, -16);
  // 5 — Amo's one question
  p.scene(k5, k6, `${card(p, `${mono('AMO ASKED HER ONE QUESTION')}${H(p, '“When they left Lagos, did they *choose to go* — or were they *told?*”', b('when they left') - 0.1, 64)}`, k5 + 0.05, { x: 150, y: 280, w: 1620, pad: '40px 50px' })}`, { enter: 'cut' });
  fx6(p, 'hush.wav', k5 + 0.2, -20);
  // 6 — the bag stays packed; the passport goes into the drawer
  const zp = b('she has not unpacked'); fx7(p, 'zipper.wav', zp + 0.3, -14);
  const pp = p.id_('pp'), drawer = p.id_('dr'), mv = b('the passport is in');
  p.tl.push(`tl.fromTo("#${pp}", {x:0, y:0, rotation:-6}, {x:-760, y:220, rotation:4, duration:1.1, ease:"sine.inOut"}, ${r3(mv - 0.6)});`); p.ev(mv - 0.6);
  p.tl.push(`tl.fromTo("#${drawer}", {x:-160}, {x:0, duration:${SP.snappy}, ease:"sp-snappy"}, ${r3(mv + 0.7)});`); p.ev(mv + 0.7); fx(p, '/home/user/gcp/ed1/media/sfx/knock.wav', mv + 0.8, -12);
  p.scene(k6, k7, `${TABLE([960, 560])}
    <div style="position:absolute;left:1080px;top:160px;width:640px">${K.bagImg(p, 600)}<div style="position:absolute;left:120px;top:120px;width:360px;height:180px;background:#2A2A2E;border-radius:50% 50% 30% 30%;opacity:.88;padding:30px">${[0, 1, 2].map((i) => `<div style="height:22px;margin:10px 0;background:${['#C9B48A', '#7A8FB0', '#B35A4A'][i]};border-radius:6px"></div>`).join('')}</div></div>
    <div id="${pp}" style="position:absolute;left:1260px;top:300px;z-index:20">${K.passport(170, { sleeve: true })}</div>
    <div style="position:absolute;left:110px;top:600px;width:640px;height:300px;background:#6B4A2A;border:6px solid #1A1612"><div id="${drawer}" style="position:absolute;left:30px;top:40px;width:600px;height:220px;background:#8B5E34;border:6px solid #1A1612;box-shadow:inset 0 10px 0 rgba(0,0,0,.25)"><div style="position:absolute;left:260px;top:90px;width:80px;height:20px;background:#C8962F;border:3px solid #1A1612;border-radius:8px"></div></div></div>
    ${card(p, H(p, 'The bag stays packed. *The passport goes in the drawer.*', k6 + 0.1, 46), k6, { x: 110, y: 100, w: 900 })}`, { bg: 'none', enter: 'wipeL', drift: 0.02 });
  // 7 — a choice she is weighing, not a door she is running for
  const sc = p.id_('sc'); loop(p, `#${sc}`, { rotation: -7 }, { rotation: 7 }, 2.2, k7 + 0.3, s.dur);
  p.scene(k7, s.dur, `<div style="position:absolute;left:1180px;top:300px">${K.scale(sc, 600)}</div>
    ${card(p, `${H(p, 'A choice she is *weighing* —', k7 + 0.2, 56)}${H(p, 'not a door she is *running for.*', b('not a door') - 0.05, 56)}`, k7 + 0.05, { x: 110, y: 200, w: 980 })}
    ${card(p, H(p, 'More about Aba *in good time.*', b('i will tell you') - 0.05, 48), b('i will tell you') - 0.15, { x: 110, y: 760, w: 860 })}`, { enter: 'push' });
  return p;
}

// ===============================================================================================================
// THE EDITOR'S NOTE — the nurses who stayed (hands at a clinic sink)
export function editor() {
  const [p, c, s] = make('editor');
  const b = (...q) => cs(c, ...q);
  const k2 = b('nobody wrote their') - 0.1, k3 = b('every country that') - 0.1;
  bed(p, 'reflect', 0.1, s.dur + 0.4, -25);
  fx7(p, 'door-creak.wav', 0.1, -18); fx7(p, 'tap-water.wav', 0.8, -20); fx7(p, 'tap-water.wav', 3.6, -22);
  const hnd = p.id_('hw'); loop(p, `#${hnd}`, { x: -20, rotation: -3 }, { x: 20, rotation: 3 }, 0.45, 0.6, k2);
  p.scene(0, k2, `<div style="position:absolute;left:0;top:0;width:1920px;height:1080px;overflow:hidden"><div style="position:absolute;left:520px;top:300px">${K.sink(1300)}</div>
      <div id="${hnd}" style="position:absolute;left:1000px;top:520px">${hand(380)}</div><div style="position:absolute;left:1330px;top:560px">${hand(380, { flip: true })}</div></div>
    ${card(p, `${mono('BEFORE I EDITED A PAPER · A YEAR AS A MEDIC')}${H(p, 'The nurses who trained me *stayed when they could have gone.*', b('and the nurses who') - 0.1, 48)}`, 0.2, { x: 110, y: 100, w: 1000 })}
    ${pop(p, K.nurseCap(220), b('the nurses who'), { x: 150, y: 560, rot: -6 })}`, { bg: 'none', enter: 'cut', drift: 0.02 });
  p.scene(k2, k3, `${ledger(p, 'THE LEDGER OF THE ONES WHO STAY', [['Nobody wrote their names in the papers.', k2 + 0.2], ['· · · · · · · · · · · ·', k2 + 0.8], ['· · · · · · · · · · · ·', k2 + 1.1]], { x: 280, y: 260, w: 1360, size: 44, at: k2 + 0.05 })}`, { enter: 'wipeU' });
  const pl = p.id_('pl'); p.tl.push(`tl.fromTo("#${pl}", {x:-500, y:120}, {x:2300, y:-160, duration:4.5, ease:"sine.in"}, ${r3(b('when the others') - 0.4)});`); p.ev(b('when the others')); fx7(p, 'jet.wav', b('when the others') - 0.6, -18, 5);
  p.scene(k3, s.dur, `${card(p, `${mono('THE EDITOR’S NOTE')}${H(p, 'Keep a ledger *of the ones who stay.*', b('keep a ledger') - 0.1, 56)}${H(p, 'They carry the ward *when the others board the plane.*', b('because they are the ones') - 0.1, 56)}`, k3 + 0.05, { x: 210, y: 360, w: 1500, pad: '40px 50px' })}
    <div id="${pl}" style="position:absolute;left:0;top:150px">${K.plane(360)}</div>`, { enter: 'push' });
  return p;
}

// ===============================================================================================================
// LETTERS PAGE — a lesson
export function letters() {
  const [p, c, s] = make('letters');
  const b = (...q) => cs(c, ...q);
  const k2 = b('what is the one') - 0.1, k3 = b('write it in the') - 0.1;
  p.scene(0, k2, `${head(p, 'LETTERS PAGE · THIS WEEK: A LESSON', 0.1, 'Two expulsions, *thirteen years apart.*', b('two expulsions') - 0.1, { size: 76, w: 1600, y: 160 })}
    <div style="position:absolute;left:150px;top:520px;display:flex;gap:30px">${p.chip('1969 · 1983', b('thirteen years apart'), { kind: 'chip light', x: 0, y: 0 }).replace(/left:0px;top:0px;/, 'position:relative;')}${p.chip('both blamed on hard times', b('both blamed on'), { kind: 'chip light', x: 0, y: 0 }).replace(/left:0px;top:0px;/, 'position:relative;')}${p.chip('$7.8bn sent home', b('and now a record'), { kind: 'chip gold', x: 0, y: 0 }).replace(/left:0px;top:0px;/, 'position:relative;')}</div>
    ${p.chip('a record', b('seven point eight', 'seven point'), { kind: 'chip red', x: 150, y: 640 })}${p.chip('sent home by Ghanaians abroad', b('by ghanaians abroad'), { kind: 'chip light', x: 470, y: 640 })}`, { enter: 'cut' });
  fx(p, SFX1 + '/coins.wav', b('and now a record') + 0.3, -16);
  p.scene(k2, k3, `${card(p, `${mono('THE QUESTION')}${H(p, 'What one lesson', k2 + 0.1, 54)}${H(p, 'should Ghana take', b('ghana should take', 'should take') - 0.05, 54)}${H(p, 'about *the strangers among us*', b('the strangers') - 0.1, 54)}${H(p, '— and *our own people who leave?*', b('our own people') - 0.1, 54)}`, k2, { x: 150, y: 220, w: 1620, pad: '40px 50px' })}`, { enter: 'wipeL' });
  const pc = p.id_('pc'); p.grow(pc, k3 + 0.3, { rot: -1, preset: 'default', from: 0.8 }); fx(p, SFX1 + '/pop-3.wav', k3 + 0.4, -14);
  const body = 'Lesson: Ghana expelled foreigners in 1969, Nigeria expelled Ghanaians in 1983, and Ghanaians abroad sent home ~$7.8bn in 2025. What one lesson should Ghana take about the strangers among us and our own people who leave?';
  p.scene(k3, s.dur, `${card(p, H(p, 'Write it *in the comments.*', k3 + 0.1, 60), k3, { x: 110, y: 110, w: 900 })}
    <div id="${pc}" style="position:absolute;left:150px;top:380px;width:1100px;background:#FFFFFF;border-radius:18px;box-shadow:0 30px 60px -20px rgba(60,40,10,.45);padding:30px 36px">
      <div style="font-family:'GCP Round',sans-serif;font-size:22px;color:#606060">📌 Pinned by Gold Coast Palava</div>
      <div style="display:flex;gap:20px;margin-top:16px"><div style="width:64px;height:64px;border-radius:50%;background:var(--red);color:#FCF5E8;display:flex;align-items:center;justify-content:center;font-family:'Playfair Display',serif;font-weight:900;font-size:34px;flex:none">G</div>
        <div><div style="font-family:'GCP Round',sans-serif;font-weight:700;font-size:24px">@GoldCoastPalava</div><div style="font-family:'GCP Round',sans-serif;font-size:28px;line-height:1.35;margin-top:8px;color:#0F0F0F">${body}</div></div></div></div>
    ${st1(p, 'comments-pin', b('i will pin'), { x: 1340, y: 300, w: 440, life: 'bob', until: s.dur })}
    ${p.chip('I will pin the clearest lesson', b('i will pin') + 0.2, { kind: 'chip red', x: 1300, y: 820 })}`, { enter: 'push' });
  return p;
}

// ===============================================================================================================
// THE DISPATCH — DISPATCH ENDING 1 (client, Ed7: back to the original template of Ed3–Ed5): the stops pop as chips in a
// zigzag row joined by a red dashed route that draws as they are named, under the big sign-off; then COMBO2.
export function dispatch() {
  const [p, c, s] = make('dispatch');
  p.css.push(BANNER_CSS);
  const b = (...q) => cs(c, ...q);
  const vEnd = (({ local0, vo_in, vo_out }) => local0 + vo_out - vo_in)(s.pieces[s.pieces.length - 1]);
  const aEnd = b('and dispatched to') - 0.1;
  const sig = p.id_('sg');
  p.tl.push(`tl.fromTo("#${sig}", {strokeDasharray:900, strokeDashoffset:900}, {strokeDashoffset:0, duration:1.3, ease:"power2.inOut"}, ${r3(b('filed and signed') + 0.3)});`); p.ev(b('filed and signed') + 0.3);
  p.sound('pen-2.mp3', b('filed and signed') + 0.3, -10);
  const dark = p.id_('dk'); p.tl.push(`tl.fromTo("#${dark}", {opacity:0}, {opacity:.55, duration:0.25, ease:"none"}, ${r3(aEnd - 0.6)});`); fx(p, '/home/user/gcp/ed1/media/sfx/knock.wav', aEnd - 0.6, -16);
  // the bag still zipped and standing; a sliver of light from Aba's half-open drawer catches the passport's edge
  p.scene(0, aEnd, `${TABLE([1400, 520])}
    <div style="position:absolute;left:1300px;top:240px;width:460px;filter:brightness(.8)">${K.bagImg(p, 440)}</div>
    ${card(p, `${mono('THE DISPATCH')}${H(p, 'The *seventh edition*, complete.', 0.25, 76)}`, 0.1, { x: 110, y: 110, w: 980 })}
    <div style="position:absolute;left:110px;top:420px;display:flex;gap:16px">${p.chip('CHECKED', b('checked'), { kind: 'chip light' })}${p.chip('STAMPED', b('stamped'), { kind: 'chip light' })}${p.chip('≈ 50 MB', b('priced at'), { kind: 'chip gold' })}</div>
    ${card(p, `<div class="mono" style="font-size:40px;font-weight:700;line-height:1.5">${p.typed('THE NEST · 266 SANDPIPER LOOP', b('at the nest', 'filed and signed') + 0.6, { cps: 24 })}<br>${p.typed('ONIPA ENCLAVE', b('onipa enclave', 'enclave') - 0.6, { cps: 20, sfx: false })}</div>
      <svg style="display:block;margin-top:10px" width="460" height="120" viewBox="0 0 460 140"><path id="${sig}" d="M10 90 C 40 20, 70 20, 80 80 S 120 120, 140 60 S 180 10, 200 70 S 240 110, 270 50 C 290 20, 320 100, 350 70 S 420 40, 450 60" fill="none" stroke="#1A1612" stroke-width="5" stroke-linecap="round"/></svg>`, b('filed and signed') - 0.2, { x: 110, y: 560, w: 900 })}
    ${p.stamp('FILED', b('filed and signed') + 1.6, { x: 760, y: 820, rot: -10, size: 80 })}
    <div id="${dark}" style="position:absolute;inset:0;background:#000;opacity:0;pointer-events:none"></div>`, { bg: 'none', enter: 'cut', drift: 0.02 });
  fx(p, '/home/user/gcp/ed5/media/sfx/thump.wav', b('stamped') + 0.1, -8); fx(p, '/home/user/gcp/ed5/media/sfx/thump.wav', b('filed and signed') + 1.7, -6);
  const stops = [['to accra', 'ACCRA'], ['to kumasi', 'KUMASI'], ['to bunkpurugu', 'BUNKPURUGU'], ['to half assini', 'HALF ASSINI'], ['and to the world', 'THE WORLD']];
  const route = stops.map(([q, t], i) => p.chip(t, b(q), { kind: i === 4 ? 'chip gold' : 'chip', x: 150 + i * 340, y: 560 + (i % 2) * 120 })).join('');
  stops.forEach(([q]) => fx(p, SFX1 + '/pop-2.wav', b(q), -16));
  const path_ = p.id_('rt');
  p.tl.push(`tl.fromTo("#${path_}", {strokeDashoffset:1800}, {strokeDashoffset:0, duration:${r3(b('and to the world') - b('to accra') + 0.5)}, ease:"none"}, ${r3(b('to accra'))});`);
  p.scene(aEnd, vEnd + 0.6, `<div class="hl" style="left:150px;top:200px;width:1600px">${p.kicker('…AND DISPATCHED TO', aEnd + 0.1)}<h1 style="font-size:110px">${p.words(p.id_('dp'), 'Chale, *we go crosh.*', b('chale we go'), { stagger: 0.08 })}</h1></div>
    <svg style="position:absolute;left:0;top:0" width="1920" height="1080"><defs><mask id="${path_}-m" maskUnits="userSpaceOnUse" x="0" y="0" width="1920" height="1080"><path id="${path_}" d="M230 600 L570 720 L910 600 L1250 720 L1590 600" fill="none" stroke="#fff" stroke-width="14" pathLength="1800" stroke-dasharray="1800" style="stroke-dashoffset:1800"/></mask></defs><path d="M230 600 L570 720 L910 600 L1250 720 L1590 600" fill="none" stroke="#A4241B" stroke-width="5" stroke-dasharray="14 10" mask="url(#${path_}-m)"/></svg>${route}
    ${st1(p, 'folded-paper', aEnd + 0.3, { x: 1560, y: 760, w: 220, rot: 6, life: 'bob', until: vEnd + 0.6, sfx: '/home/user/gcp/ed5/media/sfx/bundle.wav', db: -10 })}`);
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
