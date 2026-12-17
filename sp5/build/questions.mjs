// Special No. 5 — the seven questions and the verdict. The phone (the team chat) holds the right third; the left
// two-thirds change every few seconds: real archive photographs for every named person (black and white for history),
// place signs, maps, drawn scenes; the synthesized score and soundscapes follow the story's emotion.
import path from 'node:path';
import { HELPERS as K } from './sp5.mjs';
const { make, cs, fx, efx, e5, H, chip, stack, stk, prt, nameCard, card, quote, dateline, counter, bigCount, away, strikeWord, sceneP, LX, SP3_CSS, Phone, n3, spr, PSFX, ED1SFX, ED2SFX, ED4SFX, ART,
  ghanaFlag, manila, people, clipping, docTyped, nameBox, mapCard, at_, tw, bubble, time, PLACE, CHAT0,
  bed, scape, bang, img, face, pcard, rsign, archive, still, ghana, ALLC, seats, bars, cal, apos, xpost, topple, torn, bonfire, marchers, flash, shake, sky, film82, prisonWall, crowdStrip, soldier, palm, beats, svgw, kick, flagSvg, rippleFlag, throneRoom, gazettePage, coupMap, recon, FLAGC, SEGMENTS } = K;
const dark = (p, a, b, html, o = {}) => p.scene(a, b, html, { bg: 'none', drift: 0, ...o });
const DAY = { kind: 'day', text: 'Today' };
const M = (who, text, time, o = {}) => ({ who, text, time, ...o });
const C0 = [DAY, M('Kwame', 'the middle stripe is WHITE is this photoshop?? 😳', '9:47 pm')];
const C1 = [M('Baaba', 'that’s too easy, Kwame.', '9:59 pm'), M('Aba', 'so the white stripe = the party colours?? the party became the flag 💀', '10:31 pm')];
const C2 = [M('Baaba', 'wait. he would have been court-martialled on the 25th?? 😳', '10:57 pm'), M('Kwame', '…that’s a motive.', '10:57 pm')];
const C3 = [M('Kwame', 'the EC boss climbed a WALL?? 😂😂', '11:44 pm'), M('Amo', 'some people protected the count with their legs', '11:45 pm', { dictated: true })];
const C4 = [M('Baaba', '1979 had a constitution too. what happened to it?', '11:52 pm'), M('Aba', 'a right to resist… and nobody could 💔', '12:01 am')];
const C5 = [M('Amo', 'rawlings didn’t like parties. so who pushed him?', '12:09 am', { dictated: true })];
const C6 = [M('Kwame', 'be honest. if Nkrumah stayed for life, maybe NO coups at all? 🤔', '12:24 am')];
const C7 = [M('Aba', 'last one. is democracy even the answer for us, or just the answer the donors liked?', '12:51 am')];
const zoomTo = (ph, ...a) => ph;

const person = (p, at, { x, y, w = 600, rot = 0, name, meta = '', line = '', key = null, red = false, vert = false }) => pcard(p, at, { x, y, w, rot, key, name, meta, line, red, vert });
const sec = (p, c) => (...q) => cs(c, ...q);

// ---------------------------------------------------------------------------
// QUESTION ONE — Why did Nkrumah do it?  (the paper, his side, the critics' date, the 1964 amendment)
export function q1() {
  const [p, c, s] = make('q1'); p.css.push(SP3_CSS); p.label = '';
  const t = sec(p, c);
  const baaba = t('baaba the ascendant'), paper = t('start with the paper'), first = t('the republic’s first', 'republics first', 'first constitution'), bennion = t('francis bennion'), loan = t('on loan from'),
    a10 = t('article ten'), man = t('writes a man’s name', 'writes a mans name', 'kwame nkrumah appointed'), a8 = t('article eight'), a55 = t('article fifty-five'),
    side = t('now his side'), aug = t('on the first of august 1962'), tenk = t('tenkodogo'), kul = t('kulungugu'), bomb = t('a bomb went off'), surv = t('he survived'),
    jan64 = t('in january 1964'), fired = t('fired on him'), defenders = t('nkrumah and his defenders'), fed = t('a violent federalist'), plots = t('plots at home'), cold = t('cold war hands'), pan = t('pan-african project'),
    critics = t('his critics answer'), pdad = t('preventive detention'), y58 = t('in 1958'), four = t('four years before'), pref = t('in the preface'), totalitarian = t('emergency measures of a totalitarian', 'emergency measures'),
    dec9 = t('on the ninth of december'), korsah = t('chief justice'), adamafio = t('tawia adamafio'), adjei = t('ako adjei'), cofie = t('hugh cofie-crabbe', 'cofie-crabbe'), acq = t('acquitted'), dismissed = t('korsah was dismissed', 'was dismissed'), detention = t('stayed in detention'),
    referendum = t('then came the referendum'), ninety = t('ninety-nine point nine'), time_ = t('time magazine'), boxes = t('sealed or missing'), amend = t('the amendment it produced'), act224 = t('act two-two-four', 'act 224'), onep = t('the one party'), judge = t('remove any judge'), suff = t('for reasons which'), flag = t('the flag’s middle stripe', 'flags middle stripe', 'middle stripe');
  const ph = new Phone(p, { pinned: 'Why did Nkrumah do it?', enter: 0.0, clock0: '9:58', prior: C0 });
  ph.typing('Baaba', 0.3, 1.3); ph.msg(M('Baaba', 'Honest question. Why would the man who freed us turn it into a one-party state?', '9:58 pm', { at: 1.3 }));
  ph.msg(M('Kwame', 'power. next question 🙄', '9:59 pm', { at: 3.6 }));
  ph.msg(M('Baaba', 'that’s too easy, Kwame.', '9:59 pm', { at: 5.0 }));
  ph.msg(M('Amo', 'so he warned us. in 1957. 😶', '10:16 pm', { dictated: true, at: pref + 4.8 }));
  ph.msg(M('Aba', 'so the white stripe = the party colours?? the party became the flag 💀', '10:31 pm', { at: s.dur - 2.4 }));
  ph.build();
  // A — Baaba refuses the easy answer
  sceneP(p, 0, first - 0.25, `${time(p, '9:58 PM')}
    ${nameCard(p, baaba - 0.1, { y: 290, role: 'IN THE CHAT · THE ASCENDANT', name: 'Baaba' })}
    ${H(p, 'Start with the *paper.*', paper, { size: 104, y: 560 })}`, { enter: 'cut' });
  // B — 1960: Bennion
  sceneP(p, first - 0.25, a10 - 0.25, `${dateline(p, 'ACCRA · 1 JULY 1960', first, { y: 110, size: 52 })}
    ${gazettePage(p, first + 0.2, { x: LX, y: 240, w: 640, title: 'THE CONSTITUTION OF THE REPUBLIC OF GHANA', sub: 'IN FORCE · 1 JULY 1960', lines: [['FIRST REPUBLIC', false], ['“…’ drafted largely by an Englishman', false]].slice(0, 1), size: 30 })}
    ${person(p, bennion - 0.1, { x: 120 + 480, y: 560, w: 620, rot: 1.5, name: 'Francis Bennion', meta: 'ENGLISH DRAFTSMAN', line: 'on loan from the Westminster drafting office' })}`, { enter: 'wipeU' });
  // C — the three articles, highlighted as named
  sceneP(p, a10 - 0.25, side - 0.25, `${gazettePage(p, a10 - 0.25, { x: LX, y: 150, w: 980, title: 'THE CONSTITUTION · 1960', sub: 'THE FIRST PRESIDENT', size: 30, lines: [
      ['Art. 10 · KWAME NKRUMAH is hereby appointed first President.', true, a10 + 0.1],
      ['', false],
      ['Art. 8(4) · …shall act in his own discretion…', true, a8 + 0.1],
      ['', false],
      ['Art. 55 · Special powers for first President.', true, a55 + 0.1, 'red']] })}
    ${p.stamp('HIS NAME IN THE LAW', man + 0.9, { x: LX + 40, y: 700, rot: -4, size: 44 })}`, { enter: 'wipeL' });
  // D — Kulungugu
  sceneP(p, side - 0.25, jan64 - 0.25, `${dateline(p, 'KULUNGUGU · WEDNESDAY, 1 AUGUST 1962', aug, { y: 110, size: 46 })}
    ${mapCard(p, aug + 0.3, { box: [-1.6, 10.2, 1.2, 12.4], x: LX, y: 200, w: 700, h: 600, countries: ['Ghana', 'Burkina Faso', 'Togo'], hi: ['Ghana'], res: 10, rot: -1.5,
      places: [['Tenkodogo', [-0.37, 11.78], 14, -16, tenk], ['Kulungugu', [-0.1, 11.05], 14, 36, kul]],
      routes: [{ from: [-0.37, 11.78], to: [-0.1, 11.05], at: kul - 0.3, bend: 0.2, dash: true, label: 'the convoy' }] })}
    ${chip(p, 'talks with President Yaméogo', tenk - 1.0, 860, 250, 'chip light sub-sm')}
    ${chip(p, 'greeting schoolchildren', kul + 1.0, 860, 360, 'chip gold sub-sm')}
    ${p.stamp('A BOMB WENT OFF', bomb + 0.1, { x: 840, y: 520, rot: -6, size: 52 })}
    ${chip(p, 'he survived', surv, 860, 700, 'chip light')}`, { enter: 'wipeU' });
  // E — January 1964, Flagstaff House
  sceneP(p, jan64 - 0.25, defenders - 0.25, `${dateline(p, 'FLAGSTAFF HOUSE · JANUARY 1964', jan64, { y: 130, size: 52 })}
    ${stk(p, 'curfew', jan64 + 0.4, { x: 380, y: 300, w: 380, rot: -3, life: 'bob', until: defenders })}
    ${chip(p, 'a police constable fired on him', fired, LX, 760, 'chip red')}`, { enter: 'wipeL' });
  // F — his side: a young state under siege
  sceneP(p, defenders - 0.25, critics - 0.25, `${H(p, 'A young state *under siege.*', defenders, { size: 84, y: 110 })}
    ${stack(p, [['a violent federalist fight', fed, 'chip light'], ['plots at home', plots, 'chip light'], ['Cold War hands abroad', cold, 'chip gold'], ['a Pan-African project', pan, 'chip red']], { y: 360, pitch: 100 })}
    ${stk(p, 'ghana-world', pan + 0.2, { x: 800, y: 380, w: 380, rot: 3, life: 'bob', until: critics })}`, { enter: 'wipeU' });
  // G — the critics answer with a date
  sceneP(p, critics - 0.25, dec9 - 0.25, `${H(p, 'His critics answer *with a date.*', critics, { size: 78, y: 110 })}
    ${bigCount(p, y58 - 0.1, 1958, { x: LX, y: 300, size: 220, color: 'var(--red)', dur: 1.0, fmt: false })}
    ${chip(p, 'Preventive Detention Act', pdad, LX, 560, 'chip gold')}
    ${chip(p, 'four years before Kulungugu', four, LX, 650, 'chip light')}
    ${quote(p, '“…emergency measures of a totalitarian kind.”', totalitarian - 0.4, { who: 'NKRUMAH · PREFACE TO HIS 1957 AUTOBIOGRAPHY', x: LX, y: 750, w: 1040, size: 46, cardAt: totalitarian - 0.8 })}`, { enter: 'wipeL' });
  // H — 9 December 1963: the special court
  sceneP(p, dec9 - 0.25, referendum - 0.25, `${dateline(p, 'SPECIAL COURT · MONDAY, 9 DECEMBER 1963', dec9, { y: 110, size: 44 })}
    ${face(p, 'korsah', korsah - 0.2, { x: LX, y: 220, w: 230, rot: -3, cap: 'Chief Justice Sir Arku Korsah' })}
    ${person(p, adamafio - 0.2, { x: 560, y: 250, w: 640, name: 'Tawia Adamafio', meta: 'ACQUITTED · DETAINED', line: 'a former lieutenant of Nkrumah' })}
    ${person(p, adjei - 0.2, { x: 560, y: 450, w: 640, key: 'akoadjei', name: 'Ako Adjei', meta: 'ACQUITTED · DETAINED' })}
    ${person(p, cofie - 0.2, { x: 560, y: 690, w: 640, name: 'Hugh Cofie-Crabbe', meta: 'ACQUITTED · DETAINED' })}
    ${p.stamp('ACQUITTED', acq + 0.1, { x: LX + 10, y: 620, rot: -8, size: 56 })}
    ${p.stamp('KORSAH DISMISSED', dismissed + 0.2, { x: LX + 10, y: 780, rot: 4, size: 40 })}`, { enter: 'wipeU' });
  // I — the referendum, January 1964
  sceneP(p, referendum - 0.25, amend - 0.25, `${dateline(p, 'REFERENDUM · 24, 28 & 31 JANUARY 1964', referendum, { y: 110, size: 44 })}
    <div style="position:absolute;left:${LX}px;top:260px">${tw(p, '99.91%', ninety - 0.1, 190, 'var(--ink)', 10)}</div>
    ${chip(p, 'officially “yes”', ninety + 1.2, LX, 520, 'chip gold')}
    ${quote(p, '“no” boxes sealed or missing in hundreds of places', boxes - 1.2, { who: 'TIME MAGAZINE · FEBRUARY 1964', x: LX, y: 620, w: 1040, size: 54, cardAt: time_ - 0.1 })}`, { enter: 'wipeL' });
  // J — Act 224: the amendment, the flag
  dark(p, amend - 0.25, s.dur, `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 40% 50%,#2A221A 0%,#120E0B 70%)"></div>
    ${throneRoom(p, { x: 700, y: 60, w: 560, h: 760, on: amend, slide: [[1964, act224 + 0.1]], years: [1960, 1964] })}
    ${gazettePage(p, amend + 0.1, { x: LX - 20, y: 130, w: 760, title: 'CONSTITUTION (AMENDMENT) ACT, 1964', sub: 'ACT 224', size: 27, lines: [
      ['…made the Convention People’s Party', false],
      ['the one national party', true, onep + 0.1, 'red'],
      ['…remove any judge', false],
      ['“for reasons which to him appear sufficient”', true, suff + 0.1],
      ['Art. 7 · the middle stripe white', true, flag + 0.1]] })}
    <div style="position:absolute;left:${LX + 40}px;top:690px">${flagSvg(300, { mid: 'white', id: 'band64' })}</div>
    ${(() => { p.tl.push(`tl.fromTo(".band64", {fill:"${FLAGC.gold}"}, {fill:"#FFFFFF", duration:0.5, ease:"none"}, ${n3(flag + 0.3)});`); return ''; })()}`, { enter: 'wipeU' });
  bed(p, 'pulse', 0.5, s.dur + 0.3, -26, { fadein: 3, fade: 2.5 });
  scape(p, 'heart', bomb - 0.3, -20, 5);
  fx(p, path.join(PSFX, 'syn-suspense.wav'), dec9 - 0.2, -16);
  return p;
}

// ---------------------------------------------------------------------------
// QUESTION TWO — How did the soldiers do it?  (Nkrumah travels; Cold Chop; Peking; the 1% — Afrifa's court-martial)
export function q2() {
  const [p, c, s] = make('q2'); p.css.push(SP3_CSS); p.label = '';
  const t = sec(p, c);
  const amo = t('amo the discerning'), dict = t('who dictates'), right = t('had it right'), left = t('nkrumah left accra'), hanoi = t('heading for hanoi'), peking = t('by way of peking'),
    y23 = t('on the twenty-third'), kumasi = t('the kumasi garrison'), six = t('about six hundred'), manoeuvres = t('on manoeuvres'), dawn = t('before dawn on thursday'), kotoka = t('colonel emmanuel kotoka'), afrifa = t('major akwasi afrifa'),
    harlley = t('john harlley'), chop = t('operation cold chop'), flagstaff = t('flagstaff house held'), radio = t('on the radio'), myth = t('the myth surrounding'), afternoon = t('that afternoon in peking'), zhou = t('premier zhou enlai'),
    tarmac = t('on the tarmac'), onepc = t('here is the one per cent'), court = t('court-martial'), morning = t('the very next morning'), feb28 = t('on the twenty-eighth of february'), stripe = t('the gold stripe went back'),
    meanwhile = t('meanwhile'), mao = t('mao’s cultural revolution', 'maos cultural revolution', 'cultural revolution'), suk = t('sukarno'), gen = t('handing power');
  const ph = new Phone(p, { pinned: 'How did the soldiers do it?', enter: 0.0, clock0: '10:38', prior: C1 });
  ph.typing('Kwame', 0.2, 1.1); ph.msg(M('Kwame', 'fine. so how do you overthrow a man who owns the courts AND the flag?', '10:38 pm', { at: 1.1 }));
  ph.typing('Amo', 2.6, 3.8); ph.msg(M('Amo', 'you wait till he travels', '10:39 pm', { dictated: true, at: 3.8 }));
  ph.msg(M('Baaba', 'wait. he would have been court-martialled on the 25th?? 😳', '10:57 pm', { at: morning + 1.6 }));
  ph.msg(M('Kwame', '…that’s a motive.', '10:57 pm', { at: morning + 3.4 }));
  ph.build();
  sceneP(p, 0, left - 0.25, `${time(p, '10:38 PM')}
    ${nameCard(p, amo - 0.1, { y: 290, role: 'IN THE CHAT · DICTATES HIS MESSAGES 🎙️', name: 'Amo, The Discerning' })}
    ${stk(p, 'broadcast-mic', dict, { x: 800, y: 700, w: 260, rot: 5, life: 'pulse', until: left })}
    ${H(p, 'You wait till *he travels.*', right, { size: 92, y: 560 })}`, { enter: 'cut' });
  sceneP(p, left - 0.25, y23 - 0.25, `${dateline(p, 'ACCRA · 21 FEBRUARY 1966', left, { y: 110, size: 52 })}
    ${mapCard(p, left + 0.4, { box: [-20, -8, 130, 48], x: LX, y: 220, w: 1060, h: 560, countries: ALLC, hi: ['Ghana', 'China'], res: 50, rot: -1,
      places: [['Accra', PLACE.Accra, 14, 34, left + 0.8], ['Peking', [116.4, 39.9], -14, -14, peking]],
      routes: [{ from: PLACE.Accra, to: [116.4, 39.9], at: hanoi, bend: -0.12, icon: true, iconAt: hanoi + 0.2 }] })}
    ${chip(p, 'bound for Hanoi', hanoi, LX, 840, 'chip light')}${chip(p, 'by way of Peking', peking, LX + 330, 840, 'chip gold')}`, { enter: 'wipeU' });
  sceneP(p, y23 - 0.25, dawn - 0.25, `${dateline(p, 'KUMASI · 23 FEBRUARY 1966', y23, { y: 110, size: 52 })}
    ${ghana(p, kumasi - 0.2, { x: LX, y: 220, w: 560, h: 700, places: [['Kumasi', PLACE.Kumasi ?? [-1.62, 6.69], 14, -14, kumasi], ['Accra', PLACE.Accra, 14, 34, kumasi + 0.3]], routes: [{ from: PLACE.Kumasi ?? [-1.62, 6.69], to: PLACE.Accra, at: manoeuvres - 1.4, bend: 0.1 }] })}
    ${bigCount(p, six - 0.1, 600, { x: 760, y: 260, size: 200, color: 'var(--red)', dur: 1.0, fmt: false })}
    ${chip(p, 'men of the Kumasi garrison', six + 0.4, 760, 520, 'chip light')}
    ${quote(p, 'ordered south “on manoeuvres”', manoeuvres - 0.3, { who: 'BY NKRUMAH’S OWN LATER ACCOUNT', x: 760, y: 650, w: 440, size: 40 })}`, { enter: 'wipeL' });
  dark(p, dawn - 0.25, flagstaff - 0.25, `${sky('#0B0A12', '#1A1424', '#3A2218')}${marchers(p, dawn - 0.2, flagstaff, { n: 9, y: 520, h: 420 })}
    ${dateline(p, 'ACCRA · THURSDAY, 24 FEBRUARY 1966 · BEFORE DAWN', dawn, { y: 100, size: 40 })}
    ${person(p, kotoka - 0.2, { x: LX, y: 190, w: 340, vert: true, key: 'kotoka', name: 'Col. Emmanuel Kotoka', meta: 'THE KUMASI-BASED COLONEL' })}
    ${person(p, afrifa - 0.2, { x: LX + 360, y: 190, w: 340, vert: true, key: 'afrifa', name: 'Maj. Akwasi Afrifa', meta: 'MAJOR' })}
    ${person(p, harlley - 0.4, { x: LX + 720, y: 190, w: 340, vert: true, key: 'harlley', name: 'John Harlley', meta: 'THE POLICE CHIEF' })}
    ${p.stamp('OPERATION COLD CHOP', chop + 0.1, { x: LX + 100, y: 780, rot: -4, size: 62 })}`, { enter: 'wipeU' });
  sceneP(p, flagstaff - 0.25, afternoon - 0.25, `${H(p, 'Flagstaff House *held out* for hours.', flagstaff, { size: 76, y: 130, w: 1000 })}
    ${stk(p, 'broadcast-mic', radio - 0.2, { x: 140, y: 460, w: 300, rot: -4, life: 'pulse', until: afternoon })}
    ${quote(p, 'the myth surrounding Nkrumah has been broken', myth - 0.5, { who: 'KOTOKA · ON THE RADIO', x: 500, y: 480, w: 700, size: 52 })}`, { enter: 'wipeL' });
  sceneP(p, afternoon - 0.25, onepc - 0.25, `${dateline(p, 'PEKING · SAME AFTERNOON', afternoon, { y: 110, size: 52 })}
    ${face(p, 'zhou', zhou - 0.2, { x: LX, y: 230, w: 400, rot: -3, cap: 'Premier Zhou Enlai' })}
    ${chip(p, 'waiting on the tarmac', tarmac, 640, 300, 'chip light')}
    ${chip(p, 'for a president with no country to govern', tarmac + 1.6, 640, 400, 'chip red sub-sm')}`, { enter: 'wipeU' });
  sceneP(p, onepc - 0.25, feb28 - 0.25, `${at_(LX, 80, kick(p, 'THE 1% — A DETAIL FEW KNOW', onepc - 0.1))}
    ${H(p, 'Afrifa was due *in court* the next morning.', onepc + 0.2, { size: 76, y: 130, w: 1050 })}
    ${cal(p, court - 0.2, { x: LX, y: 440, month: 'FEBRUARY', day: '25', note: 'court-martial', rot: -3, w: 300 })}
    ${person(p, court + 0.2, { x: 520, y: 470, w: 640, key: 'afrifa', name: 'Maj. Akwasi Afrifa', meta: 'DUE · COURT-MARTIAL · INSUBORDINATION', red: true })}
    ${p.stamp('THE VERY NEXT MORNING', morning + 0.1, { x: 520, y: 740, rot: -4, size: 46 })}`, { enter: 'wipeL' });
  sceneP(p, feb28 - 0.25, meanwhile - 0.25, `${dateline(p, 'ACCRA · 28 FEBRUARY 1966', feb28, { y: 130, size: 52 })}
    <div style="position:absolute;left:${LX + 60}px;top:300px">${flagSvg(480, { mid: 'white', id: 'band28' })}</div>
    ${(() => { p.tl.push(`tl.to(".band28", {fill:"${FLAGC.gold}", duration:0.4, ease:"none", immediateRender:false}, ${n3(stripe)});`); p.ev(stripe); return ''; })()}
    ${p.stamp('GOLD BACK', stripe + 0.5, { x: LX + 560, y: 420, rot: -8, size: 64 })}`, { enter: 'wipeU' });
  sceneP(p, meanwhile - 0.25, s.dur, `${at_(LX, 80, kick(p, 'MEANWHILE · 1966', meanwhile))}
    ${face(p, 'mao', mao - 0.3, { x: LX, y: 200, w: 340, rot: -3, cap: 'Mao Zedong · the Cultural Revolution loomed' })}
    ${face(p, 'sukarno', suk - 0.2, { x: LX + 520, y: 260, w: 340, rot: 3, cap: 'Sukarno · Indonesia' })}
    ${chip(p, 'another founding president', suk + 0.4, LX, 800, 'chip light')}${chip(p, 'handing power to his generals', gen, LX + 20, 890, 'chip red')}`, { enter: 'wipeL' });
  bed(p, 'erase', 0.5, s.dur + 0.3, -25, { fadein: 3, fade: 2.5 });
  scape(p, 'march', dawn - 0.2, -18, flagstaff - dawn + 1);
  scape(p, 'radio', radio - 0.2, -20, 5);
  fx(p, path.join(PSFX, 'syn-suspense.wav'), dawn - 0.4, -14);
  return p;
}

// ---------------------------------------------------------------------------
// QUESTION THREE — How do soldiers give power back?  (NLCD 406, the 1969 constitution, Busia, Acheampong, Unigov)
export function q3() {
  const [p, c, s] = make('q3'); p.css.push(SP3_CSS); p.label = '';
  const t = sec(p, c);
  const aba = t('aba the restless'), decree = t('the answer is a decree'), nlc = t('national liberation council'), exit = t('wrote its own exit'), y69 = t('the 1969 constitution let'), last = t('their last big decree'), sep30 = t('thirtieth of september'),
    confirmed = t('confirmed every decree'), commission = t('three- man', 'three-man', 'commission of soldiers'), gold = t('quietly'), ghana = t('with ghana', 'replaced the words'), answered = t('the new constitution answered'), pm = t('a prime minister'), chief = t('the army chief'), treason = t('treason defined'),
    lasted = t('it lasted under two'), busia = t('busia’s progress party', 'busias progress party', 'progress party'), seat105 = t('hundred and five'), feb70 = t('twenty-first of february 1970'), y568 = t('five hundred and sixty-eight'), sallah = t('e. k. sallah', 'sallah'), won = t('went to court and won'), nocourt = t('no court'),
    jan72 = t('on the thirteenth of january'), london = t('in london'), acheampong = t('colonel ignatius'), amen = t('an officers’ amenities', 'an officers amenities', 'amenities coup'), next_ = t('the next soldiers'), unigov = t('unigov'), noparty = t('no parties at all'), mar78 = t('thirtieth of march'), abban = t('justice isaac'),
    hiding = t('into hiding'), wall = t('over the commission’s wall', 'over the commissions wall', 'the commission’s wall'), won2 = t('was declared the winner', 'declared the winner'), four = t('within four months');
  const ph = new Phone(p, { pinned: 'How do soldiers give power back?', enter: 0.0, clock0: '11:09', prior: C2 });
  ph.typing('Aba', 0.2, 1.4); ph.msg(M('Aba', 'ok but after a coup, who writes the rules?? the soldiers?', '11:09 pm', { at: 1.4 }));
  ph.typing('Kwame', abban + 1.0, wall + 3.8); ph.msg(M('Kwame', 'the EC boss climbed a WALL?? 😂😂', '11:44 pm', { at: wall + 3.8 }));
  ph.msg(M('Amo', 'some people protected the count with their legs', '11:45 pm', { dictated: true, at: wall + 6.0 }));
  ph.build();
  sceneP(p, 0, nlc - 0.25, `${time(p, '11:09 PM')}
    ${nameCard(p, aba - 0.1, { y: 290, role: 'IN THE CHAT · THE RESTLESS', name: 'Aba' })}
    ${H(p, 'The answer is *a decree.*', decree, { size: 100, y: 560 })}`, { enter: 'cut' });
  sceneP(p, nlc - 0.25, last - 0.25, `${H(p, 'The National Liberation Council ruled *by decree.*', nlc, { size: 66, y: 110, w: 1050 })}
    ${bigCount(p, nlc + 1.4, 3, { x: LX, y: 340, size: 230, color: 'var(--red)', dur: 0.6, fmt: false, suffix: '½ years' })}
    ${chip(p, 'then wrote its own exit', exit, LX, 640, 'chip gold')}
    ${chip(p, 'into the 1969 constitution', y69 - 0.2, LX, 730, 'chip light')}
    ${chip(p, 'soldiers keep making decrees until the new Parliament sat', y69 + 1.6, LX, 820, 'chip red sub-sm')}`, { enter: 'wipeL' });
  dark(p, last - 0.25, answered - 0.25, `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 40% 50%,#2A221A 0%,#120E0B 70%)"></div>
    ${throneRoom(p, { x: 720, y: 60, w: 560, h: 760, on: last, slide: [[1960, last + 2.0]], years: [1960, 1964, 1969, 1979, 1992] })}
    ${dateline(p, 'ACCRA · 30 SEPTEMBER 1969', sep30, { y: 100, size: 44 })}
    ${gazettePage(p, last + 0.4, { x: LX - 20, y: 190, w: 780, title: 'N.L.C.D. 406 · 1969', sub: 'NATIONAL LIBERATION COUNCIL DECREE', size: 27, lines: [
      ['All Decrees… are hereby confirmed', true, confirmed + 0.1],
      ['Presidential Commission', true, commission - 0.2, 'red'],
      ['“Gold Coast”… “Ghana”', true, ghana + 0.2],
      ['', false],
      ['Afrifa · Harlley · Deku · Ocran · Yakubu · Yeboah', false]] })}
    ${chip(p, 'every decree: permanent law', confirmed + 0.6, LX, 760, 'chip gold sub-sm')}${chip(p, 'a three-man commission of soldiers and police', commission, LX, 840, 'chip light sub-sm')}`, { enter: 'wipeU' });
  sceneP(p, answered - 0.25, lasted - 0.25, `${H(p, 'The new constitution *answered 1964.*', answered, { size: 70, y: 110, w: 1050 })}
    ${stack(p, [['a Prime Minister and Cabinet — not an all-powerful President', pm, 'chip light sub-sm'], ['army chief only on the advice of a Council of State', chief, 'chip gold sub-sm'], ['treason defined in the constitution itself', treason, 'chip red sub-sm']], { y: 350, pitch: 120 })}
    ${stk(p, 'gavel', treason + 0.8, { x: 800, y: 620, w: 280, rot: -4, life: 'bob', until: lasted })}`, { enter: 'wipeL' });
  sceneP(p, lasted - 0.25, jan72 - 0.25, `${H(p, 'It lasted *under two and a half years.*', lasted, { size: 64, y: 110, w: 1050 })}
    ${face(p, 'busia', busia - 0.2, { x: LX, y: 210, w: 250, rot: -3, cap: 'Kofi Busia · Prime Minister' })}
    ${seats(p, { x: 470, y: 230, cols: 14, size: 30, gap: 6, groups: [[105, '#1F6B3A', seat105], [35, '#BDB59E', seat105 + 1.5]] })}
    ${chip(p, '105 of 140 seats', seat105 + 0.2, 470, 610, 'chip gold')}
    ${bigCount(p, y568 - 0.1, 568, { x: LX, y: 690, size: 120, color: 'var(--red)', dur: 1.0, fmt: false })}
    ${chip(p, 'public officers dismissed · 21 Feb 1970', y568 + 0.6, LX, 840, 'chip light sub-sm')}
    ${person(p, sallah - 0.2, { x: 560, y: 700, w: 620, name: 'E. K. Sallah', meta: 'MANAGER · STATE TRADING CORPORATION', line: 'went to court — and won' })}`, { enter: 'wipeU' });
  sceneP(p, jan72 - 0.25, next_ - 0.25, `${quote(p, 'no court could force a government to employ anybody', nocourt - 3.2, { who: 'THE PRIME MINISTER’S ANSWER · AS REPORTED', x: LX, y: 130, w: 1040, size: 50 })}
    ${dateline(p, 'LONDON · THURSDAY, 13 JANUARY 1972', jan72, { y: 440, size: 42 })}
    ${face(p, 'busia', london - 0.3, { x: LX, y: 560, w: 220, rot: -3, cap: 'Busia · in London' })}
    ${person(p, acheampong - 0.2, { x: 560, y: 570, w: 640, key: 'acheampong', name: 'Col. Ignatius Kutu Acheampong', meta: 'TOOK OVER', line: 'Busia called it “an officers’ amenities coup”' })}
    ${p.stamp('COUP', acheampong + 0.8, { x: 1000, y: 820, rot: -10, size: 60 })}`, { enter: 'wipeL' });
  sceneP(p, next_ - 0.25, mar78 - 0.3, `${H(p, 'Skip the paper *altogether.*', next_, { size: 70, y: 110, w: 1050 })}
    ${chip(p, 'Union Government · “Unigov”', unigov, LX, 290, 'chip gold')}${chip(p, 'a state with no parties at all', noparty, LX, 400, 'chip light')}`, { enter: 'wipeU' });
  sceneP(p, mar78 - 0.3, wall - 0.3, `${dateline(p, 'ACCRA · THURSDAY, 30 MARCH 1978', mar78, { y: 130, size: 46, sting: false })}
    ${person(p, abban - 0.2, { x: LX, y: 290, w: 860, name: 'Justice Isaac Kobina Abban', meta: 'ELECTORAL COMMISSIONER', line: 'went into hiding rather than declare the figures' })}
    ${p.stamp('INTO HIDING', hiding + 0.1, { x: LX + 40, y: 640, rot: -6, size: 72 })}`, { enter: 'wipeL' });
  sceneP(p, wall - 0.3, won2 - 0.3, `${dateline(p, 'ACCRA · 30 MARCH 1978', wall - 0.1, { y: 130, size: 46, sting: false })}
    ${chip(p, 'one account: over the commission’s wall', wall, LX, 420, 'chip red')}`, { enter: 'wipeU' });
  sceneP(p, won2 - 0.3, s.dur, `${p.stamp('UNIGOV “WINS”', won2 + 0.1, { x: LX, y: 330, rot: 3, size: 86 })}
    ${chip(p, 'removed by his own officers within four months', four, LX, 640, 'chip light')}`, { enter: 'wipeU' });
  bed(p, 'march', 1, s.dur + 0.3, -26, { fadein: 3, fade: 2.5 });
  fx(p, path.join(PSFX, 'syn-suspense.wav'), lasted - 0.2, -16);
  return p;
}

// ---------------------------------------------------------------------------
// QUESTION FOUR — Why did 1979 fail?  (Rawlings signs the Third Republic into force; Article 1; 31 December 1981)
export function q4() {
  const [p, c, s] = make('q4'); p.css.push(SP3_CSS); p.label = '';
  const t = sec(p, c);
  const baaba = t('baaba asked about 1979'), twist = t('a twist few remember'), drafted = t('that constitution was drafted'), june = t('in june 1979'), sep18 = t('eighteenth of september'), signed = t('who signed it into force', 'signed it into force'), banned = t('it banned the one-party', 'banned the one-party'),
    terms = t('limited presidents'), art1 = t('in article one'), resist = t('right to resist'), lasted = t('it lasted twenty-seven', 'twenty- seven', 'twenty-seven months'), dec31 = t('thirty-first of december 1981'), back = t('rawlings came back');
  const ph = new Phone(p, { pinned: 'Why did 1979 fail?', enter: 0.0, clock0: '11:52', prior: C3 });
  ph.typing('Baaba', 0.2, 1.2); ph.msg(M('Baaba', '1979 had a constitution too. what happened to it?', '11:52 pm', { at: 1.2 }));
  ph.msg(M('Aba', 'a right to resist… and nobody could 💔', '12:01 am', { at: s.dur - 3.0 }));
  ph.build();
  sceneP(p, 0, drafted - 0.25, `${time(p, '11:52 PM')}
    ${nameCard(p, baaba - 0.1, { y: 290, role: 'IN THE CHAT · THE ASCENDANT', name: 'Baaba' })}
    ${H(p, 'A twist *few remember.*', twist, { size: 100, y: 560 })}`, { enter: 'cut' });
  sceneP(p, drafted - 0.25, banned - 0.25, `${dateline(p, 'ACCRA · 18 SEPTEMBER 1979', sep18, { y: 110, size: 52 })}
    ${face(p, 'rawlings-1979', june - 0.3, { x: LX, y: 230, w: 330, rot: -3, cap: 'Flt. Lt. J. J. Rawlings · 1979' })}
    ${gazettePage(p, drafted + 0.2, { x: 520, y: 250, w: 640, title: 'THE 1979 CONSTITUTION', sub: 'PROMULGATION', size: 26, lines: [
      ['drafted under the military council…', false],
      ['…Rawlings overthrew, June 1979', false],
      ['', false],
      ['FLT. LT. JERRY JOHN RAWLINGS', true, signed + 0.2, 'red'],
      ['Chairman, Armed Forces Revolutionary Council', false]] })}
    ${p.stamp('SIGNED INTO FORCE', signed + 0.9, { x: 540, y: 700, rot: -5, size: 50 })}`, { enter: 'wipeU' });
  dark(p, banned - 0.25, dec31 - 0.25, `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 40% 50%,#2A221A 0%,#120E0B 70%)"></div>
    ${throneRoom(p, { x: 720, y: 60, w: 560, h: 760, on: banned, slide: [[1979, lasted + 0.6]], years: [1979, 1992] })}
    ${H(p, 'What it *wrote.*', banned - 0.2, { size: 70, y: 90, w: 700, color: '#F3EBD7' })}
    ${gazettePage(p, banned + 0.2, { x: LX - 20, y: 230, w: 780, title: 'THE 1979 CONSTITUTION', size: 27, lines: [
      ['one-party state · BANNED', true, banned + 0.4, 'red'],
      ['presidents · two four-year terms', true, terms + 0.2],
      ['Art. 1 · every citizen may RESIST', true, resist + 0.1]] })}
    ${bigCount(p, lasted - 0.1, 27, { x: LX, y: 640, size: 170, color: '#E9C46A', dur: 0.9, fmt: false, suffix: ' months' })}`, { enter: 'wipeL' });
  sceneP(p, dec31 - 0.25, s.dur, `${dateline(p, '31 DECEMBER 1981', dec31, { y: 130, size: 56 })}
    ${face(p, 'rawlings81', back - 0.4, { x: LX, y: 250, w: 380, rot: -3, cap: 'Jerry John Rawlings · 1981' })}
    ${p.stamp('RAWLINGS CAME BACK', back + 0.1, { x: 540, y: 400, rot: -5, size: 50 })}
    ${chip(p, 'the right to resist', back + 1.3, 540, 560, 'chip red sub-sm')}
    ${chip(p, 'and the paper fell', back + 2.0, 540, 650, 'chip red sub-sm')}`, { enter: 'wipeU' });
  bed(p, 'requiem', 1, s.dur + 0.3, -26, { fadein: 3, fade: 2.0 });
  scape(p, 'toll', lasted + 0.8, -18, 5);
  return p;
}

// ---------------------------------------------------------------------------
// QUESTION FIVE — How did we get to 1992?  (participatory democracy, pressure from both sides, the 70%-and-35% rule)
export function q5() {
  const [p, c, s] = make('q5'); p.css.push(SP3_CSS); p.label = '';
  const t = sec(p, c);
  const amo = t('amo asked who pushed'), model = t('built its own model'), part = t('participatory democracy'), dc = t('defence committees'), da = t('elected district assemblies'), third = t('one-third of members'),
    both = t('from both sides'), bar = t('the bar association'), churches = t('the churches'), unions = t('the unions'), students = t('the students'), donors = t('the donors'), money = t('whose money had carried'),
    experts = t('a committee of experts'), assembly = t('consultative assembly wrote'), y260 = t('two-hundred-and- sixty', 'two-hundred-and-sixty', 'sixty-seat'), apr = t('the twenty-eighth of april'), seventy = t('seventy per cent'), thirtyfive = t('thirty-five per cent'),
    ninety = t('ninety-two point six'), forty5 = t('about forty-five'), art3 = t('article three now'), transitional = t('the transitional provisions');
  const ph = new Phone(p, { pinned: 'How did we get to 1992?', enter: 0.0, clock0: '12:09', prior: C4 });
  ph.typing('Amo', 0.2, 1.3); ph.msg(M('Amo', 'rawlings didn’t like parties. so who pushed him?', '12:09 am', { dictated: true, at: 1.3 }));
  ph.build();
  sceneP(p, 0, model - 0.25, `${time(p, '12:09 AM')}
    ${nameCard(p, amo - 0.1, { y: 290, role: 'IN THE CHAT · DICTATES HIS MESSAGES 🎙️', name: 'Amo, The Discerning' })}
    ${H(p, 'Who *pushed* him?', amo + 0.5, { size: 110, y: 560 })}`, { enter: 'cut' });
  sceneP(p, model - 0.25, both - 0.25, `${H(p, 'The PNDC’s own model: *“participatory democracy.”*', model, { size: 60, y: 110, w: 1050 })}
    ${chip(p, 'defence committees', dc, LX, 340, 'chip light')}
    ${dateline(p, 'DECEMBER 1988 · DISTRICT ASSEMBLIES', da, { y: 440, size: 38, sting: false })}
    ${seats(p, { x: LX, y: 560, cols: 12, size: 52, gap: 10, groups: [[24, '#1F6B3A', da + 0.3], [12, '#C9962F', third]] })}
    ${chip(p, 'elected · two-thirds', da + 0.6, 900, 600, 'chip light sub-sm')}${chip(p, 'appointed · one-third', third + 0.3, 900, 700, 'chip gold sub-sm')}`, { enter: 'wipeL' });
  sceneP(p, both - 0.25, experts - 0.25, `${H(p, 'Pressure from *both sides.*', both, { size: 80, y: 110 })}
    <div class="mono" style="position:absolute;left:${LX}px;top:270px;font-size:24px;letter-spacing:.2em;color:var(--red);font-weight:700">AT HOME</div>
    ${stack(p, [['the Bar Association', bar, 'chip light'], ['the churches', churches, 'chip light'], ['the unions', unions, 'chip light'], ['the students', students, 'chip light']], { x: LX, y: 320, pitch: 96 })}
    <div class="mono" style="position:absolute;left:640px;top:270px;font-size:24px;letter-spacing:.2em;color:var(--red);font-weight:700">FROM ABROAD</div>
    ${chip(p, 'the donors', donors, 640, 320, 'chip gold')}${chip(p, 'money behind the recovery', money, 640, 416, 'chip gold sub-sm')}${chip(p, 'since 1983', money + 0.5, 640, 500, 'chip gold sub-sm')}
    ${stk(p, 'ghana-world', money + 0.4, { x: 740, y: 640, w: 300, rot: 4, life: 'bob', until: experts })}`, { enter: 'wipeU' });
  sceneP(p, experts - 0.25, apr - 0.25, `${H(p, 'Experts draft. *An assembly writes.*', experts, { size: 66, y: 110, w: 1050 })}
    ${chip(p, 'Committee of Experts · proposals', experts + 0.3, LX, 330, 'chip light')}
    ${bigCount(p, y260 - 0.1, 260, { x: LX, y: 440, size: 210, color: 'var(--red)', dur: 1.0, fmt: false })}
    ${chip(p, 'seats in the Consultative Assembly', assembly + 0.2, LX, 730, 'chip gold')}`, { enter: 'wipeL' });
  sceneP(p, apr - 0.25, art3 - 0.25, `${dateline(p, 'ACCRA · TUESDAY, 28 APRIL 1992', apr, { y: 110, size: 48 })}
    ${chip(p, 'to pass: 70% “yes”', seventy, LX, 270, 'chip light')}${chip(p, 'and 35% turnout', thirtyfive, LX + 420, 270, 'chip light')}
    <div style="position:absolute;left:${LX}px;top:380px">${tw(p, '92.6%', ninety - 0.3, 190, 'var(--ink)', 10)}</div>
    ${chip(p, '“yes”', ninety + 1.2, LX, 620, 'chip gold')}${chip(p, 'turnout about 45%', forty5, LX + 200, 620, 'chip light')}
    ${p.stamp('PASSED', forty5 + 0.8, { x: LX + 20, y: 760, rot: -6, size: 90 })}`, { enter: 'wipeU' });
  dark(p, art3 - 0.25, s.dur, `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 40% 50%,#2A221A 0%,#120E0B 70%)"></div>
    ${throneRoom(p, { x: 720, y: 60, w: 560, h: 760, on: art3, years: [1992] })}
    ${gazettePage(p, art3 + 0.1, { x: LX - 20, y: 200, w: 780, title: 'THE 1992 CONSTITUTION', size: 27, lines: [
      ['Art. 3 · defending the constitution is every citizen’s right and duty', true, art3 + 0.5],
      ['', false],
      ['Transitional provisions · the PNDC’s past acts protected from the courts', true, transitional + 0.1, 'red']] })}`, { enter: 'wipeL' });
  bed(p, 'dawn', 0.5, s.dur + 0.3, -25, { fadein: 3, fade: 2.0 });
  return p;
}

// ---------------------------------------------------------------------------
// QUESTION SIX — What if he never left?  (the neighbours; Tanzania the counter-example; a pattern, not a prophecy)
export function q6() {
  const [p, c, s] = make('q6'); p.css.push(SP3_CSS); p.label = '';
  const t = sec(p, c);
  const kwame = t('kwame asked the forbidden'), houph = t('houphouët-boigny ruled', 'houphouet-boigny ruled'), y33 = t('thirty-three years'), six = t('six years after he died'), war = t('civil war'), eya = t('eyadéma ruled', 'eyadema ruled'), y38 = t('thirty-eight years'), son = t('installed his son'), dead = t('four to five hundred'),
    bur = t('in burundi'), third = t('third-term bid'), nyerere = t('tanzania’s nyerere', 'tanzanias nyerere', 'nyerere also'), stepped = t('stepped down in 1985'), danger = t('across the record'), exit = t('the exit nobody planned'), pattern = t('a pattern, not a prophecy', 'a pattern not a prophecy', 'that is a pattern');
  const ph = new Phone(p, { pinned: 'What if he never left?', enter: 0.0, clock0: '12:24', prior: C5 });
  ph.typing('Kwame', 0.2, 1.3); ph.msg(M('Kwame', 'be honest. if Nkrumah stayed for life, maybe NO coups at all? 🤔', '12:24 am', { at: 1.3 }));
  ph.build();
  sceneP(p, 0, houph - 0.25, `${time(p, '12:24 AM')}
    ${nameCard(p, kwame - 0.1, { y: 290, role: 'IN THE CHAT · THE COMBATIVE', name: 'Kwame' })}
    ${H(p, 'The *forbidden* question.', kwame + 0.5, { size: 96, y: 560 })}`, { enter: 'cut' });
  sceneP(p, houph - 0.25, bur - 0.25, `<div class="tw" style="position:absolute;left:${LX}px;top:92px;font-size:44px">${p.typed('NEXT DOOR · THE LONG REIGNS', houph - 0.2, { cps: 22, cls: 'tw' })}</div>
    ${coupMap(p, houph - 0.2, { y: 160, w: 1060, h: 560, marks: [['Côte d\'Ivoire', y33, '33 YEARS', '#E7C97F'], ['Togo', y38, '38 YEARS', '#E7C97F']] })}
    ${face(p, 'houphouet', houph, { x: LX, y: 640, w: 200, rot: -3, cap: 'Houphouët-Boigny' })}
    ${chip(p, '→ 1999 coup', six, 360, 700, 'chip red sub-sm')}${chip(p, '→ 2002 civil war', war, 360, 780, 'chip red sub-sm')}
    ${face(p, 'eyadema', eya, { x: 660, y: 640, w: 200, rot: 3, cap: 'Eyadéma' })}
    ${chip(p, '2005 · army installs his son', son, 900, 700, 'chip light sub-sm')}${chip(p, '400–500 dead (UN count)', dead, 900, 780, 'chip red sub-sm')}`, { enter: 'wipeU' });
  sceneP(p, bur - 0.25, danger - 0.25, `${dateline(p, 'BURUNDI · 2015', bur, { y: 110, size: 52 })}
    ${chip(p, 'a third-term bid', third, LX, 280, 'chip light')}${chip(p, 'hundreds dead', third + 1.2, LX, 380, 'chip red')}${chip(p, 'hundreds of thousands in exile', third + 2.4, LX, 480, 'chip red sub-sm')}
    ${face(p, 'nyerere', nyerere - 0.3, { x: 700, y: 420, w: 300, rot: -3, cap: 'Julius Nyerere' })}
    ${chip(p, 'Tanzania · one-party state', nyerere, LX, 640, 'chip light')}${chip(p, 'stepped down · 1985', stepped, LX, 740, 'chip gold')}
    ${p.stamp('THE COUNTRY HELD', stepped + 0.8, { x: LX, y: 850, rot: -4, size: 52 })}`, { enter: 'wipeL' });
  sceneP(p, danger - 0.25, s.dur, `${H(p, 'Usually not the long reign.', danger, { size: 76, y: 150 })}
    <div style="position:absolute;left:${LX}px;top:400px;width:1060px;font-family:'Playfair Display',serif;font-weight:900;font-size:124px;line-height:1.02;color:var(--red)">${p.words(p.id_('w'), 'The exit nobody planned.', exit - 0.3, { stagger: 0.09 })}</div>
    ${p.stamp('A PATTERN, NOT A PROPHECY', pattern + 0.2, { x: LX, y: 800, rot: -3, size: 58 })}`, { enter: 'wipeU' });
  bed(p, 'pulse', 1, s.dur + 0.3, -26, { fadein: 3, fade: 2.0 });
  return p;
}

// ---------------------------------------------------------------------------
// QUESTION SEVEN — Is democracy what Ghana needs?  (the case for; the case against; the PNDC's design survives)
export function q7() {
  const [p, c, s] = make('q7'); p.css.push(SP3_CSS); p.label = '';
  const t = sec(p, c);
  const aba = t('aba saved the hardest'), forc = t('the case for'), y2000 = t('in 2000'), y2008 = t('2008'), y2016 = t('2016'), y2024 = t('and 2024'), conceded = t('conceded the morning after'), outlived = t('outlived all four'), together = t('put together'), times = t('two and a half times'),
    against = t('the case against'), winner = t('a winner-takes-all'), ministers = t('most ministers drawn'), disputed = t('disputed elections'), patronage = t('patronage'), imf = t('imf in 2023', 'return to the imf'), pndc = t('and the pndc’s model', 'and the pndcs model'), district = t('district assemblies'), appointed = t('appointed third'), design = t('are its design');
  const ph = new Phone(p, { pinned: 'Is democracy what Ghana needs?', enter: 0.0, clock0: '12:51', prior: C6 });
  ph.typing('Aba', 0.2, 1.3); ph.msg(M('Aba', 'last one. is democracy even the answer for us, or just the answer the donors liked?', '12:51 am', { at: 1.3 }));
  ph.build();
  sceneP(p, 0, forc - 0.25, `${time(p, '12:51 AM')}
    ${nameCard(p, aba - 0.1, { y: 290, role: 'IN THE CHAT · THE RESTLESS', name: 'Aba' })}
    ${H(p, 'The hardest one *for last.*', aba + 0.5, { size: 96, y: 560 })}`, { enter: 'cut' });
  sceneP(p, forc - 0.25, against - 0.25, `${at_(LX, 80, kick(p, 'THE CASE FOR', forc))}
    ${H(p, 'Power changed hands *four times.*', forc + 0.2, { size: 66, y: 150, w: 1050 })}
    ${['2000', '2008', '2016', '2024'].map((y_, i) => chip(p, y_, [y2000, y2008, y2016, y2024][i], LX + i * 220, 330, 'chip gold')).join('')}
    ${face(p, 'bawumia', conceded - 0.3, { x: LX, y: 430, w: 260, rot: -3, cap: 'Bawumia concedes · 8 Dec 2024' })}
    ${chip(p, 'the morning after the vote', conceded, 460, 480, 'chip light')}
    ${(() => { const id = p.id_('bb'); p.grow(id, outlived - 0.1, { from: 0.6 }); return `<div id="${id}" style="position:absolute;left:460px;top:580px;width:700px"><div class="mono" style="font-size:22px;color:var(--red);font-weight:700;letter-spacing:.14em">THE FOURTH REPUBLIC · 33.9 YEARS</div><div style="height:46px;margin:8px 0;width:${Math.round(700 * 13.6 / 33.9)}px;background:#BDB59E;border:4px solid var(--ink)"></div><div class="mono" style="font-size:20px">all four earlier constitutions together · 13.6</div><div style="height:46px;margin:8px 0;width:700px;background:#1F6B3A;border:4px solid var(--ink)"></div></div>`; })()}
    ${chip(p, 'about two and a half times over', times, 460, 840, 'chip gold sub-sm')}`, { enter: 'wipeU' });
  sceneP(p, against - 0.25, pndc - 0.25, `${at_(LX, 80, kick(p, 'THE CASE AGAINST · ITS OWN CRITICS', against))}
    ${stack(p, [['a winner-takes-all presidency', winner, 'chip red'], ['most ministers drawn from Parliament', ministers, 'chip light'], ['disputed elections settled in court', disputed, 'chip light'], ['patronage', patronage, 'chip light'], ['a return to the IMF · 2023', imf, 'chip gold']], { y: 220, pitch: 104 })}
`, { enter: 'wipeL' });
  sceneP(p, pndc - 0.25, s.dur, `${H(p, 'The PNDC’s model is *not all gone.*', pndc, { size: 66, y: 130, w: 1050 })}
    ${chip(p, 'today’s District Assemblies', district, LX, 400, 'chip light')}
    ${seats(p, { x: LX, y: 500, cols: 12, size: 50, gap: 10, groups: [[24, '#1F6B3A', district + 0.5], [12, '#C9962F', appointed]] })}
    ${chip(p, 'the appointed third', appointed + 0.2, 800, 560, 'chip gold')}
    ${p.stamp('ITS DESIGN', design + 0.1, { x: 800, y: 700, rot: -6, size: 64 })}`, { enter: 'wipeU' });
  bed(p, 'verdict', 1, s.dur + 0.3, -26, { fadein: 3, fade: 2.0 });
  return p;
}

// ---------------------------------------------------------------------------
// THE VERDICT THE RECORD ALLOWS — the throne room: gazettes slide off one by one; the 1992 gazette stays.
export function verdict() {
  const [p, c, s] = make('verdict'); p.mast = false; p.css.push(SP3_CSS);
  const t = sec(p, c);
  const allows = t('here is what the record allows'), fell = t('the paper that put one man'), thrones = t('every throne the soldiers'), good = t('but two good papers'), y1969 = t('1969 and 1979'), guns = t('the people with guns'), votes = t('and the people with votes'), lasted = t('the one that has lasted'),
    temp = t('made the chair temporary'), kept = t('everyone has kept it'), enough = t('whether it is good enough'), open = t('keep it in the open');
  p.scene(0, s.dur, `<div class="room"></div>
    ${throneRoom(p, { x: -200, y: 0, w: 1180, h: 1000, on: 0.2, slide: [[1960, fell + 1.4], [1964, fell + 1.6], [1969, y1969 + 0.3], [1979, y1969 + 1.5]], flicker: [thrones, temp] , pushT0: 0, pushT1: s.dur })}
    ${at_(LX + 560, 80, kick(p, 'THE VERDICT THE RECORD ALLOWS', allows))}
    <div class="hl" style="left:${LX + 560}px;top:150px;width:720px;color:#F3EBD7"><h1 style="font-size:64px;line-height:1.02">${p.words(p.id_('w'), 'The paper that put one man above it *fell.*', fell, { stagger: 0.06 })}</h1></div>
    ${chip(p, 'and so did every throne the soldiers sat on', thrones, LX + 560, 400, 'chip red sub-sm')}
    ${chip(p, '1969 and 1979 — two good papers — fell too', good, LX + 560, 490, 'chip light sub-sm')}
    ${chip(p, 'it lasts only as long as the people with guns…', guns, LX + 560, 580, 'chip gold sub-sm')}
    ${chip(p, '…and the people with votes, choose to keep it', votes, LX + 560, 660, 'chip gold sub-sm')}
    <div class="hl" style="left:${LX + 560}px;top:760px;width:720px;color:#F3EBD7"><h1 style="font-size:54px;line-height:1.02;color:#E9C46A">${p.words(p.id_('w'), 'The chair is *temporary.*', temp - 0.4, { stagger: 0.08 })}</h1></div>
    <div style="position:absolute;left:${LX + 560}px;top:900px">${tw(p, 'Keep it in the open.', open - 0.2, 44, '#F3EBD7', 18)}</div>`, { bg: 'none', enter: 'iris', drift: 0 });
  bed(p, 'verdict', 0.5, s.dur + 0.3, -24, { fadein: 2.5, fade: 3.0 });
  return p;
}
export const BUILDERS = { q1, q2, q3, q4, q5, q6, q7, verdict };
