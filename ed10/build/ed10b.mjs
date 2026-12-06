// Gold Coast Palava — Edition 10 "The Gold in the River": Lead Story (from the ounces to the rivers), The Wire (Obuasi,
// Christmas Eve 1897; the Portland at Seattle, the same year), The Palava Desk (two rounds, no verdict), Then v Now
// (the Birim; California, 1884; the goldweight), Team Aside (the whole Nest: hands only, never faces), Editor's Note
// (the alarm nobody answers), Letters (the last question), Dispatch (+ the Nest team gallery, then COMBO2).
import fs from 'node:fs';
import { SP } from '/home/user/gcp/build/lib.mjs';
import { banner, BANNER_CSS } from '/home/user/gcp/build/banner.mjs';
import { head, counter, card, mono, H, fx, cs, SFX1, r3, st1, nameCard, timeline, nestBed } from '/home/user/gcp/ed5/build/ed5.mjs';
import { livingNest } from '/home/user/gcp/ed2/build/nestlive.mjs';
import { fx6, loop } from '/home/user/gcp/ed6/build/kit6.mjs';
import { make, suspense, breakShot, bleed, img, PLACEF, P } from './ed10.mjs';
import { face, place, flag } from './real10.mjs';
import * as K from './kit10.mjs';
const { pop, fx10, fx9, INK, RED, GOLD, CREAM, GREEN, MUD, S1, S5, S6, S8, flagChip, tag, calCard } = K;

const big = (p, html, at, { y = 330, w = 1400, size = 72, x } = {}) => card(p, H(p, html, at + 0.1, size), at, { x: x ?? (1920 - w) / 2, y, w, pad: '36px 46px' });
const dateline = (p, at, text, { x = 150, y = 100, w = 1300, size = 48 } = {}) => card(p, `<div class="elite" style="font-size:${size}px;line-height:1.2">${p.typed(text, at + 0.1, { cps: 24, cls: 'elite' })}</div>`, at, { x, y, w });
const countCard = (p, at, to, { x, y, w = 620, label = '', sub = '', prefix = '', suffix = '', size = 150, color = 'var(--ink)' }) => card(p, `${mono(label)}<div style="font-family:'Playfair Display',serif;font-weight:900;font-size:${size}px;line-height:1.05;color:${color};padding-bottom:6px;white-space:nowrap">${counter(p, at + 0.2, to, { size, prefix, suffix, color })}</div>${sub ? `<div style="font-family:'Playfair Display',serif;font-style:italic;font-size:34px">${sub}</div>` : ''}`, at, { x, y, w });
const fchip = (p, k, t, at, { x, y, kind = 'chip light' } = {}) => `<div style="position:absolute;left:${x}px;top:${y}px;display:flex;align-items:center;gap:14px">${pop(p, flagChip(p, k, 76), at, { x: 0, y: 0, snd: S6('flag-flap.wav'), db: -16 }).replace('position:absolute;', 'position:relative;')}${p.chip(t, at + 0.1, { kind }).replace('style="', 'style="position:relative;')}</div>`;
const rowChips = (p, items, { x, y, gap = 16 } = {}) => `<div style="position:absolute;left:${x}px;top:${y}px;display:flex;gap:${gap}px;flex-wrap:nowrap">${items.map(([t, at, kind = 'chip light']) => p.chip(t, at, { kind }).replace('style="', 'style="position:relative;')).join('')}</div>`;
const PANC = 'chip light pan';
const panel = (p, at, { x, y, w, h, title, col = INK }) => { const id = p.id_('pa'); p.grow(id, at, { from: 0.85, preset: 'default', dy: 40 }); fx(p, SFX1 + '/paper-slap.wav', at + 0.1, -18);
  return `<div id="${id}" style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;background:${CREAM};border:5px solid ${INK};box-shadow:12px 14px 0 ${INK}"><div class="mono" style="background:${col};color:${CREAM};font-size:26px;font-weight:700;letter-spacing:.2em;padding:10px 0;text-align:center">${title}</div></div>`; };

// ===============================================================================================================
// LEAD STORY — from the ounces to the rivers
export function lead() {
  const [p, c, s] = make('lead');
  const b = (...q) => cs(c, ...q);
  const [B1, B2] = s.breaks;
  const k2 = b('britain ordered asante') - 0.1, k3 = b('asante was annexed') - 0.1, k4 = B1.t1, k5 = b('and for most') - 0.1, k6 = b('today ghana is') - 0.1,
    k7 = b('the small miners never') - 0.1, k8 = b('in 1989 the') - 0.1, k9 = b('instead over the') - 0.1, k10 = b('and the unlicensed') - 0.1, k11 = B2.t1, k12 = b('and yet in') - 0.1;
  // 1 — the Fomena paper opens under the lamp; 1874; Wolseley's march on Kumasi
  const fo = p.id_('fo'); p.tl.push(`tl.fromTo("#${fo}", {scaleY:0.08}, {scaleY:1, duration:${SP.heavy}, ease:"sp-heavy"}, 0.3);`); p.ev(0.3); fx(p, S5('crinkle.wav'), 0.3, -12);
  p.scene(0, k2, `<div style="position:absolute;left:90px;top:130px;transform-origin:50% 50%" id="${fo}">${K.fomena(640)}</div>
    ${p.chip('you met this paper in our first edition', 0.2, { kind: 'chip gold', x: 110, y: 760 })}
    ${pop(p, calCard('FOMENA', '1874', 'THE TREATY', { w: 300 }), b('in 1874') - 0.1, { x: 820, y: 560, rot: -3, snd: S5('thump.wav'), db: -12 })}
    ${face(p, 'wolseley', b('after wolseleys') - 0.1, { x: 1170, y: 110, w: 300, h: 340, name: 'Sir Garnet Wolseley', role: 'BRITISH COMMANDER · 1874', flag: 'uk', rot: 2.5, bw: true })}
    ${place(p, 'coomassie-burning', b('march on kumasi') - 0.1, k2 + 0.4, { x: 1150, y: 600, w: 640, h: 330, rot: -1.5, bw: true, caption: 'KUMASI · 1874 · ENGRAVING' })}`, { enter: 'cut', drift: 0.02 });
  fx(p, S5('volley.wav'), b('march on kumasi') + 0.3, -24);
  // 2 — fifty thousand ounces; a debt never paid; the excuse against Prempeh, 1896
  p.scene(k2, k3, `${countCard(p, k2 + 0.1, 50000, { x: 90, y: 110, w: 820, label: 'BRITAIN ORDERED ASANTE TO PAY', suffix: ' oz', size: 140, sub: 'of gold' })}
    ${p.chip('a debt never fully paid', b('a debt that'), { kind: 'chip red', x: 110, y: 470 })}
    ${p.chip('…later Britain’s excuse', b('later used as'), { kind: 'chip light', x: 110, y: 562 })}
    ${place(p, 'people/prempeh-submission', b('move against the') - 0.1, k3 + 0.4, { x: 980, y: 100, w: 820, h: 440, rot: 1.5, bw: true, caption: 'KUMASI · JANUARY 1896' })}
    ${p.chip('the Asantehene Prempeh', b('the asantehene prempeh'), { kind: 'chip gold', x: 110, y: 654 })}
    ${pop(p, calCard('ASANTEHENE PREMPEH', '1896', 'MOVED AGAINST', { w: 360 }), b('in 1896') - 0.1, { x: 650, y: 690, rot: -2, snd: S5('thump.wav'), db: -12 })}
    ${place(p, 'people/prempeh-exile', b('in 1896') + 0.4, k3 + 0.4, { x: 1060, y: 640, w: 620, h: 300, rot: -2, bw: true, caption: 'PREMPEH I IN EXILE · SEYCHELLES' })}`, { enter: 'wipeL', drift: 0.015 });
  fx10(p, 'scale.wav', k2 + 0.4, -18);
  // 3 — annexed; the gold underneath it
  p.scene(k3, B1.t0, `${place(p, 'asante-map', k3 + 0.1, B1.t0 + 0.4, { x: 1080, y: 110, w: 620, h: 650, rot: 2, pos: '50% 40%', zoom: 1.15, pan: 0, caption: 'THE GOLD COAST AND ASHANTI · 1896' })}
    ${p.stamp('ANNEXED', b('asante was annexed') + 0.7, { x: 1120, y: 140, rot: -6, size: 52 })}
    ${card(p, `${mono('ASANTE · AFTER 1896')}${H(p, 'With the kingdom out of the way, *the gold underneath it*', b('with the kingdom') - 0.05, 58)}`, k3 + 0.05, { x: 110, y: 160, w: 860 })}
    ${p.chip('…was open for business', b('open for business') - 0.2, { kind: 'chip red', x: 150, y: 640 })}`, { enter: 'push', drift: 0.02 });
  breakShot(p, B1, bleed(p, 'kumasi-1900', { bw: true, pos: '50% 50%', dim: 0.18 }), { enter: 'wipeU', to: 1.12, x: -30 });
  // 4 — 1897: Ashanti Goldfields floated in London; Obuasi on the map (56 km south of Kumasi)
  const GH = K.africaMap(p, { x: 1150, y: 90, w: 660, h: 760, bbox: [-3.4, 4.6, 1.3, 9.5], hi: [['Ghana', '#F2D27A']],
    pins: [{ ll: [-1.62, 6.69], label: 'KUMASI', at: b('a concession at') - 0.4, color: INK }, { ll: [-1.67, 6.20], label: 'OBUASI', at: b('a concession at') + 0.1, color: GOLD, left: true, dy: 12 }] });
  p.scene(k4, k5, `${GH.html}
    ${pop(p, K.share(700), b('in 1897 a') + 0.3, { x: 90, y: 110, rot: -2, snd: S5('crinkle.wav'), db: -12, preset: 'heavy' })}
    ${fchip(p, 'uk', 'floated on the London Stock Exchange', b('floated on the'), { x: 110, y: 560, kind: 'chip red' })}
    ${p.chip('a concession at Obuasi · 56 km south of Kumasi', b('a concession at') + 0.3, { kind: 'chip gold', x: 110, y: 680 })}`, { enter: 'wipeL', drift: 0.015 });
  fx10(p, 'ledger.wav', b('floated on the') + 0.2, -14);
  // 5 — for most of the next century: out by rail and ship, raw, the way our cocoa did (Edition 2)
  const route = [['OBUASI', b('and for most') + 0.3], ['RAIL', b('by rail') - 0.05], ['SHIP', b('and ship')], ['RAW', b('raw the way', 'raw') ]];
  p.scene(k5, k6, `${card(p, H(p, 'For most of the next century, *the gold went out*', k5 + 0.1, 60), k5, { x: 110, y: 100, w: 1100 })}
    ${route.map(([t, at], i) => pop(p, K.tag(t, { bg: i === 3 ? RED : CREAM, col: i === 3 ? CREAM : INK, size: 40 }), at, { x: 110 + i * 330, y: 420, rot: [-2, 1.5, -1, 2][i], snd: SFX1 + '/pop-2.wav', db: -16 })).join('')}
    ${route.slice(0, 3).map(([, at], i) => pop(p, `<svg width="70" height="40" viewBox="0 0 70 40"><path d="M4 20 H52 M40 6 L60 20 L40 34" stroke="${RED}" stroke-width="7" fill="none" stroke-linecap="round"/></svg>`, at + 0.25, { x: 345 + i * 330, y: 430, snd: null })).join('')}
    ${pop(p, `<div style="width:480px;background:${CREAM};border:5px solid ${INK};box-shadow:12px 14px 0 ${INK};padding:12px"><div style="position:relative;height:245px;overflow:hidden;border:3px solid ${INK}">${img(p, '/home/user/gcp/thumbnails/editions/GCP_thumb_03_Edition-2.jpg')}</div><div class="mono" style="color:${RED};font-size:18px;letter-spacing:.2em;font-weight:700;margin-top:10px">AS YOU SAW IN EDITION 2</div></div>`, b('the way our') - 0.1, { x: 1300, y: 560, rot: 2, snd: S5('kachunk.wav'), db: -14 })}
    ${p.chip('the way our cocoa did', b('the way our'), { kind: 'chip gold', x: 150, y: 640 })}`, { enter: 'push' });
  fx10(p, 'train.wav', b('by rail') - 0.3, -20, 3.5); fx10(p, 'steamer.wav', b('and ship') + 0.1, -18);
  // 6 — today: among Africa's largest producers; more and more from small miners
  const AF = K.africaMap(p, { x: 1240, y: 90, w: 580, h: 640, hi: [['Ghana', GOLD]], pins: [{ ll: [-1.0, 7.9], label: 'GHANA', at: b('today ghana is') + 0.4, color: RED, left: true }] });
  p.scene(k6, k7, `${AF.html}
    ${card(p, `${mono('TODAY')}${H(p, 'Among the largest *gold producers in Africa*', k6 + 0.2, 56)}`, k6 + 0.05, { x: 110, y: 100, w: 1020 })}
    ${p.chip('more and more of the gold…', b('more and more'), { kind: 'chip gold', x: 560, y: 420 })}
    ${p.chip('the thing be say…', b('the thing be'), { kind: 'chip red', x: 150, y: 420 })}
    ${pop(p, K.tag('THE BIG COMPANIES’ SHAFTS', { size: 30 }), b('the big companies') , { x: 150, y: 540, rot: -1.5, snd: S5('thump.wav'), db: -16 })}
    ${place(p, 'galamsey-gh', b('from small miners') - 0.1, k7 + 0.4, { x: 150, y: 640, w: 700, h: 300, rot: 1.5, caption: 'SMALL MINERS · GHANA' })}
    ${p.chip('licensed and unlicensed', b('licensed and unlicensed'), { kind: 'chip gold', x: 900, y: 860 })}`, { enter: 'wipeU' });
  fx10(p, 'engine.wav', b('from small miners'), -26, 4);
  // 7 — the small miners never went away: our ancestors panned these rivers
  p.scene(k7, k8, `${big(p, 'The small miners *never went away.*', k7 + 0.05, { y: 110, w: 1300, size: 72 })}
    ${pop(p, K.pan(460), b('our ancestors were') - 0.1, { x: 260, y: 480, rot: -4, snd: S8('splash.wav'), db: -14 })}
    ${place(p, 'pra', b('panning these rivers') - 0.1, k8 + 0.4, { x: 1000, y: 430, w: 700, h: 420, rot: 2, caption: 'THE RIVERS THEY PANNED' })}
    ${p.chip('long before any company arrived', b('long before any'), { kind: 'chip gold', x: 220, y: 820 })}`, { enter: 'push' });
  fx10(p, 'stream.wav', b('our ancestors were'), -24, 4);
  // 8 — 1989: three PNDC laws; a hidden trade into the light
  const l1 = b('one made smallscale', 'one made'), l2 = b('one allowed licensed', 'one allowed'), l3 = b('and one gave');
  p.scene(k8, k9, `${card(p, `${mono('1989 · THE PNDC GOVERNMENT')}${H(p, 'Three laws, *passed together*', k8 + 0.2, 60)}`, k8 + 0.05, { x: 110, y: 90, w: 900 })}
    ${p.chip('passed together', b('passed three laws', 'three laws'), { kind: 'chip red', x: 1100, y: 150 })}
    ${p.chip('for Ghanaians with a licence', b('for ghanaians with'), { kind: 'chip light', x: 110, y: 790 })}
    ${p.chip('the job of buying their gold', b('the job of'), { kind: 'chip light', x: 1290, y: 790 })}
    ${pop(p, K.lawDoc(500, 'A licence', 'Small-scale gold mining legal for Ghanaians with a licence'), l1, { x: 110, y: 380, rot: -2, snd: S5('crinkle.wav'), db: -14 })}
    ${pop(p, K.lawDoc(500, 'Mercury', 'Licensed miners may buy it from licensed dealers'), l2, { x: 700, y: 400, rot: 1.5, snd: S5('crinkle.wav'), db: -14 })}
    ${pop(p, K.lawDoc(500, 'A state buyer', 'The Precious Minerals Marketing Corporation buys their gold'), l3, { x: 1290, y: 380, rot: -1, snd: S5('crinkle.wav'), db: -14 })}
    ${p.chip('the idea: bring a hidden trade into the light', b('the idea was'), { kind: 'chip gold', x: 560, y: 900 })}`, { enter: 'wipeL' });
  fx(p, S5('bulb.wav'), b('into the light') - 0.2, -14);
  // 9 — the trade outran the licences: shovel → excavator, pan → floating dredge
  const sv = b('the shovel became'), pn = b('the pan became');
  p.scene(k9, k10, `${card(p, `${mono('OVER THE NEXT THIRTY YEARS')}${H(p, 'The trade *outran the licences*', b('the trade outran') - 0.05, 60)}`, k9 + 0.05, { x: 110, y: 90, w: 900 })}
    ${pop(p, K.shovel(150), sv, { x: 160, y: 430, rot: -8, snd: `${K.SFX10}/shovel.wav`, db: -12, out: sv + 1.0 })}
    ${pop(p, K.excavator(560), sv + 1.0, { x: 90, y: 470, rot: 0, snd: S5('thump.wav'), db: -10, preset: 'heavy' })}
    ${p.chip('the shovel became the excavator', sv + 0.2, { kind: 'chip light', x: 120, y: 900 })}
    ${pop(p, K.pan(260), pn, { x: 1200, y: 560, rot: 4, snd: S8('splash.wav'), db: -14, out: pn + 1.0 })}
    ${pop(p, K.dredge(640), pn + 1.0, { x: 1110, y: 420, rot: 0, snd: S8('generator.wav'), db: -14, preset: 'heavy' })}
    ${p.chip('the pan became the floating dredge', pn + 0.2, { kind: 'chip light', x: 1110, y: 900 })}`, { enter: 'push' });
  fx10(p, 'engine.wav', sv + 1.0, -22, Math.max(2, k10 - sv - 0.6));
  // 10 — galamsey
  p.scene(k10, B2.t0, `${place(p, 'galamsey-getto', k10 + 0.2, B2.t0 + 0.4, { x: 1220, y: 110, w: 560, h: 720, rot: 2, pos: '50% 50%', caption: 'A GALAMSEY PIT' })}
    ${card(p, `${mono('THE UNLICENSED MINER GOT A NAME')}${H(p, 'a name the whole country *now knows*', b('a name the') - 0.05, 52)}`, k10 + 0.05, { x: 110, y: 100, w: 1000 })}
    <div style="position:absolute;left:110px;top:420px">${pop(p, `<div style="font-family:'Playfair Display',serif;font-weight:900;font-size:200px;line-height:1;color:${RED}">galamsey</div>`, b('galamsey') - 0.15, { x: 0, y: 0, snd: S1('boom.wav'), db: -10, preset: 'heavy' }).replace('position:absolute;left:0px;top:0px;', 'position:relative;display:inline-block;')}</div>
    ${p.chip('from ‘gather them and sell’ (popular etymology)', b('galamsey') + 0.6, { kind: 'chip light', x: 120, y: 700 })}`, { enter: 'wipeL', drift: 0.02 });
  breakShot(p, B2, `${bleed(p, 'galamsey-gh', { bw: true, pos: '50% 60%', dim: 0.35 })}<div style="position:absolute;left:0;right:0;top:380px;text-align:center;font-family:'Playfair Display',serif;font-weight:900;font-size:230px;line-height:1;color:#E8D9B8;text-shadow:0 10px 30px rgba(0,0,0,.6)">galamsey</div>`, { enter: 'wipeU', to: 1.14, x: 40 });
  // 11 — 2017 ban, task forces, 2025 GoldBod
  p.scene(k11, k12, `${card(p, H(p, 'Ban. Task forces. *A new buyer.*', k11 + 0.1, 66), k11, { x: 110, y: 110, w: 1100 })}
    ${pop(p, calCard('THE BAN', '2017', 'SMALL-SCALE MINING', { w: 360 }), b('a ban in') , { x: 150, y: 400, rot: -2, snd: S5('thump.wav'), db: -12 })}
    ${pop(p, calCard('THE ARMY', 'TASK', 'FORCES', { w: 360, red: false }), b('military task forces', 'task forces') - 0.1, { x: 780, y: 430, rot: 1.5, snd: S5('thump.wav'), db: -12 })}
    ${pop(p, calCard('GHANA GOLD BOARD', '2025', 'GOLDBOD', { w: 360 }), b('in 2025') , { x: 1410, y: 400, rot: -1, snd: S5('thump.wav'), db: -12 })}
    ${p.chip('to buy and export the small miners’ gold', b('to buy and'), { kind: 'chip gold', x: 900, y: 860 })}`, { enter: 'push' });
  fx(p, S5('boots-wet.wav'), b('military task forces', 'task forces'), -18);
  // 12 — and yet in 2026: about sixty per cent of water bodies polluted
  const gid = p.id_('gn'), g0 = b('at about sixty', 'about sixty');
  p.tl.push(`tl.fromTo("#${gid}", {rotation:-90}, {rotation:${r3(-90 + 180 * 0.6)}, duration:${SP.heavy}, ease:"sp-heavy"}, ${r3(g0)});`); p.ev(g0);
  p.scene(k12, s.dur, `${place(p, 'bridge-river', k12 + 0.1, s.dur + 0.4, { x: 90, y: 100, w: 1000, h: 560, rot: -1, caption: 'A RIVER IN GHANA · 2026' })}
    ${pop(p, K.gauge(560, { id: gid }), b('put the share') - 0.2, { x: 1200, y: 110, rot: 1.5, snd: S5('thump.wav'), db: -12 })}
    ${pop(p, `<div style="font-family:'Playfair Display',serif;font-weight:900;font-size:150px;line-height:1;color:${RED}">~60%</div>`, g0 + 0.3, { x: 1330, y: 500, snd: S5('hit.wav'), db: -12, preset: 'heavy' })}
    ${card(p, `<div class="mono" style="font-size:20px;letter-spacing:.12em;line-height:1.4">CSIR WATER RESEARCH INSTITUTE · 2026<br>(AS REPORTED)</div>`, b('scientists at the') , { x: 1200, y: 690, w: 600, pad: '16px 22px' })}
    ${p.chip('illegal mining, a major cause', b('a major cause'), { kind: 'chip red', x: 150, y: 820 })}`, { enter: 'wipeL' });
  fx10(p, 'mudflow.wav', k12 + 0.2, -24, 5);
  return p;
}

// ===============================================================================================================
// THE WIRE — Friday, 24 December 1897, Obuasi; the world that year: the Portland at Seattle; two gold rushes
const hills = (p, at) => pop(p, `<svg width="1920" height="420" viewBox="0 0 1920 420" style="display:block"><path d="M0 420 V200 Q160 90 340 170 T700 140 T1080 170 T1460 120 T1920 180 V420 Z" fill="#5E7A4A" stroke="${INK}" stroke-width="6"/><path d="M0 420 V290 Q220 210 460 270 T940 250 T1420 280 T1920 250 V420 Z" fill="#3E5A34" stroke="${INK}" stroke-width="6"/>${Array.from({ length: 26 }, (_, i) => `<circle cx="${40 + i * 74}" cy="${270 + (i * 37) % 50}" r="${26 + (i * 13) % 18}" fill="#2E4A28" stroke="${INK}" stroke-width="4"/>`).join('')}<rect width="1920" height="420" fill="#E9D3A0" opacity=".28"/></svg>`, at, { x: 0, y: 660, snd: null, preset: 'heavy', z: 1 });
export function wire() {
  const [p, c, s] = make('wire');
  const b = (...q) => cs(c, ...q);
  const k2 = b('here is the') - 0.1, k3 = b('it was first') - 0.1, k4 = b('before selling their') - 0.1, k5 = b('ghanaian hands opened') - 0.1, k6 = b('the world that') - 0.1, k7 = b('within months tens') - 0.1, k8 = b('the same year') - 0.1;
  // 1 — the dateline; harmattan; forested hills
  p.scene(0, k2, `${dateline(p, 0.1, 'FRIDAY, 24 DECEMBER 1897 · CHRISTMAS EVE · OBUASI', { y: 100, w: 1500, size: 46 })}
    ${hills(p, 0.3)}
    ${p.chip('the dust and cold dawns of the harmattan', b('in the dust'), { kind: 'chip light', x: 150, y: 300 })}
    ${pop(p, K.share(520), b('the men of') - 0.1, { x: 1260, y: 260, rot: 3, snd: S5('crinkle.wav'), db: -14 })}
    ${p.chip('the new Ashanti Goldfields Corporation', b('the new ashanti'), { kind: 'chip gold', x: 150, y: 392 })}
    ${p.chip('operations set up at Obuasi', b('set up their'), { kind: 'chip light', x: 150, y: 576 })}
    ${p.chip('hills where gold had been dug for centuries', b('where gold had'), { kind: 'chip red', x: 150, y: 484 })}`, { enter: 'cut', drift: 0.02 });
  fx6(p, 'wind.wav', 0.2, -20, Math.min(9, k2)); fx(p, S5('register.wav'), b('set up their'), -22);
  // 2 — the footnotes: not first opened by an Englishman
  p.scene(k2, k3, `${card(p, `${mono('IN THE FOOTNOTES')}${H(p, 'The concession was not first opened *by an Englishman.*', b('the concession was') - 0.1, 66)}`, b('the concession was') - 0.3, { x: 110, y: 150, w: 1300 })}
    ${pop(p, `<div class="elite" style="width:900px;font-size:30px;line-height:1.4;border-top:3px solid ${INK};padding-top:14px">¹ The part the company histories tend to leave down here.</div>`, k2 + 0.2, { x: 110, y: 720, snd: S5('pencil.wav'), db: -16 })}
    ${p.chip('left in the footnotes', b('the company histories'), { kind: 'chip red', x: 110, y: 860 })}`, { enter: 'wipeU' });
  // 3 — Joseph Ellis and Joseph Biney, of Cape Coast (no verified photographs: name cards)
  p.scene(k3, k4, `${card(p, H(p, 'Two merchants *from Cape Coast*', k3 + 0.1, 64), k3, { x: 110, y: 90, w: 960 })}
    ${face(p, 'ellis', b('joseph ellis'), { x: 150, y: 340, w: 560, name: 'Joseph Ellis', role: 'MERCHANT · CAPE COAST', flag: 'goldcoast', rot: -2 })}
    ${face(p, 'biney', b('and joseph biney', 'joseph biney'), { x: 800, y: 380, w: 560, name: 'Joseph Biney', role: 'MERCHANT · CAPE COAST', flag: 'goldcoast', rot: 2 })}
    ${p.chip('they mined Obuasi for several years', b('who mined obuasi'), { kind: 'chip gold', x: 1180, y: 860 })}`, { enter: 'push' });
  fx10(p, 'shovel.wav', b('who mined obuasi') + 0.2, -16); fx10(p, 'shovel.wav', b('who mined obuasi') + 0.9, -18);
  // 4 — sold to Smith and Cade; agreements with chiefs; floated in London that June; approved
  p.scene(k4, k5, `${face(p, 'cade', b('smith and cade'), { x: 110, y: 110, w: 520, name: 'Edwin Cade', role: 'SMITH AND CADE · LONDON', flag: 'uk', rot: -2 })}
    ${p.chip('sold their rights to a London firm', b('before selling their') + 0.1, { kind: 'chip light', x: 110, y: 520 })}
    ${p.chip('agreements with local chiefs', b('signed agreements with'), { kind: 'chip gold', x: 110, y: 612 })}
    ${pop(p, K.share(700), b('floated the corporation') - 0.1, { x: 1000, y: 150, rot: 2, snd: S5('crinkle.wav'), db: -12, preset: 'heavy' })}
    ${p.chip('London · June 1897', b('in london that'), { kind: 'chip red', x: 1040, y: 640 })}
    ${p.stamp('APPROVED', b('won official approval') + 0.5, { x: 1430, y: 470, rot: -7, size: 48 })}
    ${p.chip('with Asante now under British rule', b('with asante now'), { kind: 'chip light', x: 110, y: 760 })}`, { enter: 'wipeL' });
  fx10(p, 'ledger.wav', b('signed agreements with'), -14);
  // 5 — Ghanaian hands opened the ground; their profits were listed in London
  p.scene(k5, k6, `${pop(p, K.hand(460, { skin: '#5A3820', cuff: '#C8962F' }), k5 + 0.2, { x: 160, y: 520, rot: -4, snd: null })}
    ${card(p, `${mono('OBUASI', { color: 'var(--ink)' })}${H(p, 'Ghanaian hands *opened the ground*', k5 + 0.15, 54)}`, k5 + 0.05, { x: 110, y: 160, w: 780 })}
    ${card(p, `${mono('LONDON', { color: 'var(--ink)' })}${H(p, 'their profits were *listed in London*', b('their profits were') - 0.05, 54)}`, b('their profits were') - 0.15, { x: 1010, y: 160, w: 780 })}
    ${pop(p, K.ledger(560, [['OBUASI CONCESSION', '1897'], ['CAPITAL', '£ 250,000'], ['LISTED', 'LONDON']]), b('their profits were') + 0.3, { x: 1120, y: 560, rot: 2, snd: `${K.SFX10}/ledger.wav`, db: -14 })}`, { enter: 'push' });
  fx10(p, 'shovel.wav', k5 + 0.3, -16);
  // 6 — the world that year: Saturday 17 July 1897, Seattle; the Portland; Klondike, Canada's Yukon; a ton of gold
  p.scene(k6, k7, `${dateline(p, k6 + 0.05, 'THE WORLD THAT YEAR · SATURDAY, 17 JULY 1897 · SEATTLE', { y: 90, w: 1640, size: 40 })}
    ${flag(p, 'usa', b('docked at seattle') - 0.1, { x: 740, y: 215, w: 120, rot: 4 })}
    ${place(p, 'portland-dock', b('a steamer called') - 0.1, k7 + 0.4, { x: 90, y: 250, w: 760, h: 500, rot: -1.5, bw: true, caption: 'THE PORTLAND · SEATTLE · 1897' })}
    ${p.chip('a steamer called the Portland', b('a steamer called'), { kind: 'chip gold', x: 110, y: 830 })}
    ${p.chip('the newspapers announced…', b('the newspapers announced'), { kind: 'chip red', x: 110, y: 930 })}
    ${fchip(p, 'canada', 'back from Klondike · Canada’s Yukon', b('back from klondike', 'canadas yukon'), { x: 920, y: 250, kind: 'chip light' })}
    ${pop(p, K.paper1897(620), b('a ton of gold') - 0.4, { x: 1050, y: 380, rot: 2.5, snd: S5('crinkle.wav'), db: -12, preset: 'heavy' })}`, { enter: 'wipeL' });
  fx10(p, 'steamer.wav', b('a steamer called') + 0.2, -16); fx9(p, 'crowd-ooh.wav', b('a ton of gold') + 0.2, -22);
  // 7 — within months: tens of thousands set out north; the creeks torn apart
  p.scene(k7, k8, `${place(p, 'chilkoot', k7 + 0.1, k8 + 0.4, { x: 90, y: 100, w: 820, h: 560, rot: -1, bw: true, caption: 'THE CHILKOOT PASS · 1898' })}
    ${place(p, 'klondike-map', b('the klondikes creeks', 'creeks') - 0.4, k8 + 0.4, { x: 1000, y: 120, w: 800, h: 520, rot: 2, caption: 'THE KLONDIKE GOLD FIELDS · 1897' })}
    ${p.chip('tens of thousands set out north', b('tens of thousands') , { kind: 'chip red', x: 110, y: 790 })}
    ${p.chip('torn apart by men who knew nothing of the land', b('torn apart by'), { kind: 'chip light', x: 700, y: 880 })}`, { enter: 'push' });
  fx10(p, 'stampede.wav', k7 + 0.4, -20); fx10(p, 'shovel.wav', b('torn apart by'), -16);
  // 8 — two gold rushes, opposite ends of the earth: a ledger and a stampede; both rivers pay
  p.scene(k8, s.dur, `${card(p, `${mono('1897 · OPPOSITE ENDS OF THE EARTH')}${H(p, 'Two gold rushes', k8 + 0.15, 66)}`, k8 + 0.05, { x: 560, y: 90, w: 800 })}
    ${pop(p, K.ledger(560, [['OBUASI', 'IN THE LEDGER'], ['LONDON', 'LISTED']]), b('in the companys', 'ledger') - 0.2, { x: 150, y: 400, rot: -2, snd: `${K.SFX10}/ledger.wav`, db: -14 })}
    ${p.chip('OBUASI · KLONDIKE', b('at opposite ends'), { kind: 'chip gold', x: 1420, y: 130 })}
    ${p.chip('one in the company’s ledger', b('one in the'), { kind: 'chip light', x: 150, y: 330 })}
    ${p.chip('one in a stampede', b('one in a stampede', 'stampede'), { kind: 'chip red', x: 1260, y: 240 })}
    ${place(p, 'nwmp-klondike', b('one in a stampede', 'stampede') - 0.3, s.dur + 0.4, { x: 1260, y: 330, w: 480, h: 460, rot: 2, bw: true, pos: '50% 30%', caption: 'KLONDIKE · 1898' })}
    ${big(p, 'Both would leave *their rivers to pay.*', b('both would leave'), { y: 840, w: 1300, size: 56 })}`, { enter: 'wipeU' });
  fx10(p, 'stampede.wav', b('one in a stampede', 'stampede'), -22, 3); fx10(p, 'mudflow.wav', b('both would leave'), -22, 4);
  return p;
}

// ===============================================================================================================
// THE PALAVA DESK — two rounds; equal panels, neutral colour; one NO VERDICT stamp in clear space
export function palava() {
  const [p, c, s] = make('palava');
  p.css.push(`.chip.pan { font-size:27px; padding:9px 20px; margin:0; white-space:nowrap; }`);
  const b = (...q) => cs(c, ...q);
  const [B1, B2] = s.breaks;
  const k2 = b('round one should') - 0.1, k3 = b('on saturday the') - 0.1, k5 = B1.t1, k6 = b('the other answer') - 0.1, k7 = b('arrest the first') - 0.1, k8 = B2.t1, k9 = b('its supporters say') - 0.1;
  // 1 — two rounds, two face-down cards
  const r1 = p.id_('r1'), r2 = p.id_('r2');
  p.scene(0, k2, `${head(p, 'THE PALAVA DESK', 0.1, 'It comes in *two rounds.*', b('two rounds') - 0.3, { size: 96, w: 1100, y: 120 })}
    ${pop(p, `<div id="${r1}" style="width:520px;height:300px;background:${INK};border:6px solid ${INK};box-shadow:14px 16px 0 ${RED};display:flex;align-items:center;justify-content:center"><div class="mono" style="color:${CREAM};font-size:48px;font-weight:700;letter-spacing:.2em">ROUND ONE</div></div>`, b('two rounds') + 0.2, { x: 260, y: 560, rot: -3, snd: S5('thump.wav'), db: -12 })}
    ${pop(p, `<div id="${r2}" style="width:520px;height:300px;background:${INK};border:6px solid ${INK};box-shadow:14px 16px 0 ${RED};display:flex;align-items:center;justify-content:center"><div class="mono" style="color:${CREAM};font-size:48px;font-weight:700;letter-spacing:.2em">ROUND TWO</div></div>`, b('two rounds') + 0.6, { x: 1100, y: 560, rot: 3, snd: S5('thump.wav'), db: -12 })}`, { enter: 'cut' });
  fx(p, S1('bell.wav'), b('two rounds') + 0.1, -14);
  // 2 — round one: a state of emergency?
  p.scene(k2, k3, `${pop(p, `<div style="width:1200px;background:${CREAM};border:6px solid ${INK};box-shadow:16px 18px 0 ${INK};padding:30px 40px;text-align:center"><div class="mono" style="font-size:30px;font-weight:700;letter-spacing:.24em;color:${RED}">ROUND ONE</div><div style="font-family:'Playfair Display',serif;font-weight:900;font-size:96px;line-height:1.05;margin-top:10px">A state of emergency?</div></div>`, k2 + 0.1, { x: 360, y: 300, snd: S1('bell.wav'), db: -14, preset: 'heavy' })}
    ${p.chip('should Ghana declare one?', b('should ghana declare'), { kind: 'chip gold', x: 760, y: 720 })}`, { enter: 'wipeU' });
  // 3 — three equal panels: THE BISHOPS · THE OPPOSITION · THE GOVERNMENT (equal photo sizes)
  const PW = 560, PY = 90, PH = 760, X = [70, 680, 1290];
  const kb = b('ghana catholic bishops'), kj = b('on the first'), kg = b('the government points');
  p.scene(k3, B1.t0, `${panel(p, k3 + 0.1, { x: X[0], y: PY, w: PW, h: PH, title: 'THE BISHOPS' })}${panel(p, k3 + 0.25, { x: X[1], y: PY, w: PW, h: PH, title: 'THE OPPOSITION' })}${panel(p, k3 + 0.4, { x: X[2], y: PY, w: PW, h: PH, title: 'THE GOVERNMENT' })}
    ${face(p, 'bishops', kb - 0.1, { x: X[0] + 40, y: PY + 90, w: PW - 80, name: 'Catholic Bishops’ Conference', role: 'JAMASI, ASHANTI REGION · SAT 14 NOV', flag: 'ghana', rot: 0 })}
    <div style="position:absolute;left:${X[0] + 30}px;top:${PY + 565}px;width:${PW - 60}px">${p.chip('called on President Mahama', b('called on president'), { kind: 'chip light pan' }).replace('style="', 'style="position:relative;')}</div>
    <div style="position:absolute;left:${X[0] + 30}px;top:${PY + 635}px;width:${PW - 60}px">${p.chip('a targeted state of emergency', b('a targeted state'), { kind: 'chip red pan' }).replace('style="', 'style="position:relative;')}</div>
    <div style="position:absolute;left:${X[0] + 30}px;top:${PY + 705}px;width:${PW - 60}px">${p.chip('measures not yet producing results', b('were not yet'), { kind: 'chip light pan' }).replace('style="', 'style="position:relative;')}</div>
    ${face(p, 'jinapor', kj + 0.4, { x: X[1] + 110, y: PY + 80, w: 340, h: 280, pos: '50% 15%', name: 'Samuel Abu Jinapor', role: 'FORMER LANDS MINISTER · 1 DEC', rot: 0 })}
    <div style="position:absolute;left:${X[1] + 30}px;top:${PY + 565}px;width:${PW - 60}px">${p.chip('asks the governing party…', b('asked why leaders'), { kind: 'chip light pan' }).replace('style="', 'style="position:relative;')}</div>
    <div style="position:absolute;left:${X[1] + 30}px;top:${PY + 705}px;width:${PW - 60}px">${p.chip('why not declare one now?', b('have not declared'), { kind: 'chip red pan' }).replace('style="', 'style="position:relative;')}</div>
    <div style="position:absolute;left:${X[1] + 30}px;top:${PY + 635}px;width:${PW - 60}px">${p.chip('…who demanded one in opposition', b('who had demanded'), { kind: 'chip gold pan' }).replace('style="', 'style="position:relative;')}</div>
    ${face(p, 'mahama', b('president mahama') - 0.1, { x: X[2] + 110, y: PY + 80, w: 340, h: 280, pos: '50% 4%', name: 'John Dramani Mahama', role: 'PRESIDENT OF GHANA', rot: 0 })}
    <div style="position:absolute;left:${X[2] + 30}px;top:${PY + 565}px;width:${PW - 60}px">${p.chip('its own plan', kg + 0.3, { kind: 'chip light pan' }).replace('style="', 'style="position:relative;')}</div>
    <div style="position:absolute;left:${X[2] + 30}px;top:${PY + 635}px;width:${PW - 60}px">${p.chip('a drone-equipped command centre', b('a droneequipped', 'droneequipped'), { kind: 'chip light pan' }).replace('style="', 'style="position:relative;')}</div>
    <div style="position:absolute;left:${X[2] + 30}px;top:${PY + 705}px;width:${PW - 60}px">${p.chip('ordinary law not suspended', b('chosen not to'), { kind: 'chip gold pan' }).replace('style="', 'style="position:relative;')}</div>
    ${p.chip('all three are on the record', b('all three are'), { kind: 'chip light', x: 160, y: 900 })}
    ${p.stamp('NO VERDICT', b('no verdict from') + 0.1, { x: 1210, y: 895, rot: -4, size: 54 })}`, { enter: 'push', drift: 0.01 });
  fx10(p, 'drone-uav.wav', kg + 0.5, -24, 3); fx(p, S5('ballot.wav'), b('all three are'), -16);
  breakShot(p, B1, bleed(p, 'bridge-river', { pos: '50% 50%', dim: 0.15 }), { enter: 'wipeU', to: 1.16 });
  // 4 — round two: who is the galamseyer? The digger
  p.scene(k5, k6, `${pop(p, `<div style="width:900px;background:${CREAM};border:6px solid ${INK};box-shadow:16px 18px 0 ${INK};padding:20px 30px"><div class="mono" style="font-size:26px;font-weight:700;letter-spacing:.24em;color:${RED}">ROUND TWO</div><div style="font-family:'Playfair Display',serif;font-weight:900;font-size:76px;line-height:1.05">Who is the galamseyer?</div></div>`, k5 + 0.1, { x: 90, y: 90, snd: S1('bell.wav'), db: -14, preset: 'heavy' })}
    ${panel(p, b('one answer the', 'one answer') - 0.1, { x: 90, y: 360, w: 860, h: 640, title: 'THE DIGGER' })}
    ${place(p, 'galamsey-getto', b('the young man') - 0.1, k6 + 0.4, { x: 1080, y: 110, w: 640, h: 820, rot: 1.5, caption: 'A PIT · NO NAMES, NO FACES' })}
    <div style="position:absolute;left:130px;top:470px;display:flex;flex-direction:column;gap:24px;align-items:flex-start">
      ${[['the young man in the pit', b('the young man'), 'chip gold'], ['left school · found no job', b('who left school'), 'chip light'], ['a week of digging > a month of anything else', b('earns more in'), 'chip light'], ['sometimes dies when the pit walls collapse', b('sometimes dies when'), 'chip red']].map(([t, at, k]) => p.chip(t, at, { kind: k }).replace('style="', 'style="position:relative;')).join('')}</div>`, { enter: 'wipeL' });
  fx10(p, 'shovel.wav', b('the young man') + 0.2, -16); fx10(p, 'collapse.wav', b('when the pit') , -12);
  // 5 — the ones who never get muddy
  p.scene(k6, k7, `${panel(p, k6 + 0.05, { x: 90, y: 90, w: 1740, h: 860, title: 'THE FINANCIER · NEVER GETS MUDDY' })}
    ${pop(p, K.excavator(460), b('run the excavators', 'excavators') - 0.1, { x: 140, y: 230, snd: S5('thump.wav'), db: -12 })}
    ${pop(p, K.dredge(500), b('buy the dredges', 'dredges') - 0.1, { x: 690, y: 210, snd: S8('generator.wav'), db: -16 })}
    ${pop(p, `<svg viewBox="0 0 160 200" width="170" style="display:block;overflow:visible"><path d="M20 40 H120 L140 60 V190 H20 Z" fill="${RED}" stroke="${INK}" stroke-width="6"/><path d="M90 10 H130 V40 H90 Z" fill="#5A5A5A" stroke="${INK}" stroke-width="5"/><text x="80" y="130" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-weight="700" font-size="26" fill="${CREAM}">FUEL</text></svg>`, b('pay for the fuel', 'the fuel') - 0.1, { x: 1300, y: 230, rot: 4, snd: S5('thump.wav'), db: -14 })}
    ${pop(p, K.dust(200), b('buy the gold') - 0.1, { x: 1560, y: 360, rot: 0, snd: S5('glint.wav'), db: -14 })}
    ${rowChips(p, [['run the excavators', b('run the excavators', 'excavators') + 0.2], ['buy the dredges', b('buy the dredges', 'dredges') + 0.2, 'chip light'], ['pay for the fuel', b('pay for the fuel', 'the fuel') + 0.2], ['buy the gold at the end', b('buy the gold') + 0.2, 'chip gold']], { x: 140, y: 640, gap: 18 })}
    ${pop(p, K.hand(380, { skin: '#6B4429', cuff: '#F4F1EA' }), k6 + 0.4, { x: 1350, y: 760, rot: -4, snd: S8('set-down.wav'), db: -18 })}
    ${p.chip('the people who never get muddy', b('the people who'), { kind: 'chip gold', x: 140, y: 880 })}
    ${p.chip('too often protected by connections — critics on all sides', b('critics on all'), { kind: 'chip red', x: 140, y: 780 })}`, { enter: 'push' });
  fx10(p, 'engine.wav', b('run the excavators', 'excavators'), -24, 4);
  // 6 — arrest the first / reach the second
  p.scene(k7, B2.t0, `${card(p, `${mono('ARREST THE FIRST', { size: 26, color: 'var(--ink)' })}${H(p, 'and another takes his place *by morning*', k7 + 0.15, 58)}`, k7 + 0.05, { x: 110, y: 200, w: 800, pad: '36px 40px' })}
    ${card(p, `${mono('REACH THE SECOND', { size: 26, color: 'var(--ink)' })}${H(p, 'and *the pits go quiet*', b('reach the second') + 0.1, 58)}`, b('reach the second'), { x: 1010, y: 200, w: 800, pad: '36px 40px' })}
    ${pop(p, K.shovel(130), k7 + 0.6, { x: 400, y: 640, rot: 30, snd: `${K.SFX10}/shovel.wav`, db: -16 })}
    ${pop(p, K.excavator(380), b('reach the second') + 0.5, { x: 1230, y: 620, rot: 0, snd: S5('thump.wav'), db: -14 })}`, { enter: 'wipeL' });
  fx(p, S5('key-lock.wav'), k7 + 0.3, -14);
  breakShot(p, B2, bleed(p, 'galamsey-gh', { bw: true, pos: '50% 60%', dim: 0.25 }), { enter: 'wipeU', to: 1.1, x: -40 });
  // 7 — the third idea: a licence, a demarcated site, a fair buyer (community mining schemes)
  p.scene(k8, k9, `${card(p, `${mono('BETWEEN THE TWO · SINCE 1989')}${H(p, 'The third idea', k8 + 0.15, 78)}`, k8 + 0.05, { x: 110, y: 90, w: 820 })}
    ${p.chip('tried by every government since 1989', b('that every government'), { kind: 'chip light', x: 1000, y: 140 })}
    ${pop(p, K.lawDoc(460, 'A licence', 'for the digger'), b('give the digger') , { x: 110, y: 400, rot: -2, snd: S5('crinkle.wav'), db: -14 })}
    ${pop(p, K.tag('A DEMARCATED SITE', { size: 34 }), b('a demarcated site'), { x: 680, y: 430, rot: 1.5, snd: S5('pin.wav'), db: -14 })}
    ${pop(p, K.tag('A BUYER WHO PAYS FAIRLY', { size: 34, bg: GOLD }), b('a buyer who'), { x: 680, y: 540, rot: -1, snd: S5('register.wav'), db: -16 })}
    ${p.chip('community mining schemes', b('community mining schemes'), { kind: 'chip gold', x: 680, y: 680 })}
    ${pop(p, K.balance(420, { left: K.dust(80), right: '' }), b('so that legal') - 0.2, { x: 1380, y: 300, snd: `${K.SFX10}/scale.wav`, db: -14 })}
    ${p.chip('so legal mining pays better than illegal', b('so that legal'), { kind: 'chip red', x: 1000, y: 860 })}`, { enter: 'push' });
  // 8 — supporters / critics; the closing question
  p.scene(k9, s.dur, `${card(p, `${mono('ITS SUPPORTERS', { size: 26, color: 'var(--ink)' })}${H(p, 'the only way to *win the young man over*', k9 + 0.15, 50)}`, k9 + 0.05, { x: 110, y: 110, w: 800, pad: '32px 40px' })}
    ${card(p, `${mono('ITS CRITICS', { size: 26, color: 'var(--ink)' })}${H(p, 'licences end up *in the financiers’ hands*', b('its critics say') + 0.1, 50)}`, b('its critics say'), { x: 1010, y: 110, w: 800, pad: '32px 40px' })}
    ${p.chip('the question every government has had to answer', b('the question every'), { kind: 'chip gold', x: 380, y: 920 })}
    ${big(p, 'Which one do our laws *actually reach?*', b('which one our') - 0.1, { y: 560, w: 1400, size: 76 })}`, { enter: 'wipeU' });
  fx(p, S1('bell.wav'), s.dur - 0.8, -20);
  return p;
}

// ===============================================================================================================
// THEN v NOW — clear rivers / brown rivers; the Birim; mercury; the documentary; California 1884; the goldweight
export function thennow() {
  const [p, c, s] = make('thennow');
  const b = (...q) => cs(c, ...q);
  const [B1, B2, B3] = s.breaks;
  const k2 = b('this month the') - 0.1, k3 = b('and at a') - 0.1, k4 = b('on the thirtieth') - 0.1, k5 = B1.t1, k6 = b('miners there blasted', 'in the gold rush') - 0.1, k7 = b('on monday the') - 0.1,
    k8 = b('the gold did') - 0.1, k9 = B2.t1, k10 = b('it is an') - 0.1, k11 = b('for a whole') - 0.1, k12 = b('the season began') - 0.1;
  // 1 — THEN / NOW
  const half = (lbl, key, at, x, bw, l1, l1at, l2, l2at) => `${pop(p, `<div style="width:840px;background:${CREAM};border:6px solid ${INK};box-shadow:14px 16px 0 ${INK};padding:14px"><div class="mono" style="font-size:34px;font-weight:700;letter-spacing:.3em;text-align:center;background:${bw ? INK : RED};color:${CREAM};padding:8px 0">${lbl}</div><div style="position:relative;height:440px;overflow:hidden;margin-top:12px;border:3px solid ${INK}">${img(p, PLACEF(key), '50% 50%', bw)}</div></div>`, at, { x, y: 100, rot: 0, snd: SFX1 + '/paper-slap.wav', db: -14, preset: 'default' })}
    ${p.chip(l1, l1at, { kind: 'chip light', x: x + 20, y: 720 })}${p.chip(l2, l2at, { kind: bw ? 'chip gold' : 'chip red', x: x + 20, y: 820 })}`;
  p.scene(0, k2, `${half('THEN', 'kumasi-1900', 0.1, 90, true, 'the gold left in ships', b('the gold left in ships', 'in ships'), 'the rivers ran clear', b('the rivers ran'))}
    ${half('NOW', 'bridge-river', b('now the gold') - 0.1, 990, false, 'the gold leaves in pockets', b('in pockets'), 'the rivers run brown', b('the rivers run'))}`, { enter: 'cut', drift: 0.015 });
  fx10(p, 'stream.wav', 0.3, -24, 3); fx10(p, 'mudflow.wav', b('now the gold'), -22, 4);
  // 2 — the Birim: PURC appeals to the chiefs of Kyebi; the treatment plant shut more than a year
  const GH = K.africaMap(p, { x: 1260, y: 90, w: 560, h: 620, bbox: [-3.4, 4.6, 1.3, 9.5], hi: [['Ghana', '#F2D27A']],
    pins: [{ ll: [-0.55, 6.17], label: 'KYEBI · THE BIRIM', at: b('the chiefs of kyebi', 'kyebi') , color: RED, left: true }, { ll: [-0.19, 5.60], label: 'ACCRA', at: b('a symposium in', 'in accra') - 0.3, color: INK, left: true, dy: 12 }] });
  p.scene(k2, k3, `${GH.html}
    ${card(p, `${mono('10 NOV 2026 · PUBLIC UTILITIES REGULATORY COMMISSION')}${H(p, 'An appeal to *the chiefs of Kyebi*', k2 + 0.2, 56)}`, k2 + 0.05, { x: 90, y: 90, w: 1080 })}
    ${p.chip('help stop the mining choking the Birim', b('to help stop'), { kind: 'chip light', x: 110, y: 400 })}
    ${card(p, `<div class="mono" style="font-size:22px;font-weight:700;letter-spacing:.16em;color:${RED}">KYEBI WATER TREATMENT PLANT · ON THE BIRIM</div><div style="font-family:'Playfair Display',serif;font-weight:900;font-size:58px;line-height:1.05;margin-top:8px">Shut for more than a year</div><div class="mono" style="font-size:18px;letter-spacing:.12em;margin-top:8px">AS REPORTED · NOV 2026</div>`, b('whose treatment plant') - 0.1, { x: 110, y: 540, w: 900, pad: '26px 34px' })}
    ${p.stamp('SHUT', b('more than a year') + 0.2, { x: 800, y: 800, rot: -6, size: 50 })}`, { enter: 'wipeL' });
  fx10(p, 'tv-on.wav', b('whose treatment plant'), -26);
  // 3 — mercury: river → sediment → fish → farm produce → the water our children drink
  const chain = [['THE RIVER', b('from the rivers'), '#5E8FA8'], ['SEDIMENT', b('into sediment'), MUD], ['FISH', b('into fish'), '#7A8B92'], ['FARM PRODUCE', b('into farm produce'), GREEN], ['OUR CHILDREN’S WATER', b('into the water'), RED]];
  p.scene(k3, k4, `${card(p, `${mono('13 NOV 2026 · A SYMPOSIUM IN ACCRA')}${H(p, 'Mercury *moves*', k3 + 0.2, 72)}`, k3 + 0.05, { x: 110, y: 90, w: 860 })}
    ${p.chip('on the dangers of mercury', b('on the dangers'), { kind: 'chip red', x: 1060, y: 130 })}
    ${p.chip('experts warned…', b('experts warned'), { kind: 'chip light', x: 1060, y: 230 })}
    ${chain.map(([t, at, col], i) => pop(p, `<div class="mono" style="width:300px;height:150px;display:flex;align-items:center;justify-content:center;text-align:center;background:${col};color:${CREAM};border:5px solid ${INK};box-shadow:10px 12px 0 ${INK};font-size:28px;font-weight:700;letter-spacing:.1em;padding:0 10px">${t}</div>`, at - 0.05, { x: 70 + i * 360, y: 480 + (i % 2) * 120, rot: [-2, 1.5, -1, 2, -1.5][i], snd: S5('drip.wav'), db: -14 })).join('')}
    ${chain.slice(0, 4).map(([, at], i) => pop(p, `<svg width="60" height="40" viewBox="0 0 60 40"><path d="M4 20 H42 M30 6 L50 20 L30 34" stroke="${INK}" stroke-width="7" fill="none" stroke-linecap="round"/></svg>`, chain[i + 1][1] - 0.15, { x: 372 + i * 360, y: 560 + (i % 2) * 60, snd: null })).join('')}`, { enter: 'push' });
  // 4 — 30 November: a British broadcaster's documentary; the world watched
  p.scene(k4, B1.t0, `${pop(p, K.tv(800, img(p, PLACEF('galamsey-gh'), '50% 55%')), k4 + 0.2, { x: 90, y: 160, rot: -1.5, snd: `${K.SFX10}/tv-on.wav`, db: -14 })}
    ${card(p, `${mono('30 NOV 2026')}${H(p, 'A British broadcaster airs *a documentary*', k4 + 0.3, 54)}`, k4 + 0.1, { x: 1020, y: 120, w: 800 })}
    ${flag(p, 'uk', b('a british broadcaster') + 0.2, { x: 1680, y: 420, w: 130, rot: 5 })}
    ${p.chip('armed illegal miners in our forests', b('armed illegal miners'), { kind: 'chip red', x: 1040, y: 560 })}
    ${p.chip('the world watched…', b('the world watched'), { kind: 'chip light', x: 1040, y: 680 })}
    ${p.chip('…what Ghanaians have watched for years', b('what ghanaians have'), { kind: 'chip gold', x: 1040, y: 780 })}`, { enter: 'wipeU' });
  breakShot(p, B1, bleed(p, 'pra', { pos: '50% 60%', dim: 0.12 }), { enter: 'wipeL', to: 1.12, y: -30 });
  // 5 — look to California: the gold rush
  p.scene(k5, k6, `${card(p, `${mono('A PRECEDENT')}${H(p, 'Look to *California*', k5 + 0.15, 84)}`, k5 + 0.05, { x: 110, y: 90, w: 760 })}
    ${flag(p, 'usa', k5 + 0.4, { x: 920, y: 120, w: 150, rot: -4 })}
    ${place(p, 'sutters-mill', b('in the gold rush', 'gold rush') - 0.6, k6 + 0.4, { x: 1180, y: 90, w: 620, h: 420, rot: 2, bw: true, caption: 'SUTTER’S MILL · 1848' })}
    ${place(p, 'ca-miner', b('in the gold rush', 'gold rush') - 0.1, k6 + 0.4, { x: 110, y: 440, w: 380, h: 440, rot: -2, caption: 'A FORTY-NINER · DAGUERREOTYPE' })}
    ${place(p, 'ca-longtom', b('in the gold rush', 'gold rush') + 0.4, k6 + 0.4, { x: 600, y: 540, w: 620, h: 400, rot: 1.5, caption: 'MINERS AT A LONG TOM · c. 1852' })}`, { enter: 'push' });
  fx10(p, 'shovel.wav', b('in the gold rush', 'gold rush'), -18);
  // 6 — water cannons blasted hillsides; mud down the rivers; farms buried in silt
  p.scene(k6, k7, `${place(p, 'hydraulic-nara', k6 + 0.1, k7 + 0.4, { x: 90, y: 100, w: 820, h: 560, rot: -1.5, bw: true, caption: 'HYDRAULIC MINING · CALIFORNIA' })}
    ${place(p, 'malakoff-cannon', b('highpressure water cannons', 'water cannons') - 0.2, k7 + 0.4, { x: 1000, y: 100, w: 820, h: 420, rot: 2, caption: 'A WATER CANNON (MONITOR) · MALAKOFF DIGGINS' })}
    ${p.chip('blasted whole hillsides apart', b('blasted whole hillsides'), { kind: 'chip red', x: 110, y: 760 })}
    ${place(p, 'malakoff-cliffs', b('until farms and') - 0.2, k7 + 0.4, { x: 1080, y: 600, w: 680, h: 330, rot: -1, caption: 'MALAKOFF DIGGINS TODAY' })}
    ${p.chip('farms and towns buried in silt', b('buried in silt'), { kind: 'chip light', x: 110, y: 860 })}`, { enter: 'wipeL' });
  fx8(p, 'water-roar.wav', b('highpressure water cannons', 'water cannons'), -18); fx10(p, 'mudflow.wav', b('sent the mud'), -20, 4);
  // 7 — Monday 7 January 1884, San Francisco: Judge Lorenzo Sawyer
  const ul = p.id_('ul'); p.tl.push(`tl.fromTo("#${ul}", {scaleX:0}, {scaleX:1, duration:0.7, ease:"power1.inOut"}, ${r3(b('in a farmers') + 0.2)});`); p.ev(b('in a farmers') + 0.2);
  p.scene(k7, k8, `${dateline(p, k7 + 0.05, 'MONDAY, 7 JANUARY 1884 · SAN FRANCISCO', { y: 90, w: 1300, size: 44 })}
    ${face(p, 'sawyer', b('lorenzo sawyer') - 0.2, { x: 1440, y: 110, w: 360, h: 430, name: 'Judge Lorenzo Sawyer', role: 'FEDERAL CIRCUIT COURT', flag: 'usa', rot: 2.5, bw: true })}
    ${pop(p, `<div style="width:1080px;background:#FFFDF6;border:4px solid ${INK};box-shadow:12px 14px 0 ${INK};padding:28px 36px"><div class="mono" style="font-size:20px;letter-spacing:.2em;color:${RED};font-weight:700">CIRCUIT COURT, DISTRICT OF CALIFORNIA · 1884</div>
      <div style="position:relative;display:inline-block;margin-top:12px"><div class="elite" style="font-size:52px">WOODRUFF v. NORTH BLOOMFIELD</div><div id="${ul}" style="position:absolute;left:0;right:0;bottom:-4px;height:6px;background:${RED};transform-origin:0 50%"></div></div>
      <div class="elite" style="font-size:30px;line-height:1.4;margin-top:16px">… the company may no longer dump its debris into the rivers.</div></div>`, b('ruled in a') - 0.1, { x: 90, y: 300, rot: -1, snd: S5('crinkle.wav'), db: -12 })}
    ${p.chip('v. one of the biggest mining companies', b('one of the biggest', 'biggest mining'), { kind: 'chip light', x: 1100, y: 680 })}
    ${p.chip('no more debris in the rivers', b('dump its debris', 'its debris'), { kind: 'chip red', x: 1180, y: 800 })}
    ${p.chip('hydraulic mining in California: effectively finished', b('hydraulic mining in'), { kind: 'chip gold', x: 110, y: 920 })}`, { enter: 'push' });
  fx10(p, 'gavel.wav', b('ruled in a') + 0.1, -10);
  // 8 — a court chose the river over the gold: the balance tips
  const bal = p.id_('bl'); p.tl.push(`tl.fromTo("#${bal}", {rotation:-14}, {rotation:14, duration:${SP.heavy}, ease:"sp-heavy"}, ${r3(b('were worth more') - 0.3)});`); p.ev(b('were worth more') - 0.3);
  p.scene(k8, B2.t0, `${card(p, `${mono('A COURT CHOSE THE RIVER OVER THE GOLD')}${H(p, 'The gold *did not run out.*', k8 + 0.15, 66)}`, k8 + 0.05, { x: 110, y: 110, w: 920 })}
    ${p.chip('the state simply decided…', b('the state simply'), { kind: 'chip light', x: 140, y: 460 })}
    ${p.chip('…the rivers were worth more', b('the rivers were'), { kind: 'chip red', x: 140, y: 560 })}
    ${pop(p, K.balance(620, { id: bal, left: K.dust(110), right: K.glass(80) }), k8 + 0.4, { x: 1150, y: 340, snd: `${K.SFX10}/scale.wav`, db: -14 })}`, { enter: 'wipeL' });
  breakShot(p, B2, bleed(p, 'malakoff-cliffs', { pos: '50% 50%', dim: 0.12 }), { enter: 'wipeU', to: 1.12, x: 40 });
  // 9 — the item in the corner of the page: the brass goldweight
  p.scene(k9, k10, `${pop(p, `<div style="width:660px;background:#FCF5E8;border:4px dashed ${INK};padding:22px 28px"><div class="mono" style="font-size:24px;font-weight:700;letter-spacing:.2em;color:${RED}">CLASSIFIED · THE CORNER</div><div style="font-family:'Playfair Display',serif;font-weight:900;font-size:52px;line-height:1.05;margin-top:8px">What has sat on the Editor’s desk <i style="color:${RED}">since Edition 1?</i></div></div>`, k9 + 0.1, { x: 90, y: 110, rot: -2, snd: S5('crinkle.wav'), db: -12, preset: 'heavy' })}
    ${place(p, 'goldweight-121', b('that small brass') - 0.2, k10 + 0.4, { x: 900, y: 120, w: 900, h: 600, rot: 1.5, pos: '50% 55%', zoom: 1.2, pan: 0, caption: 'AN AKAN GOLDWEIGHT · BRASS' })}
    ${p.chip('on my desk since our first edition', b('has sat on'), { kind: 'chip gold', x: 110, y: 620 })}
    ${p.chip('holding down the proofs', b('holding down the'), { kind: 'chip light', x: 110, y: 712 })}`, { enter: 'push' });
  fx(p, S5('glint.wav'), b('that small brass'), -14);
  // 10 — an Akan goldweight: gold dust on a balance, when gold dust was money
  p.scene(k10, k11, `${place(p, 'goldweights', k10 + 0.1, k11 + 0.4, { x: 90, y: 100, w: 780, h: 520, rot: -1.5, caption: 'AKAN GOLDWEIGHTS · MUSEUM COLLECTION' })}
    ${place(p, 'goldweight-bovid', b('the kind our') - 0.1, k11 + 0.4, { x: 960, y: 90, w: 420, h: 420, rot: 2, caption: 'GOLDWEIGHTS · ASANTE' })}
    ${pop(p, K.balance(420, { left: K.dust(90), right: `<div style="width:60px;height:40px;background:${GOLD};border:3px solid ${INK}"></div>` }), b('on a balance') - 0.2, { x: 1400, y: 300, snd: `${K.SFX10}/scale.wav`, db: -14 })}
    ${p.chip('to weigh gold dust on a balance', b('to weigh gold'), { kind: 'chip light', x: 110, y: 720 })}
    ${p.chip('when gold dust was money', b('when gold dust'), { kind: 'chip gold', x: 110, y: 812 })}
    ${p.chip('every trader carried a set of these', b('every trader carried'), { kind: 'chip light', x: 960, y: 860 })}`, { enter: 'wipeU' });
  // 11 — tonight it weighs something heavier: 1874 by the ounce; 2026 our rivers
  p.scene(k11, k12, `${card(p, `${mono('FOR A WHOLE SEASON IT WEIGHED DOWN A NEWSPAPER')}${H(p, 'Tonight it weighs *something heavier*', b('tonight it weighs') - 0.05, 62)}`, k11 + 0.05, { x: 110, y: 90, w: 1300 })}
    ${place(p, 'goldweight-121', k11 + 0.3, k12 + 0.4, { x: 110, y: 430, w: 460, h: 330, rot: -2, pos: '50% 55%', zoom: 1.1, pan: 0 })}
    ${pop(p, K.fomena(500), b('the same gold') , { x: 690, y: 430, rot: 2, snd: S5('crinkle.wav'), db: -14 })}
    ${p.chip('1874 · by the ounce', b('by the ounce'), { kind: 'chip gold', x: 720, y: 880 })}
    ${pop(p, K.glass(150, { brown: true }), b('trading our rivers', 'our rivers for') - 0.1, { x: 1460, y: 440, snd: `${K.SFX10}/glass-down.wav`, db: -12 })}
    ${p.chip('2026 · our rivers', b('in 2026'), { kind: 'chip red', x: 1380, y: 880 })}`, { enter: 'push' });
  fx10(p, 'scale.wav', b('the same gold'), -18);
  // 12 — the season began with fifty thousand ounces; it ends with a glass of water
  p.scene(k12, B3.t0, `${card(p, H(p, 'The season began with *fifty thousand ounces.*', k12 + 0.1, 64), k12, { x: 110, y: 150, w: 1300 })}
    ${card(p, H(p, 'It ends with *a glass of water.*', b('it ends with') - 0.05, 64), b('it ends with') - 0.15, { x: 510, y: 520, w: 1300 })}`, { enter: 'wipeL' });
  // the 4.6 s break: the brown glass alone, lit; a slow push
  const gl = `<div style="position:absolute;inset:0;background:radial-gradient(circle at 50% 46%, #3A2C1E 0%, #120E0A 60%)"></div><div style="position:absolute;left:0;right:0;top:120px;display:flex;justify-content:center">${K.glass(330, { brown: true })}</div><div style="position:absolute;left:560px;right:560px;top:850px;height:40px;border-radius:50%;background:rgba(0,0,0,.5)"></div>`;
  breakShot(p, B3, gl, { enter: 'iris', from: 1.0, to: 1.18, y: 40, sfx: 'pour.wav', db: -26 });
  return p;
}
const fx8 = (p, f, at, db = -16, len) => fx(p, S8(f), at, db, len);

// ===============================================================================================================
// THE TEAM ASIDE — the whole Nest at one table; hands only, never faces (the portraits wait for the closing gallery)
const SK = { amo: '#4A2E1A', baaba: '#7A4A2C', kwame: '#5A3820', aba: '#8A5A3A' };
export function team() {
  const [p, c, s] = make('team');
  const b = (...q) => cs(c, ...q);
  const [B1] = s.breaks;
  const k1 = b('amo the discerning') - 0.1, k2 = b('baaba the ascendant') - 0.1, k3 = B1.t1, k4 = b('and aba the') - 0.1, k5 = b('so the nest') - 0.1;
  // 0 — back at the Nest (full frame)
  const N = livingNest(p, 0, k1, { grade: 'evening', truck: 28, seed: 107, start: { scale: 1.2, x: 80, y: 40 } });
  N.aim('shared', 1.2, 0.3); N.aim([960, 540], 1.05, b('and the first time') - 0.3);
  p.scene(0, k1, `<div style="position:absolute;inset:0;overflow:hidden;z-index:0">${N.html}</div>
    ${card(p, `${mono('BACK AT THE NEST')}${H(p, 'All four of them, *at this table at once*', 0.3, 60)}`, 0.1, { x: 110, y: 110, w: 1000 })}
    ${p.chip('all four of them, for the first time', b('the first time all'), { kind: 'chip light', x: 110, y: 760 })}
    ${p.chip('the first time I let them decide something about the paper', b('and the first time'), { kind: 'chip gold', x: 110, y: 860 })}`, { enter: 'cut', drift: 0 });
  nestBed(p, 0, s.dur + 0.4, -27);
  // 1 — Amo: a finger in each glass; gritty, like the harmattan dust, but wet
  p.scene(k1, k2, `${pop(p, tag('AMO · THE DISCERNING', { bg: INK, col: CREAM }), k1 + 0.1, { x: 110, y: 100, rot: -2, snd: null })}
    ${pop(p, K.glass(170), k1 + 0.3, { x: 640, y: 430, snd: `${K.SFX10}/glass-down.wav`, db: -14 })}
    ${pop(p, K.glass(170, { brown: true }), k1 + 0.45, { x: 900, y: 430, snd: `${K.SFX10}/glass-down.wav`, db: -14 })}
    ${p.chip('he could not see the colour of the two glasses', b('could not see'), { kind: 'chip light', x: 110, y: 220 })}
    ${p.chip('so he did what he always does', b('so he did'), { kind: 'chip gold', x: 110, y: 320 })}
    ${pop(p, K.hand(380, { skin: SK.amo, cuff: '#2A3550', finger: true, rot: 18 }), b('he dipped a') , { x: 300, y: 330, snd: S8('splash.wav'), db: -20 })}
    ${pop(p, K.hand(380, { skin: SK.amo, cuff: '#2A3550', flip: true }), b('rubbed it against'), { x: 1200, y: 600, snd: `${K.SFX10}/grit.wav`, db: -12 })}
    ${p.chip('the brown one was gritty…', b('the brown one'), { kind: 'chip red', x: 110, y: 860 })}
    ${p.chip('…like the dust of the harmattan, but wet', b('like the dust'), { kind: 'chip gold', x: 760, y: 860 })}`, { enter: 'wipeU' });
  fx6(p, 'wind.wav', b('like the dust'), -24, 3);
  // 2 — Baaba: her grandmother's clay pot; one river already lost, under the lake
  p.scene(k2, B1.t0, `${pop(p, tag('BAABA · THE ASCENDANT', { bg: INK, col: CREAM }), k2 + 0.1, { x: 110, y: 100, rot: 2, snd: null })}
    ${pop(p, K.glass(150), k2 + 0.2, { x: 1300, y: 470, snd: null })}${pop(p, K.glass(150, { brown: true }), k2 + 0.3, { x: 1520, y: 470, snd: null })}
    ${pop(p, K.pot(400), b('set her grandmothers', 'clay pot') - 0.2, { x: 760, y: 360, snd: `${K.SFX10}/pot.wav`, db: -10, preset: 'heavy' })}
    ${pop(p, K.hand(340, { skin: SK.baaba, cuff: '#1F2E5A' }), b('set her grandmothers', 'clay pot'), { x: 380, y: 620, snd: null })}
    ${p.chip('her grandmother’s clay pot', b('set her grandmothers', 'clay pot') + 0.3, { kind: 'chip gold', x: 110, y: 240 })}
    ${p.chip('her family already lost one river…', b('her family had'), { kind: 'chip light', x: 110, y: 860 })}
    ${p.chip('…under the lake', b('under the lake') - 0.1, { kind: 'chip red', x: 900, y: 860 })}`, { enter: 'push' });
  const lake = p.id_('lk');
  p.tl.push(`tl.fromTo("#${lake}", {yPercent:100}, {yPercent:0, duration:${r3(B1.t1 - B1.t0)}, ease:"sine.inOut"}, ${r3(B1.t0 + 0.2)});`);
  breakShot(p, B1, `<div style="position:absolute;inset:0;background:#2A3A44"></div><div style="position:absolute;left:0;right:0;top:250px;display:flex;justify-content:center">${K.pot(420)}</div><div id="${lake}" style="position:absolute;left:0;right:0;top:360px;bottom:0;background:linear-gradient(180deg, rgba(94,143,168,.85), rgba(30,58,80,.95));border-top:6px solid #9FC3CF"></div>`, { enter: 'wipeL', to: 1.08, sfx: 'stream.wav', db: -24 });
  // 3 — Kwame, who argues with everything, did not argue
  p.scene(k3, k4, `${pop(p, tag('KWAME · THE COMBATIVE', { bg: INK, col: CREAM }), k3 + 0.1, { x: 110, y: 100, rot: -2, snd: null })}
    ${pop(p, K.hand(520, { skin: SK.kwame, cuff: '#7A2E2E' }), k3 + 0.3, { x: 300, y: 450, snd: S8('set-down.wav'), db: -16 })}
    ${pop(p, K.hand(520, { skin: SK.kwame, cuff: '#7A2E2E', flip: true }), k3 + 0.5, { x: 1060, y: 450, snd: null })}
    ${card(p, H(p, 'He argues with everything. *He did not argue.*', b('who argues with') - 0.05, 60), b('who argues with') - 0.15, { x: 260, y: 220, w: 1400 })}`, { enter: 'wipeU' });
  // 4 — Aba wants to see the Birim with her own eyes
  p.scene(k4, k5, `${pop(p, tag('ABA · THE RESTLESS', { bg: INK, col: CREAM }), k4 + 0.1, { x: 110, y: 100, rot: 2, snd: null })}
    ${p.chip('she has wanted to leave Ghana since the day she arrived', b('the one who'), { kind: 'chip light', x: 110, y: 220 })}
    ${pop(p, K.hand(360, { skin: SK.aba, cuff: '#3E5E8C', beads: true }), b('the one who') + 0.2, { x: 160, y: 520, snd: null })}
    ${p.chip('something none of us expected', b('something none of'), { kind: 'chip gold', x: 110, y: 340 })}
    ${pop(p, K.roadSign(620), b('she wants to see', 'the birim') - 0.2, { x: 1050, y: 230, rot: 2, snd: S5('thump.wav'), db: -12, preset: 'heavy' })}
    ${p.chip('before she goes anywhere: the Birim, with her own eyes', b('with her own'), { kind: 'chip red', x: 560, y: 900 })}`, { enter: 'push' });
  fx(p, '/home/user/gcp/ed1/media/sfx/coins.wav', b('the one who') + 0.3, -26);
  // 5 — the vote: four to nothing; four pairs of hands flat on the table
  const tl0 = b('four to nothing'), tally = [0, 1, 2, 3].map((i) => { const id = p.id_('tm'), t = tl0 + 0.1 + i * 0.25;
    p.tl.push(`tl.fromTo("#${id}", {scaleY:0}, {scaleY:1, duration:${SP.snappy}, ease:"sp-snappy"}, ${r3(t)});`); p.ev(t); fx(p, S5('pencil.wav'), t, -18);
    return `<div id="${id}" style="position:absolute;left:${i * 46}px;top:0;width:16px;height:150px;background:${GREEN};transform-origin:50% 100%"></div>`; }).join('');
  p.scene(k5, s.dur, `${card(p, `${mono('THE NEST VOTED · ON WHAT WE DO NEXT')}${H(p, 'Four to *nothing*', k5 + 0.2, 80)}`, k5 + 0.05, { x: 110, y: 90, w: 880 })}
    <div style="position:absolute;left:1180px;top:140px;width:200px;height:160px">${tally}</div>
    <div class="mono" style="position:absolute;left:1420px;top:170px;font-size:90px;font-weight:700;color:${RED}">4–0</div>
    ${[['aba', '#3E5E8C'], ['baaba', '#1F2E5A'], ['kwame', '#7A2E2E'], ['amo', '#2A3550']].map(([k, cuff], i) => pop(p, K.hand(380, { skin: SK[k], cuff, flip: i % 2 === 1, beads: k === 'aba' }), b('so the nest') + 0.3 + i * 0.2, { x: 100 + i * 440, y: 520, snd: S8('set-down.wav'), db: -20 })).join('')}
    ${p.chip('for the first time, the decision was theirs, not mine', b('for the first time the', 'was theirs'), { kind: 'chip gold', x: 110, y: 820 })}
    ${p.chip('where it takes us…', b('where it takes'), { kind: 'chip light', x: 1200, y: 820 })}
    ${p.chip('you will see in good time', b('you will see'), { kind: 'chip red', x: 1200, y: 920 })}`, { enter: 'wipeL' });
  return p;
}

// ===============================================================================================================
// THE EDITOR'S NOTE — the alarm nobody answers
export function editor() {
  const [p, c, s] = make('editor');
  const b = (...q) => cs(c, ...q);
  const [B1, B2] = s.breaks;
  const k2 = b('it is just') - 0.1, k3 = B1.t1, k4 = b('a nation is') - 0.1;
  const dome = p.id_('dm'), lamp = p.id_('lp');
  loop(p, `#${dome}`, { rotation: -2.5 }, { rotation: 2.5 }, 0.045, 0.2, B1.t1 + 0.6);
  loop(p, `#${lamp}`, { opacity: 1 }, { opacity: 0.2 }, 0.4, 0.2, B1.t1 + 0.6);
  const bellHtml = (w) => K.bell(w, { id: dome, lamp });
  p.scene(0, k2, `${pop(p, bellHtml(420), 0.1, { x: 1300, y: 200, snd: null, preset: 'default' })}
    ${card(p, `${mono('I ONCE INSTALLED SECURITY SYSTEMS FOR A LIVING')}${H(p, 'An alarm that everybody hears *and nobody answers*', b('an alarm that') - 0.05, 58)}`, 0.1, { x: 110, y: 120, w: 1080 })}
    ${p.chip('the first lesson of the trade', b('the first lesson'), { kind: 'chip light', x: 140, y: 560 })}
    ${p.chip('is not a security system', b('is not a'), { kind: 'chip red', x: 140, y: 660 })}`, { enter: 'cut', drift: 0.02 });
  fx10(p, 'alarm-bell.wav', 0.1, -24, 4); fx10(p, 'alarm-bell.wav', 4.05, -26, Math.max(1, k2 - 3.9));
  p.scene(k2, B1.t0, `${big(p, 'It is *just noise.*', k2 + 0.05, { y: 380, w: 1100, size: 120 })}`, { enter: 'wipeU' });
  fx10(p, 'alarm-bell.wav', k2, -22, B1.t0 - k2 + 0.2);
  breakShot(p, B1, `<div style="position:absolute;inset:0;background:radial-gradient(circle at 50% 45%, #3A1E1A, #0E0A08 65%)"></div><div style="position:absolute;left:0;right:0;top:220px;display:flex;justify-content:center">${K.bell(520)}</div>`, { enter: 'cut', to: 1.06, sfx: 'alarm-far.wav', db: -20 });
  p.scene(k3, k4, `${place(p, 'bridge-river', k3 + 0.05, k4 + 0.4, { x: 90, y: 100, w: 1000, h: 600, rot: -1.5 })}
    ${card(p, H(p, 'Our rivers have been *ringing for years.*', k3 + 0.15, 62), k3 + 0.05, { x: 1140, y: 560, w: 700 })}`, { enter: 'push' });
  fx10(p, 'alarm-far.wav', k3, -30, k4 - k3 + 0.3);
  p.scene(k4, B2.t0, `${big(p, 'A nation is judged *by who gets up.*', k4 + 0.05, { y: 360, w: 1500, size: 96 })}`, { enter: 'wipeL' });
  const N = livingNest(p, B2.t0, B2.t1 + 0.6, { grade: 'evening', truck: 18, seed: 109, start: { scale: 1.15, x: 0, y: 20 } });
  N.aim('shared', 1.3, B2.t0 + 0.1);
  breakShot(p, B2, N.html, { enter: 'wipeU', from: 1, to: 1.0 });
  return p;
}

// ===============================================================================================================
// LETTERS PAGE — the last question of the season; the pinned comment
export function letters() {
  const [p, c, s] = make('letters');
  const b = (...q) => cs(c, ...q);
  const k2 = b('tell us in') - 0.1;
  p.scene(0, k2, `${head(p, 'LETTERS PAGE · OUR LAST QUESTION THIS SEASON', 0.1, 'We want you *to connect.*', b('we want you') - 0.1, { size: 74, w: 1100, y: 90 })}
    ${pop(p, calCard('BRITAIN DEMANDED', '1874', '50,000 OUNCES OF GOLD', { w: 420 }), b('britain demanded') - 0.1, { x: 150, y: 400, rot: -2, snd: S5('thump.wav'), db: -12 })}
    ${p.chip('from Asante', b('from asante'), { kind: 'chip light', x: 1320, y: 300 })}
    ${p.chip('What connects the two?', b('what connects') - 0.05, { kind: 'chip red', x: 560, y: 290 })}
    ${pop(p, `<svg width="160" height="80" viewBox="0 0 160 80"><path d="M10 40 H130 M100 10 L145 40 L100 70" stroke="${RED}" stroke-width="10" fill="none" stroke-linecap="round"/></svg>`, b('and in 2026') - 0.1, { x: 640, y: 520, snd: S5('swoop.wav'), db: -16 })}
    ${pop(p, calCard('OUR RIVERS PAY', '2026', 'FOR GOLD AGAIN', { w: 420 }), b('and in 2026'), { x: 840, y: 400, rot: 2, snd: S5('thump.wav'), db: -12 })}
    ${card(p, `${mono('THE QUESTION')}${H(p, 'What would it take for Ghana at 70 to *choose the river over the gold?*', b('what would it') - 0.1, 42)}`, b('what connects the') - 0.2, { x: 150, y: 790, w: 1500, pad: '22px 34px' })}
    ${pop(p, K.glass(140), b('choose the river') , { x: 1440, y: 430, snd: null })}${pop(p, K.dust(150), b('over the gold'), { x: 1600, y: 600, snd: S5('glint.wav'), db: -16 })}`, { enter: 'cut' });
  const pc = p.id_('pc'); p.grow(pc, k2 + 0.3, { rot: -1, preset: 'default', from: 0.8 }); fx(p, SFX1 + '/pop-3.wav', k2 + 0.4, -14);
  const body = 'Connect: Britain demanded 50,000 ounces of gold in 1874; in 2026 our rivers are paying for gold again. What connects the two, and what would it take for Ghana at 70 to choose the river over the gold?';
  p.scene(k2, s.dur, `${card(p, H(p, 'Tell us *in the comments.*', k2 + 0.1, 60), k2, { x: 110, y: 100, w: 1000 })}
    <div id="${pc}" style="position:absolute;left:150px;top:340px;width:1100px;background:#FFFFFF;border-radius:18px;border:3px solid #E2DCCD;box-shadow:12px 14px 0 rgba(26,22,18,.25);padding:30px 36px">
      <div style="font-family:'GCP Round',sans-serif;font-size:22px;color:#606060">📌 Pinned by Gold Coast Palava</div>
      <div style="display:flex;gap:20px;margin-top:16px"><div style="width:64px;height:64px;border-radius:50%;background:var(--red);color:#FCF5E8;display:flex;align-items:center;justify-content:center;font-family:'Playfair Display',serif;font-weight:900;font-size:34px;flex:none">G</div>
        <div><div style="font-family:'GCP Round',sans-serif;font-weight:700;font-size:24px">@GoldCoastPalava</div><div style="font-family:'GCP Round',sans-serif;font-size:28px;line-height:1.35;margin-top:8px;color:#0F0F0F">${body}</div></div></div></div>
    ${st1(p, 'comments-pin', b('i will pin'), { x: 1340, y: 400, w: 400, life: 'bob', until: s.dur })}
    ${p.chip('I will pin the best answer', b('the best answer') - 0.1, { kind: 'chip red', x: 1300, y: 860 })}`, { enter: 'push' });
  return p;
}

// ===============================================================================================================
// THE DISPATCH — chips + route (ENDING 1); the last shot of the season; THE NEST TEAM GALLERY; then COMBO2 (banner).
const TEAM = '/home/user/gcp/ed10/media/team';
export function dispatch() {
  const [p, c, s] = make('dispatch');
  p.css.push(BANNER_CSS);
  const b = (...q) => cs(c, ...q);
  const vEnd = (({ local0, vo_in, vo_out }) => local0 + vo_out - vo_in)(s.pieces[s.pieces.length - 1]);
  const g0 = +(P.gallery.T0 - s.T0).toFixed(3), o0 = +(P.outro.T0 - s.T0).toFixed(3);
  const aEnd = b('and dispatched to') - 0.1;
  const sig = p.id_('sg');
  p.tl.push(`tl.fromTo("#${sig}", {strokeDasharray:900, strokeDashoffset:900}, {strokeDashoffset:0, duration:1.3, ease:"power2.inOut"}, ${r3(b('filed and signed') + 0.3)});`); p.ev(b('filed and signed') + 0.3);
  p.sound('pen-2.mp3', b('filed and signed') + 0.3, -10);
  p.scene(0, aEnd, `<div style="position:absolute;left:1300px;top:220px">${K.glass(130)}</div><div style="position:absolute;left:1480px;top:220px">${K.glass(130, { brown: true })}</div>
    ${card(p, `${mono('THE DISPATCH · SEASON ONE')}${H(p, 'The *tenth edition*, complete.', 0.25, 76)}`, 0.1, { x: 110, y: 110, w: 1050 })}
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
  const cr = b('chale we go', 'we go crosh');
  // the last shot of the season: a hand returns the goldweight to the proofs; the lamp clicks off (after the voice)
  p.scene(aEnd, g0, `<div class="hl" style="left:150px;top:180px;width:1600px">${p.kicker('…AND DISPATCHED TO', aEnd + 0.1)}<h1 style="font-size:110px">${p.words(p.id_('dp'), 'Chale, *we go crosh.*', cr, { stagger: 0.08 })}</h1></div>
    <svg style="position:absolute;left:0;top:0" width="1920" height="1080"><defs><mask id="${path_}-m" maskUnits="userSpaceOnUse" x="0" y="0" width="1920" height="1080"><path id="${path_}" d="M230 600 L570 720 L910 600 L1250 720 L1590 600" fill="none" stroke="#fff" stroke-width="14" pathLength="1800" stroke-dasharray="1800" style="stroke-dashoffset:1800"/></mask></defs><path d="M230 600 L570 720 L910 600 L1250 720 L1590 600" fill="none" stroke="#A4241B" stroke-width="5" stroke-dasharray="14 10" mask="url(#${path_}-m)"/></svg>${rt}
    ${place(p, 'goldweight-121', b('to half assini') - 0.2, g0 + 0.4, { x: 1300, y: 770, w: 300, h: 170, rot: -3, pos: '50% 55%', zoom: 1.1, pan: 0 })}
    ${pop(p, K.hand(300, { skin: '#6B4429', cuff: '#E9E2D0' }), b('and to the world') , { x: 1560, y: 880, rot: -6, snd: S8('set-down.wav'), db: -14 })}`);
  fx(p, S8('switch.wav'), vEnd + 0.15, -14);

  // THE NEST — the team gallery (client-approved Canva portraits): the group, then five portraits with name cards.
  const shots = [['group', null, null], ['kofi', 'THE EDITOR', 'Kofi'], ['aba', 'THE RESTLESS', 'Aba'], ['baaba', 'THE ASCENDANT', 'Baaba'], ['kwame', 'THE COMBATIVE', 'Kwame'], ['amo', 'THE DISCERNING', 'Amo']];
  const gl = o0 - g0, first = 4.2, each = (gl - first) / 5;
  const enters = ['iris', 'push', 'wipeL', 'wipeU', 'push', 'wipeR'];
  const moves = [[1.0, 1.08, 0, -20], [1.12, 1.02, -40, 0], [1.02, 1.12, 30, 10], [1.12, 1.02, 0, 30], [1.02, 1.12, -30, -10], [1.1, 1.0, 20, 0]];
  shots.forEach(([k, role, name], i) => {
    const t0 = g0 + (i ? first + (i - 1) * each : 0), t1 = i ? t0 + each : g0 + first, id = p.id_('gy'), [a0, a1, mx, my] = moves[i];
    p.tl.push(`tl.fromTo("#${id}", {scale:${a0}, x:0, y:0}, {scale:${a1}, x:${mx}, y:${my}, duration:${r3(t1 - t0 + 0.6)}, ease:"none"}, ${r3(t0)});`); p.ev(t0); p.ev(t0 + 1.2);
    const over = i === 0
      ? `${card(p, `${mono('THE NEST · SEASON ONE')}<div style="font-family:'Playfair Display',serif;font-weight:900;font-size:58px;line-height:1.05;margin-top:8px">${p.words(p.id_('gt'), 'Five desks. *One table.*', t0 + 0.7, { stagger: 0.08 })}</div>`, t0 + 0.5, { x: 110, y: 790, w: 760, pad: '22px 32px' })}`
      : nameCard(p, t0 + 0.35, { x: 90, y: 800, role, name, note: i === 1 ? 'SEE YOU IN SEASON TWO' : '' });
    p.scene(t0, t1, `<div style="position:absolute;inset:0;overflow:hidden;background:#0E0C0A"><div id="${id}" style="position:absolute;inset:0">${img(p, `${TEAM}/${k}.png`, '50% 40%')}</div></div>${over}`, { enter: enters[i], drift: 0, bg: 'ink' });
    if (i) fx(p, S5('shutter.wav'), t0 + 0.1, -20);
  });
  nestBed(p, g0, o0, -30);

  // COMBO2 — the banner outro
  const bn = banner(p, 'ob', { t0: o0 + 0.2, speed: 1.15, until: s.dur - 3.0 });
  const sub = p.chip('SUBSCRIBE — Season Two is coming to the Nest', o0 + 3.2, { kind: 'chip red sub-sm' });
  const fold = s.dur - 3.0;
  p.tl.push(`tl.to("#ob-sym", ${JSON.stringify({ x: 494, y: -95, scale: 3.0, duration: SP.heavy, ease: 'sp-heavy', immediateRender: false })}, ${fold});`);
  p.tl.push(`tl.to("#ob > :not(#ob-sym)", {opacity:0, scale:0.6, duration:0.5, ease:"power2.in", immediateRender:false}, ${fold});`);
  p.ev(fold); p.ev(o0 + 7); p.ev(o0 + 10); p.sound('whoosh-2.mp3', fold, -12);
  p.scene(o0, s.dur, `${bn}<div style="position:absolute;left:0;right:0;top:690px;text-align:center">${sub}</div>`, { drift: 0.03, bg: 'plain' });
  p.mastEnd = g0;
  return p;
}
export const BUILDERS2 = { lead, wire, palava, thennow, team, editor, letters, dispatch };
