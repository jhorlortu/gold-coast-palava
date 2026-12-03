// Special No. 4 — the five questions and the verdict. The phone (the team chat) holds the right third; the left
// two-thirds change every few seconds: real archive photographs for every named person (black and white for history),
// place signs, maps, drawn scenes; the synthesized score and soundscapes follow the story's emotion.
import path from 'node:path';
import { HELPERS as K } from './sp4.mjs';
const { make, cs, fx, efx, e5, H, chip, stack, stk, prt, nameCard, card, quote, dateline, counter, bigCount, away, strikeWord, sceneP, LX, SP3_CSS, Phone, n3, spr, PSFX, ED1SFX, ED2SFX, ED4SFX, ART,
  ghanaFlag, manila, people, clipping, docTyped, nameBox, mapCard, at_, tw, bubble, time, PLACE, CHAT0,
  bed, scape, bang, img, face, pcard, rsign, archive, still, ghana, ALLC, seats, bars, cal, apos, xpost, topple, torn, bonfire, marchers, flash, shake, sky, film82, prisonWall, crowdStrip, soldier, palm, beats, svgw } = K;
const dark = (p, a, b, html, o = {}) => p.scene(a, b, html, { bg: 'none', drift: 0, ...o });
const C1 = [...CHAT0, { who: 'Amo', dictated: true, text: 'before we fight about two men… what was the Gold Coast like BEFORE them?', time: '10:21 pm' }, { who: 'Aba', text: 'Amo always taking us back to the beginning 😅', time: '10:22 pm' }];
const C2 = [...C1.slice(-2), { who: 'Baaba', text: 'Honest question. Who actually brought Nkrumah back to the Gold Coast?', time: '10:33 pm' }, { who: 'Kwame', text: 'here we go 🍿', time: '10:34 pm' },
  { who: 'Aba', text: 'wait so “Big Six” was a NEWSPAPER HEADLINE?? 😳', time: '10:47 pm' }, { who: 'Baaba', text: 'and Paa Grant, the man who paid, isn’t even in it', time: '10:48 pm' }];
const C3 = [...C2.slice(-2), { who: 'Kwame', text: 'ok but if Danquah’s people brought him, why did Nkrumah leave them?? betrayal or what 🤷🏾‍♂️', time: '10:55 pm' },
  { who: 'Baaba', text: 'So Danquah dreamed the name, Nkrumah won the votes. Both true? 🤔', time: '11:18 pm' }, { who: 'Kwame', text: '…hmm', time: '11:19 pm' }];
const C4 = [...C3.slice(-2), { who: 'Aba', text: 'Nobody taught us this part. How did Danquah end up DYING in prison under Nkrumah?? 😶', time: '11:31 pm' },
  { who: 'Aba', text: 'so each side has a martyr and a villain… and it’s the same two men 💔', time: '11:52 pm' }, { who: 'Amo', dictated: true, text: 'that’s why our parents can’t agree', time: '11:53 pm' }];

// ---------------------------------------------------------------------------
// QUESTION ONE — What was here before them?
export function q1() {
  const [p, c, s] = make('q1'); p.css.push(SP3_CSS); p.label = '';
  const t = (...q) => cs(c, ...q);
  const dict = t('who dictates his'), never = t('arguments never start'), either = t('before either man'), gc40 = t('the gold coast of'), colony = t('british colony ruled'), castle = t('christiansborg castle'),
    resist = t('and resistance did'), party = t('a political party'), aug97 = t('on the fourth of august 1897'), lawyers = t('lawyers and chiefs'), arps = t('the aborigines'), lands = t('taking their lands'),
    y20 = t('in 1920'), casely = t('casely'), congress = t('national congress of british'), fight = t('carried the fight'), y29 = t('and in 1929'), doctor = t('a young doctor'), dq = t('named danquah'), youth = t('gold coast youth conference'),
    y48 = t('by 1948'), burma = t('crown in burma'), pay = t('without their pay'), prices = t('prices were climbing'), ga = t('ga chief'), bonne = t('nii kwabena bonne'), boycott = t('boycott of the'), firms = t('european trading firms'),
    ground = t('the ground was hot'), met = t('ever met');
  const ph = new Phone(p, { pinned: 'What was here before them?', enter: 0.0, clock0: '10:21', prior: CHAT0 });
  ph.typing('Amo', 0.2, 0.9); ph.msg({ who: 'Amo', dictated: true, text: 'before we fight about two men… what was the Gold Coast like BEFORE them?', time: '10:21 pm', at: 0.9 });
  ph.focus(1.1, 2.6);
  ph.typing('Aba', never, either + 0.2); ph.msg({ who: 'Aba', text: 'Amo always taking us back to the beginning 😅', time: '10:22 pm', at: either + 0.2 });
  ph.build();
  // A — Amo, The Discerning
  sceneP(p, 0, gc40 - 0.25, `${time(p, '10:21 PM')}
    ${nameCard(p, 0.3, { y: 290, role: 'IN THE CHAT · DICTATES HIS MESSAGES 🎙️', name: 'Amo, The Discerning' })}
    ${stk(p, 'broadcast-mic', dict, { x: 800, y: 700, w: 260, rot: 5, life: 'pulse', until: gc40 })}
    ${H(p, 'Before *either man.*', either, { size: 96, y: 560 })}`, { enter: 'cut' });
  // B — a British colony ruled from Christiansborg Castle
  dark(p, gc40 - 0.25, aug97 - 0.25, `${still(p, gc40 - 0.25, aug97, 'castle', { focus: '45% 50%' })}
    ${dateline(p, 'THE GOLD COAST · 1940s', gc40, { y: 120, size: 54, sting: false })}
    ${chip(p, 'a British colony', colony, LX, 260, 'chip light')}
    ${chip(p, 'ruled from Christiansborg Castle', castle, LX, 356, 'chip gold')}
    ${chip(p, 'resistance did not begin with a party', resist + 0.3, LX, 820, 'chip red')}`, { enter: 'wipeL' });
  // C — 4 August 1897: the Aborigines' Rights Protection Society, Cape Coast
  sceneP(p, aug97 - 0.25, y20 - 0.25, `${dateline(p, 'CAPE COAST · 4 AUGUST 1897', aug97, { y: 120, size: 52 })}
    ${ghana(p, aug97 + 0.3, { x: LX, y: 230, w: 420, h: 500, places: [['Cape Coast', PLACE['Cape Coast'], 14, 34, aug97 + 0.8]] })}
    ${stack(p, [['lawyers and chiefs', lawyers, 'chip light'], ['Aborigines’ Rights Protection Society', arps, 'chip gold sub-sm'], ['to stop the taking of their lands', lands - 0.4, 'chip red sub-sm']], { x: 580, y: 260, pitch: 90 })}
    ${prt(p, 'arps', lands - 0.2, { x: 600, y: 620, w: 520, rot: 2, caption: 'the colonial government, Gold Coast' })}`, { enter: 'wipeU' });
  // D — 1920: Casely Hayford, the National Congress of British West Africa
  const WA = [-18, 3, 12, 16];
  sceneP(p, y20 - 0.25, y29 - 0.25, `${face(p, 'casely', casely - 0.2, { x: LX, y: 140, w: 330, rot: -3, cap: 'J. E. Casely Hayford' })}
    ${chip(p, '1920 · National Congress of British West Africa', congress, 480, 150, 'chip gold sub-sm')}
    ${mapCard(p, fight - 0.4, { box: WA, x: 480, y: 250, w: 700, h: 470, countries: ALLC, hi: ['Ghana', 'Nigeria', 'Sierra Leone', 'Gambia'], res: 50, rot: 1.5,
      places: [['Accra', PLACE.Accra, 14, 34, fight - 0.1]],
      routes: [{ from: PLACE.Accra, to: [3.4, 6.45], at: fight, bend: -0.2 }, { from: PLACE.Accra, to: [-13.2, 8.48], at: fight + 0.3, bend: 0.2 }, { from: PLACE.Accra, to: [-16.6, 13.45], at: fight + 0.6, bend: 0.25 }] })}`, { enter: 'wipeL' });
  // E — 1929: a young doctor of philosophy named Danquah; the Gold Coast Youth Conference
  sceneP(p, y29 - 0.25, y48 - 0.25, `${dateline(p, '1929', y29, { y: 120, size: 56, sting: false })}
    ${face(p, 'danquah-portrait', doctor, { x: LX, y: 240, w: 400, rot: -2, cap: 'Dr J. B. Danquah' })}
    ${chip(p, 'a doctor of philosophy', doctor + 0.4, 600, 300, 'chip light')}
    ${nameCard(p, dq, { x: 600, y: 420, role: 'THE YOUNG DOCTOR', name: 'J. B. Danquah' })}
    ${chip(p, 'the Gold Coast Youth Conference', youth, 600, 640, 'chip gold')}
    ${stk(p, 'farmers-march', youth + 0.4, { x: 700, y: 720, w: 300, rot: -3, life: 'bob', until: y48 + 1 })}`, { enter: 'wipeU' });
  // F — 1948: soldiers home from Burma without their pay
  const BU = [-20, -2, 104, 30];
  dark(p, y48 - 0.25, prices - 0.25, `${sky('#1E1712', '#4A2C1C', '#9A5A2A')}${crowdStrip(4, { y: 930, col: '#0E0B08' })}
    ${dateline(p, '1948', y48, { y: 110, size: 60, sting: false })}
    ${mapCard(p, burma - 0.6, { box: BU, x: LX, y: 230, w: 760, h: 340, countries: ALLC, hi: ['Ghana', 'Myanmar'], res: 110, rot: -1,
      routes: [{ from: [96, 20], to: PLACE.Accra, at: burma + 0.2, bend: 0.12, dash: true, label: 'home from Burma' }] })}
    ${p.stamp('UNPAID', pay + 0.2, { x: LX + 520, y: 600, rot: -8, size: 90 })}
    ${chip(p, 'fought for the Crown in Burma', burma, LX, 640, 'chip light')}`, { enter: 'wipeL' });
  // G — prices climbing; the Ga chief's boycott of the European firms
  sceneP(p, prices - 0.25, ground - 0.25, `${H(p, 'Prices were *climbing.*', prices, { size: 80, y: 120 })}
    ${(() => { const id = p.id_('ar'); p.tl.push(`tl.fromTo("#${id}", {scaleY:0}, {scaleY:1, duration:1.2, ease:"power2.out"}, ${n3(prices + 0.3)});`); efx(p, 'whip.wav', prices + 0.3, -16);
      return `<svg style="position:absolute;left:${LX + 820}px;top:120px" width="220" height="200" viewBox="0 0 220 200"><g id="${id}" style="transform-origin:50% 100%"><path d="M10 190 L70 120 L110 150 L190 40" stroke="#A4241B" stroke-width="14" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M150 36 L200 30 L196 80 Z" fill="#A4241B"/></g></svg>`; })()}
    ${nameCard(p, ga, { y: 320, role: 'THE GA CHIEF · OSU ALATA', name: 'Nii Kwabena Bonne III' })}
    ${card(p, `<div class="mono" style="font-size:22px;letter-spacing:.2em;color:var(--red);font-weight:700">THE BOYCOTT</div><div style="font-family:'Playfair Display',serif;font-weight:900;font-size:56px;line-height:1.05">of the European trading firms</div>`, boycott, { x: LX, y: 560, w: 640, rot: -2 })}
    ${p.stamp('BOYCOTT', firms + 0.4, { x: LX + 360, y: 520, rot: 8, size: 70 })}
    ${stk(p, 'shop-shutter', firms, { x: 820, y: 560, w: 300, rot: 4, life: 'sway', until: ground + 1 })}`, { enter: 'wipeU' });
  // H — the ground was hot
  dark(p, ground - 0.25, s.dur, `${archive(p, ground - 0.25, s.dur, 'arps', { seed: 11, focus: '40% 50%' })}
    <div class="hl" style="left:${LX}px;top:640px;width:1100px;color:#F3EBD7"><h1 style="font-size:84px;text-shadow:0 4px 18px rgba(0,0,0,.7)">${p.words(p.id_('w'), 'The ground was hot…', ground, { stagger: 0.08 })}</h1>
      <div class="sub" style="font-size:44px;color:#E9C46A;text-shadow:0 3px 12px rgba(0,0,0,.7)">${p.words(p.id_('w'), '…before the two men ever met.', met - 0.6, { stagger: 0.06 })}</div></div>`, { enter: 'wipeU' });
  // sound: a dawn bed for the long view; wind and crowd as the colony heats up
  bed(p, 'dawn', 0.5, y48 + 0.5, -23, { fadein: 3, fade: 2.5 });
  scape(p, 'wind', y48 - 0.3, -24, 7);
  bed(p, 'cold', y48, s.dur + 0.3, -24, { fadein: 2, fade: 1.5 });
  scape(p, 'crowd', boycott - 0.5, -22, ground - boycott + 3);
  fx(p, path.join(PSFX, 'syn-suspense.wav'), ground - 0.2, -16);
  return p;
}

// ---------------------------------------------------------------------------
// QUESTION TWO — Who brought Nkrumah home? (with the held silence before the shots at the crossroads)
export function q2() {
  const [p, c, s] = make('q2'); p.css.push(SP3_CSS); p.label = '';
  const t = (...q) => cs(c, ...q);
  const who = t('who brought nkrumah'), aug47 = t('on the fourth of august 1947'), salt = t('at saltpond'), ugcc = t('united gold coast convention'), funded = t('funded by the'), george = t('george alfred grant'),
    paag = t('called paa grant'), lead = t('with danquah as'), needed = t('they needed'), lawyer = t('the lawyer ako'), lincoln = t('lincoln university'), down = t('turned the job'),
    friend = t('recommended his friend'), fare = t('paid the fare'), dec28 = t('on the twenty-eighth of december'), presented = t('was presented to'), within = t('within months'), branches = t('planted branches'),
    sat = t('then came saturday'), unarmed = t('unarmed ex-servicemen'), marching = t('marching to the'), stopped = t('were stopped at'), xroads = t('christiansborg crossroads'),
    imray = t('superintendent colin imray'), fire = t('opened fire'), killing = t('killing sergeant'), adj = t('sergeant adjetey'), att = t('corporal attipoe'), odl = t('private odartey'), burned = t('accra burned'),
    mar12 = t('on the twelfth of march'), arrested = t('arrested six'), n1 = t('leaders nkrumah'), n2 = t('nkrumah danquah'), n3_ = t('akufo-addo ako'), n4 = t('ako adjei obetsebi-lamptey'), n5 = t('obetsebi-lamptey and'), n6 = t('william ofori-atta'), north = t('sent them north'),
    onepc = t('here\'s the one'), never = t('was never a'), acc = t('according to the historian'), yaw = t('yaw anokye'), caption = t('newspaper caption'), others = t('and other leaders'), swoop = t('in the swoop');
  const ph = new Phone(p, { pinned: 'Who brought Nkrumah home?', enter: 0.0, clock0: '10:33', prior: C1 });
  ph.typing('Baaba', 0.2, 1.2); ph.msg({ who: 'Baaba', text: 'Honest question. Who actually brought Nkrumah back to the Gold Coast?', time: '10:33 pm', at: 1.2 });
  ph.focus(1.4, 2.6);
  ph.msg({ who: 'Kwame', text: 'here we go 🍿', time: '10:34 pm', at: who + 0.6 });
  ph.typing('Aba', caption, others); ph.msg({ who: 'Aba', text: 'wait so “Big Six” was a NEWSPAPER HEADLINE?? 😳', time: '10:47 pm', at: others });
  ph.typing('Baaba', others + 1.0, swoop); ph.msg({ who: 'Baaba', text: 'and Paa Grant, the man who paid, isn’t even in it', time: '10:48 pm', at: swoop });
  ph.focus(swoop + 0.2, 2.4);
  ph.build();
  // A — Baaba asks
  sceneP(p, 0, aug47 - 0.25, `${time(p, '10:33 PM')}
    ${nameCard(p, 0.3, { y: 290, role: 'IN THE CHAT', name: 'Baaba, The Ascendant' })}
    ${H(p, 'Who brought *Nkrumah* home?', who, { size: 92, y: 520 })}`, { enter: 'cut' });
  // B — Saltpond, 4 August 1947: the UGCC is born
  dark(p, aug47 - 0.25, funded - 0.25, `${still(p, aug47 - 0.25, funded, 'saltpond', { focus: '50% 60%' })}
    ${dateline(p, 'SALTPOND · 4 AUGUST 1947', aug47, { y: 120, size: 54 })}
    ${rsign(p, salt, 'SALTPOND', 'CENTRAL REGION', { x: 720, y: 230, w: 420 })}
    ${chip(p, 'the United Gold Coast Convention is born', ugcc, LX, 820, 'chip gold')}`, { enter: 'wipeL' });
  // C — Paa Grant funds it; Danquah its leading thinker
  sceneP(p, funded - 0.25, needed - 0.25, `${face(p, 'paagrant', george - 0.2, { x: LX, y: 140, w: 360, rot: -3, cap: 'George Alfred “Paa” Grant' })}
    ${chip(p, 'the merchant who funded it', funded + 0.2, 520, 170, 'chip light')}
    ${stk(p, 'purse', funded + 0.5, { x: 540, y: 250, w: 220, rot: -6, life: 'bob', until: needed + 1 })}
    ${nameCard(p, paag, { x: 520, y: 470, role: 'EVERYBODY CALLED HIM', name: 'Paa Grant' })}
    ${face(p, 'danquah-portrait', lead, { x: 820, y: 180, w: 300, rot: 4, cap: 'Danquah · the leading thinker' })}`, { enter: 'wipeU' });
  // D — the secretary: Ako Adjei, Lincoln University, turns it down and recommends his friend
  sceneP(p, needed - 0.25, fare - 0.25, `${card(p, `<div class="mono" style="font-size:22px;letter-spacing:.2em;color:var(--red);font-weight:700">WANTED</div><div style="font-family:'Playfair Display',serif;font-weight:900;font-size:50px;line-height:1.05">a full-time secretary</div>`, needed, { x: LX, y: 130, w: 560, rot: -2 })}
    ${face(p, 'akoadjei', lawyer, { x: LX, y: 340, w: 300, rot: -3, cap: 'Ako Adjei · lawyer' })}
    ${prt(p, 'lincoln', lincoln - 0.1, { x: 450, y: 360, w: 420, rot: 2, caption: 'Lincoln University, Pennsylvania' })}
    ${p.stamp('DECLINED', down + 0.3, { x: LX + 40, y: 560, rot: -10, size: 60 })}
    ${face(p, 'nkrumah-1942', friend, { x: 900, y: 300, w: 240, rot: 4, cap: 'his friend · Lincoln, 1942' })}`, { enter: 'wipeL' });
  // E — Paa Grant paid the fare; 28 December 1947
  dark(p, fare - 0.25, within - 0.25, `<div class="room"></div>
    ${stk(p, 'exile-boat', fare - 0.1, { x: LX + 20, y: 160, w: 420, rot: -3, life: 'sail', until: within + 1, sfx: path.join(ED4SFX, 'ship.wav') })}
    ${card(p, `<div class="mono" style="font-size:20px;letter-spacing:.2em;color:var(--red);font-weight:700">PASSAGE · LIVERPOOL → TAKORADI</div><div style="font-family:'Playfair Display',serif;font-weight:900;font-size:50px">FARE PAID · PAA GRANT</div>`, fare + 0.3, { x: LX, y: 560, w: 640, rot: 2 })}
    ${dateline(p, '28 DECEMBER 1947', dec28, { x: 560, y: 160, size: 50, sting: false })}
    ${face(p, 'nkrumah-archive', presented - 0.3, { x: 820, y: 300, w: 300, rot: 3, cap: 'presented to the Working Committee' })}`, { enter: 'wipeU' });
  // F — within months: branches across the colony
  const DOTS = [[-0.2, 5.6], [-1.25, 5.1], [-1.62, 6.69], [-0.85, 9.4], [-2.2, 4.9], [0.47, 6.6], [-1.75, 4.95], [-2.0, 7.3], [-0.6, 6.1], [-1.0, 7.6], [-2.6, 6.2], [-0.3, 6.9], [-1.4, 5.6], [-2.3, 7.9], [-1.9, 6.0], [0.0, 6.2], [-0.85, 10.8], [-2.5, 10.0], [-1.2, 8.5], [-0.4, 9.9]];
  sceneP(p, within - 0.25, sat - 0.25, `${H(p, 'Within months…', within, { size: 80, y: 130 })}
    ${ghana(p, within + 0.1, { x: 560, y: 140, w: 560, h: 780, rot: 1.5, places: DOTS.map((ll, i) => ['', ll, 0, 0, branches + i * 0.09]) })}
    ${chip(p, 'branches across the colony', branches, LX, 330, 'chip gold')}
    ${stk(p, 'letters-pile', branches + 0.6, { x: LX + 20, y: 480, w: 300, rot: -4, life: 'bob', until: sat + 1 })}`, { enter: 'wipeL' });
  for (let i = 0; i < DOTS.length; i += 3) efx(p, ['pop-1.wav', 'pop-2.wav', 'pop-3.wav'][i % 3], branches + i * 0.09, -20);
  // G — Saturday 28 February 1948: the march to the castle (stops at the crossroads)
  const fireAt = fire; const hold0 = stopped + 1.8;
  dark(p, sat - 0.25, imray - 0.2, `${sky('#2A1C14', '#6B3A22', '#D08A3E')}${svgw(palm(1180, 760, 420, () => 0.4))}
    ${marchers(p, unarmed - 0.3, imray, { stopAt: stopped + 0.4, n: 12, y: 560, h: 380 })}
    ${dateline(p, 'CHRISTIANSBORG CROSSROADS · SATURDAY, 28 FEBRUARY 1948', sat, { y: 110, size: 34 })}
    ${chip(p, 'unarmed ex-servicemen', unarmed, LX, 240, 'chip light')}
    ${chip(p, 'marching to the castle', marching, LX, 336, 'chip gold')}
    ${rsign(p, xroads - 0.2, 'CHRISTIANSBORG CROSSROADS', 'OSU · ACCRA', { x: 700, y: 170, w: 470 })}`, { enter: 'wipeU' });
  // the held silence, then the volley
  dark(p, imray - 0.2, burned - 0.25, `${shake(p, `${still(p, imray - 0.2, burned, 'memorial48', { focus: '50% 35%', s0: 1.15, s1: 1.0, x1: 0, dim: 0.35 })}`, fireAt + 0.05, 22)}
    ${nameCard(p, imray, { y: 130, role: 'THE COLONIAL POLICE', name: 'Supt. Colin Imray' })}
    ${pcard(p, adj, { x: LX, y: 300, w: 500, key: 'adjetey', name: 'Sgt Adjetey', meta: 'KILLED · 28.2.1948', red: true, pw: 0.34 })}
    ${pcard(p, att, { x: LX + 60, y: 530, w: 500, key: 'attipoe', name: 'Cpl Attipoe', meta: 'KILLED · 28.2.1948', red: true, pw: 0.34 })}
    ${pcard(p, odl, { x: LX + 120, y: 770, w: 500, name: 'Pte Odartey Lamptey', meta: 'KILLED · 28.2.1948', red: true })}
    ${flash(p, fireAt + 0.05)}`, { enter: 'cut' });
  // H — Accra burned for days
  dark(p, burned - 0.25, mar12 - 0.25, `${film82(p, burned - 0.25, mar12, `<div class="room"></div>${face(p, 'looting', burned - 0.2, { x: LX, y: 120, w: 640, rot: -3 })}${face(p, 'looting-2', burned + 1.2, { x: 560, y: 420, w: 600, rot: 3 })}`, { seed: 48 })}
    ${chip(p, 'Accra burned for days', burned + 0.4, LX, 860, 'chip red')}`, { enter: 'cut' });
  // I — 12 March: six arrested and sent north
  const SIX = [['nkrumah-archive', 'Nkrumah', n1], ['danquah-portrait', 'Danquah', n2], ['akufoaddo-e', 'Akufo-Addo', n3_], ['akoadjei', 'Ako Adjei', n4], ['obetsebi', 'Obetsebi-Lamptey', n5], ['oforiatta', 'Ofori-Atta', n6]];
  sceneP(p, mar12 - 0.25, north - 0.1, `${dateline(p, '12 MARCH 1948 · SIX ARRESTED', mar12, { y: 110, size: 48 })}
    ${SIX.map(([k, nm, at], i) => `${face(p, k, at - 0.1, { x: LX + (i % 3) * 360, y: 230 + Math.floor(i / 3) * 360, w: 230, rot: (i % 2 ? 3 : -3), cap: nm })}${p.stamp('DETAINED', at + 0.35, { x: LX + (i % 3) * 360 + 120, y: 250 + Math.floor(i / 3) * 360, rot: 8, size: 28 })}`).join('')}`, { enter: 'wipeL' });
  sceneP(p, north - 0.1, onepc - 0.25, `${ghana(p, north - 0.1, { x: LX + 200, y: 140, w: 560, h: 780, places: [['Accra', PLACE.Accra, 14, 34, north], ['the north', [-1.4, 10.4], 14, -14, north + 0.9]], routes: [{ from: PLACE.Accra, to: [-1.4, 10.4], at: north + 0.2, bend: 0.12 }] })}
    ${chip(p, '…and sent them north', north + 0.1, LX, 160, 'chip red')}`, { enter: 'cut' });
  // J/K — the one per cent: "Big Six" began as a newspaper caption (Yaw Anokye Frimpong)
  sceneP(p, onepc - 0.25, others - 0.25, `${H(p, 'Here’s the *one per cent.*', onepc, { size: 84, y: 120 })}
    ${chip(p, '“Big Six” was never a national title', never, LX, 300, 'chip gold')}
    ${nameCard(p, yaw - 0.2, { y: 400, role: 'HISTORIAN · GHANAWEB, AUG 2024', name: 'Yaw Anokye Frimpong' })}
    ${clipping(p, caption - 0.1, { x: 560, y: 610, w: 600, rot: -3, mast: 'THE MORNING AFTER', date: 'MARCH 1948', head: 'THE “BIG SIX”', sub: 'a caption, says the historian' })}`, { enter: 'wipeU' });
  // L — Paa Grant among them, not caught in the swoop
  sceneP(p, others - 0.25, s.dur, `${face(p, 'paagrant', others, { x: LX, y: 160, w: 380, rot: -3, cap: 'Paa Grant' })}
    ${p.stamp('NOT IN THE SWOOP', swoop - 0.2, { x: LX + 20, y: 520, rot: -9, size: 52 })}
    ${chip(p, 'other leaders were simply not caught', others + 0.6, 560, 260, 'chip light')}
    ${face(p, 'three-busts', others + 1.4, { x: 560, y: 380, w: 520, rot: 2, cap: 'busts at the Big Six memorial' })}`, { enter: 'wipeL' });
  // sound: hope while the convention gathers; boots and a tense march; held silence (wind, heartbeat); the volley;
  // riot and fire; a toll for the dead; a low pulse under the arrests
  bed(p, 'hope', 0.4, sat + 0.3, -23, { fadein: 2.5, fade: 2.0 });
  bed(p, 'march', sat - 0.3, stopped + 1.2, -20, { fadein: 1.5, fade: 0.6 });
  scape(p, 'march', unarmed - 0.3, -18, stopped - unarmed + 1.6, { fade: 0.4 });
  scape(p, 'crowd', marching, -22, stopped - marching + 1.0, { fade: 0.4 });
  scape(p, 'wind', stopped + 1.0, -15, fireAt - stopped + 0.2, { fadein: 0.6, fade: 0.3 });
  scape(p, 'heart', stopped + 1.4, -9, fireAt - stopped - 0.9, { fadein: 0.3, fade: 0.1 });
  bang(p, 'volley2.wav', fireAt + 0.05, -1); bang(p, 'shot-echo.wav', fireAt + 0.7, -8);
  scape(p, 'toll', adj - 0.1, -16); scape(p, 'toll', odl + 0.4, -18);
  bed(p, 'requiem', killing - 0.3, burned + 0.6, -24, { fadein: 1.0, fade: 1.0 });
  scape(p, 'riot', burned - 0.3, -16, mar12 - burned + 1.0); fx(p, path.join(ED4SFX, 'fire.wav'), burned - 0.1, -14, mar12 - burned + 0.8);
  bed(p, 'pulse', mar12 - 0.3, onepc + 0.4, -22, { fadein: 1.0, fade: 1.2 });
  e5(p, 'key-lock.wav', north - 0.2, -14);
  fx(p, path.join(PSFX, 'syn-suspense.wav'), onepc - 0.3, -16);
  p.busy.push([hold0 - 1.6, fireAt + 0.1]);   // the held silence is meant to be still
  return p;
}

// ---------------------------------------------------------------------------
// QUESTION THREE — Now, or in the shortest possible time?
export function q3() {
  const [p, c, s] = make('q3'); p.css.push(SP3_CSS); p.label = '';
  const t = (...q) => cs(c, ...q);
  const why = t('why did nkrumah'), because = t('because the two'), speeds = t('different speeds'), asked = t('the convention asked'), shortest = t('shortest possible time'), young = t('the young crowds'), now = t('wanted it now'),
    after = t('after the detentions'), sec = t('from secretary'), treas = t('to treasurer'), paper = t('his own paper'), aen = t('accra evening news'), sep3 = t('third of september'),
    gov = t('when the governor'), coussey = t('justice henley coussey'), constit = t('new constitution'), sat_ = t('colleagues sat'), left = t('left out'),
    jun12 = t('on the twelfth of june'), crowd = t('before a crowd'), sixty = t('sixty thousand'), launched = t('he launched'), cpp = t('convention people\'s party'), words3 = t('three words'), sgn = t('self-government now'),
    jan50 = t('in january 1950'), pos = t('positive action'), strikes = t('strikes and boycotts'), arr = t('was arrested before'), sent = t('sentenced to three'),
    cell = t('from a cell'), jf = t('james fort'), stood = t('stood in the'), feb8 = t('eighth of february'), won34 = t('won thirty-four'), won3 = t('convention won three'), dqs = t('one of them danquah\'s'),
    midday = t('at about midday'), walked = t('walked out of prison'), lead = t('to lead the government'), pm = t('became prime minister'), again = t('won again'), y56 = t('and 1956'), lost = t('danquah lost his'),
    mar6 = t('on the sixth of march'), declared = t('declared ghana free'), name = t('even the name'), newg = t('"new ghana"', 'new ghana'), y34 = t('as early as'), critics = t('critics credit'), anaman = t('the reverend'),
    govt = t('nkrumah\'s government that'), map = t('on the map');
  const ph = new Phone(p, { pinned: 'Now, or in the shortest possible time?', enter: 0.0, clock0: '10:55', prior: C2.slice(-4) });
  ph.typing('Kwame', 0.1, 0.8); ph.msg({ who: 'Kwame', text: 'ok but if Danquah’s people brought him, why did Nkrumah leave them?? betrayal or what 🤷🏾‍♂️', time: '10:55 pm', at: 0.8 });
  ph.focus(1.0, 2.6);
  ph.typing('Baaba', govt - 1.2, map - 0.2); ph.msg({ who: 'Baaba', text: 'So Danquah dreamed the name, Nkrumah won the votes. Both true? 🤔', time: '11:18 pm', at: map - 0.2 });
  ph.msg({ who: 'Kwame', text: '…hmm', time: '11:19 pm', at: s.dur - 1.2 });
  ph.build();
  // A — Kwame was not having it
  sceneP(p, 0, because - 0.25, `${time(p, '10:55 PM')}
    ${nameCard(p, 0.3, { y: 290, role: 'IN THE CHAT', name: 'Kwame, The Combative' })}
    ${H(p, 'Why did Nkrumah *leave them?*', why, { size: 88, y: 520 })}`, { enter: 'cut' });
  // B — the same thing at different speeds
  sceneP(p, because - 0.25, after - 0.25, `${H(p, 'The same thing, at *different speeds.*', because, { size: 72, y: 120 })}
    ${card(p, `<div class="mono" style="font-size:20px;letter-spacing:.2em;color:var(--red);font-weight:700">THE CONVENTION</div><div class="tw" style="font-size:44px;line-height:1.1">“IN THE SHORTEST POSSIBLE TIME”</div>`, asked, { x: LX, y: 330, w: 520, rot: -2 })}
    ${face(p, 'danquah-bust', shortest, { x: LX + 80, y: 600, w: 260, rot: -3 })}
    ${card(p, `<div class="mono" style="font-size:20px;letter-spacing:.2em;color:var(--red);font-weight:700">THE YOUNG CROWDS</div><div class="tw" style="font-size:60px;line-height:1.05;color:var(--red)">“NOW!”</div>`, young, { x: 680, y: 330, w: 440, rot: 2 })}
    ${face(p, 'nkrumah-1942', now - 0.2, { x: 760, y: 560, w: 260, rot: 3 })}`, { enter: 'wipeU' });
  // C — secretary to treasurer; the Accra Evening News
  sceneP(p, after - 0.25, gov - 0.25, `${chip(p, 'after the detentions', after, LX, 150, 'chip light')}
    <div style="position:absolute;left:${LX}px;top:260px">${strikeWord(p, 'SECRETARY', treas - 0.2, { size: 84 })}</div>
    <div style="position:absolute;left:${LX}px;top:370px;font-family:'Playfair Display',serif;font-weight:900;font-size:84px;color:var(--red)">${p.words(p.id_('w'), '→ treasurer', treas, { stagger: 0.06 })}</div>
    ${clipping(p, aen - 0.2, { x: LX, y: 520, w: 700, rot: -2, mast: 'ACCRA EVENING NEWS', date: '3 SEPT 1948', head: 'His own paper', sub: 'first issue' })}
    ${stk(p, 'printer', paper, { x: 820, y: 560, w: 300, rot: 4, life: 'jiggle', until: gov + 1, sfx: path.join(PSFX, 'press-1.mp3') })}`, { enter: 'wipeL' });
  // D — the Coussey Committee: Danquah's colleagues sat; Nkrumah left out
  sceneP(p, gov - 0.25, jun12 - 0.25, `${stk(p, 'governor', gov, { x: LX, y: 130, w: 260, rot: -4, life: 'sway', until: jun12 + 1 })}
    ${nameCard(p, coussey, { x: 400, y: 170, role: 'THE COMMITTEE · A NEW CONSTITUTION', name: 'Justice Henley Coussey' })}
    ${stk(p, 'judges-chairs', constit, { x: LX, y: 430, w: 480, rot: 2, life: 'bob', until: jun12 + 1 })}
    ${chip(p, 'Danquah’s colleagues sat on it', sat_, 640, 470, 'chip gold')}
    ${face(p, 'nkrumah-archive', left - 0.5, { x: 720, y: 570, w: 240, rot: 4 })}
    ${p.stamp('LEFT OUT', left, { x: 700, y: 760, rot: -8, size: 56 })}`, { enter: 'wipeU' });
  // E — 12 June 1949: 60,000 in Accra; the CPP; SELF-GOVERNMENT NOW
  dark(p, jun12 - 0.25, jan50 - 0.25, `${sky('#3B1A12', '#8A3B1C', '#E0913A')}${crowdStrip(9, { y: 860, col: '#120D09' })}
    ${dateline(p, 'ACCRA · 12 JUNE 1949', jun12, { y: 110, size: 54 })}
    ${bigCount(p, sixty, 60000, { x: LX, y: 230, size: 150, color: '#FCF5E8', prefix: '~' })}
    ${face(p, 'cpp-logo', cpp - 0.1, { x: 880, y: 170, w: 220, rot: 4, cap: 'Convention People’s Party' })}
    <div style="position:absolute;left:${LX}px;top:520px;font-family:'Playfair Display',serif;font-weight:900;font-size:84px;line-height:1;color:#FCF5E8;text-shadow:0 6px 20px rgba(0,0,0,.6)">${p.words(p.id_('w'), 'SELF-GOVERNMENT NOW', sgn, { stagger: 0.14 })}</div>`, { enter: 'wipeL' });
  // F — January 1950: Positive Action; arrested; three years
  sceneP(p, jan50 - 0.25, cell - 0.25, `${dateline(p, 'JANUARY 1950', jan50, { y: 120, size: 56, sting: false })}
    ${H(p, 'Positive Action', pos, { size: 92, y: 230 })}
    ${stk(p, 'farmers-march', strikes, { x: LX, y: 400, w: 330, rot: -3, life: 'bob', until: cell + 1 })}
    ${stk(p, 'shop-shutter', strikes + 0.5, { x: 470, y: 420, w: 280, rot: 4, life: 'sway', until: cell + 1 })}
    ${p.stamp('ARRESTED', arr + 0.2, { x: LX, y: 760, rot: -6, size: 70 })}
    ${p.stamp('3 YEARS', sent + 0.2, { x: 620, y: 740, rot: 7, size: 80 })}`, { enter: 'wipeU' });
  // G — from a cell in James Fort, the 1951 election: 34 of 38
  dark(p, cell - 0.25, midday - 0.25, `${still(p, cell - 0.25, won34, 'jamesfort', { focus: '40% 55%', dim: 0.3 })}
    ${rsign(p, jf, 'JAMES FORT', 'ACCRA', { x: 760, y: 150, w: 380 })}
    ${dateline(p, 'ELECTION · 8 FEBRUARY 1951', feb8, { y: 120, size: 44 })}
    ${(() => { const id = p.id_('sb'); p.grow(id, won34 - 0.3, { from: 0.9, dy: 60 }); return `<div id="${id}" style="position:absolute;left:${LX - 20}px;top:470px;width:1130px;height:440px;background:#FCF5E8;border:5px solid var(--ink);box-shadow:12px 14px 0 var(--ink)"></div>`; })()}
    ${seats(p, { x: LX + 10, y: 500, groups: [[34, '#A4241B', won34], [3, '#C8962F', won3], [1, '#8A7D66', dqs + 0.3]] })}
    ${bigCount(p, won34, 34, { x: LX + 10, y: 640, size: 120, color: 'var(--red)', suffix: ' / 38 · CPP', dur: 1.3 })}
    ${chip(p, '3 · the old Convention, one of them Danquah’s', won3 + 0.2, LX + 10, 800, 'chip gold sub-sm')}`, { enter: 'wipeL' });
  // H — about midday, 12 February 1951: he walks out of prison to lead the government
  p.broll(midday - 0.25, pm - 0.25, path.join(ART, '..', 'broll', 'release-1951.mp4'), { dim: 0.2, opts: { enter: 'iris' }, overlay: `
    ${dateline(p, 'JAMES FORT · MONDAY, 12 FEBRUARY 1951 · ABOUT MIDDAY', midday, { y: 120, size: 32 })}
    ${chip(p, 'walks out of prison…', walked, LX, 760, 'chip light')}
    ${chip(p, '…to lead the government', lead, LX, 856, 'chip gold')}` });
  // I — Prime Minister 1952; won 1954, 1956; Danquah lost his seat both times
  sceneP(p, pm - 0.25, mar6 - 0.25, `${prt(p, 'nkrumah-time', pm - 0.1, { x: LX, y: 140, w: 330, rot: -3, caption: 'TIME, 1953' })}
    ${stack(p, [['1952 · Prime Minister', pm + 0.2, 'chip red'], ['1954 · won again', again, 'chip light'], ['1956 · won again', y56, 'chip light']], { x: 500, y: 170, pitch: 96 })}
    ${face(p, 'danquah-2', lost - 0.2, { x: 500, y: 480, w: 250, rot: 3 })}
    ${chip(p, 'Danquah lost his seat · 1954 · 1956', lost + 0.2, 770, 600, 'chip gold sub-sm')}`, { enter: 'wipeU' });
  // J — 6 March 1957: Ghana free
  dark(p, mar6 - 0.25, name - 0.25, `${archive(p, mar6 - 0.25, name, 'nixon57', { seed: 57, focus: '50% 40%' })}
    ${dateline(p, 'ACCRA · 6 MARCH 1957 · MIDNIGHT', mar6, { y: 120, size: 48 })}
    ${(() => { const id = p.id_('gf'); p.grow(id, declared - 0.2, { rot: -3, from: 0.4, preset: 'heavy' }); return `<div id="${id}" style="position:absolute;left:${LX}px;top:560px">${ghanaFlag(330)}</div>`; })()}
    <div class="hl" style="left:${LX + 380}px;top:580px;width:700px;color:#FCF5E8"><h1 style="font-size:110px;text-shadow:0 6px 20px rgba(0,0,0,.7)">${p.words(p.id_('w'), 'Ghana. Free.', declared, { stagger: 0.18 })}</h1></div>`, { enter: 'iris' });
  // K — even the name carries both men
  sceneP(p, name - 0.25, s.dur, `${H(p, 'Even the *name* carries both men.', name, { size: 72, y: 120 })}
    ${clipping(p, newg - 0.2, { x: LX, y: 280, w: 520, rot: -3, mast: 'DANQUAH IN PRINT', date: '1934', head: '“New Ghana”' })}
    ${nameCard(p, anaman - 0.2, { x: 620, y: 300, role: 'CRITICS CREDIT AN OLDER RESEARCHER', name: 'Rev. J. B. Anaman' })}
    ${prt(p, 'stamp-overprint', govt, { x: 640, y: 520, w: 440, rot: 3, caption: 'GOLD COAST → GHANA, 1957' })}
    ${p.stamp('GHANA', map, { x: LX + 60, y: 700, rot: -6, size: 110 })}`, { enter: 'wipeL' });
  // sound: tension under the split; the rally rises; a prison clang; triumph and cheering at independence
  bed(p, 'pulse', 0.4, jun12, -24, { fadein: 2, fade: 2 });
  bed(p, 'rise', jun12 - 0.5, mar6 + 0.3, -22, { fadein: 2.5, fade: 1.0 });
  scape(p, 'crowd', crowd, -18, launched - crowd + 4); scape(p, 'cheer', sgn - 0.2, -16, 6);
  scape(p, 'clang', cell + 0.1, -12); e5(p, 'key-lock.wav', arr + 0.3, -14);
  scape(p, 'cheer', walked, -18, 6);
  e5(p, 'ballot.wav', feb8 + 0.2, -14);
  bed(p, 'triumph', mar6 - 0.3, name + 1.0, -16, { fadein: 0.4, fade: 1.8 });
  scape(p, 'cheer', declared - 0.2, -13, 8);
  bed(p, 'dawn', name + 0.5, s.dur + 0.4, -26, { fadein: 2, fade: 1.5 });
  return p;
}

// ---------------------------------------------------------------------------
// QUESTION FOUR — How did one die in the other's prison?
export function q4() {
  const [p, c, s] = make('q4'); p.css.push(SP3_CSS); p.label = '';
  const t = (...q) => cs(c, ...q);
  const typed = t('typed what most'), how = t('then how did'), apr60 = t('in april 1960'), ran = t('ran against nkrumah'), eleven = t('about eleven'), e89 = t('eighty-nine'),
    pda = t('preventive detention act'), held = t('held without trial'), oct61 = t('from october 1961'), jun62 = t('june 1962'), again = t('arrested again'), jan8 = t('eighth of january'), sixdays = t('six days after'), constable = t('police constable'), firedAt = t('fired at the'), body = t('killed his bodyguard'),
    feb4 = t('on the fourth of february'), aged = t('aged sixty-nine'), died = t('died of a heart'), block = t('condemned block'), nsawam = t('nsawam prison'), detained = t('detained without ever'),
    year20 = t('a year and twenty'), feb24 = t('twenty-fourth of february'), soldiers = t('soldiers and police'), abroad = t('while he was abroad'), eraser = t('the eraser turned'),
    statue = t('his statue at'), pulled = t('pulled down'), broken = t('broken up'), portraits = t('his portraits'), torn_ = t('torn from walls'), books = t('his books went'), bonf = t('onto bonfires'), banned = t('party was banned'),
    uni = t('the university at kumasi'), lostn = t('lost his name'), ministry = t('the ministry of information'), rebirth = t('the rebirth of'), same = t('the same new rulers'), funeral = t('a national funeral'),
    exile = t('died in exile'), back = t('went back onto'), y98 = t('only in 1998'), from = t('from those years'), camps = t('two camps'), dbd = t('danquah-busia-dombo'), npp = t('today\'s npp'), legacy = t('nkrumah legacy'), cppt = t('by the cpp'), ndc = t('by the ndc');
  const ph = new Phone(p, { pinned: 'How did one die in the other’s prison?', enter: 0.0, clock0: '11:31', prior: C3.slice(-3) });
  ph.typing('Aba', 0.1, 1.2); ph.msg({ who: 'Aba', text: 'Nobody taught us this part. How did Danquah end up DYING in prison under Nkrumah?? 😶', time: '11:31 pm', at: 1.2 });
  ph.focus(1.4, 2.6);
  ph.typing('Aba', camps, dbd + 0.6); ph.msg({ who: 'Aba', text: 'so each side has a martyr and a villain… and it’s the same two men 💔', time: '11:52 pm', at: dbd + 0.6 });
  ph.msg({ who: 'Amo', dictated: true, text: 'that’s why our parents can’t agree', time: '11:53 pm', at: cppt });
  ph.build();
  // A — Aba asks
  sceneP(p, 0, apr60 - 0.25, `${time(p, '11:31 PM')}
    ${nameCard(p, 0.3, { y: 290, role: 'IN THE CHAT · WHAT MOST TEXTBOOKS SKIP', name: 'Aba, The Restless' })}
    ${stk(p, 'textbooks', typed, { x: 820, y: 280, w: 280, rot: 6, life: 'bob', until: apr60 })}
    ${H(p, 'How did one die in the *other’s prison?*', how, { size: 80, y: 520 })}`, { enter: 'cut' });
  // B — April 1960: 89 to 11
  sceneP(p, apr60 - 0.25, pda - 0.25, `${dateline(p, 'APRIL 1960 · FOR PRESIDENT', apr60, { y: 120, size: 50, sting: false })}
    ${bars(p, ran, [['nkrumah-portrait', 'Kwame Nkrumah', 89, '#A4241B', ran], ['danquah-portrait', 'J. B. Danquah', 11, '#C8962F', ran + 0.5]], { y: 240, w: 720, pitch: 260 })}`, { enter: 'wipeU' });
  // C — the Preventive Detention Act, 1958: held without trial, Oct 1961 – Jun 1962
  sceneP(p, pda - 0.25, again - 0.25, `${docTyped(p, pda - 0.1, [['PREVENTIVE DETENTION ACT, 1958', pda + 0.2], ['· detention without trial', held], ['· J. B. DANQUAH: OCTOBER 1961', oct61], ['· released: JUNE 1962', jun62]], { x: LX, y: 140, w: 760, title: 'GHANA · ACT No. 17 OF 1958', size: 30 })}
    ${face(p, 'danquah-2', held + 0.3, { x: 860, y: 430, w: 260, rot: 4 })}`, { enter: 'wipeL' });
  // D — arrested again, 8 January 1964: six days after the shots at the President
  dark(p, again - 0.25, feb4 - 0.25, `<div class="room"></div>
    ${dateline(p, '8 JANUARY 1964 · ARRESTED AGAIN', again, { y: 130, size: 46 })}
    ${cal(p, sixdays, { x: LX, y: 290, month: 'JANUARY 1964', day: '2', note: 'shots at the President', rot: -4, w: 280 })}
    ${cal(p, sixdays + 0.4, { x: LX + 330, y: 300, month: 'JANUARY 1964', day: '8', note: 'Danquah arrested', rot: 3, w: 280 })}
    ${chip(p, 'a police constable fired at the President', firedAt, LX, 720, 'chip light')}
    ${chip(p, '…and killed his bodyguard', body, LX, 816, 'chip red')}
    ${flash(p, firedAt + 0.25)}`, { enter: 'wipeU' });
  // E — 4 February 1965: Nsawam, the condemned block
  dark(p, feb4 - 0.25, year20 - 0.25, `${prisonWall(p, feb4 - 0.25, year20)}
    ${dateline(p, 'NSAWAM · THURSDAY, 4 FEBRUARY 1965', feb4, { y: 110, size: 44, sting: false })}
    ${rsign(p, nsawam - 0.3, 'NSAWAM', 'EASTERN REGION', { x: 770, y: 200, w: 360 })}
    ${pcard(p, aged - 0.2, { x: LX, y: 260, w: 600, key: 'danquah-portrait', name: 'J. B. Danquah', meta: '1895 – 1965 · AGED 69', line: 'died of a heart attack in the condemned block', red: true })}
    ${chip(p, 'detained without ever facing a trial', detained, LX, 800, 'chip light')}`, { enter: 'iris' });
  // F — 24 February 1966: the coup; the eraser turns
  const er = p.id_('er');
  p.tl.push(`tl.fromTo("#${er}-m", {scaleX:1}, {scaleX:0, duration:1.4, ease:"power1.inOut"}, ${n3(eraser + 0.2)});`); p.tl.push(`tl.fromTo("#${er}-e", {x:900}, {x:-60, duration:1.4, ease:"power1.inOut"}, ${n3(eraser + 0.2)});`);
  fx(p, path.join(ED4SFX, 'eraser.wav'), eraser + 0.2, -12, 1.6);
  dark(p, year20 - 0.25, statue - 0.25, `${sky('#121418', '#23272E', '#3A3F46')}
    ${svgw(soldier(860, 980, 380) + soldier(1000, 1000, 340, { flip: true }) + soldier(740, 1010, 300))}
    ${dateline(p, 'ACCRA · THURSDAY, 24 FEBRUARY 1966', year20 + 0.3, { y: 120, size: 44 })}
    ${chip(p, 'soldiers and police', soldiers, LX, 240, 'chip light')}
    ${chip(p, 'Nkrumah abroad', abroad, LX, 336, 'chip gold')}
    <div style="position:absolute;left:${LX}px;top:500px;width:760px;height:160px;overflow:visible">
      <div id="${er}-m" style="position:absolute;left:0;top:0;transform-origin:0 50%;font-family:'Playfair Display',serif;font-weight:900;font-size:130px;color:#FCF5E8;white-space:nowrap">NKRUMAH</div>
      <div id="${er}-e" style="position:absolute;left:0;top:20px;width:150px;height:110px;background:linear-gradient(180deg,#E58FA0 0 60%,#3A5BA0 60%);border:5px solid #120C08;border-radius:10px;transform:rotate(-12deg)"></div></div>
    ${chip(p, 'the eraser turned the other way', eraser, LX, 720, 'chip red')}`, { enter: 'wipeL' });
  // G — the statue at Old Parliament House pulled down and broken up
  sceneP(p, statue - 0.25, portraits - 0.25, `${topple(p, 'origstatue', statue, pulled - 0.1, { x: LX + 40, y: 130, w: 330 })}
    ${chip(p, 'his statue · Old Parliament House', statue + 0.3, 560, 160, 'chip light')}
    ${face(p, 'bronzehead', broken - 0.1, { x: 600, y: 300, w: 340, rot: 4, cap: 'the head, broken off · 1966' })}`, { enter: 'wipeU' });
  // H — portraits torn; books on bonfires; the party banned
  dark(p, portraits - 0.25, uni - 0.25, `<div class="room"></div>
    ${torn(p, 'nkrumah-portrait', portraits - 0.1, torn_ + 0.1, { x: LX, y: 130, w: 300 })}
    ${bonfire(p, books, uni + 0.3, { x: 420, y: 330, w: 380 })}
    ${chip(p, 'his books, onto bonfires', bonf, 440, 180, 'chip gold')}
    ${face(p, 'cpp-logo', banned - 0.4, { x: 860, y: 430, w: 250, rot: 4 })}
    ${p.stamp('BANNED', banned + 0.2, { x: 830, y: 620, rot: -10, size: 64 })}`, { enter: 'wipeL' });
  // I — the university at Kumasi loses his name; the booklet
  sceneP(p, uni - 0.25, same - 0.25, `${prt(p, 'knust', uni - 0.1, { x: LX, y: 140, w: 560, rot: -2, caption: 'the university at Kumasi' })}
    <div style="position:absolute;left:${LX}px;top:640px">${strikeWord(p, 'KWAME NKRUMAH University', lostn + 0.1, { size: 48 })}</div>
    ${(() => { const id = p.id_('bk'); p.grow(id, rebirth - 0.4, { rot: 3, from: 0.6, dy: 80 }); fx(p, path.join(PSFX, 'press-2.mp3'), ministry, -16);
      return `<div id="${id}" style="position:absolute;left:740px;top:170px;width:380px;height:520px;background:#E9E1C8;border:4px solid var(--ink);box-shadow:14px 16px 0 var(--ink);padding:34px 30px;text-align:center"><div class="mono" style="font-size:18px;letter-spacing:.2em">MINISTRY OF INFORMATION · 1966</div><div style="font-family:'Playfair Display',serif;font-weight:900;font-size:54px;line-height:1.02;margin-top:60px">The Rebirth of Ghana</div><div style="height:4px;background:var(--red);margin:24px 60px"></div><div style="font-family:'Playfair Display',serif;font-style:italic;font-size:40px">The End of Tyranny</div></div>`; })()}`, { enter: 'wipeU' });
  // J — Danquah's national funeral; K — Nkrumah dies in exile; his name back in 1998
  sceneP(p, same - 0.25, from - 0.25, `${face(p, 'danquah-bust', same, { x: LX, y: 140, w: 340, rot: -3, cap: 'Danquah' })}
    ${chip(p, 'a national funeral', funeral, LX, 640, 'chip gold')}
    ${face(p, 'memorialpark', exile, { x: 520, y: 150, w: 600, rot: 2, cap: 'Nkrumah died in exile, 1972 · his mausoleum, Accra' })}
    ${chip(p, '1998 · his name back on the Kumasi university', back + 0.3, 520, 640, 'chip red sub-sm')}`, { enter: 'wipeL' });
  // L — two camps
  const col = (x, headAt, title, items, color) => `${chip(p, title, headAt, x, 170, color)}${items.map(([html, at], i) => at_(x, 270 + i * 300, html)).join('')}`;
  sceneP(p, from - 0.25, s.dur, `${H(p, 'Two camps.', camps - 0.2, { size: 84, y: 60 })}
    ${col(LX, dbd, 'Danquah – Busia – Dombo → NPP', [[face(p, 'danquah-portrait', dbd + 0.1, { x: 0, y: 0, w: 200, rot: -3 }), dbd + 0.1], [face(p, 'busia', dbd + 0.5, { x: 230, y: 0, w: 200, rot: 3 }), 0]], 'chip gold sub-sm')}
    ${nameCard(p, dbd + 0.9, { x: LX, y: 600, role: 'NORTHERN LEADER', name: 'S. D. Dombo' })}
    ${col(640, legacy, 'Nkrumah → CPP · NDC', [[face(p, 'nkrumah-archive', legacy + 0.1, { x: 0, y: 0, w: 200, rot: 3 }), 0], [face(p, 'cpp-logo', cppt, { x: 230, y: 0, w: 180, rot: -3 }), 0]], 'chip red sub-sm')}
    ${chip(p, 'championed in government today by the NDC', ndc - 0.4, 640, 640, 'chip light sub-sm')}`, { enter: 'wipeU' });
  // sound: a low pulse; a shot; the requiem and a toll at Nsawam; radio static and the erase bed for the coup;
  // the statue's rumble; fire; a slow resolve into the two camps
  bed(p, 'pulse', 0.4, feb4 - 0.5, -24, { fadein: 2, fade: 2 });
  bang(p, 'shot-far.wav', firedAt + 0.25, -8);
  bed(p, 'requiem', feb4 - 0.6, year20 + 0.6, -18, { fadein: 1.2, fade: 1.2 });
  scape(p, 'toll', died, -14); scape(p, 'heart', block, -20, 4, { fade: 2.5 });
  scape(p, 'radio', year20 - 0.1, -18, 6);
  bed(p, 'erase', year20 + 0.5, same, -20, { fadein: 1.2, fade: 2.0 });
  scape(p, 'march', soldiers, -20, 4);
  scape(p, 'toll', funeral - 0.2, -18);
  bed(p, 'dawn', from - 1.0, s.dur + 0.4, -25, { fadein: 2, fade: 1.5 });
  return p;
}

// ---------------------------------------------------------------------------
// QUESTION FIVE — So who founded Ghana? One apostrophe, back and forth.
export function q5() {
  const [p, c, s] = make('q5'); p.css.push(SP3_CSS); p.label = '';
  const t = (...q) => cs(c, ...q);
  const found = t('found the detail'), noise = t('the noise on'), years = t('for years the'), sep21 = t('twenty-first of september'), bday = t('nkrumah\'s birthday'), fday = t('was founder\'s day'), before = t('apostrophe before'), onef = t('one founder'),
    y19 = t('in 2019'), nana = t('president akufo-addo'), nephew = t('great-nephew'), moved = t('the law moved'), after = t('apostrophe after'), aug4 = t('to the fourth of august'), s1897 = t('1897 society'), c1947 = t('1947 convention'), renamed = t('renamed the'), memorial = t('memorial day'),
    y25 = t('in june 2025'), mahama = t('president mahama'), rev = t('parliament reversed'), dropped = t('was dropped'), again = t('became founder\'s day'), twog = t('two governments'), oneap = t('one apostrophe'), back = t('back and forth'),
    fight = t('the fight now'), borders = t('our borders'), thisyr = t('this year dr'), palg = t('palgrave boakye-danquah'), oneman = t('built by one'), next = t('the next day'), hund = t('david hundeyin'), spear = t('the spearhead'), replied = t('replied that'), thing = t('"will never', 'will never'), outlet = t('his outlet'), contrived = t('contrived');
  const ph = new Phone(p, { pinned: 'So who founded Ghana?', enter: 0.0, clock0: '12:14', prior: C4.slice(-3) });
  ph.typing('Baaba', 0.1, found); ph.msg({ who: 'Baaba', text: 'FOUND IT. Look at the apostrophe. Founder’s Day vs Founders’ Day 😭', time: '12:14 am', at: found });
  ph.focus(found + 0.2, 2.6);
  ph.msg({ who: 'Kwame', text: 'you’re joking', time: '12:15 am', at: before + 0.6 });
  ph.typing('Kwame', outlet, contrived + 0.6); ph.msg({ who: 'Kwame', text: 'so even Nigerians are in our palava now 😂', time: '12:31 am', at: contrived + 0.6 });
  ph.build();
  // A — Baaba found the detail
  sceneP(p, 0, years - 0.25, `${time(p, '12:14 AM')}
    ${nameCard(p, 0.3, { y: 290, role: 'IN THE CHAT', name: 'Baaba, The Ascendant' })}
    ${stk(p, 'x-logo', noise, { x: 820, y: 470, w: 240, rot: 6, life: 'jiggle', until: years + 1 })}
    ${chip(p, 'the noise on your timeline', noise + 0.2, LX, 520, 'chip gold')}`, { enter: 'cut' });
  // B..E — the apostrophe moves
  sceneP(p, years - 0.25, twog - 0.25, `${apos(p, fday - 0.2, [[after, 'after'], [again, 'before']], { x: LX, y: 130, size: 104 })}
    ${chip(p, 'one founder', onef, LX, 360, 'chip red')}
    ${cal(p, sep21, { x: LX, y: 470, month: 'SEPTEMBER', day: '21', note: 'Nkrumah’s birthday', rot: -4, w: 250 })}
    ${face(p, 'nana', nana - 0.2, { x: 420, y: 450, w: 220, rot: 3, cap: 'Akufo-Addo · 2019' })}
    ${chip(p, 'Danquah’s great-nephew', nephew, 420, 760, 'chip gold sub-sm')}
    ${cal(p, aug4, { x: 700, y: 470, month: 'AUGUST', day: '4', note: '1897 · 1947', rot: 3, w: 230, crossAt: dropped })}
    ${face(p, 'mahama', mahama - 0.2, { x: 950, y: 450, w: 190, rot: -3, cap: 'Mahama · 2025' })}
    ${chip(p, '4 Aug 1897 · the Society', s1897, 620, 300, 'chip gold sub-sm')}
    ${chip(p, '4 Aug 1947 · the Convention', c1947, 620, 370, 'chip gold sub-sm')}
    ${away(p, chip(p, '21 Sept → Kwame Nkrumah Memorial Day', memorial - 0.6, 420, 380, 'chip red sub-sm'), y25 - 0.3)}
    ${p.stamp('REVERSED', rev + 0.2, { x: 760, y: 820, rot: -6, size: 54 })}`, { enter: 'wipeU' });
  // two governments, one apostrophe, back and forth
  sceneP(p, twog - 0.25, fight - 0.25, `${apos(p, twog - 0.2, [[oneap + 0.2, 'after'], [back, 'before'], [back + 0.5, 'after'], [back + 1.0, 'before']], { x: LX, y: 300, size: 110 })}
    ${H(p, 'Two governments. *One apostrophe.*', twog, { size: 70, y: 110 })}`, { enter: 'push' });
  // F — beyond our borders: the posts
  sceneP(p, fight - 0.25, next - 0.25, `${H(p, 'The fight travels *beyond our borders.*', fight, { size: 70, y: 110 })}
    ${xpost(p, palg - 0.2, { x: LX, y: 330, w: 820, name: 'Dr Palgrave Boakye-Danquah', date: 'X · 21 SEPT 2026', text: 'Ghana wasn’t built by one man.', note: 'PARAPHRASED' })}`, { enter: 'wipeL' });
  sceneP(p, next - 0.25, s.dur, `${face(p, 'hundeyin', hund - 0.1, { x: LX, y: 130, w: 400, rot: -3, cap: 'David Hundeyin · The Spearhead' })}
    ${chip(p, 'Nigerian journalist', hund + 0.6, 560, 150, 'chip light')}
    ${xpost(p, replied, { x: 560, y: 330, w: 580, rot: 2, name: 'David Hundeyin', date: 'X · 22 SEPT 2026', text: 'The Big Six “will never be a thing”.' })}
    ${card(p, `<div class="mono" style="font-size:20px;letter-spacing:.2em;color:var(--red);font-weight:700">THE SPEARHEAD · 23 OCT 2026</div><div style="font-family:'Playfair Display',serif;font-weight:900;font-size:44px;line-height:1.05">Ghana’s so-called Big Six</div>`, outlet, { x: LX, y: 640, w: 640, rot: -2 })}
    ${p.stamp('“CONTRIVED”', contrived, { x: 720, y: 760, rot: -8, size: 64 })}`, { enter: 'wipeU' });
  bed(p, 'pulse', 0.4, fight, -23, { fadein: 2, fade: 2 });
  bed(p, 'cold', fight - 0.5, s.dur + 0.4, -23, { fadein: 2, fade: 1.2 });
  fx(p, path.join(PSFX, 'syn-suspense.wav'), contrived - 0.3, -16);
  return p;
}

// ---------------------------------------------------------------------------
// THE VERDICT THE ARCHIVES ALLOW — full page, no phone.
export function verdict() {
  const [p, c, s] = make('verdict'); p.css.push(SP3_CSS); p.label = '';
  const t = (...q) => cs(c, ...q);
  const kwame = t('kwame of all'), allow = t('the archives allow'), built = t('built the platform'), fare = t('paid the fare that'), turned = t('nkrumah turned'), mass = t('mass movement'), votes = t('won the votes'), free = t('declared the nation'),
    then = t('then the free'), detained = t('detained danquah until'), coup = t('the coup that'), del = t('delete nkrumah'), want = t('if you want'), ballots = t('the ballots of'), carry = t('carry nkrumah\'s'),
    ask = t('if you ask'), laid = t('laid the foundation'), concrete = t('in the concrete'), veterans = t('the veterans at'), market = t('the market women'), chiefs = t('the chiefs and'), youth = t('youth associations'), banknote = t('onto a banknote'),
    move = t('move the apostrophe'), facts = t('the facts do'), notmove = t('not move');
  sceneP(p, 0, built - 0.25, `${time(p, '12:52 AM')}
    ${H(p, 'What the archives *allow.*', allow - 0.6, { size: 104, y: 300, kicker: 'THE VERDICT' })}
    ${stk(p, 'scales-balance', kwame, { x: 1300, y: 300, w: 460, rot: 2, life: 'sway', until: built + 1 })}`, { enter: 'cut' });
  sceneP(p, built - 0.25, turned - 0.25, `${face(p, 'danquah-portrait', built - 0.1, { x: LX, y: 150, w: 380, rot: -3, cap: 'Danquah and the Convention' })}
    ${stack(p, [['built the platform', built + 0.2, 'chip gold'], ['paid the fare', fare, 'chip light'], ['…that brought Nkrumah home', fare + 0.8, 'chip red']], { x: 560, y: 220, pitch: 100 })}
    ${face(p, 'paagrant', fare + 0.2, { x: 1300, y: 260, w: 330, rot: 3, cap: 'Paa Grant' })}`, { enter: 'wipeL' });
  sceneP(p, turned - 0.25, then - 0.25, `${face(p, 'nkrumah-shoulders', turned - 0.1, { x: 840, y: 130, w: 860, rot: 2, cap: 'Nkrumah, carried shoulder-high' })}
    ${stack(p, [['a mass movement', mass, 'chip red'], ['the votes the British could not ignore', votes, 'chip light'], ['the nation, free', free, 'chip gold']], { x: LX, y: 260, pitch: 100 })}
    ${prt(p, 'nkrumah-stamp57', free + 0.2, { x: LX + 60, y: 600, w: 420, rot: -3 })}`, { enter: 'wipeU' });
  dark(p, then - 0.25, want - 0.25, `<div class="room"></div>
    ${pcard(p, detained, { x: LX, y: 200, w: 640, key: 'danquah-portrait', name: 'Danquah', meta: 'DETAINED UNTIL HE DIED · 1965', red: true })}
    ${topple(p, 'origstatue', coup, del, { x: 960, y: 140, w: 340 })}
    ${chip(p, 'the coup that tried to delete Nkrumah', coup + 0.3, LX, 820, 'chip red')}`, { enter: 'wipeL' });
  sceneP(p, want - 0.25, ask - 0.25, `${H(p, 'If you want *one founder…*', want, { size: 80, y: 120 })}
    ${['1951', '1954', '1956'].map((y, i) => { const id = p.id_('bx'); p.grow(id, ballots + i * 0.35, { from: 0.4, rot: i - 1, preset: 'snappy' }); e5(p, 'ballot.wav', ballots + i * 0.35, -14);
      return `<div id="${id}" style="position:absolute;left:${LX + i * 300}px;top:330px;width:250px;height:230px;background:#FCF5E8;border:5px solid var(--ink);box-shadow:10px 12px 0 var(--ink);text-align:center"><div style="height:16px;width:120px;margin:20px auto;background:var(--ink);border-radius:8px"></div><div style="font-family:'Playfair Display',serif;font-weight:900;font-size:76px">${y}</div><div class="mono" style="font-size:22px;color:var(--red);font-weight:700;letter-spacing:.12em">NKRUMAH</div></div>`; }).join('')}
    ${face(p, 'monument', carry, { x: 1000, y: 280, w: 280, rot: 3, cap: 'the mausoleum, Accra' })}`, { enter: 'wipeU' });
  dark(p, ask - 0.25, veterans - 0.25, `${still(p, ask - 0.25, veterans, 'danquah-circle', { focus: '45% 55%', dim: 0.3 })}
    ${H(p, 'Who laid the *foundation?*', laid - 0.2, { size: 80, y: 120, color: '#FCF5E8' })}
    ${(() => { const id = p.id_('cn'); p.grow(id, concrete - 0.2, { from: 0.7, preset: 'heavy', dy: 100 }); e5(p, 'thump.wav', concrete, -8);
      return `<div id="${id}" style="position:absolute;left:${LX}px;top:560px;width:820px;padding:40px 30px;background:linear-gradient(180deg,#B8B2A6,#8E887C);border:5px solid #3A362F;box-shadow:12px 14px 0 rgba(0,0,0,.6);text-align:center;font-family:'Playfair Display',serif;font-weight:900;font-size:110px;letter-spacing:.12em;color:#4A453C;text-shadow:2px 2px 0 #D8D2C6, -2px -2px 0 #5E594F">DANQUAH</div>`; })()}`, { enter: 'wipeL' });
  sceneP(p, veterans - 0.25, move - 0.25, `${face(p, 'memorial48', veterans, { x: LX, y: 130, w: 300, rot: -3, cap: 'the veterans at the crossroads' })}
    ${stk(p, 'market-stall', market, { x: 500, y: 150, w: 320, rot: 3, life: 'bob', until: move + 1 })}
    ${chip(p, 'the market women', market + 0.2, 520, 500, 'chip gold')}
    ${stk(p, 'drum', chiefs, { x: 900, y: 160, w: 260, rot: -4, life: 'pulse', until: move + 1 })}
    ${chip(p, 'the chiefs', chiefs + 0.2, 920, 500, 'chip light')}
    ${chip(p, 'the youth associations', youth, 1260, 500, 'chip light')}
    ${stk(p, 'farmers-march', youth + 0.2, { x: 1300, y: 160, w: 320, rot: 3, life: 'bob', until: move + 1 })}
    ${prt(p, 'cedi10', banknote - 0.3, { x: 640, y: 620, w: 400, rot: 2, caption: '…never made it onto a banknote' })}`, { enter: 'wipeU' });
  sceneP(p, move - 0.25, s.dur, `${apos(p, move - 0.2, [[move + 0.6, 'after'], [move + 1.1, 'before'], [move + 1.6, 'after']], { x: LX, y: 160, size: 110 })}
    <div class="hl" style="left:${LX}px;top:520px;width:1500px"><h1 style="font-size:130px">${p.words(p.id_('w'), 'The facts do not move.', facts, { stagger: 0.12 })}</h1></div>
    ${p.stamp('ON THE RECORD', notmove + 0.3, { x: 1150, y: 760, rot: -6, size: 60 })}`, { enter: 'push' });
  bed(p, 'verdict', 0.3, s.dur + 0.4, -20, { fadein: 2.5, fade: 1.2 });
  scape(p, 'toll', detained, -18); scape(p, 'rumble', del + 0.4, -14);
  efx(p, 'boom.wav', notmove + 0.3, -12);
  return p;
}

export const BUILDERS = { q1, q2, q3, q4, q5, verdict };
