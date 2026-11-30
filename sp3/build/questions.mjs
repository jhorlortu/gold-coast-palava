// Special No. 3 — the six questions and the verdict. Each question: the phone (the team chat) holds the right third,
// the left two-thirds change every few seconds with the story. The verdict uses the full page (Remotion ledger).
// Cues are keyed to the script-aligned transcript (work/align.py + scripts/fix_sync.py).
import path from 'node:path';
import { HELPERS as K } from './sp3.mjs';
const { make, cs, fx, efx, H, chip, stack, stk, prt, nameCard, card, quote, dateline, counter, bigCount, away, strikeWord, sceneP, LX, SP3_CSS, Phone, n3, spr, PSFX, ED1SFX, ED2SFX, ED4SFX, BOOK, ART, rclip,
  ghanaFlag, usFlag, HEART, manila, oneForEight, redactList, plane, people, clipping, docTyped, nameBox, mapCard, recon, at_, tw, bubble, time, PLACE } = K;

const CHAT0 = [{ kind: 'day', text: 'Today' }, { who: 'Aba', text: 'Guys. The CIA wanted to land a MILITARY PLANE in TAMALE and fly 400 Ghanaians to America?? 😳', time: '10:42 pm' }, { who: 'Kwame', text: '400?? When??', time: '10:42 pm' }, { who: 'Aba', text: '1985. All because of ONE man.', time: '10:43 pm' }];
const line = (p, id, at, { x, y, w = 4, h, horiz = false, color = 'var(--ink)' }) => { p.tl.push(`tl.fromTo("#${id}", {${horiz ? 'scaleX' : 'scaleY'}:0}, ${JSON.stringify({ [horiz ? 'scaleX' : 'scaleY']: 1, ...spr('default') })}, ${n3(at)});`);
  return `<div id="${id}" style="position:absolute;left:${x}px;top:${y}px;width:${horiz ? h : w}px;height:${horiz ? w : h}px;background:${color};transform-origin:${horiz ? '0 50%' : '50% 0'}"></div>`; };
const lbl = (p, at, text, x, y, { w = 320, red = false } = {}) => { const id = p.id_('lb'); p.grow(id, at, { from: 0.6, dy: 30, preset: 'snappy' });
  return `<div id="${id}" class="namebox" style="left:${x}px;top:${y}px;width:${w}px;text-align:center${red ? ';border-color:var(--red)' : ''}"><div class="n" style="font-size:32px${red ? ';color:var(--red)' : ''}">${text}</div></div>`; };

// ---------------------------------------------------------------------------
// QUESTION ONE — Who was the one man?
export function q1() {
  const [p, c, s] = make('q1'); p.css.push(SP3_CSS); p.label = '';
  const t = (...q) => cs(c, ...q);
  const before = t('wanted the man before'), mich = t('michael agbotui soussoudis'), born = t('born in accra'), greek = t('a greek father'), sisters = t('one of the agbotui sisters'),
    same = t('the same family as'), rmum = t('rawlings mother'), cousin = t('first cousin'), papers = t('although the american newspapers'), nephew = t('a nephew'),
    grew = t('he grew up'), ny = t('went to college'), res = t('american permanent residence'), when = t('when his cousin'), last = t('last day of 1981'),
    setoff = t('michael set off'), london = t('stopped in london'), emiss = t('sending emissaries'), more = t('still more emissaries'), td = t('the exile magazine'),
    notsure = t('he was not sure'), merc = t('mercurial cousin'), by83 = t('by 1983'), party = t('party circuit'), deb = t('debonair'), german = t('fluent in german'),
    mach = t('intelligence machine'), tsik = t('captain kojo tsikata');
  const ph = new Phone(p, { pinned: 'Who was the one man?', enter: 0.0, clock0: '10:48', prior: CHAT0 });
  ph.typing('Baaba', 0.4, before); ph.msg({ who: 'Baaba', text: 'Before the plane. Who was this ONE man?', time: '10:48 pm', at: before });
  ph.focus(before + 0.2, 2.8);
  ph.msg({ who: 'Kwame', text: 'must be some big man’s son 👀', time: '10:49 pm', at: born + 0.3 });
  ph.typing('Baaba', rmum - 1.0, cousin); ph.msg({ who: 'Baaba', text: 'cousin, actually.', time: '10:49 pm', at: cousin });
  ph.build();
  // A — Baaba, The Ascendant
  sceneP(p, 0, mich - 0.25, `${time(p, '10:48 PM')}
    ${nameCard(p, 0.25, { y: 300, role: 'IN THE CHAT', name: 'Baaba, The Ascendant' })}
    ${chip(p, 'wanted the man before the plane', before, LX, 520, 'chip gold')}
    ${plane(p, before + 0.5, { x: 760, y: 520, w: 300, rot: 20, sound: false })}`, { enter: 'cut' });
  // B — Michael Agbotui Soussoudis, born Accra 1946
  sceneP(p, mich - 0.25, sisters - 0.25, `
    ${prt(p, 'soussoudis-1985', mich - 0.1, { x: LX, y: 150, w: 400, rot: -2.5, caption: 'Michael Agbotui Soussoudis, 1985' })}
    ${nameCard(p, mich + 0.3, { x: 580, y: 170, role: 'THE ONE MAN', name: 'Michael Agbotui Soussoudis' })}
    ${chip(p, 'born in Accra · April 1946', born, 600, 420, 'chip light')}
    ${chip(p, 'a Greek father', greek, 600, 516, 'chip gold')}
    ${chip(p, 'a Ghanaian mother', greek + 0.9, 600, 612, 'chip light')}`, { enter: 'wipeL' });
  // C — the family tree: the Agbotui sisters -> Rawlings' mother / his mother -> first cousins (not a nephew)
  const L1 = p.id_('ln'), L2 = p.id_('ln'), L3 = p.id_('ln'), L4 = p.id_('ln'), L5 = p.id_('ln'), L6 = p.id_('ln');
  sceneP(p, sisters - 0.25, grew - 0.25, `
    ${lbl(p, sisters, 'THE AGBOTUI SISTERS', 330, 140, { w: 560 })}
    ${line(p, L1, sisters + 0.4, { x: 608, y: 214, h: 60 })}${line(p, L2, sisters + 0.6, { x: 330, y: 274, h: 560, horiz: true })}
    ${line(p, L3, same, { x: 330, y: 274, h: 90 })}${line(p, L4, same + 0.2, { x: 888, y: 274, h: 90 })}
    ${lbl(p, rmum, 'Rawlings’ mother', 130, 364, { w: 400 })}${lbl(p, same + 0.3, 'Soussoudis’ mother', 690, 364, { w: 400 })}
    ${line(p, L5, rmum + 0.5, { x: 330, y: 438, h: 90 })}${line(p, L6, rmum + 0.6, { x: 888, y: 438, h: 90 })}
    ${lbl(p, rmum + 0.7, 'JERRY JOHN RAWLINGS', 130, 528, { w: 400 })}${lbl(p, rmum + 0.9, 'MICHAEL SOUSSOUDIS', 690, 528, { w: 400 })}
    ${(() => { const id = p.id_('fc'); p.grow(id, cousin, { from: 0.4, preset: 'playful' }); efx(p, 'bell.wav', cousin, -18); return `<div id="${id}" style="position:absolute;left:400px;top:640px"><span class="chip red" style="font-size:44px">↔ FIRST COUSINS</span></div>`; })()}
    ${clipping(p, papers, { x: LX, y: 760, w: 600, rot: -2, mast: 'US PRESS · 1985', date: 'JULY', head: '“…Rawlings’ <s>nephew</s>”' })}
    ${p.stamp('COUSIN, NOT NEPHEW', nephew + 0.3, { x: 680, y: 800, rot: -6, size: 40 })}`, { enter: 'wipeU' });
  // D — West Germany, New York, American permanent residence (a passport page with stamps)
  const pp = p.id_('pp'); p.grow(pp, grew - 0.1, { rot: -2, from: 0.7 });
  sceneP(p, grew - 0.25, when - 0.25, `${H(p, 'A man of *three countries*', grew, { size: 80 })}
    <div id="${pp}" style="position:absolute;left:${LX}px;top:300px;width:1060px;height:560px;background:#E6EADF;border:3px solid #9AA58E;border-radius:14px;box-shadow:0 30px 60px -24px rgba(40,25,10,.45);background-image:repeating-linear-gradient(135deg,rgba(80,110,90,.07) 0 6px,transparent 6px 18px)">
      <div class="mono" style="position:absolute;left:30px;top:20px;font-size:20px;letter-spacing:.3em;color:#59705F">VISAS · ENTRIES · RESIDENCE</div>
      ${p.stamp('WEST GERMANY · GREW UP', t('west germany'), { x: 40, y: 90, rot: -8, size: 40, color: '#2350A0' })}
      ${p.stamp('NEW YORK · COLLEGE', t('new york'), { x: 380, y: 210, rot: 6, size: 44, color: '#2E6B3A' })}
      ${p.stamp('US PERMANENT RESIDENT', res, { x: 90, y: 360, rot: -3, size: 48 })}</div>`, { enter: 'wipeL' });
  // E — 31 December 1981: the cousin's coup; Michael stops in London, sends emissaries
  sceneP(p, when - 0.25, td - 0.25, `${dateline(p, 'ACCRA · 31 DECEMBER 1981', last - 0.6, { y: 140, size: 56 })}
    ${prt(p, 'rawlings-1979', when, { x: LX, y: 260, w: 480, rot: -2, caption: 'his cousin, back in power' })}
    ${chip(p, 'Michael sets off for home…', setoff, 660, 290, 'chip light')}
    ${chip(p, '…but stops in London', london, 660, 386, 'chip gold')}
    ${stk(p, 'letters-pile', emiss, { x: 700, y: 480, w: 300, rot: 4, life: 'bob' })}
    ${chip(p, 'emissaries', emiss + 0.3, 660, 800, 'chip light')}
    ${chip(p, '…and still more emissaries', more, 660, 880, 'chip red sub-sm')}`, { enter: 'wipeR' });
  // F — Talking Drums: "not sure what reception his mercurial cousin would give him"
  sceneP(p, td - 0.25, by83 - 0.25, `
    ${clipping(p, td, { x: LX, y: 150, w: 560, rot: -3, mast: 'TALKING DRUMS', date: 'EXILE MAGAZINE · LONDON', head: 'Talking Drums', sub: 'the exile weekly' })}
    ${quote(p, '“…not sure what reception his *mercurial cousin* would give him.”', notsure, { who: 'AS TALKING DRUMS PUT IT', x: LX, y: 520, w: 1060, size: 56 })}
    ${stk(p, 'airplane', merc + 0.4, { x: 780, y: 160, w: 300, rot: -8, life: 'sail' })}`, { enter: 'wipeU' });
  // G — By 1983: Accra's party circuit, debonair, fluent in German; working for Tsikata's intelligence machine
  sceneP(p, by83 - 0.25, s.dur, `${dateline(p, 'ACCRA · 1983', by83, { y: 140, size: 56, sting: false })}
    ${stk(p, 'vinyl', party, { x: 760, y: 200, w: 340, rot: 6, life: 'spin' })}
    ${stack(p, [['a fixture of Accra’s party circuit', party, 'chip light'], ['debonair', deb, 'chip gold'], ['fluent in German', german, 'chip light']], { y: 290 })}
    ${manila(p, mach - 0.2, { x: LX, y: 590, w: 560, h: 330, label: 'PNDC INTELLIGENCE', stampText: 'SECRET', stampAt: mach + 0.4 })}
    ${nameCard(p, tsik, { x: 720, y: 690, role: 'HEAD OF THE MACHINE', name: 'Capt. Kojo Tsikata' })}`, { enter: 'push' });
  fx(p, path.join(PSFX, 'syn-suspense.wav'), mach - 0.3, -18);
  return p;
}

// ---------------------------------------------------------------------------
// QUESTION TWO — How did the CIA's secrets walk out?
export function q2() {
  const [p, c, s] = make('q2'); p.css.push(SP3_CSS); p.label = '';
  const t = (...q) => cs(c, ...q);
  const refused = t('refused to believe'), may = t('in may 1983'), clerk = t('twenty-seven-year-old clerk'), sharon = t('sharon scranage'), arrived = t('arrived at the cia station'),
    ts = t('top-secret clearance'), noten = t('not enthusiastic'), best = t('make the best'), met = t('she met michael'), lovers = t('became lovers'),
    sameyr = t('that same year'), sec = t('security officer'), noticed = t('noticed a photograph'), shirtless = t('a shirtless michael'), blanket = t('pulled up to his chest'),
    later = t('she later said'), careful = t('told only to be careful'), fbi = t('according to fbi testimony'), names = t('names of cia officers'), ghanaians = t('the ghanaians reporting'),
    could = t('she said she could not'), yes = t('yes you can'), two = t('over about two years'), indict = t('american indictment'), eleven = t('eleven informants'), five = t('five cia employees'),
    chief = t('the station chief among'), cable = t('cable traffic'), plot = t('dissident plot'), study = t('own internal study'), first = t('first known'), african = t('african intelligence service');
  const ph = new Phone(p, { pinned: 'How did the CIA’s secrets walk out?', enter: 0.0, clock0: '10:58',
    prior: [{ who: 'Baaba', text: 'Before the plane. Who was this ONE man?', time: '10:48 pm' }, { who: 'Kwame', text: 'must be some big man’s son 👀', time: '10:49 pm' }, { who: 'Baaba', text: 'cousin, actually.', time: '10:49 pm' }] });
  ph.typing('Kwame', 0.3, refused + 0.2); ph.msg({ who: 'Kwame', text: 'Nah. CIA is CIA. How does a Ghanaian get inside THEIR files?? 🤨', time: '10:58 pm', at: refused + 0.2 });
  ph.focus(refused + 0.4, 2.6);
  ph.typing('Kwame', african - 0.3, african + 1.2); ph.msg({ who: 'Kwame', text: '…the FIRST?? Ghana did that?? 😶', time: '11:14 pm', at: african + 1.2 });
  ph.msg({ who: 'Baaba', text: 'with a love story 💌', time: '11:15 pm', at: Math.min(s.dur - 0.6, african + 2.4) });
  ph.build();
  // A — Kwame, The Combative
  sceneP(p, 0, may - 0.25, `${time(p, '10:58 PM')}
    ${nameCard(p, 0.25, { y: 300, role: 'IN THE CHAT', name: 'Kwame, The Combative' })}
    ${bubble(p, 'CIA is CIA… <i>abeg?</i>', refused + 0.3, { x: LX, y: 520, w: 520, size: 50 })}
    ${stk(p, 'kwame-boxer', refused + 0.8, { x: 760, y: 430, w: 300, rot: -4, life: 'jiggle' })}`, { enter: 'cut' });
  // B — May 1983: Sharon Scranage arrives at the CIA station in Accra
  sceneP(p, may - 0.25, met - 0.25, `${dateline(p, 'US EMBASSY, ACCRA · MAY 1983', may, { y: 120, size: 52 })}
    ${prt(p, 'scranage-portrait-hd', clerk, { x: LX, y: 230, w: 360, rot: -2.5 })}
    ${nameCard(p, sharon, { x: 520, y: 240, role: 'CIA CLERK · 27 · RURAL VIRGINIA', name: 'Sharon Scranage' })}
    ${chip(p, 'the CIA station in the US embassy', arrived, 540, 450, 'chip light')}
    ${p.stamp('TOP SECRET CLEARANCE', ts, { x: 540, y: 560, rot: -5, size: 44 })}
    ${quote(p, '“not enthusiastic… but ready to make the best out of it”', noten, { who: 'SHE HAD WRITTEN', x: LX, y: 720, w: 1060, size: 40 })}`, { enter: 'wipeL' });
  // C — she met Michael; lovers
  sceneP(p, met - 0.25, sameyr - 0.2, `
    ${prt(p, 'scranage-id', met, { x: LX + 20, y: 170, w: 330, rot: -4 })}
    ${prt(p, 'soussoudis-1985', met + 0.5, { x: 760, y: 170, w: 330, rot: 4 })}
    ${(() => { const id = p.id_('ht'); p.grow(id, lovers, { from: 0.1, dy: 20, preset: 'playful' }); efx(p, 'heartbeat.wav', lovers, -12); return `<div id="${id}" style="position:absolute;left:500px;top:340px">${HEART(220)}</div>`; })()}
    ${chip(p, 'Sharon + Michael', lovers + 0.3, 470, 640, 'chip red')}`, { enter: 'iris' });
  // D — the photograph on the dressing table (reconstruction); she told her chief; "be careful"
  const fr = p.id_('fr'); p.grow(fr, noticed, { rot: -3, from: 0.6 });
  sceneP(p, sameyr - 0.2, fbi - 0.25, `${H(p, 'That same year…', sameyr, { size: 72, y: 120 })}
    ${chip(p, 'a CIA security officer, at dinner at her house', sec, LX, 240, 'chip light')}
    <div id="${fr}" style="position:absolute;left:${LX + 30}px;top:350px;width:420px;height:500px;background:#6B4A2A;border:16px solid #C8962F;box-shadow:0 30px 50px -20px rgba(40,25,10,.55);display:flex;align-items:center;justify-content:center">
      <div style="width:330px;height:400px;background:linear-gradient(160deg,#3A2E24,#1E1813);display:flex;align-items:center;justify-content:center"><div class="tw" style="color:#F3EBD7;font-size:34px;text-align:center;line-height:1.2">a shirtless<br>Michael</div></div>${recon(-6, 500)}</div>
    ${chip(p, 'on her dressing table', t('dressing table'), 620, 380, 'chip gold')}
    ${chip(p, 'a blanket pulled up to his chest', blanket, 620, 476, 'chip light')}
    ${chip(p, 'she told her station chief', later + 0.4, 620, 600, 'chip light')}
    ${bubble(p, '“Be careful.”', careful + 0.2, { x: 640, y: 720, w: 380, size: 54 })}`, { enter: 'wipeU' });
  // E — FBI testimony: "Yes you can, you are a CIA agent."
  sceneP(p, fbi - 0.25, two - 0.25, `${dateline(p, 'FBI TESTIMONY · 1985', fbi, { y: 120, size: 52 })}
    ${chip(p, 'Michael asked for the names of CIA officers', names - 0.3, LX, 260, 'chip light')}
    ${chip(p, '…and of the Ghanaians reporting to them', ghanaians, LX, 356, 'chip light')}
    ${chip(p, 'she said she could not get them', could, LX, 452, 'chip gold')}
    ${quote(p, '“Yes you can, you are a *CIA agent.*”', yes, { who: 'HE ANSWERED', x: LX, y: 580, w: 1060, size: 78 })}`, { enter: 'wipeL' });
  // F — the indictment: 11 informants, 5 CIA employees, the station chief, cable traffic, a dissident plot
  sceneP(p, two - 0.25, study - 0.25, `${H(p, 'Over about two years…', two, { size: 72, y: 120, kicker: 'THE AMERICAN INDICTMENT', kat: indict })}
    ${bigCount(p, eleven, 11, { x: LX, y: 300, size: 190, color: 'var(--red)' })}${chip(p, 'informants', eleven + 0.4, LX + 10, 520, 'chip light')}
    ${bigCount(p, five, 5, { x: 470, y: 300, size: 190, color: 'var(--red)' })}${chip(p, 'CIA employees', five + 0.4, 470, 520, 'chip light')}
    ${chip(p, 'the station chief among them', chief, LX, 640, 'chip gold')}
    ${chip(p, '+ cable traffic', cable, LX, 736, 'chip light')}
    ${p.stamp('A DISSIDENT PLOT TO OVERTHROW THE GOVERNMENT', plot, { x: LX, y: 850, rot: -2, size: 30 })}`, { enter: 'wipeU' });
  fx(p, path.join(PSFX, 'teletype-2.mp3'), cable, -16, 2.5);
  // G — the CIA's own study: the FIRST known CIA employee to spy for an African intelligence service
  sceneP(p, study - 0.25, s.dur, `
    ${manila(p, study, { x: LX, y: 140, w: 520, h: 340, label: 'CIA · INTERNAL STUDY', stampText: 'CLASSIFIED', stampAt: study + 0.6 })}
    <div class="hl" style="left:${LX}px;top:520px;width:1080px"><h1 style="font-size:72px;line-height:1.04">${p.words(p.id_('w'), 'The *first known* CIA employee to spy for an *African* intelligence service.', first - 0.2, { stagger: 0.06 })}</h1></div>
    ${p.stamp('FIRST', african + 0.4, { x: 720, y: 220, rot: -10, size: 110 })}`, { enter: 'push' });
  return p;
}

// ---------------------------------------------------------------------------
// QUESTION THREE — How did it fall apart?
const polygraph = (p, at, { x = LX, y = 300, w = 1060, h = 340, spikeAt, dur = 30 } = {}) => {
  const id = p.id_('pg'); p.grow(id, at, { rot: -1, from: 0.8, dy: 60 });
  const speed = 140, needle = w * 0.72, L = speed * dur + w;
  const sp = spikeAt != null ? needle + speed * (spikeAt - at) : 1e9;
  const tr = (off, amp, seed) => { let d = `M0 ${off}`; for (let xx = 0; xx < L; xx += 8) { const near = xx > sp - 60 && xx < sp + 520; const a = near ? amp * 3.4 : amp; const v = Math.sin(xx * 0.06 + seed) * a * 0.6 + Math.sin(xx * 0.017 + seed * 2) * a * 0.4 + (near ? Math.sin(xx * 0.31) * a * 0.6 : 0); d += `L${xx} ${(off + v).toFixed(1)}`; } return d; };
  p.tl.push(`tl.fromTo("#${id}-s", {x:0}, {x:${-speed * dur}, duration:${dur}, ease:"none"}, ${n3(at)});`);
  fx(p, path.join(ED2SFX, 'scribble.wav'), at + 0.3, -20, 4);
  return `<div id="${id}" class="print" style="left:${x}px;top:${y}px;padding:14px"><div style="position:relative;width:${w}px;height:${h}px;background:#FBF6EA;overflow:hidden;background-image:repeating-linear-gradient(90deg,rgba(164,36,27,.12) 0 1px,transparent 1px 40px),repeating-linear-gradient(0deg,rgba(164,36,27,.12) 0 1px,transparent 1px 40px)">
    <svg id="${id}-s" width="${L}" height="${h}" style="position:absolute;left:0;top:0"><path d="${tr(h * 0.25, 18, 1)}" fill="none" stroke="#1A1612" stroke-width="3"/><path d="${tr(h * 0.52, 24, 2.3)}" fill="none" stroke="#A4241B" stroke-width="3"/><path d="${tr(h * 0.78, 14, 4.1)}" fill="none" stroke="#2350A0" stroke-width="3"/></svg>
    <div style="position:absolute;left:${needle + 2}px;top:0;bottom:0;right:0;background:#FBF6EA;background-image:repeating-linear-gradient(0deg,rgba(164,36,27,.12) 0 1px,transparent 1px 40px)"></div>
    <div style="position:absolute;left:${needle}px;top:0;bottom:0;width:4px;background:#1A1612"></div></div><div class="cap">PNEUMO · GSR · CARDIO</div></div>`;
};
export function q3() {
  const [p, c, s] = make('q3'); p.css.push(SP3_CSS); p.label = '';
  const t = (...q) => cs(c, ...q);
  const asked = t('aba asked how'), machine = t('ended with a machine'), home = t('back home in 1985'), lie = t('lie-detector test'), alarms = t('set off alarms'), twod = t('two days with the fbi'),
    conf = t('she confessed'), phone = t('picked up the phone'), meet = t('meet her at'), inn = t('springfield holiday inn'), nva = t('northern virginia'), wed = t('on wednesday'),
    walked = t('walked in'), arr = t('arrested him'), sharon = t('sharon was arrested'), dollars = t('two thousand seven hundred dollars'), lawyer = t('could not afford'),
    off = t('officials told reporters'), killed = t('had been killed'), never = t('never proven in public'), pulled = t('pulled its people out'), inaccra = t('in accra the names'),
    nolonger = t('no longer a secret'), men = t('the men behind them');
  const ph = new Phone(p, { pinned: 'How did it fall apart?', enter: 0.0, clock0: '11:23',
    prior: [{ who: 'Kwame', text: 'Nah. CIA is CIA. How does a Ghanaian get inside THEIR files?? 🤨', time: '10:58 pm' }, { who: 'Kwame', text: '…the FIRST?? Ghana did that?? 😶', time: '11:14 pm' }, { who: 'Baaba', text: 'with a love story 💌', time: '11:15 pm' }] });
  ph.msg({ who: 'Aba', text: 'ok how did they catch her', time: '11:23 pm', at: asked + 0.2 });
  ph.msg({ who: 'Amo', dictated: true, text: 'someone always talks', time: '11:24 pm', at: machine + 0.4 });
  ph.typing('Aba', arr + 0.1, sharon + 0.4); ph.msg({ who: 'Aba', text: 'she set HIM up?? 😭', time: '11:38 pm', at: sharon + 0.4 });
  ph.msg({ who: 'Kwame', text: 'love is a scam 💀', time: '11:38 pm', at: sharon + 1.6 });
  ph.focus(sharon + 0.5, 2.4);
  ph.build();
  // A — Aba; it ended with a machine (the polygraph runs from here to the confession)
  sceneP(p, 0, home - 0.25, `${time(p, '11:23 PM')}
    ${nameCard(p, 0.25, { y: 300, role: 'IN THE CHAT', name: 'Aba, The Restless' })}
    ${chip(p, 'how did it end?', asked + 0.3, LX, 520, 'chip gold')}
    ${chip(p, 'with a machine.', machine + 0.3, LX, 616, 'chip red')}`, { enter: 'cut' });
  sceneP(p, home - 0.25, phone - 0.25, `${dateline(p, 'CIA · ROUTINE POLYGRAPH · 1985', home, { y: 120, size: 50 })}
    ${polygraph(p, lie - 0.3, { y: 240, h: 330, spikeAt: alarms, dur: 14 })}
    ${chip(p, 'her answers about Michael…', alarms - 1.0, LX, 650, 'chip light')}
    ${chip(p, '…set off alarms', alarms + 0.1, LX, 746, 'chip red')}
    ${chip(p, 'two days with the FBI', twod, LX, 842, 'chip light')}
    ${p.stamp('SHE CONFESSED', conf, { x: 620, y: 740, rot: -6, size: 52 })}`, { enter: 'wipeL' });
  efx(p, 'heartbeat.wav', alarms - 0.2, -12); fx(p, path.join(ED4SFX, 'squeak.wav'), alarms, -18);
  // B — the phone call, the Holiday Inn in Springfield, northern Virginia
  sceneP(p, phone - 0.25, wed - 0.25, `
    ${stk(p, 'phone', phone, { x: LX, y: 160, w: 300, rot: -6, life: 'jiggle', sfx: path.join(PSFX, 'syn-phone-ring.wav') })}
    ${chip(p, 'she called him…', phone + 0.4, 480, 220, 'chip light')}
    ${chip(p, '“meet me”', meet, 480, 316, 'chip gold')}
    ${(() => { const id = p.id_('mt'); p.grow(id, inn - 0.1, { rot: 3, from: 0.5, preset: 'heavy' }); efx(p, 'glass.wav', inn, -18); return `<div id="${id}" style="position:absolute;left:${LX + 60}px;top:520px;width:640px;background:#1E3A2A;border:8px solid #E9C96B;border-radius:18px;padding:22px 30px;box-shadow:0 0 0 6px #1E3A2A, 0 30px 50px -20px rgba(0,0,0,.6)"><div class="tw" style="font-size:30px;color:#E9C96B;letter-spacing:.2em">MOTEL · VACANCY</div><div style="font-family:'Playfair Display',serif;font-weight:900;font-size:64px;color:#FCF5E8;line-height:1">Holiday Inn</div><div class="tw" style="font-size:30px;color:#FCF5E8">SPRINGFIELD · VIRGINIA</div></div>`; })()}
    ${chip(p, 'northern Virginia, USA', nva, LX + 60, 840, 'chip light')}`, { enter: 'wipeU' });
  // C — Wednesday 10 July 1985: arrested; Sharon the next day
  sceneP(p, wed - 0.25, dollars - 0.25, `${dateline(p, 'SPRINGFIELD, VA · WED 10 JULY 1985', wed, { y: 120, size: 48 })}
    ${prt(p, 'soussoudis-escorted', walked, { x: LX, y: 230, w: 560, rot: -2, caption: 'Soussoudis with FBI agents, 1985' })}
    ${p.stamp('ARRESTED', arr, { x: 380, y: 640, rot: -10, size: 60 })}
    ${prt(p, 'scranage-escorted', sharon, { x: 740, y: 260, w: 400, rot: 3, caption: 'Scranage, escorted to court' })}
    ${chip(p, 'the next day', sharon + 0.6, 760, 760, 'chip red')}`, { enter: 'wipeL' });
  efx(p, 'knock.wav', walked, -14); fx(p, path.join(ED2SFX, 'kachunk.wav'), arr + 0.1, -14);
  // D — $2,700 in his pocket; could not afford a lawyer
  sceneP(p, dollars - 0.25, off - 0.25, `
    ${bigCount(p, dollars + 0.2, 2700, { x: LX, y: 220, size: 220, prefix: '$', fmt: true })}
    ${chip(p, 'in his pocket', dollars + 1.0, LX, 480, 'chip light')}
    ${bubble(p, '“I can’t afford a lawyer.”', lawyer, { x: LX, y: 620, w: 620, size: 48 })}
    ${stk(p, 'scales-balance', lawyer + 0.4, { x: 820, y: 400, w: 300, rot: 4, life: 'sway' })}`, { enter: 'iris' });
  // E — officials: one informant killed (never proven in public); the CIA pulls its people out
  sceneP(p, off - 0.25, inaccra - 0.25, `
    ${clipping(p, off, { x: LX, y: 140, w: 720, rot: -2, mast: 'USA TODAY', date: '12 JULY 1985', head: 'CIA cover exposed in Ghana' })}
    ${chip(p, 'officials: at least one exposed informant killed', killed - 0.5, LX, 470, 'chip red sub-sm')}
    ${p.stamp('NEVER PROVEN IN PUBLIC', never, { x: LX, y: 560, rot: -4, size: 46 })}
    ${stk(p, 'airplane', pulled, { x: 760, y: 640, w: 300, rot: -14, life: 'sail' })}
    ${chip(p, 'the CIA pulls its people out of Accra', pulled + 0.3, LX, 740, 'chip light')}`, { enter: 'wipeU' });
  // F — in Accra the names are no longer secret: the men behind them arrested
  sceneP(p, inaccra - 0.25, s.dur, `${dateline(p, 'ACCRA · JULY 1985', inaccra, { y: 120, size: 52, sting: false })}
    ${redactList(p, inaccra + 0.1, { x: LX, y: 230, w: 700, rows: 8, barAt: inaccra + 0.3, reveal: nolonger, title: 'THE NAMES SHE PASSED ON' })}
    ${p.stamp('NO LONGER SECRET', nolonger + 0.4, { x: 600, y: 300, rot: 8, size: 40 })}
    ${p.stamp('ARRESTED', men + 0.9, { x: 640, y: 640, rot: -8, size: 72 })}`, { enter: 'push' });
  return p;
}

// ---------------------------------------------------------------------------
// QUESTION FOUR — How do you trade a spy?
export function q4() {
  const [p, c, s] = make('q4'); p.css.push(SP3_CSS); p.label = '';
  const t = (...q) => cs(c, ...q);
  const trade = t('how do you trade'), room = t('who was in the room'), four = t('four men handled'), annan = t('justice d f annan'), tsik = t('captain tsikata'), fs_ = t('the foreign secretary'),
    asam = t('doctor obed asamoah'), faced = t('faced the american ambassador'), ahw = t('ahwoi himself'), trib = t('oversaw the tribunals'), station = t('station officer'),
    opened = t('america opened'), hundred = t('a hundred names'), tam = t('the plane at tamale'), refusal = t('advised refusal'), three = t('three grounds'), built = t('the list looked built'),
    sins = t('a spys sins'), plane_ = t('an american military plane on'), danger = t('was a danger'), words = t('in the words ahwoi'), marines = t('five hundred us marines'), popped = t('popped out'),
    deal = t('the final deal'), signed = t('signed by asamoah'), film = t('film script'), courts = t('the courts in both'), guilty = t('found guilty'), twenty = t('exactly twenty years'),
    heath = t('london heathrow'), road = t('driven off by road'), togo = t('in togo'), wait = t('would be waiting'), same = t('take off at the same moment'), lost = t('lost his american residence'),
    without = t('come home without'), secret = t('stay secret');
  const ph = new Phone(p, { pinned: 'How do you trade a spy?', enter: 0.0, clock0: '11:47',
    prior: [{ who: 'Aba', text: 'ok how did they catch her', time: '11:23 pm' }, { who: 'Amo', text: 'someone always talks', time: '11:24 pm' }, { who: 'Aba', text: 'she set HIM up?? 😭', time: '11:38 pm' }, { who: 'Kwame', text: 'love is a scam 💀', time: '11:38 pm' }] });
  ph.typing('Amo', 0.3, trade); ph.msg({ who: 'Amo', dictated: true, text: 'so they hold ours, we hold theirs. how do you even trade??', time: '11:47 pm', at: trade });
  ph.focus(trade + 0.2, 2.6);
  ph.msg({ who: 'Aba', text: '500 MARINES 😂😂 our people were not playing', time: '11:59 pm', at: popped + 0.9 });
  ph.typing('Kwame', twenty + 0.3, heath - 0.2); ph.msg({ who: 'Kwame', text: 'wait. the verdicts were agreed BEFORE the trials?? 😳', time: '12:16 am', at: heath - 0.2 });
  ph.msg({ who: 'Baaba', text: 'on both sides. the judges had the ending already.', time: '12:17 am', at: road });
  ph.build();
  // A — Amo, The Discerning
  sceneP(p, 0, room - 0.4, `${time(p, '11:47 PM')}
    ${nameCard(p, 0.25, { y: 300, role: 'IN THE CHAT', name: 'Amo, The Discerning' })}
    ${bubble(p, 'How do you <i>trade?</i>', trade + 0.2, { x: LX, y: 520, w: 520, size: 56 })}`, { enter: 'cut' });
  // B — THE TABLE: four men for Ghana (Ahwoi's account)
  sceneP(p, room - 0.4, opened - 0.25, `${dateline(p, 'THE CASTLE, OSU · 1985', room - 0.3, { y: 110, size: 48 })}
    ${prt(p, BOOK, room, { x: 860, y: 100, w: 230, rot: 4 })}
    ${chip(p, 'Ahwoi was in the room', room + 0.3, LX, 220, 'chip gold')}
    ${(() => { const id = p.id_('tb'); p.grow(id, four, { from: 0.7 }); return `<div id="${id}" class="tw" style="position:absolute;left:${LX}px;top:320px;font-size:44px;color:var(--red)">THE TABLE · FOUR MEN FOR GHANA</div>`; })()}
    ${nameBox(p, annan, { x: LX, y: 400, w: 520, role: 'PNDC', name: 'Justice D. F. Annan', rot: -1.5 })}
    ${nameBox(p, tsik, { x: 680, y: 400, w: 520, role: 'INTELLIGENCE', name: 'Capt. Kojo Tsikata', rot: 1.5 })}
    ${nameBox(p, asam, { x: LX, y: 560, w: 520, role: 'FOREIGN SECRETARY · FACED THE US AMBASSADOR', name: 'Dr Obed Asamoah', rot: 1 })}
    ${nameBox(p, ahw, { x: 680, y: 560, w: 520, role: 'TRIBUNALS · DEALT WITH THE CIA STATION OFFICER', name: 'Kwamena Ahwoi', rot: -1 })}
    ${prt(p, 'asamoah', asam + 0.3, { x: LX + 40, y: 730, w: 190, rot: -3 })}
    ${chip(p, 'faced the American ambassador', faced, 340, 770, 'chip light sub-sm')}
    ${chip(p, 'the CIA’s station officer', station, 340, 850, 'chip red sub-sm')}`, { enter: 'wipeL' });
  // C — America's opening demand: the hundred names and the plane at Tamale; three grounds for refusal
  sceneP(p, opened - 0.25, deal - 0.3, `${H(p, 'America’s opening offer', opened, { size: 72, y: 110, kicker: 'THE DEMAND' })}
    ${away(p, `${redactList(p, hundred, { x: LX, y: 260, w: 540, rows: 7, barAt: hundred + 0.2, title: 'THE LIST · ~100 NAMES' })}
    ${plane(p, tam, { x: 700, y: 250, w: 380, rot: 10 })}
    ${chip(p, '+ the plane at Tamale', tam + 0.3, 700, 650, 'chip red')}`, refusal - 0.35)}
    ${(() => { const id = p.id_('rf'); p.grow(id, refusal - 0.1, { from: 0.7 }); return `<div id="${id}" style="position:absolute;left:${LX}px;top:270px">${tw(p, 'GHANA’S COUNTERINTELLIGENCE: REFUSE.', refusal, 44, 'var(--red)')}</div>`; })()}
    ${chip(p, '1 · the list looked built to unsettle Ghana’s own intelligence', built, LX, 380, 'chip light sub-sm')}
    ${chip(p, '2 · a spy’s sins are not his wife’s, his children’s, his parents’', sins, LX, 460, 'chip light sub-sm')}
    ${chip(p, '3 · a US military plane on Ghanaian soil was a danger', plane_ + 0.4, LX, 540, 'chip light sub-sm')}
    ${plane(p, danger, { x: 760, y: 590, w: 300, rot: -8, sound: false })}
    ${quote(p, '“What if *500 US Marines* popped out of it?”', marines - 0.3, { who: 'IN THE WORDS AHWOI RECORDS', x: LX, y: 640, w: 620, size: 46 })}
    ${bigCount(p, marines, 500, { x: 780, y: 860, size: 80, color: 'var(--red)', suffix: ' marines?' })}`, { enter: 'wipeU' });
  efx(p, 'murmur.wav', popped + 0.4, -18);
  // D — HEADS OF AGREEMENT: clauses type line by line as they are read
  sceneP(p, deal - 0.3, heath - 0.3, `
    ${docTyped(p, deal, [['SIGNED: DR OBED ASAMOAH · THE US AMBASSADOR', signed], ['1. COURTS SIT: A SATURDAY AND A SUNDAY', courts], ['2. EVERY ACCUSED: GUILTY', guilty - 0.4], ['3. EVERY ACCUSED: EXACTLY 20 YEARS', twenty - 0.4]], { x: LX, y: 140, w: 1080, size: 40 })}
    ${chip(p, 'it reads like a film script', film, LX, 640, 'chip gold')}
    ${p.stamp('VERDICTS AGREED IN ADVANCE', twenty + 0.9, { x: LX, y: 760, rot: -3, size: 44 })}`, { enter: 'wipeL' });
  fx(p, path.join(PSFX, 'press-1.mp3'), deal, -22, 2);
  // E — the swap: Heathrow | Lomé by road; two flights take off at the same moment (map)
  const ACC = [-0.2, 5.56], LON = [-0.45, 51.47], LOM = [1.25, 6.17], WAS = [-77.04, 38.9];
  sceneP(p, heath - 0.3, lost - 0.3, `
    ${mapCard(p, heath - 0.2, { box: [-80, 0, 15, 56], w: 1060, h: 560, x: LX, y: 130, res: 110, countries: ['Ghana', 'Togo', 'United Kingdom', 'United States of America', 'France', 'Spain', 'Portugal', 'Morocco', 'Algeria', 'Mali', 'Niger', 'Nigeria', 'Burkina Faso', "Côte d'Ivoire", 'Benin', 'Mauritania', 'Senegal', 'Guinea', 'Liberia', 'Ireland', 'Canada', 'Mexico', 'Cuba', 'Germany', 'Italy', 'Libya', 'Chad', 'Cameroon', 'Sierra Leone', 'Guinea-Bissau', 'Gambia', 'W. Sahara'],
      hi: ['Ghana', 'Togo', 'United Kingdom', 'United States of America'],
      places: [['ACCRA', ACC, -16, 30, heath - 0.1], ['LONDON HEATHROW', LON, 14, -14, heath], ['LOMÉ', LOM, 16, -16, road + 0.3], ['WASHINGTON', WAS, 14, -14, wait]],
      routes: [{ from: ACC, to: LOM, at: road + 0.2, color: '#1A1612', bend: 0.6, dash: true }, { from: LOM, to: LON, at: same - 0.6, color: '#A4241B', bend: 0.18, icon: true, iconAt: same }, { from: LOM, to: WAS, at: same - 0.5, color: '#2350A0', bend: -0.2, icon: true, iconAt: same }],
      title: 'Michael → London Heathrow · the Ghanaians → by road to Lomé → a US plane' })}
    ${chip(p, '4 · Michael → London Heathrow', heath, LX, 780, 'chip red sub-sm')}
    ${chip(p, '5 · the Ghanaians → by road to Lomé, Togo', togo, LX, 850, 'chip light sub-sm')}
    ${chip(p, '6 · both planes take off at the same moment', same, 640, 780, 'chip gold sub-sm')}`, { enter: 'iris' });
  // F — the costs written into it, and the secrecy
  sceneP(p, lost - 0.3, s.dur, `
    ${docTyped(p, lost - 0.2, [['7. SOUSSOUDIS: LOSES US RESIDENCE', lost], ['8. THE GHANAIANS: NO RETURN WITHOUT', without], ['   ACCRA’S WRITTEN CONSENT', t('written consent')], ['9. THE WHOLE AGREEMENT STAYS SECRET', secret - 0.3]], { x: LX, y: 160, w: 1080, size: 40, title: 'HEADS OF AGREEMENT — CONTINUED' })}
    ${p.stamp('SECRET', secret + 0.5, { x: 700, y: 560, rot: -8, size: 110 })}`, { enter: 'wipeU' });
  return p;
}

// ---------------------------------------------------------------------------
// QUESTION FIVE — Who were the eight?
const EIGHT = ['Maj. John Kwaku Awuakye', 'Maj. Michael Davis Bray', 'Abel Edusei', 'Dominic Adu-Gyamfi', 'K. Adu-Gyamfi', 'Felix Peasah', 'Theodore Kwamla Atiedu', 'Stephen Baffour Ofosu-Addo'];
export function q5() {
  const [p, c, s] = make('q5'); p.css.push(SP3_CSS); p.label = '';
  const t = (...q) => cs(c, ...q);
  const allnames = t('of all those names'), eight = t('only eight men'), adm = t('an admission'), sold = t('soldiers'), police = t('police officers'), clerk = t('an embassy clerk'),
    fmr = t('foreign ministry researcher'), corp = t('two state corporations'), abel = t('abel edusei'), tour = t('tourism chief'), denied = t('flatly denied'), dislike = t('did not like him'),
    lawyer = t('consult his lawyer'), accepted = t('then accepted'), surest = t('the surest way'), free = t('freedom back'), maj = t('major john kwaku awuakye'), days = t('days from retirement'),
    deli = t('delighted'), want = t('they say they want me'), leave = t('when can i leave'), years = t('years later'), nrc = t('national reconciliation commission'), stripped = t('stripped of his citizenship'),
    illegal = t('an illegal act'), two = t('two memories'), hold = t('hold both'), late = t('in late november'), convoy = t('a convoy'), igp = t('inspector general'), carried = t('carried the eight'),
    photos = t('photographs of them'), home = t('michael came home'), white = t('women in white'), singing = t('singing groups'), wul = t('wulomei priests'), lib = t('pouring libation'),
    week = t('that same week'), paris = t('met in paris'), tdn = t('talking drums noted'), imf = t('imf money'), shout = t('shout at washington');
  const ph = new Phone(p, { pinned: 'Who were the eight?', enter: 0.0, clock0: '12:31',
    prior: [{ who: 'Aba', text: '500 MARINES 😂😂 our people were not playing', time: '11:59 pm' }, { who: 'Kwame', text: 'wait. the verdicts were agreed BEFORE the trials?? 😳', time: '12:16 am' }, { who: 'Baaba', text: 'on both sides. the judges had the ending already.', time: '12:17 am' }] });
  ph.msg({ who: 'Baaba', text: 'Did they really send 400 people?', time: '12:31 am', at: 0.5 });
  ph.typing('Amo', 1.2, eight); ph.msg({ who: 'Amo', dictated: true, text: 'read the next page. EIGHT.', time: '12:32 am', at: eight });
  ph.focus(eight + 0.2, 2.4);
  ph.typing('Kwame', shout - 1.2, shout + 0.6); ph.msg({ who: 'Kwame', text: 'One for eight. So we won? 🤔', time: '1:12 am', at: shout + 0.6 });
  ph.msg({ who: 'Amo', dictated: true, text: 'depends which of the eight families you ask', time: '1:13 am', at: Math.min(s.dur - 0.5, shout + 1.8) });
  ph.build();
  // A — of all those names, only eight agreed to go
  sceneP(p, 0, sold - 0.3, `${time(p, '12:31 AM')}
    ${people(p, 0.6, { x: LX, y: 270, cols: 25, n: 400, size: 20, gap: 7, keep: [37, 61, 118, 166, 209, 251, 312, 377], keepAt: eight })}
    ${bigCount(p, eight + 0.2, 8, { x: 900, y: 260, size: 230, color: 'var(--red)' })}
    ${chip(p, 'agreed to go', eight + 0.7, 880, 520, 'chip red')}
    ${chip(p, 'Ahwoi: an admission they had worked for the CIA', adm, LX, 860, 'chip light sub-sm')}`, { enter: 'cut' });
  // B — who they were; the list (names to confirm with the families)
  sceneP(p, sold - 0.3, abel - 0.3, `
    <div class="doc" style="left:${LX}px;top:130px;width:560px"><h5>THE EIGHT · AHWOI’S LIST</h5>${EIGHT.map((nm, i) => `<div class="row" style="font-size:26px">${p.typed(`${i + 1}. ${nm}`, sold - 0.2 + i * 0.35, { cps: 40, cls: 'tw', sfx: i === 0 })}</div>`).join('')}</div>
    ${stack(p, [['soldiers', sold, 'chip light'], ['police officers', police, 'chip light'], ['an embassy clerk', clerk, 'chip light'], ['a Foreign Ministry researcher', fmr, 'chip gold'], ['heads of two state corporations', corp, 'chip red']], { x: 720, y: 150, pitch: 96 })}`, { enter: 'wipeL' });
  // C — Abel Edusei: denied, consulted his lawyer, accepted to get his freedom back
  sceneP(p, abel - 0.3, maj - 0.3, `
    ${nameCard(p, abel, { y: 130, role: 'TOURISM CHIEF · A FRIEND OF AHWOI’S FAMILY', name: 'Abel Edusei' })}
    ${p.stamp('“NOT AN ASSET”', denied, { x: LX, y: 340, rot: -5, size: 52 })}
    ${chip(p, 'believed Rawlings did not like him', dislike, LX, 470, 'chip light')}
    ${chip(p, 'a day with his lawyer…', lawyer, LX, 566, 'chip light')}
    ${chip(p, '…then accepted', accepted, LX, 662, 'chip gold')}
    ${quote(p, '“the surest way of getting my *freedom back*”', surest, { x: LX, y: 770, w: 900, size: 42 })}
    ${stk(p, 'scales-balance', lawyer + 0.2, { x: 860, y: 380, w: 300, rot: 3, life: 'sway' })}`, { enter: 'wipeU' });
  // D — Major Awuakye: two memories of the same man
  sceneP(p, maj - 0.3, late - 0.3, `
    ${nameCard(p, maj, { y: 110, role: 'DAYS FROM RETIREMENT', name: 'Maj. John Kwaku Awuakye' })}
    ${card(p, `<div class="mono" style="font-size:20px;letter-spacing:.2em;color:var(--red);font-weight:700">MEMORY ONE · AHWOI’S ACCOUNT</div><div style="font-family:'Playfair Display',serif;font-weight:900;font-size:40px;line-height:1.1;margin-top:8px">${p.words(p.id_('w'), '“The Americans, they say they want me? *When can I leave?*”', want - 0.3, { stagger: 0.05 })}</div>`, want - 0.5, { x: LX, y: 320, w: 520, rot: -1.5 })}
    ${card(p, `<div class="mono" style="font-size:20px;letter-spacing:.2em;color:var(--red);font-weight:700">MEMORY TWO · HIS OWN, TO THE NRC</div><div style="font-family:'Playfair Display',serif;font-weight:900;font-size:40px;line-height:1.1;margin-top:8px">${p.words(p.id_('w'), 'Stripped of his citizenship *and deported.*', stripped - 0.2, { stagger: 0.05 })}</div>`, stripped - 0.4, { x: 680, y: 320, w: 520, rot: 1.5 })}
    ${p.stamp('NRC: AN ILLEGAL ACT', illegal, { x: 690, y: 640, rot: -4, size: 40 })}
    ${(() => { const id = p.id_('hb'); p.grow(id, hold - 0.4, { from: 0.6, preset: 'heavy' }); return `<div id="${id}" style="position:absolute;left:${LX}px;top:760px;font-family:'Playfair Display',serif;font-weight:900;font-size:80px;color:var(--red)">Hold both.</div>`; })()}`, { enter: 'wipeL' });
  // E — the convoy to Lomé (map, siren)
  const ACC = [-0.2, 5.56], AFL = [1.09, 6.11], LOM = [1.22, 6.13];
  sceneP(p, late - 0.3, photos - 0.3, `${dateline(p, 'CID HEADQUARTERS → LOMÉ · NOV 1985', late, { y: 110, size: 46 })}
    ${mapCard(p, convoy - 0.3, { box: [-1.2, 5.0, 2.0, 7.2], w: 760, h: 520, x: LX, y: 220, res: 10, countries: ['Ghana', 'Togo', 'Benin'], hi: ['Ghana', 'Togo'],
      places: [['ACCRA · CID HQ', ACC, -16, 34, convoy], ['AFLAO', AFL, -14, 34, carried + 0.6], ['LOMÉ', LOM, 14, -16, carried + 1.0]],
      routes: [{ from: ACC, to: AFL, at: carried, color: '#A4241B', bend: 0.05 }, { from: AFL, to: LOM, at: carried + 0.9, color: '#A4241B', bend: 0 }], title: 'the road to Lomé' })}
    ${bigCount(p, t('twenty vehicles'), 20, { x: 920, y: 240, size: 140, prefix: '~' })}
    ${chip(p, 'vehicles', t('twenty vehicles') + 0.5, 920, 400, 'chip light')}
    ${chip(p, 'led by the IGP', igp, 920, 490, 'chip red')}`, { enter: 'wipeU' });
  fx(p, 'siren.wav', convoy - 0.2, -20, 5);
  // F — the photographs; Michael comes home to libation
  sceneP(p, photos - 0.3, week - 0.3, `
    ${chip(p, 'photographs: the eight embracing US officials', photos, LX, 140, 'chip light sub-sm')}
    ${prt(p, 'soussoudis-1985', home, { x: LX, y: 230, w: 330, rot: -3, caption: 'Soussoudis comes home' })}
    ${stack(p, [['women in white', white, 'chip light'], ['singing groups', singing, 'chip gold'], ['Wulomei priests', wul, 'chip light'], ['pouring libation', lib, 'chip red']], { x: 540, y: 260, pitch: 100 })}
    ${stk(p, 'drum', singing + 0.2, { x: 880, y: 560, w: 260, rot: 6, life: 'jiggle' })}`, { enter: 'iris' });
  fx(p, path.join(PSFX, 'syn-suspense.wav'), photos - 0.2, -24); fx(p, path.join(ED2SFX, 'shutter.wav'), photos + 0.2, -14); fx(p, path.join(ED2SFX, 'chant.wav'), white, -22, 4);
  // G — that same week: donors in Paris; IMF money
  sceneP(p, week - 0.3, s.dur, `${dateline(p, 'PARIS · THAT SAME WEEK', week, { y: 120, size: 52, sting: false })}
    ${chip(p, 'Ghana’s donors meet', paris, LX, 260, 'chip light')}
    ${chip(p, 'a government living on IMF money…', imf - 0.4, LX, 356, 'chip gold')}
    ${quote(p, '…could not afford to *shout at Washington.*', shout - 0.4, { who: 'TALKING DRUMS NOTED', x: LX, y: 480, w: 1000, size: 62 })}
    ${stk(p, 'currency', imf, { x: 860, y: 180, w: 280, rot: 6, life: 'bob' })}`, { enter: 'push' });
  return p;
}

// ---------------------------------------------------------------------------
// QUESTION SIX — If it was secret, how do we know?
export function q6() {
  const [p, c, s] = make('q6'); p.css.push(SP3_CSS); p.label = '';
  const t = (...q) => cs(c, ...q);
  const asked = t('baaba asked'), decades = t('two decades'), sealed = t('stayed sealed'), recon_ = t('reconciliation commission reopened'), early = t('early two thousands'),
    att = t('press attaché', 'press attache'), queen = t('david queen'), radio = t('on radio'), nosuch = t('no such agreement'), noteven = t('not even been in ghana'),
    chall = t('ahwoi challenged'), nothing = t('the embassy said nothing'), silence = t('took that silence'), clause = t('secrecy clause'), fin = t('finally tell the story'), book = t('2020 book'),
    noteveryone = t('not everyone accepts'), amidu = t('martin amidu'), breach = t('breaching state secrets'), office = t('rawlings office'), fab = t('fabrications'), grape = t('grapevine accounts');
  const ph = new Phone(p, { pinned: 'If it was secret, how do we know?', enter: 0.0, clock0: '1:31',
    prior: [{ who: 'Kwame', text: 'One for eight. So we won? 🤔', time: '1:12 am' }, { who: 'Amo', text: 'depends which of the eight families you ask', time: '1:13 am' }] });
  ph.typing('Baaba', 0.3, asked + 0.5); ph.msg({ who: 'Baaba', text: 'If the deal was confidential… how is it in a book? 🧐', time: '1:31 am', at: asked + 0.5 });
  ph.focus(asked + 0.7, 2.4);
  ph.build();
  // A — sealed for almost two decades
  sceneP(p, 0, recon_ - 0.3, `${time(p, '1:31 AM')}
    ${nameCard(p, 0.25, { y: 270, role: 'IN THE CHAT', name: 'Baaba, The Ascendant' })}
    ${manila(p, decades - 0.2, { x: LX, y: 470, w: 560, h: 380, label: 'THE SWAP · 1985', stampText: 'SEALED', stampAt: sealed })}
    ${chip(p, '1985 → 2003: almost two decades', decades + 0.3, 720, 560, 'chip gold sub-sm')}`, { enter: 'cut' });
  // B — 2003: the NRC; David Queen on the radio
  sceneP(p, recon_ - 0.3, chall - 0.3, `${dateline(p, 'ACCRA · 2003', recon_, { y: 120, size: 56 })}
    ${chip(p, 'the National Reconciliation Commission reopens the case', recon_ + 0.4, LX, 250, 'chip light sub-sm')}
    ${stk(p, 'broadcast-mic', radio - 0.3, { x: LX, y: 330, w: 300, rot: -5, life: 'pulse' })}
    ${nameCard(p, queen - 0.2, { x: 460, y: 340, role: 'US EMBASSY PRESS ATTACHÉ', name: 'David Queen' })}
    ${bubble(p, '“No such agreement.”', nosuch, { x: 480, y: 560, w: 520, size: 50 })}
    ${p.stamp('NOT IN GHANA IN 1985', noteven + 0.3, { x: LX, y: 790, rot: -4, size: 44 })}`, { enter: 'wipeL' });
  fx(p, path.join(ED2SFX, 'crackle.wav'), radio, -20, 3);
  // C — Ahwoi challenges the embassy; silence; the secrecy clause released; the 2020 book
  sceneP(p, chall - 0.3, noteveryone - 0.3, `
    ${prt(p, BOOK, chall, { x: 760, y: 130, w: 360, rot: 3, caption: 'Working with Rawlings, 2020' })}
    ${chip(p, 'Ahwoi: correct him', chall + 0.3, LX, 160, 'chip light')}
    ${(() => { const id = p.id_('sl'); p.grow(id, nothing, { from: 0.5 }); return `<div id="${id}" style="position:absolute;left:${LX}px;top:270px;font-family:'Playfair Display',serif;font-weight:900;font-size:120px;color:var(--muted)">. . .</div>`; })()}
    ${chip(p, 'the embassy said nothing', nothing + 0.3, LX, 430, 'chip gold')}
    ${manila(p, silence, { x: LX, y: 520, w: 480, h: 320, label: 'SECRECY CLAUSE', stampText: 'RELEASED', stampAt: clause + 0.2, openAt: fin - 0.2, inner: `<div class="tw" style="position:absolute;left:30px;top:40px;right:30px;font-size:26px;color:#2A221A;line-height:1.5">THE SOUSSOUDIS AFFAIR<br><span style="opacity:.55">— the story, finally told —</span></div>` })}
    ${chip(p, 'so he could finally tell the story', fin, 640, 700, 'chip red sub-sm')}`, { enter: 'wipeU' });
  // D — his critics: Amidu; Rawlings' office
  sceneP(p, noteveryone - 0.3, s.dur, `${H(p, 'Not everyone accepts his telling.', noteveryone, { size: 70, y: 120, kicker: 'THE CRITICS · 2020' })}
    ${nameCard(p, amidu, { y: 330, role: 'FORMER ATTORNEY GENERAL', name: 'Martin Amidu' })}
    ${chip(p, '“breached state secrets”', breach, LX, 540, 'chip red')}
    ${prt(p, 'rawlings-civilian', office - 0.2, { x: 770, y: 300, w: 330, rot: 3, caption: 'Jerry Rawlings’ office' })}
    ${chip(p, '“fabrications”', fab, LX, 680, 'chip light')}
    ${chip(p, '“grapevine accounts”', grape, LX, 776, 'chip light')}`, { enter: 'push' });
  return p;
}

// ---------------------------------------------------------------------------
// THE VERDICT — So, who won? The ledger (Remotion), the cost, Johannesburg 2024, the stamp thumps again.
export function verdict() {
  const [p, c, s] = make('verdict'); p.css.push(SP3_CSS); p.label = '';
  const t = (...q) => cs(c, ...q);
  const who = t('so who won'), svc = t('intelligence service'), inside = t('got inside the cia'), clerk = t('a clerk'), cousin = t('charming cousin'), barg = t('bargained'),
    four = t('four hundred people'), eight = t('down to eight men'), cold = t('cold war measure'), prof = t('professional result'), but = t('but sharon scranage'), prison = t('went to prison'),
    lost = t('lost their country'), follow = t('left to follow'), killing = t('claim of a killing'), pub = t('answered in public'), died = t('michael soussoudis died'), jhb = t('johannesburg'),
    aged = t('aged seventy-eight'), flown = t('flown home'), once = t('once more'), kept = t('the deal was kept'), twog = t('two governments'), broken = t('broken by one denial');
  // A — So, who won?
  sceneP(p, 0, inside - 0.5, `${H(p, 'So, who won?', who, { size: 200, y: 340, w: 1700, kicker: 'THE VERDICT · 1:58 AM' })}`, { enter: 'cut' });
  // B — the ledger: Ghana's result vs the cost (Remotion balance)
  const r0 = inside - 0.5, r1 = died - 0.4, L = (x) => +(x - r0).toFixed(2);
  rclip(p, 'GcpLedger', r0, r1, { kicker: 'WHO WON?', title: 'One for eight', left: 'GHANA’S RESULT', right: 'THE COST', rows: [
    { at: L(inside), side: 'L', text: 'inside the CIA', year: '1983' }, { at: L(cousin), side: 'L', text: 'a clerk + a cousin', year: '' },
    { at: L(eight), side: 'L', text: '400 people → 8 men', year: '1985' }, { at: L(prison), side: 'R', text: 'Scranage: prison', year: '1985' },
    { at: L(lost), side: 'R', text: '8 men lost their country', year: '' }, { at: L(follow), side: 'R', text: 'families left to follow', year: '' },
    { at: L(killing), side: 'R', text: 'a claimed killing: unanswered', year: '' }], level: L(pub) + 0.4 }, { x: 330, y: 150, w: 1260, rot: -1 });
  sceneP(p, inside - 0.5, cold - 0.3, `${people(p, barg - 0.2, { x: 1450, y: 860, cols: 40, n: 400, size: 8, gap: 3, keep: [37, 61, 118, 166, 209, 251, 312, 377], keepAt: eight })}`, { enter: 'wipeU' });
  sceneP(p, cold - 0.3, but - 0.3, `${p.stamp('A PROFESSIONAL RESULT', prof - 0.2, { x: 120, y: 900, rot: -3, size: 40 })}`, { enter: 'cut' });
  sceneP(p, but - 0.3, died - 0.4, `${p.stamp('THE HUMAN COST', but, { x: 1360, y: 900, rot: 3, size: 40 })}`, { enter: 'cut' });
  // C — Johannesburg 2024; flown home to libation once more
  sceneP(p, died - 0.4, kept - 0.4, `${dateline(p, 'JOHANNESBURG · 2024', jhb - 0.3, { y: 140, size: 56 })}
    ${prt(p, 'soussoudis-2000s', died, { x: 220, y: 260, w: 520, rot: -2.5, caption: 'Michael Agbotui Soussoudis' })}
    ${nameCard(p, aged - 0.3, { x: 860, y: 300, role: '1946 – 2024 · AGED 78', name: 'Michael Soussoudis' })}
    ${chip(p, 'flown home to libation…', flown, 880, 520, 'chip gold')}
    ${chip(p, '…once more', once, 880, 616, 'chip red')}`, { enter: 'iris' });
  fx(p, path.join(ED1SFX, 'bell.wav'), flown, -20);
  // D — kept by two governments, broken by one denial; the file closes; ONE FOR EIGHT thumps down again
  sceneP(p, kept - 0.4, s.dur, `
    ${manila(p, kept - 0.3, { x: 1120, y: 200, w: 640, h: 460, rot: 3, label: 'ONE FOR EIGHT · 1985', stampText: 'CONFIDENTIAL', stampAt: kept + 0.2 })}
    ${oneForEight(p, broken + 1.2, { x: 1080, y: 420, size: 72, rot: -9 })}
    <div class="hl" style="left:${LX}px;top:260px;width:900px"><h1 style="font-size:96px;line-height:1.04">${p.words(p.id_('w'), 'Kept by *two governments.*', twog - 0.6, { stagger: 0.08 })}</h1></div>
    <div class="hl" style="left:${LX}px;top:540px;width:900px"><h1 style="font-size:96px;line-height:1.04">${p.words(p.id_('w'), 'Broken by *one denial.*', broken, { stagger: 0.1 })}</h1></div>`, { enter: 'wipeU' });
  p.mast = false;
  return p;
}

export const BUILDERS = { q1, q2, q3, q4, q5, q6, verdict };
