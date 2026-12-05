// Gold Coast Palava — Edition 8 "The Dam That Made a Lake": Lead Story, The Wire (22 January 1966), The Palava Desk
// (two rounds), Then v Now (the 2023 spill, the April blackout, Kariba, the drowned forest), Team Aside (Baaba: the pot,
// never a face), Editor's Note (the spillway), Letters, Dispatch. Every screen sits on the Ed3 paper (client, Ed8).
import { SP } from '/home/user/gcp/build/lib.mjs';
import { banner, BANNER_CSS } from '/home/user/gcp/build/banner.mjs';
import { head, counter, card, mono, H, nestBed, fx, cs, SFX1, r3, timeline, st1 } from '/home/user/gcp/ed5/build/ed5.mjs';
import { livingNest } from '/home/user/gcp/ed2/build/nestlive.mjs';
import { fx6, mul, loop, coastMap } from '/home/user/gcp/ed6/build/kit6.mjs';
import { make, suspense, flicker } from './ed8.mjs';
import { face, place } from './real8.mjs';
import * as K from './kit8.mjs';
const { pop, fx8, note, mk, INK, RED, GOLD, CREAM, WATER } = K;
const S5 = (f) => '/home/user/gcp/ed5/media/sfx/' + f;
const scorebed = []; // [style, T0abs, T1abs, dB] → work/score_spec.py (scripts/score_dump.mjs)
const bed = (p, style, t0, t1, db = -26) => scorebed.push([style, r3(p.T0 + t0), r3(p.T0 + t1), db]);
export const SCORE = scorebed;
// a big centred statement card
const big = (p, html, at, { y = 330, w = 1400, size = 72 } = {}) => card(p, H(p, html, at + 0.1, size), at, { x: (1920 - w) / 2, y, w, pad: '36px 46px' });
// a dated typed card
const dateline = (p, at, text, { x = 150, y = 110, w = 1300, size = 50 } = {}) => card(p, `<div class="elite" style="font-size:${size}px;line-height:1.2">${p.typed(text, at + 0.1, { cps: 24, cls: 'elite' })}</div>`, at, { x, y, w });
// a counter card
const countCard = (p, at, to, { x, y, w = 620, label = '', sub = '', prefix = '', suffix = '', size = 150, color = 'var(--ink)' }) => card(p, `${mono(label)}<div style="font-family:'Playfair Display',serif;font-weight:900;font-size:${size}px;line-height:1.05;color:${color};padding-bottom:6px;white-space:nowrap">${counter(p, at + 0.2, to, { size, prefix, suffix, color })}</div>${sub ? `<div style="font-family:'Playfair Display',serif;font-style:italic;font-size:34px">${sub}</div>` : ''}`, at, { x, y, w });
// a quote card (attributed)
const quote = (p, at, text, who, { x = 150, y = 300, w = 1000, size = 54 } = {}) => card(p, `<div style="font-family:'Playfair Display',serif;font-weight:900;font-size:${size * 1.6}px;line-height:.6;color:var(--red)">“</div>${H(p, text, at + 0.1, size)}<div class="mono" style="font-size:22px;font-weight:700;letter-spacing:.18em;margin-top:16px">${who}</div>`, at, { x, y, w, pad: '30px 40px' });
// a small label tag
const tag = (t, { bg = CREAM, col = INK, size = 26 } = {}) => `<div class="mono" style="background:${bg};color:${col};border:4px solid ${INK};padding:6px 16px;font-size:${size}px;font-weight:700;letter-spacing:.16em;box-shadow:6px 7px 0 ${INK};white-space:nowrap">${t}</div>`;
const row = (...chips) => `<div style="display:flex;gap:18px;flex-wrap:wrap">${chips.join('')}</div>`;
const rchip = (p, t, at, kind = 'chip light') => p.chip(t, at, { kind }).replace('style="', 'style="position:relative;');
// a pie with a coloured share
const pie = (p, at, pct, { x, y, w = 360, col = RED, label = '', id = p.id_('pi') } = {}) => {
  const r = 46, C = 2 * Math.PI * r;
  p.tl.push(`tl.fromTo("#${id}", {strokeDashoffset:${r3(C)}}, {strokeDashoffset:${r3(C * (1 - pct / 100))}, duration:1.2, ease:"power2.out"}, ${r3(at)});`); p.ev(at); fx8(p, 'ruler.wav', at, -18);
  return `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;text-align:center"><svg viewBox="0 0 200 200" width="${w}" style="display:block;overflow:visible"><circle cx="100" cy="100" r="92" fill="${CREAM}" stroke="${INK}" stroke-width="7"/><circle id="${id}" cx="100" cy="100" r="${r}" fill="none" stroke="${col}" stroke-width="${r * 2}" stroke-dasharray="${r3(C)}" style="stroke-dashoffset:${r3(C)}" transform="rotate(-90 100 100)"/><circle cx="100" cy="100" r="92" fill="none" stroke="${INK}" stroke-width="7"/></svg>${label ? `<div style="margin-top:14px">${tag(label)}</div>` : ''}</div>`;
};
// a falling line chart (cocoa price)
const fallChart = (p, at, { x, y, w = 760, h = 380, label = '' } = {}) => { const id = p.id_('fc');
  p.tl.push(`tl.fromTo("#${id}", {strokeDashoffset:1}, {strokeDashoffset:0, duration:1.6, ease:"power1.inOut"}, ${r3(at)});`); p.ev(at); fx8(p, 'pencil-line.wav', at, -16, 1.6); fx(p, S5('hit.wav'), at + 1.5, -18);
  return `<svg style="position:absolute;left:${x}px;top:${y}px;overflow:visible" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><rect width="${w}" height="${h}" fill="${CREAM}" stroke="${INK}" stroke-width="5"/>
    ${[1, 2, 3].map((i) => `<path d="M0 ${h * i / 4} H${w}" stroke="#D8CDB2" stroke-width="2"/>`).join('')}
    <path id="${id}" d="M30 70 L ${w * 0.25} 90 L ${w * 0.45} 120 L ${w * 0.6} 150 L ${w * 0.78} 300 L ${w - 30} ${h - 40}" fill="none" stroke="${RED}" stroke-width="9" stroke-linejoin="round" pathLength="1" stroke-dasharray="1" style="stroke-dashoffset:1"/>
    <text x="24" y="38" font-family="IBM Plex Mono, monospace" font-size="22" letter-spacing="3" fill="${INK}">${label}</text></svg>`; };
// a shop shelf whose items go missing
const shelf = (p, at, items, { x, y, w = 760 } = {}) => { const ids = items.map(() => p.id_('sh'));
  items.forEach(([, t], i) => { p.tl.push(`tl.to("#${ids[i]}", {y:-60, opacity:0, duration:0.35, ease:"power2.in", immediateRender:false}, ${r3(t)});`); p.ev(t); fx(p, SFX1 + '/pop-1.wav', t, -18); });
  return `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:330px;background:#E7DABB;border:5px solid ${INK};box-shadow:12px 14px 0 ${INK}">
    <div style="position:absolute;left:0;right:0;top:150px;height:14px;background:#8A6A40;border-top:4px solid ${INK};border-bottom:4px solid ${INK}"></div><div style="position:absolute;left:0;right:0;bottom:0;height:14px;background:#8A6A40;border-top:4px solid ${INK}"></div>
    ${items.map(([lab], i) => `<div id="${ids[i]}" style="position:absolute;left:${40 + i * (w - 80) / items.length}px;top:60px;width:${(w - 120) / items.length}px;text-align:center"><div style="height:86px;margin:0 auto;width:80%;background:${['#F2F2F2', '#7FB6D9', '#FCF5E8'][i % 3]};border:4px solid ${INK};border-radius:10px"></div><div class="mono" style="font-size:20px;font-weight:700;letter-spacing:.14em;margin-top:12px">${lab}</div></div>`).join('')}
    <div style="position:absolute;left:40px;top:196px" class="mono"><span style="font-size:22px;letter-spacing:.16em;color:#5A4A30">ACCRA · EARLY 1966</span></div></div>`; };
// a big calendar flip from one date to another
const calFlip = (p, at, [a1, a2, a3], [b1, b2, b3], { x, y, w = 360 } = {}) => { const id = p.id_('cf');
  p.tl.push(`tl.fromTo("#${id}-a", {rotationX:0}, {rotationX:-90, duration:0.3, ease:"power2.in", immediateRender:false}, ${r3(at)});`);
  p.tl.push(`tl.fromTo("#${id}-b", {rotationX:90}, {rotationX:0, duration:${SP.snappy}, ease:"sp-snappy"}, ${r3(at + 0.3)});`); p.ev(at); p.sound('page-turn-3.mp3', at, -14);
  return `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;perspective:1200px"><div id="${id}-a" style="transform-origin:50% 0">${K.calPage(w, a1, a2, a3)}</div><div id="${id}-b" style="position:absolute;left:0;top:0;width:${w}px;transform-origin:50% 0;transform:rotateX(90deg)">${K.calPage(w, b1, b2, b3, { red: true })}</div></div>`; };
// a dashed route drawing between points (screen px) with labels
const route = (p, at, pts, { dur = 2, col = RED, id = p.id_('rt') } = {}) => {
  const d = 'M' + pts.map(([x, y], i) => { if (!i) return `${x} ${y}`; const [ax, ay] = pts[i - 1]; return `Q ${r3((ax + x) / 2)} ${r3(Math.min(ay, y) - Math.abs(x - ax) * 0.25)} ${x} ${y}`; }).join(' ');
  p.tl.push(`tl.fromTo("#${id}", {strokeDashoffset:1000}, {strokeDashoffset:0, duration:${dur}, ease:"power1.inOut"}, ${r3(at)});`); p.ev(at); fx8(p, 'jet-drone.wav', at, -20, dur + 0.5);
  return `<svg style="position:absolute;left:0;top:0;overflow:visible" width="1920" height="1080"><defs><mask id="${id}-m" maskUnits="userSpaceOnUse" x="0" y="0" width="1920" height="1080"><path id="${id}" d="${d}" fill="none" stroke="#fff" stroke-width="16" pathLength="1000" stroke-dasharray="1000" style="stroke-dashoffset:1000"/></mask></defs><path d="${d}" fill="none" stroke="${col}" stroke-width="7" stroke-dasharray="18 12" mask="url(#${id}-m)"/></svg>`; };
// a folder marked ON RECORD
const folder = (t, w = 520) => `<div style="width:${w}px;height:${Math.round(w * 0.66)}px;position:relative"><div style="position:absolute;left:0;top:0;width:44%;height:40px;background:#D9B66A;border:5px solid ${INK};border-bottom:0;border-radius:10px 10px 0 0"></div><div style="position:absolute;left:0;top:34px;right:0;bottom:0;background:#E7C77E;border:5px solid ${INK};box-shadow:12px 14px 0 ${INK};padding:30px"><div class="mono" style="font-size:22px;font-weight:700;letter-spacing:.2em;color:${RED}">ON RECORD</div><div style="font-family:'Playfair Display',serif;font-weight:900;font-size:${Math.round(w / 11)}px;line-height:1.05;margin-top:10px">${t}</div></div></div>`;

// ===============================================================================================================
// LEAD STORY — "The dam that made a lake"
export function lead() {
  const [p, c, s] = make('lead');
  const b = (...q) => cs(c, ...q);
  const ck = (q, after) => c(q, { after });
  const k1 = b('the narrow akosombo') - 0.1, k2 = b('nkrumah took that') - 0.1, k3 = b('the buyer he found') - 0.1, k4 = b('with that contract') - 0.1,
    k5 = b('twentyeight workers') - 0.1, k6 = b('what they built') - 0.1, k7 = b('as the gates closed') - 0.1, k8 = b('nkrumah had promised') - 0.1, k9 = b('the thing pain me') - 0.1;
  // 1 — the idea is older than Ghana: Kitson, the geologist
  p.scene(0, k1, `${head(p, 'LEAD STORY · THE IDEA', 0.1, 'The idea is *older than Ghana.*', 0.2, { size: 84, w: 980, y: 130 })}
    ${place(p, 'volta-akosombo', 0.3, b('albert kitson') + 0.2, { x: 1120, y: 170, w: 680, h: 460, rot: -1.5, caption: 'THE VOLTA RIVER AT AKOSOMBO' })}
    ${face(p, 'kitson', b('albert kitson') - 0.1, { x: 1240, y: 140, w: 400, name: 'Albert Kitson', role: 'BRITISH GEOLOGIST', rot: 2, bw: true })}
    ${p.chip('a British geologist', b('a british geologist'), { kind: 'chip light', x: 150, y: 480 })}
    ${p.chip('surveying the Gold Coast', b('surveying the gold'), { kind: 'chip light', x: 150, y: 572 })}
    ${p.chip('in the colonial years', b('in the colonial'), { kind: 'chip gold', x: 150, y: 664 })}`, { enter: 'cut', drift: 0.03 });
  fx8(p, 'pencil-line.wav', b('surveying the gold'), -20, 1.5);
  // 2 — the gorge on the map; power for one industry: bauxite → aluminium
  const LM = K.lakeMap(p, { x: 80, y: 40, w: 900, h: 1000, fillAt: 9999, pins: [{ ll: [0.05, 6.29], label: 'AKOSOMBO GORGE', at: k1 + 0.3, color: RED }] });
  const arrow = p.id_('ar'); p.tl.push(`tl.fromTo("#${arrow}", {scaleX:0}, {scaleX:1, duration:${SP.default}, ease:"sp-default"}, ${r3(b('into aluminium') - 0.2)});`); p.ev(b('into aluminium'));
  p.scene(k1, k2, `${LM.html}
    ${p.chip('where the Volta could be stopped', b('where the volta'), { kind: 'chip light', x: 980, y: 110 })}
    ${p.chip('and turned into power', b('turned into power'), { kind: 'chip red', x: 980, y: 202 })}
    ${place(p, 'bauxite', b('turning our bauxite', 'our bauxite') - 0.1, k2 + 0.4, { x: 990, y: 440, w: 380, h: 300, rot: -2, caption: 'BAUXITE' })}
    <div id="${arrow}" style="position:absolute;left:1390px;top:570px;width:110px;height:24px;background:${INK};transform-origin:0 50%;clip-path:polygon(0 30%,75% 30%,75% 0,100% 50%,75% 100%,75% 70%,0 70%)"></div>
    ${place(p, 'ingots', b('into aluminium') - 0.05, k2 + 0.4, { x: 1510, y: 460, w: 360, h: 280, rot: 2, caption: 'ALUMINIUM' })}
    ${p.chip('power for one industry above all', b('power for one'), { kind: 'chip gold', x: 990, y: 870 })}`, { enter: 'wipeL', drift: 0.02 });
  fx8(p, 'river.wav', k1 + 0.2, -22, 4);
  // 3 — Nkrumah takes the colonial plan; he needs a buyer; nobody is queuing
  const qline = p.id_('ql'); loop(p, `#${qline}`, { rotation: -2 }, { rotation: 2 }, 1.1, b('were not queuing') - 0.2, k3);
  p.scene(k2, k3, `${face(p, 'nkrumah-volta62', k2 + 0.15, { x: 1300, y: 100, w: 420, h: 560, pos: '50% 15%', name: 'Kwame Nkrumah', role: 'AT THE VOLTA WORKS · 1962', rot: -2, bw: true })}
    ${card(p, `${mono('THE COLONIAL PLAN')}${H(p, 'Made the *centrepiece of independence.*', b('made it the centrepiece') - 0.1, 58)}`, k2 + 0.05, { x: 110, y: 110, w: 1050 })}
    ${p.chip('he still needed a buyer for the electricity', b('a buyer for'), { kind: 'chip red', x: 110, y: 470 })}
    <div style="position:absolute;left:150px;top:620px;width:900px;height:300px">
      ${pop(p, `<div id="${qline}" style="transform-origin:50% 100%"><svg viewBox="0 0 900 260" width="900" style="display:block;overflow:visible"><path d="M40 70 V 250 M440 70 V 250 M840 70 V 250" stroke="${INK}" stroke-width="12"/><circle cx="40" cy="60" r="18" fill="${GOLD}" stroke="${INK}" stroke-width="5"/><circle cx="440" cy="60" r="18" fill="${GOLD}" stroke="${INK}" stroke-width="5"/><circle cx="840" cy="60" r="18" fill="${GOLD}" stroke="${INK}" stroke-width="5"/><path d="M40 90 Q 240 150 440 90 Q 640 150 840 90" stroke="${RED}" stroke-width="12" fill="none"/><path d="M0 252 H 900" stroke="${INK}" stroke-width="6"/></svg></div>`, b('the worlds aluminium') - 0.1, { x: 0, y: 0, snd: S5('thump.wav'), db: -16, preset: 'default' })}
      ${pop(p, tag('NOBODY IN THE QUEUE', { bg: RED, col: CREAM }), b('were not queuing'), { x: 250, y: 10, rot: -3, snd: SFX1 + '/pop-3.wav' })}</div>`, { enter: 'push' });
  // 4 — the buyer: VALCO, 90% Kaiser, half the output for thirty years, a smelter in Tema
  p.scene(k3, k4, `${card(p, `${mono('THE BUYER')}${H(p, 'VALCO', b('the volta aluminium') - 0.1, 110)}<div style="font-family:'Playfair Display',serif;font-style:italic;font-size:40px">${p.words(p.id_('va'), 'the Volta Aluminium Company', b('the volta aluminium'), { stagger: 0.05 })}</div>`, k3 + 0.05, { x: 110, y: 100, w: 820 })}
    ${pie(p, b('ninety per cent'), 90, { x: 150, y: 480, w: 300, label: '90% KAISER' })}
    ${place(p, 'kaiser-stack', b('the american firm') - 0.1, k4 + 0.4, { x: 1010, y: 90, w: 380, h: 470, rot: 2, bw: true, caption: 'A KAISER ALUMINUM PLANT, USA' })}
    ${pop(p, K.contract(p, null, { w: 420, title: 'POWER CONTRACT', lines: ['½ of the dam’s output', 'for <b>30 years</b>', 'at a low price'] }), b('agreed to take') - 0.1, { x: 1440, y: 150, rot: 3, snd: S5('crinkle.wav'), db: -12 })}
    ${p.chip('a smelter in Tema', b('a smelter in tema'), { kind: 'chip red', x: 560, y: 600 })}
    ${p.chip('worth building', b('worth building'), { kind: 'chip gold', x: 560, y: 692 })}`, { enter: 'wipeU' });
  fx8(p, 'coin.wav', b('at a price low') + 0.2, -16);
  // 5 — the contract signed; the lenders; 1961, Impregilo begins work (the 1962 photograph of the valley and cranes)
  const y61 = b('and in 1961');
  p.scene(k4, k5, `${pop(p, K.contract(p, k4 + 0.4, { w: 460, title: 'SIGNED', lines: ['VALCO · Government of Ghana'] }), k4 + 0.05, { x: 110, y: 110, rot: -3, snd: S5('crinkle.wav'), db: -12 })}
    <div style="position:absolute;left:110px;top:560px;width:640px">${row(rchip(p, 'the World Bank', b('the world bank'), 'chip light'), rchip(p, 'the United States', b('the united states'), 'chip light'), rchip(p, 'Britain', b('and britain'), 'chip light'), rchip(p, 'lent money', b('lent money'), 'chip gold'))}</div>
    ${place(p, 'valley62', y61 - 0.1, k5 + 0.4, { x: 780, y: 120, w: 1020, h: 640, rot: 1.2, bw: true, caption: 'CRANES AT WORK ON THE VOLTA DAM · AKOSOMBO, FEBRUARY 1962' })}
    ${pop(p, K.calPage(220, 'BEGUN', '1961', 'IMPREGILO'), y61, { x: 1580, y: 760, rot: 6, snd: S5('thump.wav'), db: -12, preset: 'heavy' })}`, { enter: 'push' });
  fx8(p, 'coin.wav', b('lent money'), -14); fx8(p, 'rumble.wav', y61 + 0.3, -20, 4); fx8(p, 'generator.wav', y61 + 0.6, -26, 4);
  // 6 — twenty-eight workers died; remembered at St Barbara's church (quiet, no pops)
  p.scene(k5, k6, `${place(p, 'stbarbara', k5 + 0.1, k6 + 0.4, { x: 900, y: 140, w: 880, h: 600, rot: -1, caption: 'THE LAKE FROM ST BARBARA’S CHURCH, AKOSOMBO' })}
    ${card(p, `${mono('BEFORE IT WAS FINISHED')}<div style="font-family:'Playfair Display',serif;font-weight:900;font-size:220px;line-height:1">${counter(p, k5 + 0.3, 28, { size: 220, sfx: 'tick.wav' })}</div>${H(p, 'workers died.', b('workers died') - 0.05, 60)}`, k5, { x: 150, y: 150, w: 620, sfx: false })}
    ${card(p, H(p, 'They are remembered at *St Barbara’s church.*', b('they are remembered') - 0.1, 44), b('they are remembered') - 0.2, { x: 110, y: 760, w: 740, sfx: false })}`, { enter: 'wipeU', drift: 0.02 });
  fx8(p, 'swell.wav', k5 + 0.2, -22);
  // 7 — what they built: the drawing; 660 m; over 100 m; six turbines; a thousand megawatts
  const tAt = b('whose six turbines');
  p.scene(k6, k7, `<div style="position:absolute;left:110px;top:110px">${K.damDrawing(p, k6 + 0.2, { w: 980, dur: 2.8 })}</div>
    ${countCard(p, b('six hundred and sixty') - 0.1, 660, { x: 1160, y: 100, w: 620, label: 'ROCK-FILL WALL · LONG', suffix: ' m', size: 120 })}
    ${countCard(p, b('more than a hundred') - 0.1, 100, { x: 1160, y: 370, w: 620, label: 'HIGH', prefix: '> ', suffix: ' m', size: 120 })}
    <div style="position:absolute;left:130px;top:700px">${K.turbines(p, tAt, k7 + 0.5, { n: 6, size: 130, gap: 26 })}</div>
    ${countCard(p, b('about a thousand') - 0.1, 1000, { x: 1160, y: 640, w: 620, label: 'TODAY · SIX TURBINES', suffix: ' MW', size: 110, color: 'var(--red)' })}
    ${p.chip('one of the largest single sources of power in West Africa', b('still one of'), { kind: 'chip gold', x: 130, y: 930 })}`, { enter: 'push', drift: 0.02 });
  // 8 — the gates close; the lake fills (1964–65); 3.6% of the country; 400 km; 740 villages; 80,000 people
  const LM2 = K.lakeMap(p, { x: 60, y: 30, w: 820, h: 1020, fillAt: b('and the water rose') - 0.2, fillDur: 4.2 });
  const v740 = b('seven hundred and forty');
  p.scene(k7, k8, `${LM2.html}
    ${dateline(p, k7 + 0.1, '1964 – 1965 · THE GATES CLOSE', { x: 900, y: 80, w: 900, size: 44 })}
    ${card(p, `${mono('OF THE COUNTRY')}<div style="font-family:'Playfair Display',serif;font-weight:900;font-size:110px;line-height:1.05;padding-bottom:6px">${p.words(p.id_('pc'), '3.6%', b('three point six'), { stagger: 0.05 })}</div>`, b('three point six') - 0.1, { x: 900, y: 230, w: 430 })}
    ${countCard(p, b('four hundred kilometres') - 0.1, 400, { x: 1360, y: 230, w: 450, label: 'A LAKE · LONG', suffix: ' km', size: 110 })}
    ${K.villages(p, 740, v740 - 0.1, { x: 905, y: 560, cols: 37, cell: 16, goneAt: v740 + 1.4, goneDur: 2.6 })}
    ${p.chip('740 villages', v740 + 0.1, { kind: 'chip red', x: 905, y: 850 })}
    ${countCard(p, b('eighty thousand') - 0.1, 80000, { x: 1230, y: 790, w: 580, label: 'THE HOMES OF ABOUT', suffix: '', size: 100, sub: 'people' })}`, { enter: 'wipeU', drift: 0.015 });
  fx8(p, 'sluice.wav', k7 + 0.2, -14); fx8(p, 'water-roar.wav', k7 + 0.6, -22, 4);
  // 9 — the promise; 52 resettlement towns; small houses, late farmland, the World Food Programme
  const LM3 = K.lakeMap(p, { x: 1000, y: 40, w: 820, h: 1000, towns: { n: 52, at: b('fiftytwo new') - 0.1, dur: 2.2 } });
  p.scene(k8, k9, `${LM3.html}
    ${quote(p, k8 + 0.05, 'No one would be made *worse off.*', 'THE PROMISE · NKRUMAH', { x: 110, y: 100, w: 860, size: 54 })}
    ${p.chip('52 new resettlement towns', b('fiftytwo new') + 0.3, { kind: 'chip red', x: 110, y: 470 })}
    <div style="position:absolute;left:110px;top:560px;width:860px">${row(rchip(p, 'the houses were small', b('the houses were small'), 'chip light'), rchip(p, 'the farmland came late', b('the farmland came'), 'chip light'))}</div>
    ${card(p, `${mono('UNTIL THE NEW FARMS COULD FEED THEM')}${H(p, 'The *World Food Programme* fed families.', b('the world food') - 0.1, 44)}`, b('the world food') - 0.2, { x: 110, y: 760, w: 860 })}`, { enter: 'push' });
  fx8(p, 'set-down.wav', b('the houses were small'), -16);
  // 10 — the thing pain me: the last to get the lights
  const far = p.id_('fl'); p.tl.push(`tl.fromTo("#${far}", {opacity:0}, {opacity:1, duration:0.12, ease:"none"}, ${r3(b('to get the lights') + 0.2)});`); fx8(p, 'switch.wav', b('to get the lights') + 0.15, -14);
  p.scene(k9, s.dur, `${note(p, k9 + 0.05, 'The thing pain me <span style="color:#A4241B">oo.</span>', { x: 1300, y: 120, w: 480, size: 64, rot: 5 })}
    ${card(p, `${H(p, 'The people who gave up the most', b('the people who gave') - 0.1, 58)}${H(p, 'were among *the last to get the lights.*', b('were among the last') - 0.1, 58)}`, b('the people who gave') - 0.2, { x: 110, y: 180, w: 1080, pad: '34px 42px' })}
    <div style="position:absolute;left:300px;top:620px">${K.lantern(170)}</div>
    <div style="position:absolute;left:820px;top:600px"><div id="${far}" style="position:absolute;left:-150px;top:-130px;width:460px;height:460px;border-radius:50%;background:radial-gradient(circle, rgba(255,227,138,.9), rgba(255,227,138,0) 62%);opacity:0"></div><div style="position:relative">${K.bulb(150)}</div></div>`, { enter: 'wipeL', drift: 0.03 });
  bed(p, 'tension', k7 - 0.5, k9 + 0.5, -27); bed(p, 'reflect', k9, s.dur + 0.4, -27);
  return p;
}

// ===============================================================================================================
// THE WIRE — Saturday, 22 January 1966, Akosombo
export function wire() {
  const [p, c, s] = make('wire');
  const b = (...q) => cs(c, ...q);
  const k2 = b('he called it') - 0.1, k3 = b('thirtythree days') - 0.1, k4 = b('the smelter that the dam') - 0.1, k5 = b('the world that week') - 0.1,
    k6 = b('that same morning') - 0.1, k7 = b('three stories') - 0.1;
  // 1 — the inauguration in the harmattan; the tribute to the 80,000
  p.scene(0, k2, `${dateline(p, 0.05, 'SATURDAY, 22 JANUARY 1966 · AKOSOMBO', { x: 110, y: 90, w: 1050, size: 44 })}
    ${place(p, 'harmattan', 0.35, b('kwame nkrumah stood') + 0.2, { x: 1200, y: 80, w: 600, h: 380, rot: 2, caption: 'HARMATTAN HAZE' })}
    ${place(p, 'nkrumah-wave62', b('kwame nkrumah stood') - 0.1, k2 + 0.4, { x: 1080, y: 160, w: 720, h: 560, rot: -1.5, bw: true, caption: 'NKRUMAH AT THE VOLTA DAM · AKOSOMBO, 1962' })}
    ${p.chip('to inaugurate the Volta River dam', b('to inaugurate'), { kind: 'chip red', x: 110, y: 280 })}
    ${quote(p, b('he paid tribute') - 0.1, 'The eighty thousand people who had left their homes *in the interests of the nation.*', 'A TRIBUTE · 22 JANUARY 1966', { x: 110, y: 420, w: 900, size: 44 })}`, { enter: 'cut', drift: 0.02 });
  fx6(p, 'wind.wav', 0.2, -26, 6); fx8(p, 'fanfare.wav', b('to inaugurate') + 0.2, -20); fx8(p, 'crowd-out.wav', b('to inaugurate') + 0.4, -24, 4); fx8(p, 'applause.wav', b('he paid tribute') - 0.4, -26, 3);
  // 2 — the start of an industrial age; a country short of foreign exchange; cocoa collapsed; the shops run short
  p.scene(k2, k3, `${card(p, `${mono('HE CALLED IT')}${H(p, 'The start of Ghana’s *industrial age.*', k2 + 0.15, 58)}`, k2, { x: 110, y: 90, w: 960 })}
    ${p.chip('he needed that promise badly', b('he needed that'), { kind: 'chip red', x: 110, y: 360 })}
    ${p.chip('short of foreign exchange', b('short of foreign'), { kind: 'chip light', x: 110, y: 452 })}
    ${fallChart(p, b('the world cocoa') - 0.1, { x: 1110, y: 90, w: 700, h: 360, label: 'WORLD COCOA PRICE · 1965' })}
    ${shelf(p, b('the shops in accra'), [['SUGAR', b('sugar')], ['SOAP', b('soap')], ['MILK', b('and milk')]], { x: 110, y: 590, w: 820 })}`, { enter: 'wipeU' });
  // 3 — thirty-three days later: the coup while he flies to Hanoi via Beijing
  const ctAt = b('the soldiers took');
  p.scene(k3, k4, `${calFlip(p, k3 + 0.5, ['SATURDAY', '22', 'JANUARY 1966'], ['THURSDAY', '24', 'FEBRUARY 1966'], { x: 120, y: 110, w: 340 })}
    ${countCard(p, k3 + 0.05, 33, { x: 520, y: 120, w: 420, label: 'DAYS LATER', size: 150 })}
    ${route(p, b('on his way'), [[1060, 760], [1460, 330], [1720, 560]], { dur: 2.2 })}
    ${pop(p, tag('ACCRA'), b('on his way'), { x: 980, y: 790 })}${pop(p, tag('BEIJING'), b('via beijing') - 0.1, { x: 1380, y: 250 })}${pop(p, tag('HANOI'), b('to hanoi') - 0.1, { x: 1640, y: 590 })}
    ${p.stamp('COUP · ACCRA', ctAt, { x: 120, y: 520, rot: -6, size: 78 })}
    ${card(p, H(p, 'The man who opened the dam *never ran the country it lit.*', b('and the man who') - 0.1, 46), b('and the man who') - 0.2, { x: 120, y: 760, w: 820 })}`, { enter: 'push' });
  fx(p, S5('hit.wav'), ctAt, -10); suspense(p, ctAt - 0.2, k4, -22);
  // 4 — the smelter pours metal at Tema the following year, under the generals
  p.scene(k4, k5, `${place(p, 'ingots', k4 + 0.1, k5 + 0.4, { x: 960, y: 130, w: 840, h: 560, rot: 1.5, caption: 'ALUMINIUM INGOTS' })}
    ${card(p, `${mono('TEMA · 1967')}${H(p, 'The smelter began *pouring metal*', b('began pouring') - 0.1, 58)}${H(p, '— under the generals.', b('under the generals') - 0.1, 58)}`, k4 + 0.05, { x: 110, y: 200, w: 800 })}`, { enter: 'wipeL', drift: 0.02 });
  fx8(p, 'spark.wav', b('began pouring') + 0.1, -16); fx(p, S5('thump.wav'), b('under the generals'), -12);
  // 5 — the world that week: Indira Gandhi sworn in
  p.scene(k5, k6, `${head(p, 'THE WORLD THAT WEEK', k5 + 0.05, 'Two days after *Akosombo.*', b('two days after') - 0.1, { size: 70, w: 1000, y: 110 })}
    ${pop(p, K.calPage(230, 'WORLD NEWS', '24', 'JAN 1966'), k5 + 0.3, { x: 760, y: 560, rot: 3, snd: S5('thump.wav'), db: -14, preset: 'heavy' })}
    ${face(p, 'indira', b('indira gandhi') - 0.1, { x: 1260, y: 120, w: 420, name: 'Indira Gandhi', role: 'SWORN IN · 24 JANUARY 1966', rot: 2, bw: true })}
    ${p.chip('Prime Minister of India', b('prime minister of'), { kind: 'chip red', x: 150, y: 430 })}
    ${p.chip('betting its future on big dams', b('betting its future'), { kind: 'chip light', x: 150, y: 522 })}
    ${p.chip('and big power', b('and big power'), { kind: 'chip gold', x: 150, y: 614 })}`, { enter: 'wipeU' });
  // 6 — the same morning: Air India 707 into Mont Blanc; Homi Bhabha
  p.scene(k6, k7, `${place(p, 'mont-blanc', k6 + 0.1, k7 + 0.4, { x: 110, y: 130, w: 900, h: 520, rot: -1.5, caption: 'MONT BLANC, THE FRENCH ALPS' })}
    ${p.chip('Air India Boeing 707 · Bombay → London', b('an air india'), { kind: 'chip light', x: 110, y: 760 })}
    ${p.chip('everyone on board', b('killing everyone'), { kind: 'chip red', x: 110, y: 852 })}
    ${face(p, 'bhabha', b('homi bhabha') - 0.1, { x: 1200, y: 150, w: 420, name: 'Homi Bhabha', role: 'FOUNDED INDIA’S ATOMIC ENERGY PROGRAMME', rot: 2, bw: true })}`, { enter: 'push', drift: 0.02 });
  fx8(p, 'jet-drone.wav', b('an air india'), -22, 3); fx8(p, 'rumble.wav', b('crashed into'), -16, 2.5);
  // 7 — three stories in three days; who controls the power?
  const dd = (top, d, sub, at, x, rot) => pop(p, K.calPage(260, top, d, sub), at, { x, y: 130, rot, snd: S5('thump.wav'), db: -14, preset: 'heavy' });
  p.scene(k7, s.dur, `${dd('AKOSOMBO', '22', 'JAN 1966', k7 + 0.1, 300, -4)}${dd('NEW DELHI', '24', 'JAN 1966', k7 + 0.4, 820, 2)}${dd('MONT BLANC', '24', 'JAN 1966', k7 + 0.7, 1340, -2)}
    ${card(p, `${mono('EACH ONE WAS ABOUT THE SAME THING')}${H(p, 'Who controls the power *that a young nation needs?*', b('who controls') - 0.1, 62)}`, b('who controls') - 0.2, { x: 210, y: 590, w: 1500, pad: '34px 44px' })}`, { enter: 'wipeU' });
  fx8(p, 'switch-big.wav', b('who controls') + 0.2, -16);
  bed(p, 'tension', k3 - 0.2, k4 + 0.5, -27); bed(p, 'reflect', k6, s.dur + 0.4, -28);
  return p;
}

// ===============================================================================================================
// THE PALAVA DESK — two rounds
export function palava() {
  const [p, c, s] = make('palava');
  const b = (...q) => cs(c, ...q);
  const k2 = b('the case for the deal') - 0.1, k3 = b('the case against') - 0.1, k4 = b('ghana took valco') - 0.1, k5 = b('round two') - 0.1,
    k6 = b('the states case') - 0.1, k7 = b('the communities case') - 0.1, k8 = b('both cases are') - 0.1;
  const rnd = (n, at, x = 1450) => pop(p, `<div style="background:${INK};color:${CREAM};padding:14px 28px;font-family:'Playfair Display',serif;font-weight:900;font-size:56px;box-shadow:10px 12px 0 ${RED}">ROUND ${n}</div>`, at, { x, y: 110, rot: -3, snd: '/home/user/gcp/ed6/media/sfx/gsting.wav', db: -10, preset: 'heavy' });
  // 1 — round one: built for Ghana or for the smelter?
  p.scene(0, k2, `${head(p, 'THE PALAVA DESK', 0.1, 'Now the palava. *Two rounds.*', 0.2, { size: 84, w: 1400, y: 120 })}
    ${rnd('ONE', b('round one'))}
    ${place(p, 'akosombo', 0.4, k2 + 0.4, { x: 1500, y: 300, w: 340, h: 420, rot: 2, caption: 'AKOSOMBO DAM' })}
    ${card(p, H(p, 'Was the dam built *for Ghana*', b('was the dam built') - 0.05, 66) + H(p, '— or *for the smelter?*', b('or for the smelter') - 0.1, 66), b('was the dam built') - 0.15, { x: 150, y: 440, w: 1300 })}`, { enter: 'cut' });
  fx(p, '/home/user/gcp/ed1/media/sfx/bell.wav', b('round one'), -14);
  // 2 — the case for: no contract, no loan, no dam, no grid; power to Togo and Benin
  const CM = coastMap(p, { x: 900, y: 120, w: 920, h: 640, bbox: [-1.6, 5.2, 3.2, 8.4], countries: ['Ghana', 'Togo', 'Benin', 'Nigeria'], hi: ['Ghana'],
    pins: [{ ll: [0.05, 6.29], label: 'AKOSOMBO', at: k2 + 0.3, color: RED }, { ll: [1.22, 6.13], label: 'TOGO', at: b('to togo'), dy: 18 }, { ll: [2.42, 6.37], label: 'BENIN', at: b('and benin'), dy: -54 }],
    routes: [{ pts: [[0.05, 6.29], [1.22, 6.13], [2.42, 6.37]], at: b('sell power to'), dur: 1.6, dash: false, color: GOLD, w: 9 }] });
  p.scene(k2, k3, `<div style="position:absolute;left:900px;top:120px;width:920px;height:640px;border:5px solid ${INK};box-shadow:12px 14px 0 ${INK}">${CM.html.replace(/left:900px;top:120px/, 'left:0;top:0')}</div>
    ${card(p, `${mono('THE CASE FOR THE DEAL', { color: '#2E6B3A' })}${H(p, 'Without VALCO’s *30-year contract*', b('without valcos') - 0.1, 50)}`, k2 + 0.05, { x: 110, y: 110, w: 740 })}
    <div style="position:absolute;left:110px;top:430px;display:flex;flex-direction:column;gap:20px">${['no loan', 'no dam', 'no national grid'].map((t, i) => pop(p, tag(t.toUpperCase()), b(['no loan', 'no dam', 'no national'][i]), { x: 0, y: 0, rot: i % 2 ? 2 : -2, snd: SFX1 + '/pop-2.wav' }).replace('position:absolute;left:0px;top:0px;', 'position:relative;')).join('')}</div>
    ${p.chip('it lit southern Ghana', b('to light southern'), { kind: 'chip gold', x: 900, y: 820 })}
    ${p.chip('from the early seventies', b('from the early'), { kind: 'chip light', x: 1320, y: 820 })}`, { enter: 'wipeL' });
  fx8(p, 'switch.wav', b('to light southern') + 0.1, -16);
  // 3 — the case against: ~60% of the power, < 2 US cents vs 5; imported alumina, our bauxite left raw
  p.scene(k3, k4, `${card(p, `${mono('THE CASE AGAINST')}${H(p, 'VALCO usually took *around 60%* of the power', b('valco usually') - 0.1, 46)}`, k3 + 0.05, { x: 110, y: 90, w: 960 })}
    ${pie(p, b('around sixty'), 60, { x: 1180, y: 80, w: 300, label: '≈ 60% TO VALCO' })}
    ${p.chip('far below cost — Ghana’s own ministers', b('far below cost'), { kind: 'chip red', x: 110, y: 360 })}
    ${priceBars(p, 0, [['2002 · VALCO PAID (US CENTS / kWh)', 1.8, RED, b('paying less than') - 0.05], ['VRA IMPORTING FROM CÔTE D’IVOIRE', 5, GOLD, b('at five') - 0.1]], { x: 110, y: 470, w: 860, max: 6, h: 80 })}
    ${place(p, 'bauxite', b('our own bauxite') - 0.1, k4 + 0.4, { x: 1150, y: 520, w: 640, h: 340, rot: 2, caption: 'OUR BAUXITE · LEFT THE COUNTRY RAW' })}
    ${p.chip('imported alumina', b('imported alumina'), { kind: 'chip light', x: 1540, y: 200 })}`, { enter: 'push' });
  // 4 — Ghana took VALCO over; a fraction of its size since
  const pl = p.id_('po');
  p.scene(k4, k5, `${card(p, `${mono('IN THE 2000s')}${H(p, 'Ghana took VALCO over.', k4 + 0.15, 66)}`, k4 + 0.05, { x: 110, y: 110, w: 900 })}
    <div style="position:absolute;left:110px;top:460px;display:flex;gap:30px">${Array.from({ length: 5 }, (_, i) => `<div style="width:300px;height:150px;border:5px solid ${INK};background:${i === 0 ? '#E8822A' : '#CFC6B0'};box-shadow:8px 9px 0 ${INK};position:relative"><div class="mono" style="position:absolute;left:14px;bottom:10px;font-size:20px;font-weight:700;letter-spacing:.16em">POTLINE ${i + 1}</div></div>`).join('')}</div>
    ${p.chip('running at a fraction of its size', b('a fraction of'), { kind: 'chip red', x: 110, y: 700 })}`, { enter: 'wipeU' });
  fx8(p, 'spark.wav', b('a fraction of'), -16);
  // 5 — round two: a model or a wound? the state's case: 52 towns; schools, roads, markets; fisheries; a water highway
  const LM = K.lakeMap(p, { x: 1060, y: 40, w: 780, h: 1000, towns: { n: 52, at: b('it built fiftytwo') - 0.1, dur: 2 } });
  p.scene(k5, k7, `${rnd('TWO', k5 + 0.1, 150)}${LM.html}
    ${card(p, H(p, 'Was resettlement *a model* — or *a wound?*', b('was resettlement') - 0.05, 58), b('was resettlement') - 0.15, { x: 150, y: 260, w: 860 })}
    ${card(p, `${mono('THE STATE’S CASE', { color: '#2E6B3A' })}<div style="margin-top:12px">${row(rchip(p, '52 towns', b('it built fiftytwo')), rchip(p, 'schools', b('with schools')), rchip(p, 'roads', b('roads')), rchip(p, 'markets', b('and markets')))}</div>`, k6 + 0.05, { x: 150, y: 530, w: 860 })}
    ${place(p, 'fishing', b('new fisheries') - 0.1, k7 + 0.4, { x: 150, y: 760, w: 420, h: 200, rot: -2, caption: 'NEW FISHERIES' })}
    ${place(p, 'ferry', b('a water highway') - 0.1, k7 + 0.4, { x: 600, y: 770, w: 420, h: 200, rot: 2, caption: 'A WATER HIGHWAY NORTH' })}`, { enter: 'push' });
  fx(p, '/home/user/gcp/ed1/media/sfx/bell.wav', k5 + 0.1, -14); fx8(p, 'splash.wav', b('new fisheries'), -20);
  // 6 — the communities' case: compensation began 2008, stalled 2010; moved for the nation, then forgotten
  p.scene(k7, k8, `${card(p, `${mono('THE COMMUNITIES’ CASE')}${H(p, 'Still pressing government *this year*', b('were still pressing') - 0.1, 54)}${H(p, 'to finish paying compensation.', b('to finish paying') - 0.1, 54)}`, k7 + 0.05, { x: 110, y: 100, w: 1100 })}
    <div style="position:absolute;left:1290px;top:110px">${p.chip('the 52 resettlement towns', k7 + 0.4, { kind: 'chip light' })}</div>
    ${K.villages(p, 18, k7 + 0.3, { x: 1300, y: 200, cols: 6, cell: 76, seed: 21, col: '#C9A06A' })}
    ${timeline(p, [['2008', 'COMPENSATION BEGAN', b('began in 2008')], ['2010', 'STALLED', b('stalled in 2010')], ['THIS YEAR', 'STILL PRESSING', b('and sixty years')]], { y: 600, t0: k7 })}
    ${card(p, H(p, 'Moved for the nation — *then forgotten by it.*', b('moved for the nation') - 0.1, 50), b('moved for the nation') - 0.2, { x: 110, y: 760, w: 1300 })}`, { enter: 'wipeL' });
  // 7 — both cases on record; no verdicts
  p.scene(k8, s.dur, `${pop(p, folder('Round one: the deal'), k8 + 0.05, { x: 200, y: 220, rot: -3, snd: SFX1 + '/paper-slap.wav', db: -12 })}
    ${pop(p, folder('Round two: the towns'), k8 + 0.4, { x: 1080, y: 220, rot: 3, snd: SFX1 + '/paper-slap.wav', db: -12 })}
    ${p.stamp('NO VERDICTS FROM THIS DESK', b('no verdicts'), { x: 470, y: 720, rot: -4, size: 66 })}`, { enter: 'wipeU' });
  fx(p, S5('thump.wav'), b('no verdicts') + 0.1, -8);
  bed(p, 'wait', 0.2, k5, -29); bed(p, 'reflect', k7, s.dur + 0.4, -28);
  return p;
}
const priceBars = K.priceBars;

// ===============================================================================================================
// THEN v NOW
export function thennow() {
  const [p, c, s] = make('thennow');
  const b = (...q) => cs(c, ...q);
  const k2 = b('in september and october') - 0.1, k3 = b('the vra has said') - 0.1, k4 = b('then on thursday') - 0.1, k5 = b('the ministry of energy') - 0.1,
    k6 = b('the president visited') - 0.1, k7 = b('look south') - 0.1, k8 = b('big dams light') - 0.1, k9 = b('and here is the item') - 0.1, k10 = b('today divers') - 0.1;
  // 1 — then: the pride of a new nation; now: the single point everyone notices only when it fails
  p.scene(0, k2, `${place(p, 'crest62', 0.15, k2 + 0.4, { x: 110, y: 120, w: 820, h: 520, rot: -1.5, bw: true, caption: 'THEN · AKOSOMBO, 1962' })}
    ${place(p, 'akosombo-hotel', b('now it is') - 0.1, k2 + 0.4, { x: 990, y: 160, w: 820, h: 520, rot: 1.5, caption: 'NOW · AKOSOMBO' })}
    ${card(p, H(p, 'The pride of *a new nation.*', b('the pride') - 0.1, 50), b('the pride') - 0.2, { x: 110, y: 760, w: 820 })}
    ${card(p, H(p, 'The single point everyone notices *only when it fails.*', b('the single point') - 0.1, 44), b('the single point') - 0.2, { x: 990, y: 760, w: 820 })}`, { enter: 'cut', drift: 0.02 });
  // 2 — September–October 2023: the lake near its maximum safe level; the spill from Akosombo and Kpong; 30,000+ lose homes
  const gauge = p.id_('gg'); p.tl.push(`tl.fromTo("#${gauge}", {scaleY:0.4}, {scaleY:0.94, duration:2.4, ease:"sine.inOut"}, ${r3(b('near its maximum') - 0.4)});`); p.ev(b('near its maximum'));
  const spillAt = b('spilled water');
  p.scene(k2, k3, `${dateline(p, k2 + 0.05, 'SEPTEMBER – OCTOBER 2023', { x: 110, y: 90, w: 820, size: 44 })}
    <div style="position:absolute;left:110px;top:240px;width:180px;height:440px;border:6px solid ${INK};background:${CREAM};box-shadow:10px 12px 0 ${INK}"><div id="${gauge}" style="position:absolute;left:0;right:0;bottom:0;height:100%;background:${WATER};transform-origin:50% 100%"></div><div style="position:absolute;left:-6px;right:-6px;top:22px;height:6px;background:${RED}"></div></div>
    ${p.chip('near its maximum safe level', b('near its maximum'), { kind: 'chip red', x: 330, y: 250 })}
    ${p.chip('after heavy rains', b('after heavy rains'), { kind: 'chip light', x: 330, y: 342 })}
    ${place(p, 'spilling2010', spillAt - 0.1, k3 + 0.4, { x: 960, y: 90, w: 860, h: 520, rot: 1.5, caption: 'AKOSOMBO SPILLING WATER' })}
    ${p.chip('Akosombo and Kpong', b('the akosombo and kpong', 'and kpong'), { kind: 'chip light', x: 330, y: 434 })}
    ${countCard(p, b('more than thirty thousand') - 0.1, 30000, { x: 330, y: 560, w: 560, label: 'DOWNSTREAM · MORE THAN', size: 110, sub: 'people lost their homes' })}
    ${K.villages(p, 30, b('in mepe') - 0.2, { x: 990, y: 690, cols: 15, cell: 34, goneAt: b('lost their homes') - 0.1, goneDur: 1.8, seed: 13 })}
    <div style="position:absolute;left:990px;top:880px">${row(rchip(p, 'Mepe', b('in mepe'), 'chip red'), rchip(p, 'Battor', b('battor'), 'chip red'), rchip(p, 'the towns around them', b('and the towns around'), 'chip light'))}</div>`, { enter: 'wipeU' });
  fx8(p, 'sluice.wav', spillAt - 0.1, -12); fx8(p, 'water-roar.wav', spillAt + 0.2, -18, 6); fx8(p, 'river.wav', b('lost their homes') - 0.3, -20, 3);
  // 3 — the VRA, the committee, the President; the victims still waiting
  p.scene(k3, k4, `${quote(p, k3 + 0.05, 'The spill was *necessary to protect the dam.*', 'THE VRA', { x: 110, y: 90, w: 880, size: 46 })}
    ${quote(p, b('a parliamentary committee') - 0.1, '*Technically* justified.', 'A PARLIAMENTARY COMMITTEE', { x: 1040, y: 110, w: 760, size: 50 })}
    ${place(p, 'floodgate', k3 + 0.3, k4 + 0.4, { x: 1080, y: 380, w: 700, h: 380, rot: 1.5, caption: 'THE FLOODGATES AT AKOSOMBO' })}
    ${quote(p, b('and in july') - 0.1, 'Compensation is *being finalised.*', 'THE PRESIDENT · JULY THIS YEAR', { x: 110, y: 480, w: 880, size: 46 })}
    ${p.stamp('STILL WAITING', b('still waiting'), { x: 1100, y: 850, rot: -6, size: 80 })}`, { enter: 'push' });
  fx(p, S5('thump.wav'), b('still waiting') + 0.1, -8);
  // 4 — Thursday 23 April, about two in the afternoon: fire at the GRIDCo substation
  const fireAt = b('fire tore through');
  p.scene(k4, k5, `${pop(p, K.calPage(330, 'THURSDAY', '23', 'APRIL · THIS YEAR', { red: true }), k4 + 0.1, { x: 110, y: 120, rot: -3, snd: S5('thump.wav'), db: -10, preset: 'heavy' })}
    ${pop(p, `<svg viewBox="0 0 200 200" width="200" style="display:block"><circle cx="100" cy="100" r="92" fill="${CREAM}" stroke="${INK}" stroke-width="8"/>${Array.from({ length: 12 }, (_, i) => `<path d="M${r3(100 + 76 * Math.sin(i * Math.PI / 6))} ${r3(100 - 76 * Math.cos(i * Math.PI / 6))} L ${r3(100 + 86 * Math.sin(i * Math.PI / 6))} ${r3(100 - 86 * Math.cos(i * Math.PI / 6))}" stroke="${INK}" stroke-width="5"/>`).join('')}<path d="M100 100 L 100 40" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><path d="M100 100 L 150 128" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><circle cx="100" cy="100" r="8" fill="${RED}"/></svg>`, b('about two in'), { x: 520, y: 160, rot: 4, snd: '/home/user/gcp/ed5/media/sfx/key.wav', db: -12 })}
    <div style="position:absolute;left:1100px;top:200px">${K.pylon(300)}</div>
    ${K.flames(p, fireAt, k5 + 0.5, { x: 1000, y: 380, w: 520 })}
    <div style="position:absolute;left:1000px;top:640px;width:520px;height:40px;background:${INK}"></div>
    ${p.chip('the GRIDCo substation at Akosombo', fireAt + 0.3, { kind: 'chip red', x: 110, y: 640 })}`, { enter: 'wipeU' });
  fx8(p, 'spark.wav', fireAt - 0.1, -10); fx8(p, 'boom-elec.wav', fireAt + 0.1, -8); fx(p, S5('fire.wav'), fireAt + 0.2, -18, k5 - fireAt);
  // 5 — the dam completely shut down; 1,000 MW off the grid; the lights out from Accra to Tamale
  const dark = b('and the lights went out');
  p.scene(k5, k6, `${quote(p, k5 + 0.05, 'The dam had been *completely shut down.*', 'THE MINISTRY OF ENERGY', { x: 110, y: 90, w: 820, size: 46 })}
    ${countCard(p, b('more than a thousand') - 0.1, 1000, { x: 110, y: 470, w: 640, label: 'OFF THE NATIONAL GRID · MORE THAN', suffix: ' MW', size: 120, color: 'var(--red)' })}
    ${K.gridOut(p, k5 + 0.2, { x: 1040, y: 40, w: 780, h: 1000, offAt: dark })}
    ${p.chip('from Accra to Tamale', dark + 0.3, { kind: 'chip red', x: 110, y: 820 })}${flicker(p, dark - 0.05, { n: 4, seed: 17, op: 0.4 })}`, { enter: 'push' });
  // 6 — "an act of God"; the cause still under investigation
  p.scene(k6, k7, `${quote(p, k6 + 0.1, 'An act *of God.*', 'THE PRESIDENT · ON HIS VISIT', { x: 160, y: 170, w: 1000, size: 90 })}
    ${place(p, 'plant', k6 + 0.3, k7 + 0.4, { x: 1260, y: 130, w: 560, h: 440, rot: 2, caption: 'AKOSOMBO GENERATING STATION' })}
    ${p.stamp('UNDER INVESTIGATION', b('the cause is still'), { x: 820, y: 700, rot: -5, size: 72 })}`, { enter: 'wipeL' });
  // 7 — look south for a mirror: Kariba, the Tonga
  p.scene(k7, k8, `${head(p, 'LOOK SOUTH · A MIRROR', k7 + 0.05, 'The *Kariba* Dam, the Zambezi.', b('when the kariba') - 0.1, { size: 64, w: 1000, y: 100 })}
    ${place(p, 'kariba', b('when the kariba') - 0.1, k8 + 0.4, { x: 1100, y: 100, w: 700, h: 470, rot: 2, caption: 'KARIBA DAM · ZAMBIA / ZIMBABWE' })}
    ${p.chip('built in the late 1950s', b('in the late'), { kind: 'chip light', x: 150, y: 400 })}
    ${p.chip('tens of thousands of the Tonga people', b('tens of thousands'), { kind: 'chip red', x: 150, y: 492 })}
    ${p.chip('moved off the river', b('moved off the river'), { kind: 'chip light', x: 150, y: 584 })}
    ${place(p, 'lake-kariba', b('generations later') - 0.3, k8 + 0.4, { x: 1270, y: 600, w: 520, h: 300, rot: -2, caption: 'LAKE KARIBA' })}
    ${card(p, H(p, 'Generations later, *no electricity* from the lake that drowned their homes.', b('generations later') - 0.1, 40), b('generations later') - 0.2, { x: 150, y: 720, w: 1050 })}`, { enter: 'push' });
  // 8 — big dams light the cities first
  p.scene(k8, k9, `${big(p, 'Big dams light *the cities first.*', k8, { y: 200, size: 80 })}
    ${card(p, H(p, 'The people beside the water are too often *the last in the queue.*', b('the people beside') - 0.1, 48), b('the people beside') - 0.2, { x: 260, y: 560, w: 1400 })}`, { enter: 'wipeU' });
  // 9 — the item in the corner: nobody cut the forest; 3,500 km² drowned standing; 14 million m³; boat collisions
  p.scene(k9, k10, `${K.drowned(p, k9, k10 + 0.6, { seed: 9 })}
    ${card(p, `${mono('THE ITEM IN THE CORNER OF PAGE ONE')}${H(p, 'Nobody cut *the forest first.*', b('nobody cut') - 0.1, 58)}`, k9 + 0.05, { x: 110, y: 60, w: 900 })}
    ${place(p, 'ghosttree', b('drowned standing') - 0.6, k10 + 0.4, { x: 1220, y: 50, w: 560, h: 340, rot: 2, caption: 'DROWNED TREES · VOLTA LAKE' })}
    ${countCard(p, b('about three and a half') - 0.1, 3500, { x: 110, y: 330, w: 560, label: 'FOREST DROWNED STANDING', suffix: ' km²', size: 96 })}
    ${countCard(p, b('an estimated fourteen') - 0.1, 14, { x: 700, y: 330, w: 480, label: 'MILLION CUBIC METRES', suffix: 'm m³', size: 96, sub: 'of hardwood' })}
    ${p.chip('hundreds killed in boat collisions', b('trunks that have killed'), { kind: 'chip red', x: 110, y: 640 })}`, { enter: 'wipeU', drift: 0.01 });
  fx8(p, 'sonar.wav', k9 + 0.2, -18); fx8(p, 'bubbles.wav', b('drowned standing'), -18, 3); fx(p, S5('hit.wav'), b('trunks that have killed') + 0.2, -16);
  // 10 — divers from Kete Krachi Timber Recovery cut the trees underwater; 2019: an offer for Notre-Dame's roof
  const nd = b('in 2019');
  p.scene(k10, s.dur, `${K.drowned(p, k10, s.dur + 0.5, { seed: 10, n: 10, diverAt: k10 + 0.2, floatAt: b('and float them') - 0.1 })}
    ${card(p, `${mono('TODAY · UNDERWATER')}${H(p, 'Kete Krachi *Timber Recovery*', b('kete krachi') - 0.1, 54)}`, k10 + 0.05, { x: 110, y: 60, w: 860 })}
    ${place(p, 'notredame-fire', nd - 0.1, s.dur + 0.4, { x: 1180, y: 60, w: 620, h: 400, rot: 2, caption: 'NOTRE-DAME, PARIS · 2019' })}
    ${p.chip('offered the wood to rebuild the roof', b('offered the wood'), { kind: 'chip gold', x: 1180, y: 560 })}
    ${card(p, H(p, 'Ghana’s greatest forest is *at the bottom of a lake.*', b('ghanas greatest') - 0.1, 54), b('ghanas greatest') - 0.2, { x: 110, y: 820, w: 1400 })}`, { enter: 'push', drift: 0.01 });
  bed(p, 'tension', k2, k7, -28); bed(p, 'reflect', k7, s.dur + 0.4, -28);
  return p;
}

// ===============================================================================================================
// THE TEAM ASIDE — the clay pot is Baaba's (hands and the pot only, never a face)
export function team() {
  const [p, c, s] = make('team');
  const b = (...q) => cs(c, ...q);
  const k2 = b('baaba the ascendant') - 0.1, k3 = b('her familys village') - 0.1, k4 = b('the pot is the only') - 0.1, k5 = b('baaba did the research') - 0.1, k6 = b('baaba says') - 0.1;
  // 1 — back at the Nest: the pot is Baaba's
  const N = livingNest(p, 0, k2, { grade: 'evening', truck: 30, seed: 87, start: { scale: 1.2, x: -60, y: 20 } });
  N.aim([520, 430], 1.5, 0.4);
  p.scene(0, k2, `<div style="position:absolute;inset:0;overflow:hidden;z-index:0">${N.html}</div>
    ${card(p, `${mono('BACK AT THE NEST')}${H(p, 'The clay pot is *Baaba’s.*', b('the clay pot') - 0.1, 70)}`, 0.05, { x: 110, y: 140, w: 760 })}
    ${pop(p, K.pot(300), b('the clay pot'), { x: 300, y: 520, rot: -3, snd: `${K.SFX8}/clay.wav`, db: -10, preset: 'heavy' })}`, { enter: 'cut', drift: 0.02 });
  nestBed(p, 0, k2 + 0.3, -25);
  // 2 — Baaba, The Ascendant: the quietest and the sharpest; her grandmother was nine when the water came
  p.scene(k2, k3, `${pop(p, `<div style="background:${INK};color:${CREAM};padding:22px 40px;box-shadow:14px 16px 0 ${RED}"><div class="mono" style="font-size:24px;letter-spacing:.3em;color:${GOLD};font-weight:700">THE ASCENDANT</div><div style="font-family:'Playfair Display',serif;font-weight:900;font-size:110px;line-height:1">Baaba</div></div>`, k2 + 0.05, { x: 150, y: 110, rot: -2, snd: SFX1 + '/paper-slap.wav', db: -12, preset: 'heavy' })}
    ${p.chip('the quietest person in this room', b('the quietest'), { kind: 'chip light', x: 150, y: 440 })}
    ${p.chip('and the sharpest', b('and the sharpest'), { kind: 'chip gold', x: 150, y: 532 })}
    ${card(p, H(p, 'Her grandmother was *a girl of nine* when the water came.', b('her grandmother was') - 0.1, 50), b('her grandmother was') - 0.2, { x: 150, y: 680, w: 1100 })}
    ${pop(p, K.calPage(300, '1964', '9', 'YEARS OLD'), b('a girl of nine') - 0.05, { x: 1400, y: 180, rot: 4, snd: S5('thump.wav'), db: -14 })}`, { enter: 'wipeU' });
  // 3 — the village under the lake; a core house the family finished, one room at a time, over thirty years
  const wl = p.id_('wl'); p.tl.push(`tl.fromTo("#${wl}", {scaleY:0}, {scaleY:1, duration:2.6, ease:"sine.inOut"}, ${r3(k3 + 0.4)});`); p.ev(k3 + 0.4);
  const ch = b('into a small core'), fin = b('one room at a time');
  p.scene(k3, k4, `<div style="position:absolute;left:110px;top:150px;width:700px;height:480px;border:5px solid ${INK};box-shadow:12px 14px 0 ${INK};background:#EFE4C8;overflow:hidden">
      <svg viewBox="0 0 700 480" width="700" style="position:absolute;left:0;top:0">${[[90, 'H'], [260, 'H'], [430, 'H']].map(([x]) => `<rect x="${x}" y="260" width="120" height="110" fill="#C9A06A" stroke="${INK}" stroke-width="5"/><path d="M${x - 10} 260 L ${x + 60} 200 L ${x + 130} 260 Z" fill="#8A6A40" stroke="${INK}" stroke-width="5"/>`).join('')}<path d="M0 370 H 700" stroke="${INK}" stroke-width="5"/></svg>
      <div id="${wl}" style="position:absolute;left:0;right:0;bottom:0;height:420px;background:rgba(94,143,168,.88);transform-origin:50% 100%;border-top:5px solid #2D5870"></div>
      <div class="mono" style="position:absolute;left:16px;top:12px;font-size:20px;font-weight:700;letter-spacing:.16em">HER FAMILY’S VILLAGE</div></div>
    ${p.chip('sits under the lake now', b('sits under the lake'), { kind: 'chip red', x: 110, y: 680 })}
    ${p.chip('one of the 52 resettlement towns', b('they were moved'), { kind: 'chip light', x: 110, y: 772 })}
    <div style="position:absolute;left:960px;top:260px">${K.coreHouse(p, ch, Math.max(0.8, (b('over thirty years') - fin) / 2.2), 4, { w: 820 })}</div>
    ${p.chip('a small core house the state promised to finish', ch + 0.2, { kind: 'chip light', x: 960, y: 140 })}
    ${p.chip('the family finished it — one room at a time', fin, { kind: 'chip gold', x: 960, y: 680 })}
    ${p.chip('over thirty years', b('over thirty years'), { kind: 'chip red', x: 960, y: 772 })}`, { enter: 'push' });
  fx8(p, 'bubbles.wav', k3 + 0.5, -20, 2.5);
  // 4 — the only thing her grandmother carried out that still survives
  const pt = p.id_('pt'); p.tl.push(`tl.fromTo("#${pt}", {scale:1}, {scale:1.06, duration:${r3(k5 - k4)}, ease:"sine.inOut"}, ${r3(k4)});`);
  p.scene(k4, k5, `<div style="position:absolute;inset:0;background:radial-gradient(ellipse 30% 44% at 72% 55%, rgba(255,236,190,0), rgba(26,22,18,.12) 100%)"></div>
    <div id="${pt}" style="position:absolute;left:1180px;top:250px;transform-origin:50% 80%">${K.pot(480)}</div>
    ${card(p, H(p, 'The only thing her grandmother carried out of the old house *that still survives.*', k4 + 0.1, 54), k4, { x: 110, y: 260, w: 960, pad: '34px 42px' })}`, { enter: 'wipeL', drift: 0.02 });
  // 5 — Baaba did the research; Kwame: "worth any price"; she set the pot down; he did not argue
  const setAt = b('set the pot down');
  p.scene(k5, k6, `${card(p, `${mono('THE RESEARCH FOR TONIGHT')}${H(p, 'She never said *why she asked to do it.*', b('without telling') - 0.1, 50)}`, k5 + 0.05, { x: 110, y: 90, w: 1000 })}
    ${pop(p, folder('Tonight’s research', 460), k5 + 0.5, { x: 1260, y: 90, rot: 3, snd: SFX1 + '/paper-slap.wav', db: -12 })}
    ${pop(p, `<div style="background:${CREAM};border:5px solid ${INK};border-radius:30px;padding:24px 34px;box-shadow:10px 12px 0 ${INK};position:relative"><div class="mono" style="font-size:20px;font-weight:700;letter-spacing:.2em;color:${RED}">KWAME · THE COMBATIVE</div><div style="font-family:'Playfair Display',serif;font-weight:900;font-size:56px;line-height:1.05">“The dam was worth any price.”</div></div>`, b('when kwame') + 0.2, { x: 110, y: 420, w: 940, rot: -1, snd: SFX1 + '/pop-3.wav' })}
    ${pop(p, K.pot(300), setAt + 0.1, { x: 1350, y: 470, rot: 0, snd: `${K.SFX8}/set-down.wav`, db: -6, preset: 'heavy', from: 0.9 })}
    ${p.chip('and went back to her desk', b('went back to her'), { kind: 'chip light', x: 1180, y: 860 })}
    ${p.stamp('HE DID NOT ARGUE', b('he did not argue'), { x: 200, y: 760, rot: -4, size: 64 })}`, { enter: 'push' });
  fx8(p, 'clay.wav', setAt + 0.3, -10);
  // 6 — she studies so hard because her family has already paid for a nation once
  p.scene(k6, s.dur, `${quote(p, k6 + 0.1, 'My family has already paid *for a nation once.*', 'BAABA · THE ASCENDANT', { x: 210, y: 140, w: 1500, size: 64 })}
    ${card(p, H(p, 'She intends to make sure the nation *pays them back in her.*', b('she intends') - 0.1, 46), b('she intends') - 0.2, { x: 210, y: 560, w: 1500 })}
    ${p.chip('more about Baaba in good time', b('i will tell you more'), { kind: 'chip gold', x: 210, y: 860 })}
    ${pop(p, K.pot(200), k6 + 0.6, { x: 1560, y: 430, rot: 4, snd: `${K.SFX8}/clay.wav`, db: -14, preset: 'heavy' })}
    ${place(p, 'lakevolta', k6 + 0.4, s.dur + 0.4, { x: 1180, y: 740, w: 520, h: 250, rot: -1.5, caption: 'LAKE VOLTA' })}`, { enter: 'wipeU' });
  bed(p, 'reflect', 0.3, s.dur + 0.4, -28);
  return p;
}

// ===============================================================================================================
// THE EDITOR'S NOTE — every dam has a spillway
export function editor() {
  const [p, c, s] = make('editor');
  const b = (...q) => cs(c, ...q);
  const k2 = b('engineers planned') - 0.1, k3 = b('they should tell') - 0.1;
  p.scene(0, k2, `${card(p, `${mono('THE EDITOR’S NOTE')}${H(p, 'Every dam we drew *had a spillway.*', b('had a spillway') - 0.6, 56)}`, 0.1, { x: 110, y: 80, w: 1100 })}
    <div style="position:absolute;left:400px;top:400px">${K.spillDrawing(p, 0.4, { w: 1100, riseAt: b('the pressure gets') - 0.4, letAt: b('can let go') - 0.05 })}</div>
    ${p.chip('in technical drawing class', b('in technical drawing'), { kind: 'chip light', x: 110, y: 290 })}
    ${p.chip('the day the pressure gets too high', b('the pressure gets'), { kind: 'chip red', x: 110, y: 920 })}
    ${p.chip('without breaking the wall', b('without breaking'), { kind: 'chip gold', x: 1250, y: 300 })}`, { enter: 'cut', drift: 0.02 });
  fx8(p, 'pencil-line.wav', 0.3, -20, 2.5);
  p.scene(k2, k3, `${big(p, 'Engineers planned for that day *from the first line.*', k2 + 0.05, { y: 220, size: 70 })}
    ${card(p, H(p, '*Nations should too.*', b('nations should') - 0.1, 90), b('nations should') - 0.2, { x: 560, y: 620, w: 800, pad: '30px 50px' })}`, { enter: 'wipeU' });
  const bell = p.id_('bl'); loop(p, `#${bell}`, { rotation: -14 }, { rotation: 14 }, 0.18, b('before they open') - 0.2, s.dur);
  p.scene(k3, s.dur, `${card(p, `${mono('BEFORE THEY OPEN THE GATES')}${H(p, 'Tell the people *downstream.*', b('tell the people') - 0.1, 76)}`, k3 + 0.05, { x: 110, y: 110, w: 1100 })}
    <div style="position:absolute;left:1400px;top:90px"><div id="${bell}" style="transform-origin:50% 0">${'<svg viewBox="0 0 160 170" width="200"><path d="M80 10 C 40 10 30 50 30 90 L 14 130 H 146 L 130 90 C 130 50 120 10 80 10 Z" fill="' + GOLD + '" stroke="' + INK + '" stroke-width="7"/><circle cx="80" cy="146" r="14" fill="' + INK + '"/></svg>'}</div></div>
    ${K.villages(p, 24, b('the people downstream') - 0.1, { x: 260, y: 600, cols: 12, cell: 70, seed: 31, col: '#C9A06A' })}
    <div style="position:absolute;left:0;right:0;top:960px;height:120px;background:${WATER};opacity:.55"></div>`, { enter: 'push' });
  fx(p, '/home/user/gcp/ed1/media/sfx/bell.wav', b('before they open') - 0.1, -14); fx8(p, 'river.wav', b('the people downstream'), -24, 3);
  return p;
}

// ===============================================================================================================
// LETTERS PAGE — two recall questions + one line; pin the best answer
export function letters() {
  const [p, c, s] = make('letters');
  const b = (...q) => cs(c, ...q);
  const k2 = b('answer both') - 0.1;
  p.scene(0, k2, `${head(p, 'LETTERS PAGE · THIS WEEK: YOUR RECALL', 0.1, 'Two questions.', b('this weeks question') - 0.1, { size: 84, w: 1000, y: 110 })}
    ${place(p, 'overview', 0.3, k2 + 0.4, { x: 1240, y: 60, w: 520, h: 260, rot: 2, caption: 'AKOSOMBO, FROM ABOVE' })}
    ${card(p, `${mono('QUESTION 1')}${H(p, 'Which company bought most of Akosombo’s power *under a 30-year contract?*', b('which company') - 0.1, 44)}`, b('which company') - 0.2, { x: 150, y: 370, w: 1500 })}
    ${card(p, `${mono('QUESTION 2')}${H(p, 'How many resettlement towns were built *for the people the lake displaced?*', b('how many resettlement') - 0.1, 44)}`, b('how many resettlement') - 0.2, { x: 150, y: 650, w: 1500 })}`, { enter: 'cut' });
  const pc = p.id_('pc'); p.grow(pc, k2 + 0.3, { rot: -1, preset: 'default', from: 0.8 }); fx(p, SFX1 + '/pop-3.wav', k2 + 0.4, -14);
  const body = '1) Which company bought most of Akosombo’s power under a 30-year contract? 2) How many resettlement towns were built for the people the lake displaced? Answer both, then one line: was the deal worth it?';
  p.scene(k2, s.dur, `${card(p, H(p, 'Answer both *in the comments.*', k2 + 0.1, 60), k2, { x: 110, y: 100, w: 1000 })}
    <div id="${pc}" style="position:absolute;left:150px;top:360px;width:1100px;background:#FFFFFF;border-radius:18px;border:3px solid #E2DCCD;box-shadow:12px 14px 0 rgba(26,22,18,.25);padding:30px 36px">
      <div style="font-family:'GCP Round',sans-serif;font-size:22px;color:#606060">📌 Pinned by Gold Coast Palava</div>
      <div style="display:flex;gap:20px;margin-top:16px"><div style="width:64px;height:64px;border-radius:50%;background:var(--red);color:#FCF5E8;display:flex;align-items:center;justify-content:center;font-family:'Playfair Display',serif;font-weight:900;font-size:34px;flex:none">G</div>
        <div><div style="font-family:'GCP Round',sans-serif;font-weight:700;font-size:24px">@GoldCoastPalava</div><div style="font-family:'GCP Round',sans-serif;font-size:28px;line-height:1.35;margin-top:8px;color:#0F0F0F">${body}</div></div></div></div>
    ${p.chip('+ one line: worth it?', b('then add one line'), { kind: 'chip gold', x: 1320, y: 250 })}
    ${st1(p, 'comments-pin', b('pin the best'), { x: 1340, y: 420, w: 400, life: 'bob', until: s.dur })}
    ${p.chip('I’ll pin the best answer', b('pin the best') + 0.2, { kind: 'chip red', x: 1300, y: 860 })}`, { enter: 'push' });
  return p;
}

// ===============================================================================================================
// THE DISPATCH — the stops pop as chips in a zigzag row joined by a red route, then COMBO2 (the banner outro).
export function dispatch() {
  const [p, c, s] = make('dispatch');
  p.css.push(BANNER_CSS);
  const b = (...q) => cs(c, ...q);
  const vEnd = (({ local0, vo_in, vo_out }) => local0 + vo_out - vo_in)(s.pieces[s.pieces.length - 1]);
  const aEnd = b('and dispatched to') - 0.1;
  const sig = p.id_('sg');
  p.tl.push(`tl.fromTo("#${sig}", {strokeDasharray:900, strokeDashoffset:900}, {strokeDashoffset:0, duration:1.3, ease:"power2.inOut"}, ${r3(b('filed and signed') + 0.3)});`); p.ev(b('filed and signed') + 0.3);
  p.sound('pen-2.mp3', b('filed and signed') + 0.3, -10);
  p.scene(0, aEnd, `<div style="position:absolute;left:1280px;top:250px">${K.lantern(200, { lit: true })}</div><div style="position:absolute;left:1520px;top:330px">${K.pot(260)}</div>
    ${card(p, `${mono('THE DISPATCH')}${H(p, 'The *eighth edition*, complete.', 0.25, 76)}`, 0.1, { x: 110, y: 110, w: 1000 })}
    <div style="position:absolute;left:110px;top:420px;display:flex;gap:16px">${p.chip('CHECKED', b('checked'), { kind: 'chip light' })}${p.chip('STAMPED', b('stamped'), { kind: 'chip light' })}${p.chip('≈ 50 MB', b('priced at'), { kind: 'chip gold' })}</div>
    ${card(p, `<div class="mono" style="font-size:40px;font-weight:700;line-height:1.5">${p.typed('THE NEST · 266 SANDPIPER LOOP', b('at the nest', 'filed and signed') + 0.6, { cps: 24 })}<br>${p.typed('ONIPA ENCLAVE', b('onipa enclave', 'enclave') - 0.6, { cps: 20, sfx: false })}</div>
      <svg style="display:block;margin-top:10px" width="460" height="120" viewBox="0 0 460 140"><path id="${sig}" d="M10 90 C 40 20, 70 20, 80 80 S 120 120, 140 60 S 180 10, 200 70 S 240 110, 270 50 C 290 20, 320 100, 350 70 S 420 40, 450 60" fill="none" stroke="#1A1612" stroke-width="5" stroke-linecap="round"/></svg>`, b('filed and signed') - 0.2, { x: 110, y: 560, w: 900 })}
    ${p.stamp('FILED', b('filed and signed') + 1.6, { x: 760, y: 820, rot: -10, size: 80 })}`, { enter: 'cut', drift: 0.02 });
  fx(p, S5('thump.wav'), b('stamped') + 0.1, -8); fx(p, S5('thump.wav'), b('filed and signed') + 1.7, -6);
  const stops = [['to accra', 'ACCRA'], ['to kumasi', 'KUMASI'], ['to bunkpurugu', 'BUNKPURUGU'], ['to half assini', 'HALF ASSINI'], ['and to the world', 'THE WORLD']];
  const rt = stops.map(([q, t], i) => p.chip(t, b(q), { kind: i === 4 ? 'chip gold' : 'chip', x: 150 + i * 340, y: 560 + (i % 2) * 120 })).join('');
  stops.forEach(([q]) => fx(p, SFX1 + '/pop-2.wav', b(q), -16));
  const path_ = p.id_('rt');
  p.tl.push(`tl.fromTo("#${path_}", {strokeDashoffset:1800}, {strokeDashoffset:0, duration:${r3(b('and to the world') - b('to accra') + 0.5)}, ease:"none"}, ${r3(b('to accra'))});`);
  p.scene(aEnd, vEnd + 0.6, `<div class="hl" style="left:150px;top:200px;width:1600px">${p.kicker('…AND DISPATCHED TO', aEnd + 0.1)}<h1 style="font-size:110px">${p.words(p.id_('dp'), 'Chale, *I go see you.*', b('chale i go'), { stagger: 0.08 })}</h1></div>
    <svg style="position:absolute;left:0;top:0" width="1920" height="1080"><defs><mask id="${path_}-m" maskUnits="userSpaceOnUse" x="0" y="0" width="1920" height="1080"><path id="${path_}" d="M230 600 L570 720 L910 600 L1250 720 L1590 600" fill="none" stroke="#fff" stroke-width="14" pathLength="1800" stroke-dasharray="1800" style="stroke-dashoffset:1800"/></mask></defs><path d="M230 600 L570 720 L910 600 L1250 720 L1590 600" fill="none" stroke="#A4241B" stroke-width="5" stroke-dasharray="14 10" mask="url(#${path_}-m)"/></svg>${rt}
    ${st1(p, 'folded-paper', aEnd + 0.3, { x: 1560, y: 760, w: 220, rot: 6, life: 'bob', until: vEnd + 0.6, sfx: S5('bundle.wav'), db: -10 })}
    ${p.chip('for the next one', b('for the next one'), { kind: 'chip red', x: 150, y: 900 })}`);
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
