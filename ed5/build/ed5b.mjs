// Edition 5 — "Who Killed the Judges?": Lead Story (Four names, one curfew), The Wire (30 June 1982), The Palava Desk
// (Four rooms, four answers), Then v Now, Team Aside (Aba, introduced), Editor's Note (The pass), Letters, Dispatch.
// Revision (client): real black-and-white photographs of the people where they exist; typed cards where none was found.
import fs from 'node:fs';
import { SP } from '/home/user/gcp/build/lib.mjs';
import { banner, BANNER_CSS } from '/home/user/gcp/build/banner.mjs';
import { livingNest } from '/home/user/gcp/ed2/build/nestlive.mjs';
import { film82, jeepShot, photoCard, roadSign, figure, routeCar, person, stakeSilhouette } from './ed5c.mjs';
import { art, stack, head, nameCard, counter, card, mono, H, nestBed, pin, st1, fx, cs, make, SFX, SFX1, PILOT, r3, realImg, TABLE, folder, fileCard, dateline, timeline, split, rain, rainBed, NIGHT, BW } from './ed5.mjs';
const PS = '/home/user/gcp/project/media/sfx';
const quote = (p, at, text, who, { x = 150, y = 560, w = 1100, size = 48 } = {}) => card(p, `<div style="font-family:'Playfair Display',serif;font-style:italic;font-size:${size}px;line-height:1.18">“${text}”</div>${who ? `<div class="mono" style="font-size:22px;font-weight:700;letter-spacing:.14em;color:var(--red);margin-top:14px">— ${who}</div>` : ''}`, at, { x, y, w, pad: '30px 38px' });
const photo = (p, src, at, { x, y, w, rot = 0, grey = false, caption = '' } = {}) => { if (!src) return ''; const id = p.id_('ph'); if (at != null) { p.grow(id, at, { rot, from: 0.85, preset: 'default', dy: 40 }); fx(p, SFX1 + '/paper-slap.wav', at + 0.2, -16); }
  return `<div id="${id}" style="position:absolute;left:${x}px;top:${y}px;width:${w}px;background:#FCF5E8;padding:14px 14px ${caption ? 8 : 14}px;box-shadow:0 30px 50px -20px rgba(0,0,0,.6);transform:rotate(${rot}deg)"><img src="${p.asset(src)}" style="width:100%;display:block;${grey ? BW : 'filter:saturate(1.1) contrast(1.04)'}">${caption ? `<div class="mono" style="font-size:20px;padding:8px 2px 4px;color:#5A4A30">${caption}</div>` : ''}</div>`; };
// a thin red thread drawn between two points (SVG, draws on)
const thread = (p, at, pts, { w = 1920, h = 1080, dur = 1.2 } = {}) => { const id = p.id_('th');
  p.tl.push(`tl.fromTo("#${id}", {strokeDashoffset:1000}, {strokeDashoffset:0, duration:${dur}, ease:"power1.inOut"}, ${r3(at)});`); p.ev(at); fx(p, 'peel.wav', at, -20, dur);
  return `<svg style="position:absolute;left:0;top:0;overflow:visible" width="${w}" height="${h}"><path id="${id}" d="M${pts.map((q) => q.join(' ')).join(' L')}" pathLength="1000" fill="none" stroke="#A4241B" stroke-width="5" stroke-linecap="round" style="stroke-dasharray:1000;stroke-dashoffset:1000"/></svg>`; };

// "The thing pain me oo." — Kofi's own hand on a yellow note, slapped on in the rain, a single drop running down it
const painNote = (p, at, { x, y }) => { const id = p.id_('pn'), dr = p.id_('dr');
  p.grow(id, at, { rot: 5, from: 0.4, preset: 'default', dy: -80 }); fx(p, SFX1 + '/paper-slap.wav', at + 0.15, -10); fx(p, 'drop.wav', at + 0.9, -14);
  p.tl.push(`tl.fromTo("#${dr}", {y:0, opacity:0}, {keyframes:[{opacity:1, duration:.1}, {y:150, duration:1.6, ease:"power1.in"}, {opacity:0, duration:.3}]}, ${r3(at + 0.8)});`);
  return `<div id="${id}" style="position:absolute;left:${x}px;top:${y}px;width:420px;padding:40px 26px;background:linear-gradient(180deg,#F8E36A,#F2D643);box-shadow:0 20px 30px -10px rgba(0,0,0,.7);text-align:center;transform:rotate(5deg)">
    <div class="hand" style="font-size:66px;line-height:1;color:#1A1612">The thing<br>pain me oo.</div><svg width="300" height="24" style="display:block;margin:10px auto 0"><path d="M6 14 C 80 2, 160 22, 294 8" stroke="#A4241B" stroke-width="6" fill="none" stroke-linecap="round"/></svg>
    <i id="${dr}" style="position:absolute;left:300px;top:150px;width:14px;height:22px;border-radius:50% 50% 50% 50% / 60% 60% 40% 40%;background:rgba(120,150,190,.7);opacity:0"></i></div>`; };

// keyword lane: one small card at a time, each pushed away by the next (keeps the screen moving without clutter)
const lane = (p, c, items, { x = 1360, y = 110, w = 460, until } = {}) => {
  const cue = (q) => { for (const k of [].concat(q)) { try { return c(k); } catch {} } return null; };
  const its = items.map(([q, t, kind = 'gold']) => [cue(q), t, kind]).filter(([a]) => a != null).sort((a, b) => a[0] - b[0]);
  return its.map(([at, t, kind], i) => { const id = p.id_('ln'), nxt = i + 1 < its.length ? its[i + 1][0] : until;
    p.tl.push(`tl.fromTo("#${id}", {xPercent:110, opacity:0}, {xPercent:0, opacity:1, duration:${SP.snappy}, ease:"sp-snappy"}, ${r3(at)});`); p.ev(at);
    if (nxt != null) p.tl.push(`tl.to("#${id}", {yPercent:-160, opacity:0, duration:0.3, ease:"power2.in", immediateRender:false}, ${r3(nxt - 0.05)});`);
    fx(p, SFX1 + (i % 2 ? '/pop-1.wav' : '/pop-3.wav'), at, -22);
    const bg = kind === 'red' ? 'var(--red)' : kind === 'ink' ? '#1A1612' : '#C8962F', col = kind === 'gold' ? '#1A1612' : '#FCF5E8';
    return `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;overflow:hidden;padding:6px 10px 14px 0"><div id="${id}" style="display:inline-block;opacity:0;background:${bg};color:${col};font-family:'GCP Round',sans-serif;font-weight:700;font-size:30px;line-height:1.15;padding:10px 20px;border-radius:12px;box-shadow:6px 7px 0 rgba(26,22,18,.85)">${t}</div></div>`; }).join('');
};

// ---------------------------------------------------------------------------
// LEAD STORY — "Four names, one curfew".
export function lead() {
  const [p, c, s] = make('lead');
  const b = (...q) => cs(c, ...q);
  const t2 = b('meet the four') - 0.1, t3 = b('what did they have') - 0.1, tj = b('a night curfew') - 0.1;
  // 1 — six months earlier: 31 Dec 1981 (Rawlings, Limann); then the night curfew and the jeeps on 1982 film
  p.scene(0, tj, `${NIGHT(p)}<div style="position:absolute;inset:0;overflow:hidden">${rain(p, 0, tj + 0.6, { n: 40, alpha: .3, seed: 3 })}</div>
    ${photo(p, person('rawlings'), b('flight lieutenant'), { x: 1270, y: 150, w: 280, rot: -3, grey: true, caption: 'JERRY RAWLINGS' })}
    ${photo(p, person('limann'), b('flight lieutenant') + 0.6, { x: 1580, y: 190, w: 260, rot: 3, grey: true, caption: 'HILLA LIMANN' })}
    ${card(p, `${mono('START SIX MONTHS EARLIER')}${H(p, '31 December 1981: *a revolution.*', b('on the thirty-first') - 0.1, 62)}`, 0.2, { x: 110, y: 110, w: 980 })}
    ${stack(p, [['Flight Lt Jerry Rawlings overthrows President Hilla Limann', b('flight lieutenant'), 'chip light'], ['the PNDC calls its rule a revolution', b('called its rule'), 'chip light'], ['people’s tribunals beside the ordinary courts', b('with people\'s tribunals', 'peoples tribunals'), 'chip gold']], { x: 110, y: 400 })}
    ${timeline(p, [['31 DEC 1981', 'PNDC takes power', b('overthrew the elected')]], { t0: 0.6, x0: 1150, x1: 1800, y: 960, dark: true })}`, { bg: 'none', enter: 'cut', drift: 0.03 });
  p.scene(tj, t2, `${film82(p, tj, t2, jeepShot(p, tj, t2, { seed: 4 }), { seed: 81 })}
    ${p.chip('a night curfew, enforced by soldiers in army jeeps', tj + 0.2, { kind: 'chip red', x: 110, y: 900 })}`, { bg: 'none', enter: 'cut', drift: 0 });
  fx(p, 'boots-wet.wav', tj + 0.8, -18);
  // 2 — the four, as typed file cards laid one at a time (no portraits)
  const fcs = [
    [b('justice cecilia'), 'Justice Cecilia Koranteng-Addow', '46 · Assin Nsuta · High Court since 1975', 'a mother of three', 110, 140, -2],
    [b('justice fred'), 'Justice Fred Poku Sarkodee', '54 · a father of five', 'dismissed from school in 1948 for joining the strike over the arrest of the Big Six', 1000, 120, 1.5],
    [b('justice kwadwo'), 'Justice Kwadwo Agyei Agyepong', '55 · Oyoko, Ashanti · a father of ten', 'his youngest child was three months old', 110, 560, 1],
    [b('and major sam'), 'Major Sam Acquah (rtd)', 'a father of five', 'Director of Personnel, GIHOC — the state’s industrial holding company', 1000, 590, -1.5]];
  const IMG = [person('koranteng-addow'), person('sarkodee'), person('agyepong'), person('acquah')];
  p.scene(t2, t3, `${TABLE([960, 540])}${fcs.map(([at, name, meta, line, x, y, rot], i) => photoCard(p, at, { x, y: y - 40, w: 800, rot, name, meta, line, img: IMG[i] })).join('')}
    <div style="position:absolute;left:0;right:0;top:470px;text-align:center">${p.chip('MEET THE FOUR', t2 + 0.1, { kind: 'chip red' })}</div>
    ${lane(p, c, [['forty-six', '46'], ['since 1975', 'High Court since 1975'], ['mother of three', 'a mother of three', 'red'], ['fifty-four', '54'], ['in 1948', '1948 · the Big Six strike', 'red'], ['fifty-five', '55'], ['three months old', 'youngest: three months old', 'red'], ['retired from the army', 'retired from the army'], ['director of personnel', 'Director of Personnel, GIHOC', 'red']], { x: 740, y: 950, w: 520, until: t3 })}`, { bg: 'none', enter: 'wipeU', drift: 0.02 });
  // 3 — what they had in common; the red thread to a fifth card
  const k5 = b('joachim amartey'), th = b('at gihoc major');
  p.scene(t3, s.dur, `${TABLE([960, 540])}
    ${fileCard(p, null, { x: 110, y: 120, w: 520, rot: -2, name: 'The three judges', meta: 'sat on 1979 detention cases · ordered releases' })}
    ${fileCard(p, null, { x: 110, y: 470, w: 520, rot: 1, name: 'Major Sam Acquah', meta: 'GIHOC' })}
    ${card(p, `${mono('THE RECONCILIATION COMMISSION LATER WROTE')}<div style="font-family:'Playfair Display',serif;font-size:36px;line-height:1.25;margin-top:10px">The judges had sat on cases of people jailed in 1979 and <b>ordered releases</b>; Justice Koranteng-Addow <b>dismissed a case brought by GIHOC workers.</b></div>`, b('the reconciliation commission'), { x: 720, y: 120, w: 1080 })}
    ${card(p, `${mono('GIHOC · DISMISSAL NOTICE')}<div class="elite" style="font-size:32px;margin-top:8px">Signed: Maj. S. Acquah</div>`, th, { x: 720, y: 500, w: 560, rot: 2 })}
    ${p.stamp('RELEASES ORDERED', b('and had ordered'), { x: 760, y: 360, rot: -4, size: 30 })}${p.stamp('A GIHOC CASE DISMISSED', b('had dismissed a case'), { x: 1220, y: 380, rot: 3, size: 30 })}
    ${thread(p, th + 0.8, [[630, 560], [900, 760], [1240, 800]], { dur: 1.4 })}
    ${photoCard(p, k5, { x: 1200, y: 690, w: 600, rot: -1, red: true, name: 'J. Amartey Kwei', meta: 'union leader · PNDC member from Jan 1982', img: person('amartey-kwei'), pw: 0.3 })}
    ${p.stamp('ON THE RULING COUNCIL · JUNE 1982', b('by june 1982'), { x: 900, y: 960, rot: -3, size: 34 })}`, { bg: 'none', enter: 'push', drift: 0.02 });
  return p;
}

// ---------------------------------------------------------------------------
// THE WIRE — Wednesday 30 June 1982, Accra, curfew in force. Reconstruction as details only; the hand-drawn route; fire
// and rain; the Board and the logbook; the world that week (Buenos Aires).
export function wire() {
  const [p, c, s] = make('wire');
  const b = (...q) => cs(c, ...q);
  const T = [b('at justice agyepongs'), b('at dzorwulu'), b('all four were driven'), b('a rainstorm put'), b('chairman rawlings condemned'), b('soldiers had taken'), b('on the first of july')].map((t) => t - 0.1);
  // 1 — dateline in the rain
  p.scene(0, T[0], `${NIGHT(p)}<div style="position:absolute;inset:0;overflow:hidden">${rain(p, 0, T[0] + 0.6, { seed: 11 })}</div>
    ${dateline(p, 0.05, 'WEDNESDAY, 30 JUNE 1982 · ACCRA · CURFEW IN FORCE', { size: 44, w: 1500 })}
    ${stack(p, [['the last night before Republic Day', b('the last night'), 'chip light'], ['between 9 and 10:30 pm, armed men went door to door', b('between nine and'), 'chip red']], { y: 420 })}`, { bg: 'none', enter: 'cut', drift: 0.03 });
  const tS = b('and shot') - 1.95, tF = b('their bodies were') - 0.1;
  rainBed(p, 0, b('all four were driven') + 1.0, -26); rainBed(p, b('the sky opened') - 0.3, s.dur, -26);
  fx(p, 'boots-wet.wav', b('armed men went'), -12);
  [0, 0.42, 0.84].forEach((d) => fx(p, SFX1 + '/knock.wav', b('door to door') + 0.1 + d, -12));
  // 2 — Ridge: sandals, the unfinished supper
  p.scene(T[0], T[1], `${NIGHT(p)}<div style="position:absolute;inset:0;overflow:hidden">${rain(p, T[0], T[1] + 0.6, { seed: 12, n: 50 })}</div>
    ${card(p, `${mono('NEAR RIDGE · JUSTICE AGYEPONG’S HOUSE')}${H(p, '“Justice Koranteng-Addow has been taken ill to *Ridge Hospital.*”', T[0] + 0.3, 46)}`, T[0] + 0.1, { x: 110, y: 110, w: 1100 })}
    ${photo(p, person('ahenema'), b('his native sandals'), { x: 1260, y: 120, w: 520, rot: -4, grey: true, caption: 'AHENEMA · NATIVE SANDALS' })}
    ${p.chip('the kind worn to funerals', b('the kind worn'), { kind: 'chip gold', x: 1250, y: 600 })}
    ${p.chip('as his son Kwabena, then 19, later told JoyNews', b('as his son'), { kind: 'chip light', x: 110, y: 480 })}
    ${art(p, 'plate', b('his supper left'), { x: 300, y: 620, w: 420, rot: 3, life: 'bob', until: T[1], sfx: '/home/user/gcp/ed1/media/sfx/glass.wav', db: -20 })}
    ${p.chip('his supper left unfinished on the table', b('his supper left'), { kind: 'chip red', x: 760, y: 820 })}`, { bg: 'none', enter: 'wipeL', drift: 0.03 });
  // 3 — Dzorwulu: the man in a smock, the curfew pass
  p.scene(T[1], T[2], `${NIGHT(p)}<div style="position:absolute;inset:0;overflow:hidden">${rain(p, T[1], T[2] + 0.6, { seed: 13, n: 50 })}</div>
    ${roadSign(p, T[1] + 0.05, 'DZORWULU', { x: 1240, y: 170, w: 560 })}
    ${card(p, `${mono('DZORWULU · MRS JEMIMA ACQUAH')}${H(p, 'A man in a smock. *A pass to go anywhere during curfew.*', T[1] + 0.3, 48)}`, T[1] + 0.1, { x: 110, y: 110, w: 1000 })}
    ${stack(p, [['“I came in a broadcasting vehicle”', b('a broadcasting vehicle'), 'chip light'], ['“your husband is wanted at Burma Camp”', b('burma camp'), 'chip red']], { x: 110, y: 760 })}
    ${card(p, `<div class="mono" style="font-size:22px;font-weight:700;letter-spacing:.2em;color:var(--red)">CURFEW PASS</div><div class="elite" style="font-size:30px">Valid: ANYWHERE · ALL HOURS</div>`, b('carried a pass'), { x: 110, y: 470, w: 640, rot: -3 })}`, { bg: 'none', enter: 'push', drift: 0.03 });
  fx(p, 'car-door.wav', b('a broadcasting vehicle') + 0.6, -12); fx(p, 'rustle.wav', b('his native sandals') + 0.1, -16);
  // 4 — the route, hand-drawn on newsprint; fire
  const R = [[520, 640], [560, 470], [1430, 300]], tD = b('all four were driven');
  const fire = p.id_('fi'); p.tl.push(`tl.fromTo("#${fire}", {opacity:0, scale:.5}, {opacity:1, scale:1, duration:1.0, ease:"power2.out"}, ${r3(b('set alight'))});`); p.tl.push(`tl.to("#${fire}", {scale:1.12, opacity:.8, duration:.3, ease:"sine.inOut", repeat:6, yoyo:true, immediateRender:false}, ${r3(b('set alight') + 1)});`); p.ev(b('set alight'));
  const mapBg = `<div style="position:absolute;inset:0;background:#EFE4C8"></div><div style="position:absolute;inset:0;background:url(assets/papers-bg.jpg) center/cover;opacity:.12"></div>
    <svg style="position:absolute;left:0;top:0" width="1920" height="1080"><path d="M80 900 C 400 860, 700 920, 1000 860 S 1500 820, 1860 860" fill="none" stroke="#B9AD8E" stroke-width="3" stroke-dasharray="12 10"/>
      <text x="90" y="960" font-family="Special Elite, monospace" font-size="26" fill="#8A7E66">ACCRA · the coast</text></svg>
`;
  const marks = (at0) => [['RIDGE', R[0], T[0]], ['DZORWULU', R[1], T[1]], ['BUNDASE RANGE ✝', R[2], b('the bundase military')]].map(([l, [x, y], at]) => { const id = p.id_('mk'); if (at0 != null) p.grow(id, Math.max(at0, at), { preset: 'snappy', from: 0.5, dy: 10 }); return `<div id="${id}" style="position:absolute;left:${x - 10}px;top:${y - 10}px"><div style="width:20px;height:20px;border-radius:50%;background:#A4241B;border:3px solid #1A1612"></div><div class="elite" style="position:absolute;left:28px;top:-14px;white-space:nowrap;font-size:34px">${l}</div></div>`; }).join('');
  p.scene(T[2], tS, `${mapBg}${thread(p, tD, R, { dur: tS - tD - 0.2 })}${marks(T[2])}
    <div class="elite" style="position:absolute;left:300px;top:720px;font-size:30px;color:#8A7E66">ACCRA ·</div>
    ${routeCar(p, R, tD, tS - 0.1, { w: 190 })}
    ${card(p, `${mono('EAST ONTO THE ACCRA PLAINS')}${H(p, 'All four, *driven east.*', T[2] + 0.2, 52)}`, T[2] + 0.1, { x: 110, y: 110, w: 980 })}`, { bg: 'none', enter: 'wipeU', drift: 0.02 });
  fx(p, 'jeep-engine.wav', tD - 0.3, -15, tS - tD + 0.5); fx(p, 'car-voices.wav', tD + 0.2, -19, tS - tD); fx(p, 'car-door.wav', tD - 0.2, -12);
  // the range: four tied to stakes in the headlights; wind, a heartbeat, held silence — then the volley
  const flash = p.id_('mf');
  [0, 0.05, 0.11].forEach((d, i) => { p.tl.push(`tl.set("#${flash}", {opacity:${i === 1 ? 0.35 : 0.6}}, ${r3(b('and shot') + 0.22 + d)});`); p.tl.push(`tl.set("#${flash}", {opacity:0}, ${r3(b('and shot') + 0.255 + d)});`); });
  const push = p.id_('pu'); p.tl.push(`tl.fromTo("#${push}", {scale:1}, {scale:1.08, duration:${r3(tF - tS + 0.6)}, ease:"none"}, ${r3(tS)});`);
  p.scene(tS, tF, film82(p, tS, tF, `<div id="${push}" class="wrap" style="transform-origin:50% 60%"><div style="position:absolute;inset:0;background:linear-gradient(180deg,#101010 0%,#1C1C1C 55%,#2A2A2A 62%,#141414 100%)"></div>
      <div style="position:absolute;left:0;right:0;top:120px;height:760px;background:radial-gradient(ellipse 55% 60% at 50% 55%, rgba(235,235,235,.85), rgba(200,200,200,.35) 45%, rgba(0,0,0,0) 80%)"></div>
      <div style="position:absolute;left:0;right:0;top:800px;bottom:0;background:linear-gradient(180deg,#2A2A2A,#0A0A0A)"></div>
      ${[0, 1, 2, 3].map((k) => `<div style="position:absolute;left:${380 + k * 300}px;top:300px">${stakeSilhouette(250, k)}</div>`).join('')}</div>
      <div id="${flash}" style="position:absolute;inset:0;background:#FFFFFF;opacity:0"></div>`, { seed: 83, sound: false }), { bg: 'none', enter: 'cut', drift: 0 });
  fx(p, 'range-night.wav', tS, -20, tF - tS + 0.8); fx(p, SFX1 + '/heartbeat.wav', tS + 0.15, -18, b('and shot') - tS + 0.1);
  fx(p, 'volley.wav', b('and shot') + 0.22, -3);
  p.scene(tF, T[3], `${mapBg}${marks(null)}<svg style="position:absolute;left:0;top:0" width="1920" height="1080"><path d="M${R.map((q) => q.join(' ')).join(' L')}" fill="none" stroke="#A4241B" stroke-width="5" stroke-linecap="round"/></svg>
    <div id="${fire}" style="position:absolute;left:1340px;top:180px;width:200px;height:200px;border-radius:50%;background:radial-gradient(circle, #FFD36A 0%, #E8622C 45%, rgba(164,36,27,0) 70%);opacity:0"></div>
    ${card(p, `${mono('BUNDASE · THE ACCRA PLAINS')}${H(p, 'To hide *what had been done.*', tF + 0.2, 52)}`, tF + 0.1, { x: 110, y: 110, w: 980 })}
    ${p.chip('doused in petrol and set alight — to hide what had been done', b('their bodies were') + 0.3, { kind: 'chip red', x: 110, y: 760 })}`, { bg: 'none', enter: 'cut', drift: 0.02 });
  fx(p, 'fire.wav', b('set alight'), -12); fx(p, 'thunder.wav', b('the sky opened') - 0.2, -8);
  // 5 — the rain kept the evidence
  p.scene(T[3], T[4], `${NIGHT(p)}<div style="position:absolute;inset:0;overflow:hidden">${rain(p, T[3], T[4] + 0.6, { seed: 14, n: 140, alpha: .7 })}</div>
    ${card(p, `${H(p, 'A rainstorm put the fires out *before they could finish.*', T[3] + 0.2, 56)}`, T[3] + 0.1, { x: 110, y: 120, w: 1200 })}
    ${p.chip('days later, the charred remains were found', b('days later'), { kind: 'chip light', x: 110, y: 460 })}
    ${painNote(p, b('the thing pain'), { x: 1380, y: 330 })}
    ${card(p, `<div style="font-family:'Playfair Display',serif;font-size:50px;line-height:1.15">The rain did what the curfew would not do: <b style="color:var(--red)">it kept the evidence.</b></div>`, b('the rain did'), { x: 110, y: 620, w: 1300 })}`, { bg: 'none', enter: 'iris', drift: 0.03 });
  fx(p, 'hiss.wav', T[3] + 0.2, -8);
  // 6 — condemnation; the Board; the logbook
  p.scene(T[4], T[5], `${photoCard(p, T[4] + 0.1, { x: 110, y: 80, w: 860, name: 'Chairman Rawlings', meta: '“hideous acts of terrorism” · denied any part', img: person('rawlings'), pw: 0.24 })}
    ${p.stamp('CONDEMNED · DENIED', b('and denied that'), { x: 480, y: 330, rot: -4, size: 36 })}
    ${timeline(p, [['30 JUN 1982', 'abductions', T[4] + 0.4], ['DAYS LATER', 'bodies found', T[4] + 0.8], ['15 JUL 1982', 'Special Investigation Board', b('on the fifteenth of july')]], { t0: T[4] + 0.3, y: 940 })}
    ${fileCard(p, b('chaired by a former'), { x: 1010, y: 120, w: 800, rot: 1, name: 'Special Investigation Board', meta: 'chair: former Chief Justice Samuel Azu Crabbe', line: 'police team led by Chief Supt Jacob Jebuni Yidana' })}
    ${art(p, 'logbook', b('broke the case'), { x: 640, y: 440, w: 480, rot: -3, life: 'bob', until: T[5], sfx: SFX1 + '/paper-slap.wav' })}
    ${p.stamp('BROKEN BY A LOGBOOK', b('with a logbook'), { x: 1180, y: 560, rot: -6, size: 44 })}`, { enter: 'wipeL' });
  // 7 — the jeeps, the signature, the names
  const t7 = b('after about three months') - 0.1;
  p.scene(T[5], t7, `${film82(p, T[5], t7, jeepShot(p, T[5], t7, { seed: 9 }), { seed: 85 })}
    ${card(p, `${mono('TEMA PORT · 1982')}${H(p, 'New Fiat Campagnola jeeps, *taken out.*', T[5] + 0.2, 50)}`, T[5] + 0.1, { x: 110, y: 80, w: 1000 })}`, { bg: 'none', enter: 'cut', drift: 0 });
  p.scene(t7, T[6], `${TABLE([700, 560])}
    ${art(p, 'logbook', t7 + 0.1, { x: 200, y: 440, w: 560, rot: -3, life: 'bob', until: T[6], sfx: SFX1 + '/paper-slap.wav' })}
    ${card(p, `${mono('THE VEHICLE LOG')}${H(p, 'Three months of searching, *one signature.*', t7 + 0.2, 50)}`, t7 + 0.1, { x: 110, y: 90, w: 1000 })}
    ${fileCard(p, b('the signature of'), { x: 1080, y: 300, w: 720, rot: -2, red: true, name: 'L/Cpl Samuel Amedeka', meta: 'the signature in the log' })}
    ${p.stamp('SIGNED OUT', b('the signature of') + 0.5, { x: 560, y: 380, rot: -8, size: 46 })}
    ${stack(p, [['Michael Senya', b('michael senya'), 'chip light'], ['Johnny Dzandu', b('johnny dzandu'), 'chip light'], ['Tekpor Hekli', b('tekpor hekli'), 'chip light'], ['…and above them: Amartey Kwei', b('and the man above'), 'chip red']], { x: 1100, y: 620 })}`, { bg: 'none', enter: 'push', drift: 0.02 });
  for (let k = 0; k < 3; k++) fx(p, '/home/user/gcp/project/media/sfx/page-turn-2.mp3', t7 + 0.4 + k * 0.35, -16);
  fx(p, '/home/user/gcp/project/media/sfx/pen-1.mp3', b('the signature of') + 0.2, -12);
  // 8 — the world that week: Buenos Aires
  p.scene(T[6], s.dur, `<div style="position:absolute;inset:0;background:linear-gradient(180deg,#5B5650 0%,#2E2B28 60%,#1E1C1A 100%)"></div>
    <svg style="position:absolute;left:0;top:0" width="1920" height="1080"><path d="M0 760 L1920 760" stroke="#6E6862" stroke-width="3"/><path d="M860 760 L880 420 L960 380 L1040 420 L1060 760 Z" fill="#3A3633"/><circle cx="960" cy="360" r="40" fill="#3A3633"/>
      ${Array.from({ length: 12 }, (_, i) => `<path d="M${120 + i * 150} 760 L${140 + i * 150} 560" stroke="#3A3633" stroke-width="10"/>`).join('')}</svg>
    ${card(p, `${mono('THE WORLD THAT WEEK')}<div class="elite" style="font-size:46px;margin-top:8px">1 July 1982, Buenos Aires.</div>`, T[6] + 0.1, { x: 110, y: 110, w: 980 })}
    ${photoCard(p, b('general reynaldo'), { x: 1080, y: 110, w: 740, name: 'Gen. Reynaldo Bignone', meta: 'takes charge of a junta that has just lost the Falklands War', img: person('bignone'), pw: 0.3 })}
    ${card(p, `<div style="font-family:'Playfair Display',serif;font-size:48px;line-height:1.15">The same question as ours: <b style="color:var(--red)">who gave the orders?</b></div>`, b('argentinas question'), { x: 110, y: 560, w: 1200 })}
    ${p.chip('three years later, a civilian court put the junta’s commanders on trial', b('three years later'), { kind: 'chip gold', x: 110, y: 860 })}`, { bg: 'none', enter: 'wipeU', drift: 0.03 });
  return p;
}

// ---------------------------------------------------------------------------
// THE PALAVA DESK — "Four rooms, four answers": the folders open one by one; split cards for every claim and denial.
export function palava() {
  const [p, c, s] = make('palava');
  const b = (...q) => cs(c, ...q);
  const R1 = b('room one'), R2 = b('room two'), R3 = b('room three'), TP = b('then came a tape'), R4 = b('room four'), JN = b('that june'), IR = b('in its report'), BD = b('both men denied'), ENDQ = b('we print every');
  const L = ['INVESTIGATION BOARD · 1982', 'ATTORNEY-GENERAL · 1983', 'TRIBUNAL · 1983', 'RECONCILIATION COMMISSION · 2004'];
  const NOTE = ['MASTERMIND:<br>TSIKATA', 'EVIDENCE<br>TENUOUS', 'FIVE<br>GUILTY', 'CO-CONSPIRATOR<br>· AND HIGHER'];
  const room = (i, at, extra) => `${TABLE([960, 520])}${L.map((l, j) => folder(p, null, l, { x: 120 + j * 440, y: 330, w: 330, rot: [-3, 2, -1, 3][j], note: j < i ? NOTE[j] : j === i ? NOTE[j] : '<span style="font-size:20px">~~ ~~~</span>', noteAt: j === i ? at + 0.4 : null, noteSize: 30 })).join('')}${extra}`;
  // 0 — intro
  p.scene(0, R1 - 0.1, `${room(-1, 0, '')}${card(p, `${mono('THE PALAVA DESK')}${H(p, 'Four rooms, *in the order their doors opened.*', 0.2, 56)}`, 0.1, { x: 110, y: 90, w: 1100 })}
    ${lane(p, c, [['and i will take', 'four rooms', 'ink'], ['the four rooms', 'one question'], ['their doors opened', 'in order', 'red']], { until: R1 - 0.1 })}`, { bg: 'none', enter: 'cut', drift: 0.02 });
  // 1 — the Board
  p.scene(R1 - 0.1, R2 - 0.1, `${room(0, R1, `${card(p, `${mono('ROOM ONE · THE INVESTIGATION BOARD')}${H(p, 'Hatched with the connivance of *members of the Council.*', R1 + 0.3, 44)}`, R1, { x: 110, y: 60, w: 1200 })}
    ${p.chip('ten recommended for prosecution', b('recommended ten'), { kind: 'chip light', x: 110, y: 900 })}
    ${photoCard(p, b('and named captain'), { x: 1130, y: 700, w: 680, rot: -2, red: true, name: 'Capt. Kojo Tsikata', meta: 'PNDC national security chief · named “the mastermind”', img: person('tsikata'), pw: 0.26 })}
    ${p.chip('no evidence Rawlings or his wife knew in advance', b('it also said'), { kind: 'chip gold', x: 110, y: 990 })}
    ${lane(p, c, [['the plot was hatched', '“the plot was hatched…”'], ['members of the council', '…members of the Council', 'red'], ['national security chief', 'PNDC security chief'], ['as the mastermind', '“THE MASTERMIND”', 'red'], ['or his wife', 'no evidence they knew', 'ink']], { until: R2 - 0.1 })}`)}`, { bg: 'none', enter: 'cut', drift: 0.02 });
  // 2 — the Attorney-General
  p.scene(R2 - 0.1, R3 - 0.1, `${room(1, R2, `${card(p, `${mono('ROOM TWO · THE ATTORNEY-GENERAL, GEORGE AIKINS')}${H(p, 'Prosecuted five. *Declined the rest.*', R2 + 0.3, 50)}`, R2, { x: 110, y: 60, w: 1200 })}
    ${p.chip('published the Board’s report with his own commentary', b('he published'), { kind: 'chip light', x: 110, y: 900 })}
    ${p.chip('evidence against Tsikata “tenuous” — it rested on Amartey Kwei’s word', b('calling the evidence'), { kind: 'chip red', x: 110, y: 990 })}
    ${lane(p, c, [['his own commentary', '+ his own commentary'], ['prosecuted five', 'prosecuted: five', 'red'], ['declined to prosecute', 'declined: the rest', 'ink'], ['tenuous', '“TENUOUS”', 'red']], { until: R3 - 0.1 })}`)}`, { bg: 'none', enter: 'cut', drift: 0.02 });
  // 3 — the Tribunal
  const t3b = b('on the ninth of august') - 0.1, t3c = b('on monday the fifteenth') - 0.1, t3d = b('amedeka escaped') - 0.1;
  p.scene(R3 - 0.1, t3b, `${room(2, R3, `${card(p, `<div class="elite" style="font-size:36px">OLD STATE HOUSE · CASE No. 24/83 · from 20 July</div>${mono('ROOM THREE · NATIONAL PUBLIC TRIBUNAL · chair George Agyekum')}`, R3, { x: 110, y: 60, w: 1300 })}
    ${p.chip('Amartey Kwei named Captain Tsikata', b('in that room'), { kind: 'chip red', x: 110, y: 820 })}
    ${p.chip('Tsikata gave evidence and denied it', b('captain tsikata gave'), { kind: 'chip light', x: 110, y: 905 })}
    ${p.chip('Kwei declined to cross-examine him', b('declined to cross-examine'), { kind: 'chip gold', x: 110, y: 990 })}
    ${photo(p, person('amartey-kwei-mic'), b('in that room'), { x: 1330, y: 640, w: 480, rot: 3, grey: true, caption: 'AMARTEY KWEI, AT THE MICROPHONE' })}
    ${lane(p, c, [['national public tribunal', 'National Public Tribunal'], ['old state house', 'Old State House', 'ink'], ['twentieth of july', 'from 20 July 1983', 'red']], { until: t3b })}`)}`, { bg: 'none', enter: 'cut', drift: 0.02 });
  p.scene(t3b, t3c, `${quote(p, t3b + 0.2, 'I am not a murderer, but there is a brain behind this: a national assignment authorised by the PNDC.', 'TEKPOR HEKLI TO THE TRIBUNAL, 9 AUGUST 1983', { x: 150, y: 260, w: 1500, size: 58 })}
    ${p.chip('he refused to open his defence', b('refused to open'), { kind: 'chip red', x: 150, y: 740 })}
    ${lane(p, c, [['brain behind this', '“a brain behind this”', 'red'], ['national assignment', '“a national assignment”']], { x: 150, y: 840, w: 900, until: t3c })}`, { enter: 'wipeL' });
  const vfl = p.id_('vf'); p.tl.push(`tl.set("#${vfl}", {opacity:.5}, ${r3(b('firing squad') + 0.35)});`); p.tl.push(`tl.set("#${vfl}", {opacity:0}, ${r3(b('firing squad') + 0.42)});`);
  const NM5 = ['AMARTEY KWEI', 'DZANDU', 'SENYA', 'HEKLI', 'AMEDEKA'];
  const chairs = [0, 1, 2, 3, 4].map((i) => figure(p, 'seat', i === 4 ? b('amedeka escaped') : t3c + 0.3 + i * 0.25, { x: 110 + i * 240, y: 470, w: 200, k: i, empty: i === 4 })
    + `<div class="mono" style="position:absolute;left:${110 + i * 240}px;top:810px;width:200px;text-align:center;font-size:20px;font-weight:700;letter-spacing:.1em;color:${i === 4 ? 'var(--red)' : 'var(--ink)'}">${NM5[i]}</div>`).join('');
  p.scene(t3c, TP - 0.1, `${card(p, `${mono('MONDAY, 15 AUGUST 1983')}${H(p, 'All five guilty, sentenced to death. *Four died by firing squad.*', t3c + 0.2, 48)}`, t3c + 0.1, { x: 110, y: 90, w: 1500 })}
    ${chairs}<div id="${vfl}" style="position:absolute;inset:0;background:#FFF;opacity:0;pointer-events:none;z-index:50"></div>
    ${p.chip('Hekli: shot two days before the verdict, under a separate sentence', b('who had in fact'), { kind: 'chip red', x: 110, y: 380 })}
    ${p.chip('the Commission: a gross violation of his right to a fair trial', b('which the reconciliation'), { kind: 'chip gold', x: 110, y: 880 })}
    ${p.stamp('ESCAPED', b('amedeka escaped') + 0.2, { x: 1030, y: 560, rot: -8, size: 42 })}
    ${p.chip('Kwamena Ahwoi (2020): believed still outside Ghana', b('kwamena ahwoi'), { kind: 'chip light', x: 110, y: 970 })}
    ${lane(p, c, [['found guilty', 'FIVE GUILTY', 'red'], ['sentenced to death', 'sentenced to death', 'ink'], ['firing squad', 'four executed', 'red'], ['separate sentence', 'a separate sentence'], ['june jailbreak', 'the June jailbreak', 'ink'], ['wrote in 2020', 'Ahwoi · 2020']], { x: 1300, y: 260, w: 520, until: TP - 0.1 })}`, { enter: 'push' });
  fx(p, 'range-night.wav', b('sentenced to death') - 0.2, -24, b('firing squad') - b('sentenced to death') + 1.2); fx(p, 'volley.wav', b('firing squad') + 0.35, -6);
  // the tape
  const play = b('pronounced captain');
  p.scene(TP - 0.1, R4 - 0.1, `${TABLE([800, 560])}
    ${art(p, 'cassette', TP, { x: 1300, y: 90, w: 440, rot: -4, life: 'bob', until: R4, sfx: '/home/user/gcp/ed5/media/sfx/cassette.wav', db: -8 })}
    ${card(p, `${mono('THEN CAME A TAPE')}${H(p, 'At the firing range, *a recorder.*', TP + 0.2, 50)}`, TP + 0.1, { x: 110, y: 80, w: 980 })}
    ${split(p, play - 0.3, ['RAWLINGS TOLD THE COMMISSION', 'Kwei, tied to the stake, <b>pronounced Captain Tsikata innocent</b>; the Daily Graphic reported he had cleared him.'], ['A WITNESS AT THE RANGE', 'What he heard on the tape was Kwei <b>asking for an estate house</b> for his wife and child.'], { y: 560, atB: b('but a witness') })}
    ${p.stamp('“MUST HAVE BEEN DOCTORED” — THE COMMISSION', b('the commission concluded'), { x: 520, y: 960, rot: -3, size: 34 })}
    ${lane(p, c, [['was executed', 'the morning of the execution', 'ink'], ['with a recorder', 'a recorder'], ['daily graphic', 'Daily Graphic: “cleared”', 'red'], ['estate house', '“an estate house”'], ['doctored', 'DOCTORED?', 'red']], { x: 110, y: 330, w: 900, until: R4 - 0.1 })}`, { bg: 'none', enter: 'wipeU', drift: 0.02 });
  // room four — 2004
  const fp = realImg('former-parliament');
  p.scene(R4 - 0.1, JN - 0.1, `${room(3, R4, '')}<div style="position:absolute;inset:0;background:rgba(10,8,6,.55)"></div>
    ${card(p, `${mono('ROOM FOUR · TWENTY-ONE YEARS LATER')}${H(p, 'The National Reconciliation Commission.', R4 + 0.3, 50)}`, R4, { x: 110, y: 60, w: 1100 })}
    ${photo(p, fp, b('on thursday the twelfth'), { x: 1080, y: 320, w: 720, rot: 2, grey: true, caption: 'OLD PARLIAMENT HOUSE, ACCRA · archive' })}
    ${photo(p, person('kufuor'), b('president kufuor'), { x: 1540, y: 120, w: 250, rot: 4, grey: true, caption: 'PRES. J. A. KUFUOR' })}
    ${card(p, `<div class="elite" style="font-size:32px">THURSDAY, 12 FEBRUARY 2004 · OLD PARLIAMENT HOUSE</div>`, b('on thursday the twelfth'), { x: 110, y: 330, w: 900, rot: -1 })}
    ${stack(p, [['Rawlings, under subpoena · about 30 minutes', b('under subpoena'), 'chip light'], ['crowds pressing at the gates', b('with crowds pressing'), 'chip light'], ['“I no longer have the tape”', b('he said he no longer'), 'chip red']], { x: 110, y: 560 })}
    ${lane(p, c, [['twenty-one years', '21 years later', 'ink'], ['president kufuor', 'set up under President Kufuor'], ['libel case', 'last seen: a libel case', 'red']], { x: 110, y: 860, w: 900, until: JN - 0.1 })}`, { bg: 'none', enter: 'cut', drift: 0.02 });
  fx(p, SFX1 + '/murmur.wav', b('with crowds pressing'), -16);
  // Adabuga v Asamoah (equal halves)
  p.scene(JN - 0.1, IR - 0.1, `${card(p, `<div class="elite" style="font-size:36px">JUNE 2004</div>`, JN, { x: 110, y: 90, w: 420 })}
    ${photo(p, person('adabuga'), JN + 0.4, { x: 600, y: 20, w: 200, rot: -3, grey: true, caption: 'M. ADABUGA' })}
    ${split(p, JN + 0.3, ['EX-CORPORAL MATTHEW ADABUGA', 'Said Rawlings and Captain Tsikata were <b>the real killers</b>, and that he was with Rawlings when Amartey Kwei came to report the job done.'], ['OBED ASAMOAH, FOR TSIKATA', '<b>Attacked his credibility</b>, and put to him Kwei’s own statement, which placed Adabuga nowhere near.'], { y: 300, atB: b('captain tsikatas lawyer') })}
    ${lane(p, c, [['took part in', 'claimed a role in the 1981 coup'], ['the real killers', '“the real killers”', 'red'], ['report the job', '“the job done”', 'ink'], ['credibility', 'credibility attacked'], ['nowhere near', '“nowhere near”', 'red']], { x: 150, y: 860, w: 1000, until: IR - 0.1 })}`, { enter: 'wipeL' });
  // the Commission's finding
  p.scene(IR - 0.1, BD - 0.1, `${room(3, IR - 3, `${card(p, `${mono('THE COMMISSION’S REPORT · OCTOBER 2004')}${H(p, 'The captain: *a co-conspirator.* And higher:', IR + 0.2, 48)}`, IR, { x: 110, y: 60, w: 1300 })}
    ${quote(p, b('without chairman'), 'Without Chairman Rawlings’s express orders or tacit approval, the operational pass would not have been issued to Amedeka and his gang.', 'NATIONAL RECONCILIATION COMMISSION', { x: 150, y: 600, w: 1620, size: 40 })}
    ${lane(p, c, [['co-conspirator', 'CO-CONSPIRATOR', 'red'], ['pointed higher', '…and higher', 'ink'], ['tacit approval', '“express orders or tacit approval”'], ['operational pass', 'the operational pass', 'red']], { until: BD - 0.1 })}`)}`, { bg: 'none', enter: 'cut', drift: 0.02 });
  // both denied
  p.scene(BD - 0.1, s.dur, `${split(p, BD + 0.2, ['CAPTAIN KOJO TSIKATA', '“In no way involved” in any conspiracy to kidnap and murder the judges; the Board turned a murder inquiry into <b>a political conspiracy against him.</b>'], ['JERRY RAWLINGS', 'Called the allegations <b>“atrocious fabrications”</b>; in 2018 asked why he would want to kill judges years later, when tempers had cooled.'], { y: 200, atB: b('jerry rawlings called') })}
    ${p.stamp('DENIED', BD + 0.6, { x: 790, y: 560, rot: -8, size: 100 })}
    ${card(p, `<div class="mono" style="font-size:26px;font-weight:700">Rawlings d. 12 Nov 2020 · Tsikata d. 20 Nov 2021</div>`, b('rawlings died'), { x: 150, y: 820, w: 900 })}
    ${p.chip('We print every room, chale — you weigh them.', ENDQ, { kind: 'chip red', x: 1100, y: 840 })}
    ${lane(p, c, [['kidnap and murder', '“in no way involved”', 'ink'], ['atrocious fabrications', '“atrocious fabrications”', 'red'], ['in 2018', 'JoyNews documentary · 2018'], ['in 2021', 'both died untried', 'ink']], { x: 150, y: 90, w: 900, until: ENDQ })}
    ${st1(p, 'scales-balance', ENDQ + 0.2, { x: 1560, y: 560, w: 220, life: 'sway', until: s.dur })}
    ${p.stamp('“A POLITICAL CONSPIRACY”', b('and that the board'), { x: 160, y: 690, rot: 3, size: 30 })}
    ${p.stamp('“WHEN TEMPERS HAD COOLED”', b('when tempers had'), { x: 1100, y: 690, rot: -3, size: 30 })}`, { enter: 'iris' });
  return p;
}

// ---------------------------------------------------------------------------
// THEN v NOW — then: a curfew pass at night; now: the fight over judges in daylight. Torkornoo (both sides, no
// verdict), Martyrs' Day at the Supreme Court, and the 1%: no court has ever ruled on who gave the order.
export function thennow() {
  const [p, c, s] = make('thennow');
  const b = (...q) => cs(c, ...q);
  const t2 = b('on the first of september') - 0.1, t3 = b('the government says') - 0.1, t4 = b('on the thirtieth of june') - 0.1, t5 = b('and here is the item') - 0.1;
  const sc = realImg('supreme-court'), sc2 = realImg('supreme-court-2006');
  p.scene(0, t2, `<div style="position:absolute;left:0;top:0;width:960px;height:1080px;overflow:hidden">${NIGHT(p)}<div style="position:absolute;inset:0;overflow:hidden">${rain(p, 0, t2 + 0.6, { n: 30, alpha: .35, seed: 41 })}</div>
      ${card(p, `<div class="mono" style="font-size:22px;font-weight:700;letter-spacing:.2em;color:var(--red)">CURFEW PASS · 1982</div><div class="elite" style="font-size:30px">Valid: ANYWHERE · ALL HOURS</div>`, b('curfew pass') - 0.2, { x: 120, y: 640, w: 620, rot: -4 })}</div>
    <div style="position:absolute;left:960px;top:0;width:960px;height:1080px;overflow:hidden;background:#EAF0F4">${sc ? `<img src="${p.asset(sc)}" style="width:100%;height:100%;object-fit:cover;filter:saturate(1.1)">` : ''}</div>
    ${card(p, `${mono('THEN · 1982')}${H(p, 'Danger came at night, *with a curfew pass.*', 0.2, 46)}`, 0.1, { x: 80, y: 110, w: 800 })}
    ${card(p, `${mono('NOW · 2026')}${H(p, 'The fight over judges *happens in daylight.*', b('now the fight'), 46)}`, b('now the fight') - 0.1, { x: 1040, y: 110, w: 800 })}
    ${lane(p, c, [['at night', 'at night', 'ink']], { x: 80, y: 420, w: 800, until: t2 })}`, { bg: 'none', enter: 'cut', drift: 0.02 });
  rainBed(p, 0, t2 * 0.5, -30); fx(p, 'key-lock.wav', b('curfew pass'), -16);
  p.scene(t2, t3, `${photoCard(p, t2 + 0.1, { x: 110, y: 100, w: 940, name: 'Chief Justice Gertrude Torkornoo', meta: 'removed 1 September 2025 · the first since 1992', line: 'through the Constitution’s process for stated misbehaviour', img: person('torkornoo'), pw: 0.24 })}
    ${timeline(p, [['1 SEP 2025', 'removed', t2 + 0.6], ['24 JUN 2026', 'ECOWAS Court: challenge dismissed', b('the ecowas court')], ['2 JUL 2026', 'Supreme Court: dismissed', b('our supreme court')]], { t0: t2 + 0.4, y: 900 })}
    ${sc2 ? photo(p, sc2, t2 + 0.6, { x: 1120, y: 140, w: 680, rot: 2, caption: 'SUPREME COURT OF GHANA, ACCRA' }) : ''}
    ${lane(p, c, [['became the first', 'the first since 1992', 'red'], ['stated misbehaviour', '“stated misbehaviour”'], ['threw out her', 'challenges dismissed', 'ink']], { x: 110, y: 560, w: 900, until: t3 })}`, { enter: 'wipeL' });
  p.scene(t3, t4, `${split(p, t3 + 0.1, ['THE GOVERNMENT', 'Says <b>due process was followed.</b>'], ['THE OPPOSITION NPP', 'Says it <b>fears for the independence</b> of our judiciary.'], { y: 260, atB: b('the opposition npp') })}
    ${p.stamp('NO VERDICT', b('no verdict from'), { x: 760, y: 700, rot: -6, size: 90 })}`, { enter: 'push' });
  const kb = p.id_('kb'), wb = b('while three busts');
  p.tl.push(`tl.fromTo("#${kb}", {scale:1.22, x:0, y:-40}, {scale:1.3, x:0, y:-60, duration:${r3(wb - t4)}, ease:"none"}, ${r3(t4)});`);
  p.tl.push(`tl.to("#${kb}", {scale:1.0, x:0, y:0, duration:${SP.heavy}, ease:"sp-heavy", immediateRender:false}, ${r3(wb)});`); p.ev(wb);
  p.scene(t4, t5, `<div style="position:absolute;inset:0;background:#DCE4EA"></div><div id="${kb}" class="wrap" style="transform-origin:50% 55%"><img src="${p.asset(person('martyrs-busts'))}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 0%;filter:saturate(1.02) contrast(1.03)"></div>
    <div style="position:absolute;left:0;right:0;bottom:0;height:300px;background:linear-gradient(180deg,rgba(0,0,0,0),rgba(0,0,0,.45))"></div>
    ${card(p, `${mono('30 JUNE 2026 · THE 44TH MARTYRS’ DAY')}${H(p, 'Judges and lawyers *gathered again.*', t4 + 0.2, 52)}`, t4 + 0.1, { x: 110, y: 780, w: 960 })}
    ${p.chip('three busts in the forecourt of the Supreme Court looked on', wb, { kind: 'chip light', x: 110, y: 680 })}`, { bg: 'none', enter: 'wipeU', drift: 0 });
  fx(p, '/home/user/gcp/ed1/media/sfx/bell.wav', b('judges and lawyers'), -18);
  p.scene(t5, s.dur, `<div style="position:absolute;left:110px;top:110px;right:110px;bottom:110px;border:5px dashed var(--ink);background:#FCF5E8"></div>
    <div class="hl" style="left:190px;top:160px;width:1540px">${p.kicker('CLASSIFIED · THE 1%', t5 + 0.1)}<h1 style="font-size:70px">${p.words(p.id_('cl'), 'In forty-four years, *no court has ruled on who gave the order.*', t5 + 0.25)}</h1></div>
    ${split(p, b('in forty-four years') + 0.3, ['THE COURTS · THE HANDS', 'Every verdict was against <b>the men who carried it out</b> and <b>the Council member who arranged it.</b>'], ['A BOARD AND A COMMISSION · THE ORDERS', 'Not courts. “Ours was not a law court” — <b>Archbishop Charles Palmer-Buckle</b>, commissioner.'], { y: 450, atB: b('whether anyone above') })}
    ${p.chip('the two men they pointed to died without ever being tried', b('and the two men'), { kind: 'chip red', x: 190, y: 840 })}
    ${p.stamp('E NO BE SMALL THING', b('e no be small'), { x: 1130, y: 920, rot: -6, size: 46 })}
    ${p.stamp('NOT COURTS', b('which are not courts'), { x: 1400, y: 360, rot: 6, size: 34 })}
    ${p.stamp('NO COURT HAS RULED', b('so no court in'), { x: 190, y: 940, rot: -3, size: 36 })}`, { enter: 'iris' });
  return p;
}

// ---------------------------------------------------------------------------
// THE TEAM ASIDE — past midnight, rain easing: Aba, The Restless, introduced; Amo beside her. Hands only.
export function team() {
  const [p, c, s] = make('team');
  const b = (...q) => cs(c, ...q);
  const t2 = b('she came in tonight') - 0.1, t3 = b('then she did') - 0.1, t4 = b('near midnight') - 0.1, t5 = b('she has not given') - 0.1;
  const N = livingNest(p, 0, t2, { grade: 'night', truck: 36, seed: 57, start: { scale: 1.1, x: 0, y: 0 }, glassExtra: rain(p, 0, t2 + 0.6, { n: 50, alpha: .45, seed: 21 }) });
  N.aim([900, 560], 1.6, b('the handwriting') - 0.2);
  p.scene(0, t2, `${N.html}
    ${card(p, `${mono('BACK AT THE NEST · PAST MIDNIGHT')}${H(p, 'The handwriting belongs to… *the one you have not met.*', 0.3, 52)}`, 0.2, { x: 110, y: 110, w: 1000 })}
    ${nameCard(p, b('her name is aba'), { y: 520, role: 'THE RESTLESS', name: 'Aba' })}
    ${p.chip('she has always talked about leaving Ghana and never coming back', b('because for as long'), { kind: 'chip gold', x: 110, y: 760 })}`, { bg: 'none', enter: 'cut', drift: 0 });
  nestBed(p, 0, t2 + 0.4, -22); fx(p, 'drip.wav', 1.5, -22);
  p.scene(t2, t3, `${TABLE([900, 560])}
    ${art(p, 'phone', t2 + 0.2, { x: 1250, y: 160, w: 380, rot: 6, life: 'bob', until: t3, sfx: SFX + '/blip.wav' })}
    ${card(p, `${H(p, '“This is *exactly why.*”', b('this is exactly'), 80)}`, t2 + 0.3, { x: 110, y: 300, w: 980 })}`, { bg: 'none', enter: 'wipeU', drift: 0.02 });
  const L = ['INVESTIGATION BOARD · 1982', 'ATTORNEY-GENERAL · 1983', 'TRIBUNAL · 1983', 'RECONCILIATION COMMISSION · 2004'];
  const NOTE = ['MASTERMIND:<br>TSIKATA', 'EVIDENCE<br>TENUOUS', 'FIVE<br>GUILTY', 'CO-CONSPIRATOR<br>· AND HIGHER'];
  p.scene(t3, t4, `${TABLE([960, 520])}${L.map((l, j) => folder(p, null, l, { x: 120 + j * 440, y: 330, w: 330, rot: [-3, 2, -1, 3][j], note: NOTE[j], noteSize: 30, noteAt: t3 + 0.6 + j * 0.6 })).join('')}
    ${nameCard(p, b('amo the discerning'), { y: 90, role: 'THE DISCERNING · HER BEST FRIEND', name: 'Amo' })}
    ${p.chip('she read all four folders aloud to him, page by page', b('she read all four'), { kind: 'chip light', x: 900, y: 140 })}
    ${p.chip('page by page', b('page by page'), { kind: 'chip gold', x: 900, y: 880 })}`, { bg: 'none', enter: 'push', drift: 0.02 });
  for (let k = 0; k < 4; k++) fx(p, '/home/user/gcp/project/media/sfx/page-turn-2.mp3', t3 + 0.6 + k * 0.6, -18);
  const fifth = p.id_('f5'); p.grow(fifth, b('only room three'), { rot: -6, from: 0.3, preset: 'snappy', dy: -60 }); fx(p, SFX1 + '/paper-slap.wav', b('only room three') + 0.1, -10);
  p.scene(t4, t5, `${TABLE([1000, 520])}${folder(p, null, 'TRIBUNAL · 1983', { x: 760, y: 260, w: 420, rot: -1, note: 'FIVE<br>GUILTY', noteSize: 36 })}
    ${card(p, `${mono('NEAR MIDNIGHT · AMO’S ONE QUESTION')}${H(p, 'In which room did the accuser and the accused *stand before the same judges?*', t4 + 0.3, 44)}`, t4 + 0.1, { x: 110, y: 60, w: 1200 })}
    <div id="${fifth}" style="position:absolute;left:840px;top:700px;width:320px;padding:30px 16px;background:linear-gradient(180deg,#F8E36A,#F2D643);box-shadow:0 14px 22px -8px rgba(0,0,0,.6);text-align:center"><div class="hand" style="font-size:48px;line-height:1">ONLY ROOM 3</div></div>`, { bg: 'none', enter: 'wipeL', drift: 0.02 });
  p.scene(t5, s.dur, `${TABLE([960, 520])}
    ${art(p, 'phone', t5 + 0.1, { x: 1400, y: 220, w: 300, rot: -4, life: 'bob', until: s.dur, sfx: null })}<div id="${p.id_('dm')}" style="position:absolute;left:1430px;top:260px;width:240px;height:420px"></div>
    ${card(p, `${H(p, 'She has not given up on leaving… *but tonight she did not close the folders.*', t5 + 0.2, 50)}`, t5 + 0.1, { x: 110, y: 200, w: 1150 })}
    ${p.chip('more about Aba in good time', b('i will tell you more'), { kind: 'chip gold', x: 110, y: 700 })}`, { bg: 'none', enter: 'push', drift: 0.02 });
  return p;
}

// ---------------------------------------------------------------------------
// THE EDITOR'S NOTE — "The pass": a key turning; a wet padlock hanging open.
export function editor() {
  const [p, c, s] = make('editor');
  const b = (...q) => cs(c, ...q);
  const mid = b('a country protects') - 0.1;
  p.scene(0, mid, `${NIGHT(p)}<div style="position:absolute;inset:0;overflow:hidden">${rain(p, 0, mid + 0.6, { n: 30, alpha: .3, seed: 31 })}</div>
    ${card(p, `${mono('THE EDITOR’S NOTE · THE PASS')}${H(p, 'A lock protects nothing when the danger is *the one carrying the pass.*', b('the first lesson') - 0.2, 52)}`, 0.1, { x: 110, y: 120, w: 1100 })}
    ${art(p, 'padlock', 0.3, { x: 1320, y: 260, w: 420, rot: 6, life: 'sway', until: mid, sfx: '/home/user/gcp/ed5/media/sfx/key-lock.wav', db: -8 })}
    ${p.chip('before editing a paper: security systems', 0.8, { kind: 'chip light', x: 110, y: 560 })}
    ${p.chip('the first lesson of that trade', b('the first lesson'), { kind: 'chip gold', x: 110, y: 650 })}
    ${p.stamp('THE ONE CARRYING THE PASS', b('carrying the pass'), { x: 120, y: 760, rot: -3, size: 40 })}`, { bg: 'none', enter: 'cut', drift: 0.03 });
  p.scene(mid, s.dur, `${head(p, 'IN DAYLIGHT', mid + 0.1, 'A country protects its judges with *institutions that work in daylight.*', mid + 0.2, { size: 70, w: 1300 })}
    ${st1(p, 'scales-balance', mid + 0.5, { x: 1450, y: 520, w: 320, life: 'sway', until: s.dur })}`, { enter: 'wipeU' });
  return p;
}

// ---------------------------------------------------------------------------
// LETTERS PAGE — connect: one thing Ghana should do so every judge can rule without fear or favour.
export function letters() {
  const [p, c, s] = make('letters');
  const b = (...q) => cs(c, ...q);
  const q = b('what is one thing');
  const pc = p.id_('pc'); p.grow(pc, b('in 1982 the danger') - 0.2, { rot: -1, from: 0.7, preset: 'heavy' }); fx(p, 'kachunk.wav', b('in 1982 the danger'), -14);
  const TXT = 'Connect: in 1982 the danger to a judge came at night; in 2026 it comes through courtrooms and comment sections. What is one thing Ghana should do so every judge can rule without fear or favour?'.split(' ');
  const body = TXT.map((w, i) => { const id = p.id_('cw'), at = b('in 1982 the danger') + i * 0.17; p.tl.push(`tl.set("#${id}", {opacity:1}, ${r3(at)});`); if (i % 2 === 0) fx(p, 'key.wav', at, -24); if (i % 3 === 0) p.ev(at); return `<span id="${id}" style="opacity:0">${w}</span>`; }).join(' ');
  p.scene(0, s.dur, `${head(p, 'LETTERS PAGE', 0.1, 'This week: *connect.*', b('asks you to connect') - 0.1, { size: 96 })}
    <div id="${pc}" style="position:absolute;left:150px;top:380px;width:1080px;background:#FFFFFF;border-radius:18px;box-shadow:0 30px 60px -20px rgba(60,40,10,.45);padding:30px 36px">
      <div style="font-family:'GCP Round',sans-serif;font-size:22px;color:#606060">📌 Pinned by Gold Coast Palava</div>
      <div style="display:flex;gap:20px;margin-top:16px"><div style="width:64px;height:64px;border-radius:50%;background:var(--red);color:#FCF5E8;display:flex;align-items:center;justify-content:center;font-family:'Playfair Display',serif;font-weight:900;font-size:34px;flex:none">G</div>
        <div><div style="font-family:'GCP Round',sans-serif;font-weight:700;font-size:24px">@GoldCoastPalava</div><div style="font-family:'GCP Round',sans-serif;font-size:30px;line-height:1.35;margin-top:8px;color:#0F0F0F">${body}</div></div></div></div>
    ${stack(p, [['1982: at night', b('in 1982 the danger'), 'chip light'], ['2026: courtrooms', b('in 2026 it comes'), 'chip light'], ['…and comment sections', b('and comment sections'), 'chip light'], ['without fear or favour', b('without fear or'), 'chip gold'], ['I will pin the best answer', b('i will pin'), 'chip red']], { x: 1290, y: 400, pitch: 100 })}`, { enter: 'cut' });
  return p;
}

// ---------------------------------------------------------------------------
// THE DISPATCH — the folders stacked, the fifth note on top, the lamp clicked off; the route; COMBO2.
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
  p.scene(0, aEnd, `${TABLE([1400, 520])}
    ${folder(p, null, 'RECONCILIATION COMMISSION · 2004', { x: 1240, y: 300, w: 360, rot: 3 })}${folder(p, null, 'TRIBUNAL · 1983', { x: 1260, y: 285, w: 360, rot: -2, note: 'ONLY ROOM 3', noteSize: 34 })}
    ${art(p, 'radio', 0.4, { x: 1560, y: 820, w: 260, rot: 4, life: 'bob', until: aEnd, sfx: null })}
    ${card(p, `${mono('DISPATCH')}${H(p, 'The *fifth edition*, complete.', 0.25, 76)}`, 0.1, { x: 110, y: 110, w: 980 })}
    <div style="position:absolute;left:110px;top:420px;display:flex;gap:16px">${p.chip('CHECKED', b('checked'), { kind: 'chip light' })}${p.chip('STAMPED', b('stamped'), { kind: 'chip light' })}${p.chip('≈ 50 MB', b('priced at'), { kind: 'chip gold' })}</div>
    ${card(p, `<div class="mono" style="font-size:40px;font-weight:700;line-height:1.5">${p.typed('THE NEST · 266 SANDPIPER LOOP', b('at the nest', 'at the nest,'), { cps: 24 })}<br>${p.typed('ONIPA ENCLAVE', b('onipa enclave', 'enclave') - 0.6, { cps: 20, sfx: false })}</div>
      <svg style="display:block;margin-top:10px" width="460" height="120" viewBox="0 0 460 140"><path id="${sig}" d="M10 90 C 40 20, 70 20, 80 80 S 120 120, 140 60 S 180 10, 200 70 S 240 110, 270 50 C 290 20, 320 100, 350 70 S 420 40, 450 60" fill="none" stroke="#1A1612" stroke-width="5" stroke-linecap="round"/></svg>`, b('filed and signed') - 0.2, { x: 110, y: 560, w: 900 })}
    ${p.stamp('FILED', b('filed and signed') + 1.6, { x: 760, y: 820, rot: -10, size: 80 })}
    <div id="${dark}" style="position:absolute;inset:0;background:#000;opacity:0;pointer-events:none"></div>`, { bg: 'none', enter: 'cut', drift: 0.02 });
  fx(p, 'thump.wav', b('stamped') + 0.1, -8); fx(p, 'thump.wav', b('filed and signed') + 1.7, -6);
  const stops = [['to accra', 'ACCRA'], ['to kumasi', 'KUMASI'], ['to bunkpurugu', 'BUNKPURUGU'], ['to half assini', 'HALF ASSINI'], ['and to the world', 'THE WORLD']];
  const route = stops.map(([q, t], i) => p.chip(t, b(q), { kind: i === 4 ? 'chip gold' : 'chip', x: 150 + i * 340, y: 560 + (i % 2) * 120 })).join('');
  stops.forEach(([q]) => fx(p, SFX1 + '/pop-2.wav', b(q), -16));
  const path_ = p.id_('rt');
  p.tl.push(`tl.fromTo("#${path_}", {strokeDasharray:1800, strokeDashoffset:1800}, {strokeDashoffset:0, duration:${r3(b('and to the world') - b('to accra') + 0.5)}, ease:"none"}, ${r3(b('to accra'))});`);
  p.scene(aEnd, vEnd + 0.6, `<div class="hl" style="left:150px;top:200px;width:1600px">${p.kicker('…AND DISPATCHED TO', aEnd + 0.1)}<h1 style="font-size:110px">${p.words(p.id_('dp'), 'Chale, *we go crosh.*', b('chale we go'), { stagger: 0.08 })}</h1></div>
    <svg style="position:absolute;left:0;top:0" width="1920" height="1080"><path id="${path_}" d="M230 600 L570 720 L910 600 L1250 720 L1590 600" fill="none" stroke="#A4241B" stroke-width="5" stroke-dasharray="14 10"/></svg>${route}
    ${st1(p, 'folded-paper', aEnd + 0.3, { x: 1560, y: 760, w: 220, rot: 6, life: 'bob', until: vEnd + 0.6, sfx: SFX + '/bundle.wav', db: -10 })}`);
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
