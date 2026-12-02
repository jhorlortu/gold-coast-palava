// Social reel (9:16) — Edition 5, "Who Killed the Judges?": straight content, voice + SFX, no music, no spoken CTA
// (client: end card only). Hook (who killed the four?) → montage → the night of 30 June 1982 → the storm → the logbook
// → the tribunal, the executions, the tape → the Commission → both denied, both gone → no court has ruled → end card.
// Depictions over words (client): the Edition 5 scene library, re-blocked for portrait; one headline card per scene.
import { loadReel, captions, endCard, bannerP, enrichSfx, X0 } from './rlib.mjs';
import { card, mono, H, fileCard, TABLE, fx, SFX1, r3, art } from '/home/user/gcp/ed5/build/ed5.mjs';
import { film82, jeepShot, photoCard, roadSign, figure, person, stakeSilhouette, bang } from '/home/user/gcp/ed5/build/ed5c.mjs';
import { streetNight, gateSoldiers, diningRoom, vanGate, plainsStorm, councilRoom, tribunalHall, portYard, recorder1982, beats } from '/home/user/gcp/ed5/build/ed5d.mjs';
const FONTS = '/home/user/gcp/ed5/build/node_modules/@fontsource';
const S5 = '/home/user/gcp/ed5/media/sfx';

export function build() {
  const { R, p, c: c0, at, win } = loadReel('/home/user/gcp/reels/ed5', 'FULL EDITION ON YOUTUBE');
  const c = (...qs) => { for (const q of qs) { try { return c0(q); } catch {} } throw new Error('no cue: ' + qs.join(' | ')); };
  p.css.push(`@font-face { font-family:'Caveat'; src:url('${p.asset(FONTS + '/caveat/files/caveat-latin-700-normal.woff2')}') format('woff2'); font-weight:700; }
@font-face { font-family:'Special Elite'; src:url('${p.asset(FONTS + '/special-elite/files/special-elite-latin-400-normal.woff2')}') format('woff2'); }
.hand { font-family:'Caveat', cursive; font-weight:700; } .elite { font-family:'Special Elite', monospace; }`);
  // a 1920x1080 depiction filling the tall frame, centred on x = fxp of the landscape drawing
  const land = (html, fxp = 960, s = 1.7778) => `<div style="position:absolute;left:${r3(540 - fxp * s)}px;top:0;width:1920px;height:1080px;transform:scale(${s});transform-origin:0 0">${html}</div>`;
  const head = (kick, text, t, { y = 200, size = 64 } = {}) => card(p, `${mono(kick)}${H(p, text, t + 0.1, size)}`, t, { x: X0, y, w: 940 });
  const pol = (src, t, { x, y, w, rot = 0, caption = '' }) => { const id = p.id_('ph'); p.grow(id, t, { rot, from: 0.8, dy: 60 }); fx(p, SFX1 + '/paper-slap.wav', t + 0.2, -14); fx(p, `${S5}/shutter.wav`, t + 0.05, -18);
    return `<div id="${id}" style="position:absolute;left:${x}px;top:${y}px;width:${w}px;background:#FCF5E8;padding:12px 12px ${caption ? 6 : 12}px;box-shadow:0 26px 44px -18px rgba(0,0,0,.6);transform:rotate(${rot}deg)"><img src="${p.asset(src)}" style="width:100%;display:block;filter:grayscale(1) contrast(1.06)">${caption ? `<div class="mono" style="font-size:20px;padding:6px 2px 2px;color:#5A4A30">${caption}</div>` : ''}</div>`; };
  const flash = (t, op = 0.6) => { const id = p.id_('fl'); p.tl.push(`tl.set("#${id}", {opacity:${op}}, ${r3(t)});`); p.tl.push(`tl.set("#${id}", {opacity:0}, ${r3(t + 0.07)});`); p.ev(t);
    return `<div id="${id}" style="position:absolute;inset:0;background:#FFF;opacity:0;z-index:60"></div>`; };

  // HOOK — four faces: who killed them?
  let [a, b] = win('hook');
  const fc = [['koranteng-addow', 'J. KORANTENG-ADDOW'], ['sarkodee', 'J. SARKODEE'], ['agyepong', 'J. AGYEPONG']];
  p.scene(0, b, `${land(beats(p, streetNight(p, 0, b, { seed: 3, roadblock: true }), 0, b, { every: 2.8, max: 1.08 }), 1000)}<div style="position:absolute;inset:0;background:rgba(8,10,16,.35)"></div>
    ${head('30 JUNE 1982 · ACCRA', 'Who killed three judges *and a retired officer?*', 0.1, { size: 70 })}
    ${fc.map(([k, cap], i) => pol(person(k), c('three high court', 'who killed three') + i * 0.35, { x: 70 + i * 320, y: 640, w: 300, rot: [-4, 2, -2][i], caption: cap })).join('')}
    ${fileCard(p, c('and a retired', 'retired army officer'), { x: 160, y: 1110, w: 760, rot: -1, name: 'Major Sam Acquah (rtd)', meta: 'GIHOC · a father of five' })}`, { enter: 'cut', bg: 'none' });
  fx(p, `${S5}/rain-heavy.wav`, 0, -26, b); fx(p, `${S5}/thunder.wav`, 0.6, -18);

  // THE MONTAGE
  [a, b] = win('brand');
  p.scene(a, b, bannerP(p, 'bnr', { t0: a + 0.1, until: b + 0.4, lockY: 800 }).html, { enter: 'iris', bg: 'paper' });

  // THE NIGHT — armed men at the gate, door to door
  [a, b] = win('curfew');
  p.scene(a, b, `${land(beats(p, gateSoldiers(p, a, b, { seed: 2, rainN: 60 }), a, b, { every: 2.8, max: 1.08 }), 1330)}
    ${head('WEDNESDAY, 30 JUNE 1982', 'Curfew. *Armed men, door to door.*', a + 0.1)}`, { enter: 'wipeU', bg: 'none' });
  [0, 0.42, 0.84].forEach((d) => fx(p, SFX1 + '/knock.wav', c('door to door') + 0.1 + d, -10)); fx(p, `${S5}/boots-wet.wav`, c('armed men went') - 0.2, -12);
  fx(p, `${S5}/rain-heavy.wav`, a, -28, b - a);

  // RIDGE — the native sandals, the unfinished supper
  [a, b] = win('sandals');
  p.scene(a, b, `${land(beats(p, diningRoom(p, a, b), a, b, { every: 2.8, max: 1.08 }), 1180)}
    ${head('NEAR RIDGE', 'He asked for his *native sandals.*', a + 0.1)}
    ${pol(person('ahenema'), c('native sandals') - 0.2, { x: 160, y: 760, w: 760, rot: -3, caption: 'AHENEMA — THE KIND WORN TO FUNERALS' })}`, { enter: 'wipeL', bg: 'none' });

  // DZORWULU — the sign, the broadcasting van
  [a, b] = win('dzorwulu');
  p.scene(a, b, `${land(beats(p, vanGate(p, a, b), a, b, { every: 2.8, max: 1.08 }), 900)}
    ${head('DZORWULU', 'A man in a smock. *A broadcasting vehicle.*', a + 0.1)}
    ${roadSign(p, a + 0.3, 'DZORWULU', { x: 560, y: 560, w: 440 })}`, { enter: 'push', bg: 'none' });
  fx(p, `${S5}/car-door.wav`, c('broadcasting vehicle') + 0.4, -12);

  // DRIVEN EAST — the jeep on film, then the stakes; silence; the volley
  [a, b] = win('driven');
  const shot1 = at.driven.T0 + at.driven.dur + 0.15, mid1 = c('to the bundase', 'bundase military') - 0.2;
  p.scene(a, mid1, film82(p, a, mid1, land(jeepShot(p, a, mid1, { seed: 6 }), 1010), { seed: 91 }), { enter: 'cut', bg: 'none' });
  fx(p, `${S5}/car-voices.wav`, a + 0.3, -22, mid1 - a);
  p.scene(mid1, b, `${film82(p, mid1, b, `<div style="position:absolute;inset:0;background:linear-gradient(180deg,#101010 0%,#1C1C1C 50%,#2A2A2A 56%,#141414 100%)"></div>
      <div style="position:absolute;left:-100px;top:420px;width:1280px;height:1000px;background:radial-gradient(ellipse 55% 50% at 50% 50%, rgba(235,235,235,.8), rgba(200,200,200,.3) 45%, rgba(0,0,0,0) 80%)"></div>
      ${[0, 1, 2, 3].map((k) => `<div style="position:absolute;left:${60 + k * 245}px;top:640px">${stakeSilhouette(220, k)}</div>`).join('')}`, { seed: 92, sound: false })}
    ${flash(shot1)}`, { enter: 'cut', bg: 'none' });
  fx(p, `${S5}/range-night.wav`, mid1, -20, b - mid1 + 0.6); fx(p, SFX1 + '/heartbeat.wav', mid1 + 0.2, -18, shot1 - mid1); bang(p, 'volley2.wav', shot1, -1);

  // THE STORM — the fires put out; "the thing pain me oo"
  [a, b] = win('rain');
  const [, b2] = win('pain');
  const pn = p.id_('pn'), dr = p.id_('dr'), pt = c('the thing pain');
  p.grow(pn, pt, { rot: 4, from: 0.4, preset: 'default', dy: -80 }); fx(p, SFX1 + '/paper-slap.wav', pt + 0.15, -10); fx(p, `${S5}/drop.wav`, pt + 0.9, -14);
  p.tl.push(`tl.fromTo("#${dr}", {y:0, opacity:0}, {keyframes:[{opacity:1, duration:.1}, {y:180, duration:1.6, ease:"power1.in"}, {opacity:0, duration:.3}]}, ${r3(pt + 0.8)});`);
  p.scene(a, b2, `${land(beats(p, plainsStorm(p, a, b2, { fireAt: a }), a, b2, { every: 2.8, max: 1.08 }), 1320)}
    ${head('THEN THE SKY OPENED', 'A rainstorm put *the fires out.*', a + 0.1)}
    <div id="${pn}" style="position:absolute;left:200px;top:720px;width:680px;padding:56px 30px;background:linear-gradient(180deg,#F8E36A,#F2D643);box-shadow:0 24px 36px -12px rgba(0,0,0,.7);text-align:center;transform:rotate(4deg)">
      <div class="hand" style="font-size:110px;line-height:1;color:#1A1612">The thing<br>pain me oo.</div><svg width="480" height="30" style="display:block;margin:14px auto 0"><path d="M8 18 C 120 4, 260 28, 472 10" stroke="#A4241B" stroke-width="8" fill="none" stroke-linecap="round"/></svg>
      <i id="${dr}" style="position:absolute;left:500px;top:230px;width:20px;height:30px;border-radius:50% 50% 50% 50% / 60% 60% 40% 40%;background:rgba(120,150,190,.75);opacity:0"></i></div>
    ${card(p, `<div style="font-family:'Playfair Display',serif;font-size:52px;line-height:1.12">The rain <b style="color:var(--red)">kept the evidence.</b></div>`, c('kept the evidence') - 0.5, { x: X0, y: 1200, w: 940 })}`, { enter: 'iris', bg: 'none' });
  fx(p, `${S5}/thunder.wav`, a + 0.1, -10); fx(p, `${S5}/rain-heavy.wav`, a, -20, b2 - a + 0.5); fx(p, `${S5}/hiss.wav`, a + 0.4, -14);

  // THE JEEPS — Tema Port, the vehicle log
  [a, b] = win('jeeps');
  p.scene(a, b, `${land(beats(p, portYard(p, a, b), a, b, { every: 2.8, max: 1.08 }), 1320)}
    ${head('THE CASE BROKE ON A LOGBOOK', 'New Fiat Campagnola jeeps, *out of Tema Port.*', a + 0.1, { size: 60 })}
    ${art(p, 'logbook', a + 0.6, { x: 300, y: 1000, w: 460, rot: -4, life: 'bob', until: b + 0.3, sfx: SFX1 + '/paper-slap.wav' })}`, { enter: 'push', bg: 'none' });
  fx(p, `${S5}/jeep-engine.wav`, a, -20, b - a);

  // THE TRIBUNAL — Hekli: a brain behind this
  [a, b] = win('hekli');
  p.scene(a, b, `${land(beats(p, tribunalHall(p, a, b, { seed: 3 }), a, b, { every: 2.8, max: 1.08 }), 960)}<div style="position:absolute;inset:0;background:rgba(26,18,10,.45)"></div>
    ${head('THE TRIBUNAL · 9 AUGUST 1983', 'Tekpor Hekli:', a + 0.1, { size: 60 })}
    ${card(p, `<div style="font-family:'Playfair Display',serif;font-style:italic;font-weight:900;font-size:62px;line-height:1.08">“There is a brain behind this: <span style="color:var(--red)">a national assignment.</span>”</div>`, c('brain behind this') - 0.4, { x: X0, y: 620, w: 940 })}`, { enter: 'wipeL', bg: 'none' });

  // THE VERDICT — four blindfolded, an empty fifth chair; hush; the volley
  [a, b] = win('squad');
  const shot2 = at.squad.T0 + at.squad.dur + 0.1;
  const NM5 = ['KWEI', 'DZANDU', 'SENYA', 'HEKLI', 'AMEDEKA'];
  p.scene(a, b, `${head('15 AUGUST 1983', 'Five guilty. *Four died by firing squad.*', a + 0.1)}
    ${[0, 1, 2, 3, 4].map((i) => figure(p, 'seat', a + 0.4 + i * 0.25, { x: 55 + (i % 3) * 330 + (i > 2 ? 165 : 0), y: i > 2 ? 1010 : 620, w: 220, k: i, empty: i === 4 })
      + `<div class="mono" style="position:absolute;left:${55 + (i % 3) * 330 + (i > 2 ? 165 : 0)}px;top:${i > 2 ? 1370 : 980}px;width:220px;text-align:center;font-size:24px;font-weight:700;letter-spacing:.1em;color:${i === 4 ? 'var(--red)' : 'var(--ink)'}">${NM5[i]}</div>`).join('')}
    ${flash(shot2, 0.5)}`, { enter: 'push' });
  fx(p, `${S5}/range-night.wav`, a + 2, -22, shot2 - a); bang(p, 'volley2.wav', shot2, -2);

  // THE TAPE — Kwei at the stake, a 1982 recorder; one echoing shot
  [a, b] = win('tape');
  const [, b3] = win('doctored');
  const shot3 = at.doctored.T0 + at.doctored.dur + 0.25, rec = p.id_('rc');
  p.tl.push(`tl.fromTo("#${rec}", {y:200, opacity:0}, {y:0, opacity:1, duration:1.2, ease:"sp-default"}, ${r3(c('with a recorder') - 0.3)});`); p.ev(c('with a recorder') - 0.3);
  ['l', 'r'].forEach((k) => p.tl.push(`tl.fromTo("#${rec}-reel${k}", {rotation:0}, {rotation:${Math.round((b3 - a) * 140)}, duration:${r3(b3 - a)}, ease:"none", svgOrigin:"0 0"}, ${r3(a)});`));
  const blk = p.id_('bk'); p.tl.push(`tl.to("#${blk}", {opacity:1, duration:0.6, ease:"power2.in", immediateRender:false}, ${r3(shot3 + 0.4)});`);
  p.scene(a, b3, `<div style="position:absolute;inset:0;filter:grayscale(1) contrast(1.15)"><div style="position:absolute;inset:0;background:linear-gradient(180deg,#5B6068 0%,#A8A49A 40%,#D8CDB4 50%,#6A6658 51%,#3A3830 100%)"></div>
      <div style="position:absolute;left:340px;top:820px;width:400px;height:200px;border-radius:50%;background:radial-gradient(circle,#F7EBD0 0 20%,rgba(247,235,208,.4) 32%,rgba(247,235,208,0) 65%)"></div>
      <div style="position:absolute;left:430px;top:560px">${stakeSilhouette(230, 0)}</div>
      <div id="${rec}" style="position:absolute;left:120px;top:1040px;width:840px">${recorder1982(rec, 840)}</div></div>
    <div style="position:absolute;inset:0;box-shadow:inset 0 0 260px rgba(0,0,0,.75)"></div>
    ${head('THEN CAME A TAPE', 'At the firing range, *a recorder.*', a + 0.1)}
    ${card(p, `<div style="font-family:'Playfair Display',serif;font-size:50px;line-height:1.1">The Commission: <b style="color:var(--red)">“must have been doctored.”</b></div>`, c('the commission concluded') - 0.2, { x: X0, y: 460, w: 940, rot: -1 })}
    ${flash(shot3, 0.7)}<div id="${blk}" style="position:absolute;inset:0;background:#000;opacity:0;z-index:61"></div>`, { enter: 'cut', bg: 'none' });
  fx(p, `${S5}/cassette.wav`, c('with a recorder'), -10); fx(p, `${S5}/range-night.wav`, shot3 - 2.2, -22, 4.5); bang(p, 'shot-echo.wav', shot3, -1);

  // THE COMMISSION — higher
  [a, b] = win('orders');
  p.scene(a, b, `${land(beats(p, councilRoom(p, a, b, { files: true }), a, b, { every: 2.8, max: 1.08 }), 1260)}
    ${head('RECONCILIATION COMMISSION · 2004', 'It pointed *higher.*', a + 0.1)}
    ${pol(person('rawlings-nrc'), a + 0.4, { x: 140, y: 560, w: 800, rot: -2, caption: 'RAWLINGS AT THE COMMISSION · 2004' })}
    ${card(p, `<div style="font-family:'Playfair Display',serif;font-style:italic;font-size:44px;line-height:1.12">“…without Chairman Rawlings’s <b>express orders or tacit approval</b>, the operational pass would not have been issued.”</div>`, c('express orders') - 0.3, { x: X0, y: 1110, w: 940 })}`, { enter: 'push', bg: 'none' });

  // BOTH DENIED — both gone
  [a, b] = win('denied');
  const [, b4] = win('died');
  p.scene(a, b4, `${TABLE([540, 900])}
    ${head('BOTH MEN DENIED IT', 'To the end.', a + 0.1, { size: 80 })}
    ${pol(person('rawlings-tsikata'), a + 0.3, { x: 230, y: 460, w: 620, rot: -2, caption: 'RAWLINGS & CAPT. TSIKATA' })}
    ${card(p, `<div class="mono" style="font-size:34px;font-weight:700;line-height:1.4">RAWLINGS d. 2020<br>TSIKATA d. 2021</div>`, at.died.T0 + 0.1, { x: 520, y: 1150, w: 440, rot: 2 })}`, { enter: 'wipeU', bg: 'none' });
  fx(p, SFX1 + '/bell.wav', at.died.T0 + 0.1, -18);

  // NO COURT HAS RULED — e no be small thing
  [a, b] = win('nocourt');
  const [, b5] = win('small');
  p.scene(a, b5, `<div style="position:absolute;left:60px;top:180px;right:60px;bottom:420px;border:5px dashed var(--ink);background:#FCF5E8"></div>
    <div style="position:absolute;left:110px;top:240px;width:860px">${mono('CLASSIFIED · THE 1%')}${H(p, 'No court in Ghana has ever ruled on *who gave the order.*', a + 0.1, 92)}</div>
    ${pol(person('martyrs-busts'), a + 1.2, { x: 160, y: 640, w: 760, rot: 2, caption: 'MARTYRS OF THE RULE OF LAW · SUPREME COURT' })}
    ${p.stamp('E NO BE SMALL THING', c('e no be small', 'small thing') - 0.05, { x: 160, y: 1250, rot: -5, size: 56 })}`, { enter: 'iris' });

  endCard(p, at.endcard.T0 - 0.1, R.total, 'GOLD COAST PALAVA · EDITION 5', { html: 'Watch the full edition on YouTube<br><span style="color:var(--red)">— link in bio</span>' });
  captions(p, R);
  enrichSfx(p);
  p.html.push('<div class="bottomdeco"></div>');
  return { p, R };
}
