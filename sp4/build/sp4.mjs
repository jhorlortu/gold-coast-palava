// Gold Coast Palava Special No. 4 — "The Men Who Founded Ghana: Nkrumah and Danquah".
// The team's late-night WhatsApp chat (Monday 16 November 2026, 10:14 PM – 12:58 AM) holds the right third; the left
// two-thirds carry the story with real archive photographs (black and white for history), place signs, maps, drawn
// scenes and a synthesized score with soundscapes. Run with GCP_WORK=/home/user/gcp/sp4/work GCP_EDITION="SPECIAL No. 4".
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { Part, cuer, SP } from '/home/user/gcp/build/lib.mjs';
import { banner, BANNER_CSS } from '/home/user/gcp/build/banner.mjs';
import { combo1 } from '/home/user/gcp/build/combo1.mjs';
import { Phone, PHONE, SYMBOL_SVG, PHONE_CSS } from './phone.mjs';
import { projection, countryPath, PLACE } from '/home/user/gcp/ed3/build/maps.mjs';
import { film82 } from '/home/user/gcp/ed5/build/ed5c.mjs';
import { prisonWall, crowdStrip, soldier, palm, beats } from '/home/user/gcp/ed5/build/ed5d.mjs';

const WORK = '/home/user/gcp/sp4/work';
const plan = JSON.parse(fs.readFileSync(path.join(WORK, 'timeline.json'), 'utf8'));
const P = Object.fromEntries(plan.parts.map((p) => [p.id, p]));
const ORDER = plan.parts.filter((p) => !p.id.includes('~'));
const seg = (id, fromPart, label, toPart = null) => {
  const i = ORDER.findIndex((p) => p.id === fromPart);
  const T0 = P[fromPart].T0, T1 = toPart ? P[toPart].T0 : i + 1 < ORDER.length ? ORDER[i + 1].T0 : plan.total;
  const pieces = plan.parts.filter((p) => p.kind === 'vo' && p.T0 >= T0 - 1e-6 && p.T0 < T1 - 1e-6).map((p) => ({ vo_in: p.vo_in, vo_out: p.vo_out, local0: +(p.T0 - T0).toFixed(3) }));
  return { id, T0, dur: +(T1 - T0).toFixed(3), label, pieces };
};
export const SEGMENTS = {
  cold: seg('cold', 'cold-open', ''), combo1: seg('combo1', 'combo1', ''), welcome: seg('welcome', 'welcome', ''),
  pinq1: seg('pinq1', 'pin-q1', ''), q1: seg('q1', 'q1', ''), pinq2: seg('pinq2', 'pin-q2', ''), q2: seg('q2', 'q2', ''),
  pinq3: seg('pinq3', 'pin-q3', ''), q3: seg('q3', 'q3', ''), pinq4: seg('pinq4', 'pin-q4', ''), q4: seg('q4', 'q4', ''),
  pinq5: seg('pinq5', 'pin-q5', ''), q5: seg('q5', 'q5', ''), askverdict: seg('askverdict', 'askverdict', ''),
  verdict: seg('verdict', 'verdict', ''), signoff: seg('signoff', 'signoff', ''), close: seg('close', 'close', ''), outro: seg('outro', 'outro', ''), credits: seg('credits', 'credits', ''),
};
{ const c0 = SEGMENTS.cold; const d = c0.T0; c0.T0 = 0; c0.dur = +(c0.dur + d).toFixed(3); c0.pieces = c0.pieces.map((q) => ({ ...q, local0: +(q.local0 + d).toFixed(3) })); }

const MEDIA = '/home/user/gcp/sp4/media';
const SFX = MEDIA + '/sfx', ED1SFX = '/home/user/gcp/ed1/media/sfx', ED2SFX = '/home/user/gcp/ed2/media/sfx', ED4SFX = '/home/user/gcp/ed4/media/sfx', PSFX = '/home/user/gcp/project/media/sfx';
const STKDIRS = [MEDIA + '/stickers_cut', '/home/user/gcp/sp2/media/stickers_cut', '/home/user/gcp/ed1/media/stickers_cut', '/home/user/gcp/ed2/media/stickers_cut', '/home/user/gcp/ed3/media/stickers_cut', '/home/user/gcp/project/media/icons/cut'];
const DRAWN = MEDIA + '/drawn', REAL = MEDIA + '/real', ART = MEDIA + '/art';
const BOOK = '/home/user/gcp/sp2/media/real/ahwoi-book.jpg';
const NEST = '/home/user/gcp/project/media/final/nest-light.png';
const make = (key) => { const s = SEGMENTS[key]; return [new Part({ ...s }), cuer(s.pieces), s]; };
const n3 = (v) => +(+v).toFixed(3);
const spr = (k) => ({ duration: SP[k], ease: `sp-${k}` });
export const MISSES = [];
const cs = (c, ...qs) => { for (const q of qs) { try { return c(q); } catch {} } if (process.env.CUE_SOFT) { MISSES.push(qs.join(' | ')); return 1; } throw new Error('no cue: ' + qs.join(' | ')); };
const fx = (p, file, at, db = -16, len) => p.sfx.push({ file: path.isAbsolute(file) ? file : path.join(SFX, file), T: n3(p.T0 + at), db, ...(len ? { len } : {}) });
const efx = (p, file, at, db = -16, len) => fx(p, path.join(ED1SFX, file), at, db, len);

// ---------------------------------------------------------------------------
// Left-zone kit (x 110 … 1230; the phone owns 1330 … 1830)
const LX = 120, LW = 1090;
export const SP3_CSS = `
@font-face { font-family:'Special Elite'; src:url('assets/special-elite.ttf') format('truetype'); }
@font-face { font-family:'Noto Color Emoji'; src:url('assets/noto-emoji.ttf') format('truetype'); }
.tw { font-family:'Special Elite', 'IBM Plex Mono', monospace; }
.ccard { position:absolute; background:#FCF5E8; border:5px solid var(--ink); box-shadow:12px 14px 0 var(--ink); padding:26px 34px; }
.dl { position:absolute; font-family:'Special Elite','IBM Plex Mono',monospace; color:var(--red); border:5px solid var(--red); padding:10px 26px; background:rgba(252,245,232,.94); letter-spacing:.06em; white-space:nowrap; }
.strike { position:relative; display:inline-block; }
.strike i { position:absolute; left:-4%; right:-4%; top:52%; height:9px; background:var(--red); transform-origin:0 50%; border-radius:4px; }
.room { position:absolute; inset:0; background:radial-gradient(ellipse at 70% 55%, #2A221A 0%, #120E0B 55%, #070605 100%); }
.lock { position:absolute; inset:0; background:linear-gradient(160deg,#3A2A1C 0%,#1B1410 60%,#0B0806 100%); z-index:30; }
.manila { position:absolute; }
.manila .mb { position:absolute; inset:0; top:34px; background:#CFA862; border-radius:6px 10px 10px 10px; box-shadow:0 30px 50px -20px rgba(60,40,10,.5); }
.manila .mt { position:absolute; left:0; top:0; width:38%; height:44px; background:#CFA862; border-radius:10px 26px 0 0; }
.manila .mf { position:absolute; inset:0; top:58px; background:linear-gradient(180deg,#E9CD90 0%,#DFBE7B 100%); border:3px solid #9C7A36; border-radius:4px 8px 8px 8px; transform-origin:50% 100%; }
.manila .ml { position:absolute; left:34px; top:26px; font-family:'Special Elite',monospace; font-size:26px; color:#4A3A1C; letter-spacing:.08em; }
.manila .mline { position:absolute; left:34px; right:34px; height:2px; background:rgba(74,58,28,.35); }
.cstamp { position:absolute; font-family:'Special Elite',monospace; color:#A4241B; border:6px double #A4241B; padding:6px 22px; letter-spacing:.14em; white-space:nowrap; background:rgba(252,245,232,.25); mix-blend-mode:multiply; }
.bigstamp { position:absolute; font-family:'Special Elite',monospace; font-weight:700; color:#A4241B; border:12px double #A4241B; padding:10px 46px; letter-spacing:.1em; white-space:nowrap; background:rgba(252,245,232,.35); mix-blend-mode:multiply; text-shadow:0 0 1px #A4241B; }
.doc { position:absolute; background:#FBF6EA; border:2px solid #CFC2A2; box-shadow:0 30px 60px -24px rgba(60,40,10,.45); padding:34px 44px; font-family:'Special Elite',monospace; color:#2A221A; }
.doc h5 { font-size:26px; letter-spacing:.16em; border-bottom:3px double #2A221A; padding-bottom:10px; margin-bottom:16px; }
.doc .row { font-size:27px; line-height:1.55; white-space:nowrap; position:relative; }
.doc .bar { position:absolute; left:0; top:6px; height:28px; background:#141110; transform-origin:0 50%; }
.clip3 { position:absolute; background:#F4EEDD; padding:20px 28px 26px; box-shadow:0 24px 40px -18px rgba(40,25,10,.5); font-family:'Playfair Display',serif; color:#1A1612; }
.clip3 .mh { font-family:'IBM Plex Mono',monospace; font-weight:700; font-size:20px; letter-spacing:.2em; border-bottom:2px solid #1A1612; padding-bottom:6px; margin-bottom:10px; display:flex; justify-content:space-between; }
.clip3 .hd { font-weight:900; font-size:52px; line-height:1.02; }
.namebox { position:absolute; background:#FCF5E8; border:4px solid var(--ink); box-shadow:8px 10px 0 var(--ink); padding:14px 22px; }
.namebox .r { font-family:'IBM Plex Mono',monospace; font-size:18px; letter-spacing:.18em; color:var(--red); font-weight:700; }
.namebox .n { font-family:'Playfair Display',serif; font-weight:900; font-size:40px; line-height:1.05; }
.ppl { position:absolute; display:grid; }
.ppl i { display:block; border-radius:50% 50% 30% 30%; background:var(--ink); }
.ppl i.k { background:var(--red); }
`;
const kick = (p, text, at, color = 'var(--red)') => { p.ev(at); return p.kicker(text, at, color); };
/** headline in the left zone */
const H = (p, text, at, { size = 84, x = LX, y = 130, w = LW, stagger = 0.06, color, kicker, kat, extra = '' } = {}) =>
  `<div class="hl" style="left:${x}px;top:${y}px;width:${w}px;${color ? `color:${color};` : ''}">${kicker ? kick(p, kicker, kat ?? at - 0.15) : ''}<h1 style="font-size:${size}px">${p.words(p.id_('h'), text, at, { stagger })}</h1>${extra}</div>`;
const chip = (p, text, at, x, y, kind = 'chip light') => p.chip(text, at, { kind, x, y });
const stack = (p, items, { x = LX, y = 430, pitch = 96 } = {}) => items.filter(Boolean).map(([t, at, kind = 'chip light'], i) => chip(p, t, at, x, y + i * pitch, kind)).join('');
/** a sticker (cut-out illustration) with a pop sound and a life loop */
const stk = (p, name, at, o = {}) => {
  const dir = STKDIRS.find((d) => fs.existsSync(path.join(d, name + '.png')));
  if (!dir) throw new Error('no sticker ' + name);
  return p.icon(name, at, { dir, sfx: o.sfx ?? path.join(ED1SFX, ['pop-1.wav', 'pop-2.wav', 'pop-3.wav'][p.uid % 3]), db: -16, until: o.until ?? at + 12, ...o });
};
/** a photograph as a print on the page (drawn treatment for archive photos, originals for the client's photos) */
const prt = (p, key, at, o = {}) => {
  const f = [path.join(DRAWN, key + '.jpg'), path.join(REAL, key + '.jpg'), path.join(ART, key + '.jpg'), path.join(ART, key + '.png'), key].find((x) => fs.existsSync(x));
  if (!f) throw new Error('no print ' + key);
  return p.print(f, at, { x: o.x ?? 640, y: o.y ?? 180, w: o.w ?? 520, rot: o.rot ?? 2, caption: o.caption || '' });
};
/** name card: slides in from the left on a red bar */
const nameCard = (p, at, { x = LX, y = 640, role, name, note = '' }) => {
  const id = p.id_('nm');
  p.tl.push(`tl.fromTo("#${id}", {x:${-(x + 1400)}}, {x:0, duration:${SP.heavy}, ease:"sp-heavy"}, ${n3(at)});`); p.ev(at);   // fully off-screen whatever x is
  efx(p, 'whip.wav', at, -19);
  return `<div style="position:absolute;left:0;top:${y}px;overflow:hidden;padding:0 40px 20px 0"><div id="${id}" style="margin-left:${x}px;background:#FCF5E8;padding:18px 32px;border-left:12px solid var(--red);box-shadow:10px 12px 0 rgba(26,22,18,.85)"><div class="mono" style="font-size:21px;letter-spacing:.2em;color:var(--red);font-weight:700">${role}</div><div style="font-family:'Playfair Display',serif;font-weight:900;font-size:54px;line-height:1.05">${name}</div>${note ? `<div class="mono" style="font-size:20px;margin-top:6px;color:var(--muted)">${note}</div>` : ''}</div></div>`;
};
/** a cream card that grows in */
const card = (p, inner, at, { x = LX, y = 300, w = 900, rot = 0, pad = '26px 34px', cls = '' } = {}) => {
  const id = p.id_('cd'); if (at != null) p.grow(id, at, { rot, from: 0.8, dy: 40 });
  return `<div id="${id}" class="ccard ${cls}" style="left:${x}px;top:${y}px;width:${w}px;padding:${pad}">${inner}</div>`;
};
/** a quotation on a card, words rising */
const quote = (p, text, at, { who = '', x = LX, y = 300, w = 1000, size = 64, stagger = 0.07, cardAt } = {}) => card(p,
  `${who ? `<div class="mono" style="font-size:22px;font-weight:700;letter-spacing:.2em;color:var(--red);margin-bottom:10px">${who}</div>` : ''}<div style="font-family:'Playfair Display',serif;font-weight:900;font-size:${size}px;line-height:1.08">${p.words(p.id_('q'), text, at, { stagger })}</div>`, cardAt ?? at - 0.12, { x, y, w });
/** dateline in typewriter type, boxed in red, with the suspense sting */
const dateline = (p, text, at, { x = LX, y = 150, size = 58, sting = true } = {}) => {
  const id = p.id_('dl'); p.grow(id, at - 0.05, { from: 0.7, dy: 20, preset: 'snappy' });
  if (sting) fx(p, path.join(PSFX, 'syn-suspense.wav'), at - 0.1, -14);
  return `<div id="${id}" class="dl" style="left:${x}px;top:${y}px;font-size:${size}px">${p.typed(text, at + 0.1, { cps: 22, cls: 'tw' })}</div>`;
};
/** a number that rolls up */
const counter = (p, at, to, { size = 200, color = 'var(--ink)', suffix = '', prefix = '', dur = 1.3, from = 0, fmt = true } = {}) => {
  const id = p.id_('ct');
  p.tl.push(`tl.fromTo("#${id}", {innerText:${from}}, {innerText:${to}, duration:${dur}, ease:"power2.out", snap:{innerText:1}${fmt ? `, onUpdate:function(){var e=document.getElementById("${id}");var v=parseInt(String(e.textContent).replace(/[^0-9]/g,""))||0;e.textContent=v.toLocaleString("en-GB");}` : ''}}, ${n3(at)});`);
  p.ev(at); p.ev(at + dur); efx(p, 'coins.wav', at + dur - 0.2, -22);
  return `<span style="font-family:'Playfair Display',serif;font-weight:900;font-size:${size}px;line-height:1;color:${color};white-space:nowrap">${prefix}<span id="${id}">${from}</span>${suffix}</span>`;
};
/** a number that springs in on its cue */
const bigCount = (p, at, to, o = {}) => { const g = p.id_('bc'); p.grow(g, at - 0.1, { from: 0.4, dy: 80, preset: 'heavy' });
  return `<div id="${g}" style="position:absolute;left:${o.x ?? LX}px;top:${o.y ?? 300}px">${counter(p, at, to, { fmt: false, ...o })}</div>`; };
/** wrap html so it can be swished up and away when something new takes its place */
const away = (p, html, t, { y = -1300, rot = -8, x = 0 } = {}) => { const id = p.id_('aw');
  p.tl.push(`tl.to("#${id}", {y:${y}, x:${x}, rotation:${rot}, duration:0.55, ease:"power3.in", immediateRender:false}, ${n3(t)});`); p.ev(t); p.sound('whoosh-1.mp3', t, -21);
  return `<div id="${id}" style="position:absolute;inset:0;pointer-events:none">${html}</div>`; };
/** a strike-through bar drawn across a word */
const strikeWord = (p, text, at, { size = 72, color = 'var(--ink)' } = {}) => { const id = p.id_('sk');
  p.tl.push(`tl.fromTo("#${id}", {scaleX:0}, ${JSON.stringify({ scaleX: 1, ...spr('snappy') })}, ${n3(at)});`); p.ev(at); efx(p, 'whip.wav', at, -18);
  return `<span class="strike" style="font-family:'Playfair Display',serif;font-weight:900;font-size:${size}px;color:${color}">${text}<i id="${id}"></i></span>`; };
const at_ = (x, y, html) => `<div style="position:absolute;left:${x}px;top:${y}px">${html}</div>`;
const tw = (p, text, at, size = 60, color = 'var(--ink)', cps = 20) => p.typed(text, at, { cps, cls: 'tw' }).replace('class="tw"', `class="tw" style="font-size:${size}px;color:${color}"`);
/** a speech bubble */
const bubble = (p, text, at, { x, y, w = 360, size = 44 } = {}) => { const id = p.id_('bb'); p.grow(id, at, { from: 0.3, dy: 20, preset: 'playful' }); efx(p, 'pop-3.wav', at, -14);
  return `<div id="${id}" style="position:absolute;left:${x}px;top:${y}px;width:${w}px;background:#FCF5E8;border:5px solid var(--ink);border-radius:36px;padding:20px 28px;font-family:'Playfair Display',serif;font-style:italic;font-weight:700;font-size:${size}px;line-height:1.1;box-shadow:8px 10px 0 var(--ink)">${text}<div style="position:absolute;left:46px;bottom:-34px;width:0;height:0;border-left:22px solid transparent;border-right:22px solid transparent;border-top:34px solid var(--ink)"></div></div>`; };
const sceneP = (p, a, b, html, o = {}) => p.scene(a, b, html, { bg: 'paper', drift: 0.025, ...o });
const time = (p, text, at = 0.3) => at_(LX, 150, tw(p, text, at, 84, 'var(--red)'));

// ---------------------------------------------------------------------------
// Special No. 3 kit: the manila file, the stamps, the redacted list, the plane, the people grid, maps, documents.
/** small flags, drawn */
const ghanaFlag = (w = 300) => `<svg width="${w}" height="${w * 2 / 3}" viewBox="0 0 300 200" style="display:block;box-shadow:0 18px 30px -12px rgba(40,25,10,.45)"><rect width="300" height="67" fill="#CE1126"/><rect y="67" width="300" height="66" fill="#FCD116"/><rect y="133" width="300" height="67" fill="#006B3F"/><path d="M150 72l9.4 29h30.5l-24.7 18 9.4 29L150 130l-24.6 18 9.4-29-24.7-18h30.5z" fill="#000"/></svg>`;
const usFlag = (w = 300) => `<svg width="${w}" height="${w * 2 / 3}" viewBox="0 0 300 200" style="display:block;box-shadow:0 18px 30px -12px rgba(40,25,10,.45)">${Array.from({ length: 13 }, (_, i) => `<rect y="${(i * 200 / 13).toFixed(2)}" width="300" height="${(200 / 13).toFixed(2)}" fill="${i % 2 ? '#FFFFFF' : '#B22234'}"/>`).join('')}<rect width="130" height="${(7 * 200 / 13).toFixed(2)}" fill="#3C3B6E"/>${Array.from({ length: 30 }, (_, i) => `<circle cx="${12 + (i % 6) * 21 + (Math.floor(i / 6) % 2) * 10}" cy="${12 + Math.floor(i / 6) * 19}" r="3.2" fill="#fff"/>`).join('')}</svg>`;
const HEART = (w = 120, col = '#A4241B') => `<svg width="${w}" height="${w}" viewBox="0 0 100 100"><path d="M50 88C18 64 6 46 10 30c4-16 26-22 40-4 14-18 36-12 40 4 4 16-8 34-40 58z" fill="${col}" stroke="#1A1612" stroke-width="5" stroke-linejoin="round"/></svg>`;
/** the manila file: back, tab, front cover with a label and the red CONFIDENTIAL stamp; it can open (front tilts down) */
const manila = (p, at, { x = LX, y = 260, w = 760, h = 520, rot = -2, label = 'GHANA / USA · 1985', stampText = 'CONFIDENTIAL', stampAt, inner = '', openAt, closeAt } = {}) => {
  const id = p.id_('mf');
  p.grow(id, at, { rot, from: 0.6, dy: 140, preset: 'heavy' }); fx(p, path.join(ED2SFX, 'thump.wav'), at + 0.2, -16);
  if (openAt != null) { p.tl.push(`tl.to("#${id}-f", ${JSON.stringify({ y: h * 0.62, rotation: 7, x: 30, ...spr('default'), immediateRender: false })}, ${n3(openAt)});`); p.ev(openAt); fx(p, path.join(PSFX, 'page-turn-2.mp3'), openAt, -14); }
  if (closeAt != null) { p.tl.push(`tl.to("#${id}-f", ${JSON.stringify({ y: 0, x: 0, rotation: 0, ...spr('heavy'), immediateRender: false })}, ${n3(closeAt)});`); p.ev(closeAt); fx(p, path.join(ED2SFX, 'thump.wav'), closeAt + 0.15, -12); }
  const st = stampText ? p.stamp(stampText, stampAt ?? at + 0.5, { x: w * 0.36, y: h * 0.46, rot: -9, size: Math.round(w / 15), sfx: 'stamp-2.mp3' }).replace('class="stamp"', 'class="stamp cstamp"') : '';
  const lines = [0.5, 0.62, 0.74].map((f) => `<div class="mline" style="top:${Math.round(h * f)}px"></div>`).join('');
  return `<div id="${id}" class="manila" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px"><div class="mt"></div><div class="mb">${inner}</div><div id="${id}-f" class="mf"><div class="ml">${label}</div>${lines}${st}</div></div>`;
};
/** ONE FOR EIGHT: the big rubber stamp thumping down (boom + stamp + a small shake of its holder) */
const oneForEight = (p, at, { x = LX, y = 420, size = 120, rot = -7, text = 'ONE FOR EIGHT' } = {}) => {
  const id = p.id_('of');
  p.tl.push(`tl.fromTo("#${id}", {opacity:0}, {opacity:0.95, duration:0.06, ease:"none"}, ${n3(at)});`);
  p.tl.push(`tl.fromTo("#${id}", {scale:3.2, rotation:${rot - 14}}, {scale:1, rotation:${rot}, duration:0.22, ease:"power4.in"}, ${n3(at)});`);
  p.tl.push(`tl.fromTo("#${id}-h", {x:-14, y:8}, ${JSON.stringify({ x: 0, y: 0, ...spr('snappy') })}, ${n3(at + 0.22)});`);
  p.ev(at); p.busy.push([at, at + 1.4]);
  efx(p, 'boom.wav', at + 0.2, -10); fx(p, path.join(PSFX, 'stamp-2.mp3'), at + 0.2, -6); fx(p, 'pin-thud.wav', at + 0.22, -10);
  return `<div id="${id}-h" style="position:absolute;left:${x}px;top:${y}px"><div id="${id}" class="bigstamp" style="position:relative;font-size:${size}px">${text}</div></div>`;
};
/** typewritten list of placeholders; black redaction bars sweep across each line */
const redactList = (p, at, { x = LX, y = 250, w = 760, rows = 9, barAt, title = 'CLAIMED AS CIA ASSETS · REDACTED', reveal = null } = {}) => {
  const id = p.id_('rl'); p.grow(id, at, { rot: 1.5, from: 0.8, dy: 80 });
  const LBL = ['NAME', 'SPOUSE', 'CHILDREN', 'PARENTS', 'HOME ADDRESS', 'SCHOOL', 'NAME', 'SPOUSE', 'CHILDREN', 'PARENTS', 'HOME ADDRESS'];
  const ba = barAt ?? at + 0.6;
  const rowsHtml = Array.from({ length: rows }, (_, i) => {
    const bw = Math.round(w * (0.55 + ((i * 37) % 30) / 100));
    p.tl.push(`tl.fromTo("#${id}-b${i}", {scaleX:0}, {scaleX:1, duration:0.24, ease:"power2.out"}, ${n3(ba + i * 0.12)});`);
    if (reveal != null) p.tl.push(`tl.to("#${id}-b${i}", {scaleX:0, transformOrigin:"100% 50%", duration:0.2, ease:"power2.in", immediateRender:false}, ${n3(reveal + i * 0.06)});`);
    return `<div class="row"><span style="color:#8A7D66">${String(i + 1).padStart(2, '0')}.</span> ${LBL[i % LBL.length]} ..............<div id="${id}-b${i}" class="bar" style="left:${Math.round(w * 0.12)}px;width:${bw}px"></div></div>`;
  }).join('');
  fx(p, path.join(PSFX, 'teletype-1.mp3'), ba, -18, Math.min(3, rows * 0.12 + 0.4));
  p.ev(ba); if (reveal != null) p.ev(reveal);
  return `<div id="${id}" class="doc" style="left:${x}px;top:${y}px;width:${w}px"><h5>${title}</h5>${rowsHtml}</div>`;
};
/** the C-130 Hercules, seen from above (four engines), olive-grey, drawn in code */
const C130 = (w = 420) => `<svg width="${w}" height="${w}" viewBox="0 0 200 200"><g stroke="#1A1612" stroke-width="2.4" stroke-linejoin="round">
  <path d="M100 8c7 0 10 8 10 18v120l18 18v10l-20-6-8 22-8-22-20 6v-10l18-18V26c0-10 3-18 8-18z" fill="#6E7458"/>
  <path d="M8 74l84-8h16l84 8v12l-84-4h-16L8 86z" fill="#7C8264"/>
  ${[28, 56, 144, 172].map((cx) => `<rect x="${cx - 5}" y="58" width="10" height="26" rx="4" fill="#5A604A"/><ellipse cx="${cx}" cy="57" rx="14" ry="2.5" fill="rgba(26,22,18,.45)" stroke="none"/>`).join('')}
  <path d="M62 160l38-6 38 6v8l-38-3-38 3z" fill="#7C8264"/></g>
  <circle cx="100" cy="22" r="3" fill="#B8C7CF" stroke="none"/></svg>`;
const plane = (p, at, { x = 700, y = 300, w = 380, rot = 0, flyAt, toX = 0, toY = -900, sound = true } = {}) => {
  const id = p.id_('pl'); p.grow(id, at, { rot, from: 0.5, dy: 160, preset: 'default' });
  if (sound) fx(p, 'props.wav', at - 0.2, -20, 5.5);
  if (flyAt != null) { p.tl.push(`tl.to("#${id}", {x:${toX}, y:${toY}, scale:0.55, duration:1.4, ease:"power2.in", immediateRender:false}, ${n3(flyAt)});`); p.ev(flyAt); fx(p, path.join(PSFX, 'syn-takeoff.wav'), flyAt - 0.2, -14); }
  return `<div id="${id}" style="position:absolute;left:${x}px;top:${y}px;transform-origin:50% 50%;filter:drop-shadow(0 30px 24px rgba(40,25,10,.35))">${C130(w)}</div>`;
};
/** a grid of little people (n), rows springing in; at `keepAt` all but `keep` dim and the kept ones turn red */
const people = (p, at, { x = LX, y = 300, cols = 25, n = 400, size = 22, gap = 8, keep = [], keepAt, color = 'var(--ink)' } = {}) => {
  const id = p.id_('pp'); const rows = Math.ceil(n / cols);
  for (let r = 0; r < rows; r++) p.tl.push(`tl.fromTo("#${id} i.r${r}", {scale:0}, ${JSON.stringify({ scale: 1, ...spr('snappy') })}, ${n3(at + r * 0.05)});`);
  fx(p, path.join(ED4SFX, 'shells-pour.wav'), at, -18, 1.6);
  if (keepAt != null) {
    p.tl.push(`tl.to("#${id} i:not(.k)", {opacity:0.13, duration:0.35, ease:"power1.out", immediateRender:false}, ${n3(keepAt)});`);
    p.tl.push(`tl.to("#${id} i.k", {backgroundColor:"#A4241B", scale:1.7, duration:${SP.playful}, ease:"sp-playful", immediateRender:false}, ${n3(keepAt + 0.1)});`);
    p.ev(keepAt); efx(p, 'bell.wav', keepAt + 0.1, -18);
  }
  const ks = new Set(keep);
  return `<div id="${id}" class="ppl" style="left:${x}px;top:${y}px;grid-template-columns:repeat(${cols}, ${size}px);gap:${gap}px">${Array.from({ length: n }, (_, i) => `<i class="r${Math.floor(i / cols)}${ks.has(i) ? ' k' : ''}" style="width:${size}px;height:${Math.round(size * 1.25)}px${ks.has(i) ? '' : `;background:${color}`}"></i>`).join('')}</div>`;
};
/** a newspaper clipping */
const clipping = (p, at, { x = LX, y = 300, w = 640, rot = -2, mast, date, head, sub = '' }) => {
  const id = p.id_('cl'); p.grow(id, at, { rot, from: 0.7, dy: 60 }); fx(p, path.join(ED2SFX, 'crinkle.wav'), at, -16);
  return `<div id="${id}" class="clip3" style="left:${x}px;top:${y}px;width:${w}px"><div class="mh"><span>${mast}</span><span>${date}</span></div><div class="hd">${head}</div>${sub ? `<div style="font-style:italic;font-size:26px;margin-top:10px;color:#4A4033">${sub}</div>` : ''}<div style="margin-top:14px;height:70px;background:repeating-linear-gradient(180deg,rgba(26,22,18,.25) 0 3px,transparent 3px 13px)"></div></div>`;
};
/** a typewritten document whose lines type in on their own cues: rows = [[text, at], …] */
const docTyped = (p, at, rows, { x = LX, y = 220, w = 1080, title = 'HEADS OF AGREEMENT — CONFIDENTIAL', size = 30 } = {}) => {
  const id = p.id_('dt'); p.grow(id, at, { rot: -1, from: 0.75, dy: 90 });
  return `<div id="${id}" class="doc" style="left:${x}px;top:${y}px;width:${w}px"><h5>${title}</h5>${rows.map(([t, a]) => `<div class="row" style="font-size:${size}px">${p.typed(t, a, { cps: 34, cls: 'tw' })}</div>`).join('')}</div>`;
};
/** a small name box (for THE TABLE, the eight) */
const nameBox = (p, at, { x, y, w = 500, role, name, rot = 0 }) => { const id = p.id_('nb'); p.grow(id, at, { rot, from: 0.6, dy: 50, preset: 'snappy' }); efx(p, 'paper-slap.wav', at + 0.1, -16);
  return `<div id="${id}" class="namebox" style="left:${x}px;top:${y}px;width:${w}px"><div class="r">${role}</div><div class="n">${name}</div></div>`; };
/** a map card: real country shapes in a lon/lat box; routes draw on; plane icons travel */
const mapCard = (p, at, { box, w = 1060, h = 620, x = LX, y = 220, countries = [], hi = [], places = [], routes = [], rot = -1, res = 50, title = '' }) => {
  const id = p.id_('mp'); p.grow(id, at, { rot, from: 0.8, dy: 80 }); fx(p, path.join(PSFX, 'page-turn-1.mp3'), at, -16);
  const Pj = projection(box, w, h);
  const land = countries.map((c) => `<path d="${countryPath(Pj, c, res)}" fill="${hi.includes(c) ? '#E7C97F' : '#EFE5CC'}" stroke="#8A7D66" stroke-width="1.6"/>`).join('');
  const pl = places.map(([name, ll, dx = 14, dy = -14, at2]) => { const [px, py] = Pj(ll); const pid = p.id_('pc');
    p.tl.push(`tl.fromTo("#${pid}", {scale:0, transformOrigin:"${px}px ${py}px"}, ${JSON.stringify({ scale: 1, ...spr('playful') })}, ${n3(at2 ?? at + 0.4)});`);
    return `<g id="${pid}"><circle cx="${px}" cy="${py}" r="9" fill="#A4241B" stroke="#1A1612" stroke-width="3"/><text x="${px + dx}" y="${py + dy}" font-family="Special Elite" font-size="30" fill="#1A1612" ${dx < 0 ? 'text-anchor="end"' : ''}>${name}</text></g>`; }).join('');
  const rt = routes.map(({ from, to, at: ra, color = '#A4241B', bend = 0.25, dash = false, icon = false, iconAt, label }) => {
    const [x0, y0] = Pj(from), [x1, y1] = Pj(to); const mx = (x0 + x1) / 2 - (y1 - y0) * bend, my = (y0 + y1) / 2 + (x1 - x0) * bend;
    const rid = p.id_('rt'); const d = `M${x0} ${y0}Q${mx} ${my} ${x1} ${y1}`;
    p.tl.push(`tl.fromTo("#${rid}", {strokeDashoffset:1000}, {strokeDashoffset:0, duration:1.1, ease:"power2.inOut"}, ${n3(ra)});`); p.ev(ra);
    fx(p, path.join(PSFX, 'syn-swish.wav'), ra, -18);
    let ic = '';
    if (icon) { const iid = p.id_('ri'); const ang = Math.atan2(y1 - y0, x1 - x0) * 180 / Math.PI + 90; const t0 = iconAt ?? ra + 0.2;
      p.tl.push(`tl.fromTo("#${iid}", {x:${x0}, y:${y0}, opacity:0}, {x:${x0}, y:${y0}, opacity:1, duration:0.1, ease:"none"}, ${n3(t0)});`);
      p.tl.push(`tl.to("#${iid}", {x:${x1}, y:${y1}, duration:2.0, ease:"power1.inOut", immediateRender:false}, ${n3(t0 + 0.1)});`);
      fx(p, path.join(PSFX, 'syn-takeoff.wav'), t0, -16);
      ic = `<g id="${iid}"><g transform="rotate(${ang.toFixed(1)}) translate(-24 -24)">${C130(48).replace('<svg ', '<svg x="0" y="0" ')}</g></g>`; }
    const lb = label ? `<text x="${mx}" y="${my - 10}" font-family="Special Elite" font-size="26" fill="${color}" text-anchor="middle">${label}</text>` : '';
    return `<path id="${rid}" d="${d}" fill="none" stroke="${color}" stroke-width="7" stroke-linecap="round" ${dash ? 'stroke-dasharray="2 16"' : ''} pathLength="1000" style="stroke-dasharray:${dash ? '14 14' : '1000'};stroke-dashoffset:1000"/>${lb}${ic}`;
  }).join('');
  return `<div id="${id}" class="print" style="left:${x}px;top:${y}px;padding:14px"><div style="position:relative;width:${w}px;height:${h}px;background:#CFE0E3;overflow:hidden"><svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="position:absolute;inset:0">${land}${rt}${pl}</svg></div>${title ? `<div class="cap">${title}</div>` : ''}</div>`;
};
/** the reconstruction label (script: label staged scenes "RECONSTRUCTION") */
const recon = (x, y) => `<div class="mono" style="position:absolute;left:${x}px;top:${y}px;font-size:20px;letter-spacing:.28em;font-weight:700;color:#FCF5E8;background:var(--ink);padding:6px 14px">RECONSTRUCTION</div>`;
const done = (p) => p;

// ---------------------------------------------------------------------------
// Remotion data cards
export const RCLIPS = [];
const RDIR = '/home/user/gcp/sp4/build/remotion';
const rclip = (p, comp, start, end, props, { x = LX, y = 200, w = 1000, rot = -1.5, caption = '' } = {}) => {
  const dur = +(end - start + 0.6).toFixed(2);
  const full = { duration: dur, width: 1280, height: 720, fps: 30, ...props };
  const h = crypto.createHash('md5').update(comp + JSON.stringify(full)).digest('hex').slice(0, 10);
  const file = `${RDIR}/${comp}-${h}.mp4`;
  RCLIPS.push({ comp, props: full, file });
  if (!fs.existsSync(file)) return null;
  p.vprint(file, start, end, { x, y, w, rot, caption });
  return file;
};

// ---------------------------------------------------------------------------
// Special No. 4 kit: score beds and soundscapes, archive film, place signs, Ghana maps, seats, bars, calendar pages,
// the moving apostrophe, the X posts, the statue that falls, the torn portrait, the bonfire.
const SC = WORK + '/score', E5 = '/home/user/gcp/ed5/media/sfx';
/** a mood bed from the synthesized score (sp4/work/score), eased in and out */
const bed = (p, name, t0, t1, db = -22, { fadein = 2.0, fade = 2.5, src = 0 } = {}) => p.sfx.push({ file: `${SC}/${name}.wav`, T: n3(p.T0 + t0), db, len: n3(Math.max(0.5, t1 - t0)), fadein, fade });
/** a soundscape or score hit */
const scape = (p, name, at, db = -20, len, o = {}) => p.sfx.push({ file: `${SC}/${name}.wav`, T: n3(p.T0 + at), db, ...(len ? { len: n3(len) } : {}), ...o });
const e5 = (p, file, at, db = -16, len) => fx(p, path.join(E5, file), at, db, len);
/** a hard hit with no fade-in (gunfire): breaks a held silence */
const bang = (p, file, at, db = -2) => p.sfx.push({ file: path.join(E5, file), T: n3(p.T0 + at), db, fadein: 0.001, fade: 1.6 });
const REALD = MEDIA + '/real';
const img = (key) => { const f = [path.join(REALD, key + '.jpg'), path.join(ART, key + '.jpg'), path.join(ART, key + '.png')].find((x) => fs.existsSync(x)); if (!f) throw new Error('no image ' + key); return f; };
/** a photograph as a print with a name line under it */
const face = (p, key, at, { x = LX, y = 160, w = 380, rot = -2, cap = '' } = {}) => p.print(img(key), at, { x, y, w, rot, caption: cap });
/** a photo card: portrait + typed name + a line (for the dead, the detained, the named) */
const pcard = (p, at, { x, y, w = 640, rot = 0, key, name, meta = '', line = '', red = false, pw = 0.36 } = {}) => {
  const id = p.id_('pc');
  if (at != null) { p.grow(id, at, { rot, from: 0.85, preset: 'default', dy: 50 }); e5(p, 'thump.wav', at + 0.2, -16); e5(p, 'shutter.wav', at + 0.05, -18); }
  const ph = key ? `<div style="flex:none;width:${Math.round(w * pw)}px;background:#FCF5E8;padding:8px;box-shadow:0 8px 14px -6px rgba(0,0,0,.5);transform:rotate(-2deg);align-self:flex-start"><img src="${p.asset(img(key))}" style="width:100%;aspect-ratio:4/5;object-fit:cover;object-position:50% 22%;display:block"></div>` : '';
  return `<div id="${id}" style="position:absolute;left:${x}px;top:${y}px;width:${w}px;background:#F4EEDF;border-top:14px solid ${red ? 'var(--red)' : '#C9A361'};box-shadow:0 22px 34px -14px rgba(0,0,0,.6);padding:18px 22px;display:flex;gap:20px">
    ${ph}<div style="flex:1;min-width:0"><div class="tw" style="font-size:${key ? 36 : 44}px;line-height:1.1">${name}</div>${meta ? `<div class="tw" style="font-size:22px;color:#5A4A30;margin-top:6px">${meta}</div>` : ''}${line ? `<div style="font-family:'Playfair Display',serif;font-size:25px;line-height:1.25;margin-top:10px">${line}</div>` : ''}</div></div>`;
};
/** a roadside place-name post (green board) with a pulsing location pin above it */
const rsign = (p, at, name, region, { x = 760, y = 260, w = 440 } = {}) => {
  const id = p.id_('rs'), sg = p.id_('sg');
  p.tl.push(`tl.fromTo("#${id}", {scaleY:0}, {scaleY:1, duration:${SP.default}, ease:"sp-default"}, ${n3(at)});`); p.ev(at);
  p.tl.push(`tl.fromTo("#${id}-b", {rotation:-14, y:-60}, {rotation:-2, y:0, duration:${SP.snappy}, ease:"sp-snappy"}, ${n3(at + 0.18)});`);
  efx(p, 'knock.wav', at + 0.2, -16); e5(p, 'pin.wav', at + 0.5, -14);
  const rings = [0, 1, 2].map((k) => { const rid = `${sg}-r${k}`;
    p.tl.push(`tl.fromTo("#${rid}", {scale:.2, opacity:.9}, {scale:2.6, opacity:0, duration:1.5, ease:"none", repeat:8}, ${n3(at + 0.6 + k * 0.5)});`);
    return `<div id="${rid}" style="position:absolute;left:-40px;top:-40px;width:80px;height:80px;border-radius:50%;border:5px solid #E9C46A;opacity:0"></div>`; }).join('');
  p.tl.push(`tl.fromTo("#${sg}", {scale:0, y:-40}, {scale:1, y:0, duration:${SP.snappy}, ease:"sp-snappy"}, ${n3(at + 0.5)});`);
  const fs_ = Math.round(Math.min(w / 7.2, (w - 50) / (name.length * 0.62)));
  return `<div id="${id}" style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${Math.round(w * 1.1)}px;transform-origin:50% 100%">
    <div style="position:absolute;left:${w / 2 - 12}px;top:120px;width:24px;bottom:0;background:linear-gradient(90deg,#5C5F63,#9EA2A6,#5C5F63)"></div>
    <div id="${id}-b" style="position:absolute;left:0;top:90px;width:${w}px;padding:16px 18px;background:#1F6B3A;border:6px solid #F2F2F2;border-radius:10px;box-shadow:0 18px 30px -10px rgba(0,0,0,.7);text-align:center;transform-origin:50% 0">
      <div style="font-family:'GCP Round',sans-serif;font-weight:700;font-size:${fs_}px;letter-spacing:.04em;color:#FFFFFF;line-height:1.05;white-space:nowrap">${name}</div>
      <div class="mono" style="font-size:19px;color:#DDEBDD;letter-spacing:.26em;margin-top:6px">${region}</div></div>
    <div id="${sg}" style="position:absolute;left:${w / 2}px;top:20px">${rings}<svg width="70" height="90" viewBox="0 0 70 90" style="position:absolute;left:-35px;top:-80px"><path d="M35 88 C 20 60, 4 46, 4 32 A31 31 0 1 1 66 32 C 66 46, 50 60, 35 88 Z" fill="#A4241B" stroke="#FCF5E8" stroke-width="5"/><circle cx="35" cy="32" r="11" fill="#FCF5E8"/></svg></div></div>`;
};
/** an archive photograph filling the frame, on old film, with a slow push (the phone sits over the right third) */
const archive = (p, t0, t1, key, { seed = 4, focus = '35% 50%', s0 = 1.02, s1 = 1.14, x1 = -30, sound = true } = {}) => {
  const id = p.id_('ar');
  p.tl.push(`tl.fromTo("#${id}", {scale:${s0}, x:0}, {scale:${s1}, x:${x1}, duration:${n3(t1 - t0 + 0.6)}, ease:"none"}, ${n3(t0)});`);
  return film82(p, t0, t1, `<img id="${id}" src="${p.asset(img(key))}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:${focus};transform-origin:${focus}">`, { seed, sound });
};
/** a dark full-frame photograph (colour, no film), slow push: for places of today */
const still = (p, t0, t1, key, { focus = '40% 50%', s0 = 1.0, s1 = 1.1, x1 = -40, dim = 0.18 } = {}) => {
  const id = p.id_('st');
  p.tl.push(`tl.fromTo("#${id}", {scale:${s0}, x:0}, {scale:${s1}, x:${x1}, duration:${n3(t1 - t0 + 0.6)}, ease:"none"}, ${n3(t0)});`);
  return `<div style="position:absolute;inset:0;overflow:hidden;background:#111"><img id="${id}" src="${p.asset(img(key))}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:${focus};transform-origin:${focus}"><div style="position:absolute;inset:0;background:linear-gradient(90deg,rgba(10,8,6,${dim + 0.25}) 0%,rgba(10,8,6,${dim}) 55%,rgba(10,8,6,${dim + 0.3}) 100%)"></div></div>`;
};
const ALLC = ['Ghana', 'Togo', "Côte d'Ivoire", 'Burkina Faso', 'Benin', 'Nigeria', 'Niger', 'Mali', 'Guinea', 'Sierra Leone', 'Liberia', 'Senegal', 'Gambia', 'Guinea-Bissau', 'Mauritania', 'Cameroon', 'Chad', 'Algeria', 'Libya', 'Egypt', 'Sudan', 'S. Sudan', 'Ethiopia', 'Somalia', 'Kenya', 'Eq. Guinea', 'Saudi Arabia', 'Yemen', 'Oman', 'Iran', 'Pakistan', 'India', 'Bangladesh', 'Myanmar', 'Thailand', 'Laos', 'China'];
const GH_BOX = [-3.6, 4.4, 1.6, 11.4];
/** Ghana with its neighbours; places pop in, routes draw */
const ghana = (p, at, o = {}) => mapCard(p, at, { box: GH_BOX, w: o.w ?? 640, h: o.h ?? 740, x: o.x ?? LX, y: o.y ?? 160, countries: ['Ghana', 'Togo', "Côte d'Ivoire", 'Burkina Faso'], hi: ['Ghana'], res: 10, rot: o.rot ?? -1.5, places: o.places ?? [], routes: o.routes ?? [], title: o.title ?? '' });
/** seats: n squares, coloured by groups [[count, colour, at, label?]] */
const seats = (p, { x = LX, y = 520, cols = 19, size = 46, gap = 9, groups }) => {
  const id = p.id_('se'); let i = 0, html = '';
  for (const [cnt, col, at] of groups) { for (let k = 0; k < cnt; k++, i++) { const sid = `${id}-${i}`;
    p.tl.push(`tl.fromTo("#${sid}", {scale:0, rotation:-30}, ${JSON.stringify({ scale: 1, rotation: 0, ...spr('snappy') })}, ${n3(at + k * 0.045)});`);
    html += `<i id="${sid}" style="position:absolute;left:${(i % cols) * (size + gap)}px;top:${Math.floor(i / cols) * (size + gap)}px;width:${size}px;height:${size}px;border-radius:10px 10px 4px 4px;background:${col};border:3px solid var(--ink)"></i>`; }
    p.ev(at); e5(p, 'ballot.wav', at, -16); fx(p, path.join(ED4SFX, 'shells-pour.wav'), at, -22, Math.min(2, cnt * 0.05 + 0.3)); }
  return `<div style="position:absolute;left:${x}px;top:${y}px">${html}</div>`;
};
/** horizontal result bars with a portrait at the left of each */
const bars = (p, at, rows, { x = LX, y = 300, w = 760, h = 96, pitch = 190 } = {}) => rows.map(([key, name, pct, col, t], i) => {
  const id = p.id_('br'), tt = t ?? at + i * 0.5;
  p.tl.push(`tl.fromTo("#${id}", {scaleX:0}, {scaleX:1, duration:1.2, ease:"power3.out"}, ${n3(tt + 0.2)});`); p.ev(tt);
  const rw = p.id_('bw'); p.grow(rw, tt, { from: 0.8, dy: 40, preset: 'snappy' });
  return `<div id="${rw}" style="position:absolute;left:${x}px;top:${y + i * pitch}px">${p.print(img(key), tt, { x: 0, y: 0, w: 130, rot: -2 })}
    <div class="tw" style="position:absolute;left:180px;top:0;font-size:32px;white-space:nowrap">${name}</div>
    <div id="${id}" style="position:absolute;left:180px;top:48px;width:${Math.round(w * pct / 100)}px;height:${h}px;background:${col};border:4px solid var(--ink);transform-origin:0 50%"></div>
    <div style="position:absolute;left:${200 + Math.round(w * pct / 100)}px;top:52px">${counter(p, tt + 0.2, pct, { size: 86, suffix: '%', dur: 1.2, fmt: false })}</div></div>`;
}).join('');
/** a calendar page: red band (month), big day, a note; optional red cross */
const cal = (p, at, { x = LX, y = 300, month, day, note = '', rot = -3, crossAt, w = 300 } = {}) => {
  const id = p.id_('ca'); p.grow(id, at, { rot, from: 0.5, dy: 80, preset: 'default' }); fx(p, path.join(PSFX, 'page-turn-3.mp3'), at, -14);
  let cr = '';
  if (crossAt != null) { const c1 = p.id_('cx'), c2 = p.id_('cx');
    p.tl.push(`tl.fromTo("#${c1}", {scaleX:0}, ${JSON.stringify({ scaleX: 1, ...spr('snappy') })}, ${n3(crossAt)});`); p.tl.push(`tl.fromTo("#${c2}", {scaleX:0}, ${JSON.stringify({ scaleX: 1, ...spr('snappy') })}, ${n3(crossAt + 0.15)});`);
    p.ev(crossAt); efx(p, 'whip.wav', crossAt, -14); efx(p, 'whip.wav', crossAt + 0.15, -16);
    cr = `<i id="${c1}" style="position:absolute;left:-10px;top:48%;width:${w + 20}px;height:16px;background:var(--red);border-radius:8px;transform:rotate(40deg);transform-origin:50% 50%"></i><i id="${c2}" style="position:absolute;left:-10px;top:48%;width:${w + 20}px;height:16px;background:var(--red);border-radius:8px;transform:rotate(-40deg);transform-origin:50% 50%"></i>`; }
  return `<div id="${id}" style="position:absolute;left:${x}px;top:${y}px;width:${w}px;background:#FCF5E8;border:4px solid var(--ink);box-shadow:10px 12px 0 var(--ink)">
    <div class="mono" style="background:var(--red);color:#FCF5E8;font-weight:700;font-size:${Math.round(w / 9)}px;letter-spacing:.18em;text-align:center;padding:8px 0">${month}</div>
    <div style="font-family:'Playfair Display',serif;font-weight:900;font-size:${Math.round(w / 2)}px;line-height:1.1;text-align:center">${day}</div>
    ${note ? `<div class="tw" style="font-size:${Math.round(w / 12)}px;text-align:center;padding:0 10px 14px;line-height:1.15">${note}</div>` : ''}${cr}</div>`;
};
/** FOUNDER'S DAY with a red apostrophe that slides between "before the s" and "after the s" on cue */
const apos = (p, at, moves, { x = LX, y = 360, size = 118, pos0 = 'before' } = {}) => {
  const id = p.id_('ap'), cw = size * 0.6, gap = size * 0.3;
  const X = { before: 7 * cw + gap / 2 - size * 0.33, after: 8 * cw + gap * 1.5 - size * 0.33 };
  const L = (s, i0) => s.split('').map((ch) => `<span style="display:inline-block;width:${cw}px;text-align:center">${ch === ' ' ? '&nbsp;' : ch}</span>`).join('');
  p.grow(id, at, { from: 0.7, dy: 40, preset: 'heavy' }); e5(p, 'kachunk.wav', at + 0.1, -14);
  p.tl.push(`tl.fromTo("#${id}-a", {y:-${size * 1.6}, x:${X[pos0]}}, ${JSON.stringify({ y: 0, x: X[pos0], ...spr('playful') })}, ${n3(at + 0.35)});`);
  for (const [t, where] of moves) {
    p.tl.push(`tl.to("#${id}-a", {y:-${Math.round(size * 0.5)}, duration:0.16, ease:"power2.out", immediateRender:false}, ${n3(t)});`);
    p.tl.push(`tl.to("#${id}-a", ${JSON.stringify({ x: X[where], ...spr('snappy'), immediateRender: false })}, ${n3(t + 0.02)});`);
    p.tl.push(`tl.to("#${id}-a", ${JSON.stringify({ y: 0, ...spr('playful'), immediateRender: false })}, ${n3(t + 0.16)});`);
    p.ev(t); e5(p, 'tick.wav', t + 0.2, -10); e5(p, 'snap.wav', t + 0.22, -16);
  }
  return `<div id="${id}" style="position:absolute;left:${x}px;top:${y}px;font-family:'IBM Plex Mono',monospace;font-weight:700;font-size:${size}px;line-height:1;color:var(--ink);white-space:nowrap;background:#FCF5E8;border:5px solid var(--ink);box-shadow:12px 14px 0 var(--ink);padding:26px 34px 22px">
    <span style="position:relative;display:inline-block">${L('FOUNDER')}<span style="display:inline-block;width:${gap}px"></span>${L('S')}<span style="display:inline-block;width:${gap}px"></span>${L(' DAY')}
    <span id="${id}-a" style="position:absolute;left:0;top:-${Math.round(size * 0.08)}px;color:var(--red);font-size:${Math.round(size * 1.05)}px">’</span></span></div>`;
};
/** a post, shown as a newsprint card (text only, no profile photos): who, where, when, what */
const xpost = (p, at, { x = LX, y = 300, w = 760, rot = -1.5, name, handle = '', date, text, note = '' }) => {
  const id = p.id_('xp'); p.grow(id, at, { rot, from: 0.7, dy: 70, preset: 'default' }); fx(p, 'wa-notify.wav', at + 0.05, -16); efx(p, 'pop-2.wav', at, -16);
  return `<div id="${id}" style="position:absolute;left:${x}px;top:${y}px;width:${w}px;background:#FCF5E8;border:4px solid var(--ink);box-shadow:10px 12px 0 var(--ink);padding:22px 28px">
    <div style="display:flex;align-items:center;gap:14px"><div style="width:54px;height:54px;border-radius:12px;background:var(--ink);color:#FCF5E8;font-family:'IBM Plex Mono',monospace;font-weight:700;font-size:34px;display:flex;align-items:center;justify-content:center">X</div>
      <div><div style="font-family:'Playfair Display',serif;font-weight:900;font-size:34px;line-height:1.05">${name}</div><div class="mono" style="font-size:19px;color:var(--muted);letter-spacing:.06em">${handle}${handle ? ' · ' : ''}${date}</div></div></div>
    <div style="font-family:'Playfair Display',serif;font-size:42px;line-height:1.15;margin-top:16px">${text}</div>${note ? `<div class="mono" style="font-size:18px;margin-top:10px;color:var(--muted);letter-spacing:.1em">${note}</div>` : ''}</div>`;
};
/** a statue print that tips over and falls out of frame (with a rumble) */
const topple = (p, key, at, fallAt, { x = LX + 60, y = 140, w = 360, rot = 1 } = {}) => {
  const id = p.id_('tp');
  p.tl.push(`tl.to("#${id}", {rotation:68, x:420, y:520, duration:1.0, ease:"power3.in", immediateRender:false}, ${n3(fallAt)});`); p.ev(fallAt);
  scape(p, 'rumble', fallAt + 0.55, -10); e5(p, 'thump.wav', fallAt + 0.95, -8); efx(p, 'boom.wav', fallAt + 0.95, -14);
  return `<div id="${id}" style="position:absolute;left:0;top:0;transform-origin:${x + w * 0.6}px ${y + w * 1.4}px">${face(p, key, at, { x, y, w, rot })}</div>`;
};
/** a portrait print torn in two: the halves pull apart and drop */
const torn = (p, key, at, tearAt, { x = LX, y = 150, w = 420, rot = -2 } = {}) => {
  const id = p.id_('tn'); p.grow(id, at, { rot, from: 0.85 }); p.sound('whoosh-1.mp3', at, -20);
  const half = (side) => `<div id="${id}-${side}" style="position:absolute;inset:0;clip-path:polygon(${side === 'l' ? '0 0,52% 0,47% 18%,54% 36%,46% 55%,53% 74%,48% 100%,0 100%' : '52% 0,100% 0,100% 100%,48% 100%,53% 74%,46% 55%,54% 36%,47% 18%'})"><div class="print" style="position:relative;left:0;top:0"><img src="${p.asset(img(key))}" style="width:${w}px;display:block"></div></div>`;
  p.tl.push(`tl.to("#${id}-l", {x:-90, y:260, rotation:-14, duration:0.9, ease:"power2.in", immediateRender:false}, ${n3(tearAt + 0.15)});`);
  p.tl.push(`tl.to("#${id}-r", {x:110, y:300, rotation:12, duration:0.95, ease:"power2.in", immediateRender:false}, ${n3(tearAt + 0.15)});`);
  p.ev(tearAt); fx(p, path.join(PSFX, 'syn-tear.wav'), tearAt, -8);
  const r = sizeOf(key, w);
  return `<div id="${id}" style="position:absolute;left:${x}px;top:${y}px;width:${w + 32}px;height:${r + 32}px">${half('l')}${half('r')}</div>`;
};
const sizeOf = (key, w) => { const b = fs.readFileSync(img(key)); let i = 2; while (i < b.length) { if (b[i] !== 0xFF) { i++; continue; } const m = b[i + 1]; if (m >= 0xC0 && m <= 0xC3) return Math.round(w * b.readUInt16BE(i + 5) / b.readUInt16BE(i + 7)); i += 2 + b.readUInt16BE(i + 2); } return w; };
/** a bonfire drawn in code: books stacked, flames flicker (seeded, 12 steps a second), embers rise, glow pulses */
const bonfire = (p, t0, t1, { x = 380, y = 560, w = 520, seed = 7 } = {}) => {
  const id = p.id_('bf'); let a = seed * 9301 + 49297; const R = () => ((a = (a * 233280 + 49297) % 2147483647) % 10000) / 10000;
  const flames = Array.from({ length: 7 }, (_, k) => { const fid = `${id}-f${k}`, fw = w * (0.22 + R() * 0.16), fh = w * (0.5 + R() * 0.45), fx0 = w * 0.08 + k * w * 0.12;
    for (let t = t0; t < t1; t += 1 / 12) p.tl.push(`tl.set("#${fid}", {scaleY:${(0.78 + R() * 0.38).toFixed(2)}, scaleX:${(0.85 + R() * 0.25).toFixed(2)}, skewX:${((R() - 0.5) * 12).toFixed(1)}}, ${n3(t)});`);
    return `<i id="${fid}" style="position:absolute;left:${fx0}px;bottom:${w * 0.16}px;width:${fw}px;height:${fh}px;border-radius:50% 50% 45% 45% / 70% 70% 30% 30%;background:radial-gradient(ellipse at 50% 85%, #FFF3B0 0%, #FFC23D 28%, #F2701E 58%, rgba(196,40,20,.85) 78%, rgba(120,20,10,0) 100%);transform-origin:50% 100%;mix-blend-mode:screen"></i>`; }).join('');
  const books = Array.from({ length: 9 }, (_, k) => `<i style="position:absolute;left:${w * 0.05 + (k % 5) * w * 0.18}px;bottom:${Math.floor(k / 5) * 34}px;width:${w * 0.2}px;height:30px;background:${['#5B2A1A', '#2F3A4A', '#6A4A1E', '#3A2A2A'][k % 4]};border:3px solid #120C08;transform:rotate(${((k * 37) % 17) - 8}deg)"></i>`).join('');
  const embers = Array.from({ length: 14 }, (_, k) => { const eid = `${id}-e${k}`, ex = w * (0.2 + R() * 0.6), d = 1.4 + R() * 1.2, st = t0 + R() * 1.2;
    p.tl.push(`tl.fromTo("#${eid}", {y:0, x:0, opacity:1}, {y:-${Math.round(w * (0.9 + R() * 0.6))}, x:${Math.round((R() - 0.5) * 120)}, opacity:0, duration:${d.toFixed(2)}, ease:"none", repeat:${Math.ceil((t1 - st) / d)}}, ${n3(st)});`);
    return `<i id="${eid}" style="position:absolute;left:${ex}px;bottom:${w * 0.4}px;width:7px;height:7px;border-radius:50%;background:#FFB347;opacity:0"></i>`; }).join('');
  p.tl.push(`tl.fromTo("#${id}-g", {opacity:.55, scale:.95}, {opacity:.9, scale:1.06, duration:.45, ease:"sine.inOut", repeat:${Math.ceil((t1 - t0) / 0.45)}, yoyo:true}, ${n3(t0)});`);
  fx(p, path.join(ED4SFX, 'fire.wav'), t0, -12, t1 - t0 + 0.5); fx(p, path.join(ED4SFX, 'crackle.wav'), t0 + 0.3, -16, t1 - t0);
  return `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${w}px"><div id="${id}-g" style="position:absolute;left:-${w * 0.5}px;top:-${w * 0.3}px;width:${w * 2}px;height:${w * 1.6}px;background:radial-gradient(ellipse at 50% 70%, rgba(255,140,40,.55) 0%, rgba(255,90,20,.18) 40%, rgba(0,0,0,0) 70%)"></div>
    <div style="position:absolute;left:0;right:0;bottom:0;height:${w}px">${flames}${books}${embers}</div></div>`;
};
/** marching men: silhouettes walking left to right across the bottom of a dusk street (boots on cue) */
const marchers = (p, t0, t1, { stopAt = null, n = 11, y = 560, h = 380 } = {}) => {
  const id = p.id_('mc');
  const end = stopAt ?? t1;
  p.tl.push(`tl.fromTo("#${id}", {x:-700}, {x:${Math.round((end - t0) * 60) - 700}, duration:${n3(end - t0)}, ease:"none"}, ${n3(t0)});`);
  const men = Array.from({ length: n }, (_, k) => { const mid = `${id}-m${k}`;
    p.tl.push(`tl.fromTo("#${mid}", {y:0}, {y:-8, duration:0.3, ease:"sine.inOut", repeat:${Math.max(1, Math.ceil((end - t0) / 0.3))}, yoyo:true}, ${n3(t0 + (k % 2) * 0.3)});`);
    return `<div id="${mid}" style="position:absolute;left:${k * 150 + (k % 3) * 20}px;top:${(k % 2) * 30}px">${svgMan(h * (0.85 + (k % 3) * 0.07))}</div>`; }).join('');
  return `<div id="${id}" style="position:absolute;left:0;top:${y}px;width:2000px;height:${h + 60}px">${men}</div>`;
};
const svgMan = (h) => `<svg width="${h * 0.42}" height="${h}" viewBox="0 0 84 200"><g fill="#0E0B08"><circle cx="42" cy="22" r="15"/><path d="M30 14 L54 14 L56 8 L28 8 Z"/><path d="M22 44 Q42 36 62 44 L66 110 L58 110 L56 196 L46 196 L42 128 L38 196 L28 196 L26 110 L18 110 Z"/><path d="M62 48 L74 100 L68 102 L58 60 Z"/><path d="M22 48 L12 98 L18 100 L28 60 Z"/></g></svg>`;
/** a full-frame white flash (gunfire) */
const flash = (p, at) => { const id = p.id_('fl'); p.tl.push(`tl.set("#${id}", {opacity:0.95}, ${n3(at)});`); p.tl.push(`tl.to("#${id}", {opacity:0, duration:0.35, ease:"power2.out"}, ${n3(at + 0.04)});`); p.ev(at);
  return `<div id="${id}" style="position:absolute;inset:0;background:#FFF8E6;opacity:0;z-index:50"></div>`; };
/** a small shake of a wrapper (for impacts) */
const shake = (p, html, at, amp = 14) => { const id = p.id_('sk');
  p.tl.push(`tl.fromTo("#${id}", {x:${amp}, y:${-amp / 2}}, ${JSON.stringify({ x: 0, y: 0, ...spr('snappy') })}, ${n3(at)});`);
  return `<div id="${id}" style="position:absolute;inset:0">${html}</div>`; };
/** a dusk/night sky backdrop */
const sky = (top = '#2B1E1A', mid = '#6B3A25', bot = '#C77A3A') => `<div style="position:absolute;inset:0;background:linear-gradient(180deg,${top} 0%,${mid} 55%,${bot} 100%)"></div>`;
const amo = (t) => `${t} <span style="font-size:15px;color:#8696A0">🎙️ dictated</span>`;

// ---------------------------------------------------------------------------
// COLD OPEN — 10:14 PM, Monday 16 November 2026. Black; the phone lights up; Kwame drops the new note.
export const CHAT0 = [{ kind: 'day', text: 'Today' },
  { who: 'Kwame', img: path.join(ART, 'note200.jpg'), text: 'Nkrumah stays. Big Six gone. 👀', time: '10:14 pm' },
  { who: 'Kwame', text: '“You can remove Big Six from currency, not history” – Afenyo-Markin', time: '10:15 pm' },
  { who: 'Kwame', text: 'So who founded Ghana? ONE man or SIX?? 🤨', time: '10:16 pm' }];
export function cold() {
  const [p, c, s] = make('cold');
  p.mast = false; p.css.push(SP3_CSS);
  const t = (...q) => cs(c, ...q);
  const lit = 0.35, unlock = t('fourteen minutes past') + 0.6, toRight = unlock + 0.55;
  const sixteenth = t('the sixteenth of'), four = t('four days after'), bog = t('bank of ghana announced'), heritage = t('new heritage series'), kwame = t('kwame the combative'),
    dropped = t('dropped a photo'), nk = t('nkrumah was on'), oldp = t('the old portrait'), gone = t('six was gone'), under = t('under it he'), minority = t('the minority leader'),
    afenyo = t('afenyo-markin telling'), remove = t('you can remove'), history = t('not from history'), typed = t('then he typed'), seventy = t('seventy years'),
    sowho = t('so who founded'), oneman = t('one man or'), six = t('or six');
  p.scene(0, s.dur, `<div class="room"></div>`, { bg: 'none', enter: 'cut', drift: 0 });
  const ph = new Phone(p, { pinned: null, start: 0, enter: null, clock0: '10:14', x: 710, y: 25, rot: 0 });
  ph.divider('Today', lit + 0.05);
  ph.msg({ who: 'Kwame', img: path.join(ART, 'note200.jpg'), text: 'Nkrumah stays. Big Six gone. 👀', time: '10:14 pm', at: lit + 0.1 });
  ph.typing('Kwame', under - 0.6, remove);
  ph.msg({ who: 'Kwame', text: '“You can remove Big Six from currency, not history” – Afenyo-Markin', time: '10:15 pm', at: remove });
  ph.typing('Kwame', typed, sowho);
  ph.msg({ who: 'Kwame', text: 'So who founded Ghana? ONE man or SIX?? 🤨', time: '10:16 pm', at: sowho });
  ph.focus(sowho + 0.2, 2.4, { s: 1.08, dx: -60 });
  const pid = ph.build();
  p.tl.push(`tl.fromTo("#${pid}", {x:0}, ${JSON.stringify({ x: PHONE.x - 710, ...spr('heavy') })}, ${n3(toRight)});`); p.ev(toRight);
  p.tl.push(`tl.fromTo("#${pid}", {opacity:0}, {opacity:1, duration:0.1, ease:"none"}, 0.25);`);
  const lk = p.id_('lk');
  p.html.push(`<div id="${lk}" class="clip" data-start="0" data-duration="${n3(unlock + 0.6)}" data-track-index="6" style="position:absolute;left:${710 + 19}px;top:${25 + 19}px;width:${PHONE.w - 38}px;height:${PHONE.h - 38}px;border-radius:60px;overflow:hidden;z-index:760;font-family:'Inter','Noto Color Emoji',sans-serif;color:#fff">
    <div class="lock"></div>
    <div style="position:absolute;left:0;right:0;top:120px;text-align:center;z-index:31;font-size:22px;font-weight:600;opacity:.85">Monday 16 November</div>
    <div style="position:absolute;left:0;right:0;top:146px;text-align:center;z-index:31;font-size:120px;font-weight:700;letter-spacing:-2px">10:14</div>
    <div id="${lk}-n" style="position:absolute;left:16px;right:16px;top:330px;z-index:32;background:rgba(60,52,46,.82);border-radius:26px;padding:16px 18px;display:flex;gap:14px">
      <div style="width:46px;height:46px;border-radius:12px;background:#25D366;flex:none"></div>
      <div style="min-width:0"><div style="font-size:17px;font-weight:700">GCP Team 🗞️ <span style="font-weight:400;opacity:.6;float:right;margin-left:20px">now</span></div><div style="font-size:18px;margin-top:3px;line-height:1.3">Kwame: 📷 Photo</div></div></div>
  </div>`);
  p.tl.push(`tl.fromTo("#${lk}-n", {y:-260, scale:0.9}, ${JSON.stringify({ y: 0, scale: 1, ...spr('snappy') })}, ${n3(lit + 0.35)});`);
  p.tl.push(`tl.fromTo("#${lk}", {opacity:0}, {opacity:1, duration:0.1, ease:"none"}, ${n3(lit)});`);
  p.tl.push(`tl.to("#${lk}", {yPercent:-102, duration:0.5, ease:"power3.in", immediateRender:false}, ${n3(unlock)});`);
  p.ev(lit); p.ev(unlock);
  fx(p, 'vibrate.wav', lit + 0.3, -12); fx(p, 'wa-notify.wav', lit + 0.38, -12); fx(p, 'unlock.wav', unlock, -14);
  const cream = (h, sz = 66) => h.replace('class="tw"', `class="tw" style="font-size:${sz}px;color:#F3EBD7"`);
  // the night, the date
  p.scene(toRight + 0.4, four - 0.25, `
    <div style="position:absolute;left:${LX}px;top:170px">${cream(p.typed('10:14 PM · MONDAY', toRight + 0.5, { cps: 18, cls: 'tw' }))}</div>
    ${cal(p, sixteenth, { x: LX + 40, y: 320, month: 'NOVEMBER', day: '16', note: '2026', rot: -4, w: 300 })}
    ${stk(p, 'phone', sixteenth + 0.6, { x: 560, y: 360, w: 330, rot: 6, life: 'jiggle', until: four + 1 })}`, { bg: 'none', enter: 'cut', drift: 0 });
  // four days after: the Bank of Ghana's new notes
  p.scene(four - 0.25, kwame - 0.25, `
    ${chip(p, 'BANK OF GHANA · 12 NOVEMBER 2026', bog, LX, 160, 'chip light')}
    ${prt(p, 'note200', heritage, { x: LX, y: 280, w: 1000, rot: -2, caption: 'the new <b>Heritage Series</b> notes' })}`, { bg: 'none', enter: 'wipeU', drift: 0 });
  // Kwame drops a photo: Nkrumah on the new money
  p.scene(kwame - 0.25, oldp - 0.25, `
    ${nameCard(p, kwame, { y: 140, role: 'IN THE TEAM CHAT · GCP TEAM 🗞️', name: 'Kwame, The Combative' })}
    ${face(p, 'nkrumah-archive', nk - 0.2, { x: LX + 40, y: 380, w: 360, rot: -3, cap: 'Kwame Nkrumah' })}
    ${chip(p, 'on the new money', nk + 0.4, 520, 470, 'chip gold')}
    ${stk(p, 'currency', nk + 0.7, { x: 560, y: 600, w: 300, rot: 5, life: 'float', until: oldp })}`, { bg: 'none', enter: 'wipeL', drift: 0 });
  // the old note with the Big Six — gone
  p.scene(oldp - 0.25, under - 0.25, `
    ${prt(p, 'cedi10', oldp, { x: LX + 20, y: 150, w: 760, rot: 2, caption: 'the old ₵10 note: the Big Six' })}
    ${p.stamp('GONE', gone + 0.1, { x: LX + 300, y: 420, rot: -12, size: 130, sfx: 'stamp-2.mp3' })}`, { bg: 'none', enter: 'wipeU', drift: 0 });
  // the headline: Afenyo-Markin
  p.scene(under - 0.25, typed - 0.25, `
    ${face(p, 'afenyo', minority, { x: LX, y: 140, w: 330, rot: -3, cap: 'Alexander Afenyo-Markin · Minority Leader' })}
    ${clipping(p, remove - 0.3, { x: 470, y: 200, w: 720, rot: 2, mast: 'THE MINORITY LEADER', date: 'NOVEMBER 2026', head: '“You can remove the Big Six from the currency…”', sub: '“…but not from history.”' })}`, { bg: 'none', enter: 'wipeL', drift: 0 });
  // the question that has divided the country for seventy years
  p.scene(typed - 0.25, sowho - 0.25, `
    ${H(p, 'The question that has divided this country for…', typed + 0.1, { size: 70, y: 150, color: '#F3EBD7' })}
    ${bigCount(p, seventy, 70, { x: LX, y: 420, size: 230, color: '#E9C46A', suffix: ' years' })}`, { bg: 'none', enter: 'push', drift: 0 });
  // one man or six?
  p.scene(sowho - 0.25, s.dur, `
    ${H(p, 'So who founded Ghana?', sowho, { size: 104, y: 120, color: '#F3EBD7' })}
    ${face(p, 'nkrumah-portrait', oneman, { x: LX + 20, y: 380, w: 300, rot: -3, cap: '<b>one man</b>' })}
    <div class="tw" style="position:absolute;left:${LX + 380}px;top:560px;font-size:80px;color:#E9C46A">or</div>
    ${prt(p, 'bigsix-plaques', six, { x: LX + 520, y: 400, w: 540, rot: 3, caption: '<b>six?</b>' })}`, { bg: 'none', enter: 'wipeU', drift: 0 });
  // sound: night, the clock, a low suspense bed that builds into the question
  fx(p, 'crickets.wav', 0.2, -26, Math.min(24, s.dur));
  fx(p, 'clock.wav', toRight, -26, Math.min(20, typed - toRight));
  bed(p, 'cold', typed - 2.0, s.dur + 0.4, -22, { fadein: 2.5, fade: 0.8 });
  scape(p, 'heart', sowho - 0.5, -20, 6);
  fx(p, path.join(PSFX, 'syn-suspense.wav'), sowho - 0.3, -14);
  efx(p, 'boom.wav', six + 0.2, -12);
  return p;
}

// ---------------------------------------------------------------------------
export function combo() { const p = combo1(SEGMENTS.combo1); return p; }

// ---------------------------------------------------------------------------
// The newsprint frame of the cards (title, pinned questions, closing).
const PLACES = 'SALTPOND · CHRISTIANSBORG CROSSROADS · JAMES FORT · NSAWAM · KUMASI · CAPE COAST · LINCOLN, PA · OLD PARLIAMENT HOUSE · ACCRA';
const frameCard = (p, at, { stampText = 'A GOLD COAST PALAVA SPECIAL', band = true } = {}) => {
  const hd = p.id_('fh'), rl = p.id_('fr'), bd = p.id_('fb'), sym = p.id_('fs');
  p.tl.push(`tl.fromTo("#${hd}", {yPercent:-160}, ${JSON.stringify({ yPercent: 0, ...spr('default') })}, ${n3(at)});`);
  p.tl.push(`tl.fromTo("#${sym}", {scale:0.3, rotation:-25}, ${JSON.stringify({ scale: 1, rotation: 0, ...spr('heavy') })}, ${n3(at + 0.05)});`);
  p.tl.push(`tl.fromTo("#${rl}", {scaleX:0}, ${JSON.stringify({ scaleX: 1, ...spr('default') })}, ${n3(at + 0.15)});`);
  if (band) p.tl.push(`tl.fromTo("#${bd}", {yPercent:110}, ${JSON.stringify({ yPercent: 0, ...spr('default') })}, ${n3(at + 0.1)});`);
  if (band) p.tl.push(`tl.fromTo("#${bd}-t", {x:0}, {x:-260, duration:${n3(p.dur + 2)}, ease:"none"}, ${n3(at)});`);
  p.ev(at);
  return `<div class="mk" style="position:absolute;left:110px;top:70px;overflow:hidden;padding:20px 0"><div id="${hd}" style="display:flex;align-items:center;gap:28px"><div id="${sym}" style="width:96px;height:96px">${SYMBOL_SVG}</div><div style="font-family:'Playfair Display',serif;font-weight:900;font-size:66px;letter-spacing:-.01em">Gold Coast Palava</div></div></div>
    ${p.stamp(stampText, at + 0.45, { x: stampText.length > 14 ? 1268 : 1530, y: 92, rot: -3, size: stampText.length > 14 ? 30 : 34, sfx: 'stamp-2.mp3' }).replace('class="stamp"', 'class="stamp tw"')}
    <div id="${rl}" style="position:absolute;left:110px;top:200px;width:1700px;height:7px;border-top:2px solid var(--ink);border-bottom:2px solid var(--ink);transform-origin:0 50%"></div>
    ${band ? `<div style="position:absolute;left:0;right:0;bottom:22px;height:104px;overflow:hidden"><div id="${bd}" style="position:absolute;inset:0;background:var(--ink);overflow:hidden"><div id="${bd}-t" class="tw" style="position:absolute;left:110px;top:30px;white-space:nowrap;font-size:34px;color:#F3EBD7;letter-spacing:.02em">${PLACES} · ${PLACES}</div></div></div><div class="kente" style="bottom:0;top:auto;height:22px;background-size:auto 22px"></div>` : ''}`;
};

// WELCOME — "My squad, how you dey?" The live title card, the two men, the chat, no side.
export function welcome() {
  const [p, c, s] = make('welcome');
  p.mast = false; p.css.push(SP3_CSS, PHONE_CSS);
  const t = (...q) => cs(c, ...q);
  const kofi = t('i am kofi'), title = t('and this is a gold coast'), nofront = t('no front page'), nosec = t('no sections'), two = t('just two men'), nk = t('kwame nkrumah and'),
    dq = t('joseph boakye danquah'), facts = t('the facts as'), archives = t('archives keep them'), chat = t('a group chat'), refused = t('refused to sleep'),
    noside = t('i am not picking'), order = t('putting the facts in order'), judge = t('so that you can judge');
  const myp = p.id_('mp');
  p.tl.push(`tl.to("#${myp}", {y:-1150, duration:0.55, ease:"power3.in", immediateRender:false}, ${n3(title - 0.6)});`); p.ev(title - 0.6); p.sound('whoosh-2.mp3', title - 0.6, -20);
  // A — the title card, live
  p.scene(0, two - 0.2, `${frameCard(p, 0.05, { stampText: 'SPECIAL No. 4' })}
    <div id="${myp}" class="hl" style="left:110px;top:330px;width:1700px"><h1 style="font-size:150px">${p.words(p.id_('w'), 'My squad, how you dey?', 0.15, { stagger: 0.08 })}</h1>
      <div class="sub" style="font-size:58px">${p.words(p.id_('w'), 'I am *Kofi*, the Editor.', kofi, { stagger: 0.08 })}</div></div>
    <div style="position:absolute;left:110px;top:270px">${p.typed('THIS IS A GOLD COAST PALAVA SPECIAL', title - 0.2, { cps: 26, cls: 'tw' }).replace('class="tw"', 'class="tw" style="font-size:42px"')}</div>
    <div class="hl" style="left:110px;top:340px;width:1150px"><h1 style="font-size:132px;line-height:.98">${p.words(p.id_('w'), 'The Men Who Founded Ghana', title + 0.35, { stagger: 0.1 })}</h1>
      <div class="sub" style="font-size:50px;margin-top:18px">${p.words(p.id_('w'), 'Nkrumah and Danquah', title + 1.0, { stagger: 0.08 })}</div></div>
    ${face(p, 'nkrumah-portrait', title + 0.8, { x: 1290, y: 300, w: 250, rot: -4 })}
    ${face(p, 'danquah-portrait', title + 1.1, { x: 1560, y: 330, w: 250, rot: 4 })}
    ${(() => { const a = p.id_('nf'), b = p.id_('nf'); p.grow(a, nofront, { from: 0.6, dy: 30, preset: 'snappy' }); p.grow(b, nosec, { from: 0.6, dy: 30, preset: 'snappy' });
      return `<div id="${a}" style="position:absolute;left:110px;top:760px">${strikeWord(p, 'front page', nofront + 0.35, { size: 64 })}</div><div id="${b}" style="position:absolute;left:520px;top:760px">${strikeWord(p, 'sections', nosec + 0.35, { size: 64 })}</div>`; })()}`,
  { bg: 'paper', enter: 'cut', drift: 0.02 });
  // B — just two men
  p.scene(two - 0.2, facts - 0.2, `${H(p, 'Just *two men.*', two, { size: 96, y: 130 })}
    ${face(p, 'nkrumah-archive', nk, { x: LX, y: 320, w: 420, rot: -3, cap: '<b>Kwame Nkrumah</b>' })}
    ${face(p, 'danquah-portrait', dq, { x: 640, y: 320, w: 420, rot: 3, cap: '<b>Joseph Boakye Danquah</b>' })}`, { enter: 'wipeU' });
  // C — the facts as the archives keep them
  const gi = p.id_('gi');
  p.scene(facts - 0.2, chat - 0.2, `${H(p, 'The facts, as the archives keep them.', facts, { size: 76, y: 130 })}
    ${prt(p, 'arps', archives - 0.2, { x: LX, y: 360, w: 560, rot: -3, caption: 'The National Archives, UK' })}
    ${prt(p, 'looting', archives + 0.3, { x: 700, y: 420, w: 480, rot: 4 })}
    ${manila(p, archives + 0.6, { x: 360, y: 640, w: 520, h: 300, label: 'GOLD COAST · 1947–1966', stampText: 'ARCHIVES', stampAt: archives + 1.0 })}`, { enter: 'wipeL' });
  // the group: five members (phone info screen)
  p.html.push(`<div id="${gi}" class="clip" data-start="${n3(chat - 0.3)}" data-duration="${n3(noside - chat + 1.0)}" data-track-index="7" style="position:absolute;left:${PHONE.x}px;top:${PHONE.y}px;width:${PHONE.w}px;height:${PHONE.h}px;z-index:700">
    <div id="${gi}-f" class="ph" style="left:0;top:0"><div class="ph-body"></div><div class="ph-bez"></div><div class="ph-scr" style="background:#0B141A">
      <div class="ph-island"></div><div class="ph-status"><div class="clk"><span style="opacity:1">10:17</span></div></div>
      <div style="position:absolute;left:0;right:0;top:80px;text-align:center"><div style="width:140px;height:140px;border-radius:50%;background:#F3EBD7;padding:20px;margin:0 auto">${SYMBOL_SVG}</div>
        <div style="font-size:34px;font-weight:600;margin-top:16px">GCP Team 🗞️</div><div style="font-size:19px;color:#8696A0;margin-top:6px">Group · 5 participants</div></div>
      <div style="position:absolute;left:18px;right:18px;top:380px;background:#111B21;border-radius:18px;padding:6px 0">
        ${[['Kofi', 'You · Editor', '#53BDEB'], ['Aba', 'The Restless', '#FFC86B'], ['Amo', 'The Discerning', '#C39BFF'], ['Baaba', 'The Ascendant', '#4FD1A5'], ['Kwame', 'The Combative', '#FF7C98']].map(([nm, tt, col], i) => { const id = `${gi}-m${i}`; p.tl.push(`tl.fromTo("#${id}", {x:120, opacity:0}, ${JSON.stringify({ x: 0, opacity: 1, ...spr('snappy') })}, ${n3(chat + 0.4 + i * 0.3)});`); fx(p, i % 2 ? 'wa-in2.wav' : 'wa-in.wav', chat + 0.4 + i * 0.3, -18);
          return `<div id="${id}" style="display:flex;align-items:center;gap:16px;padding:12px 18px"><div style="width:56px;height:56px;border-radius:50%;background:${col};display:flex;align-items:center;justify-content:center;font-size:26px;font-weight:700;color:#0B141A">${nm[0]}</div><div><div style="font-size:23px;font-weight:600">${nm}</div><div style="font-size:17px;color:#8696A0">${tt}</div></div></div>`; }).join('')}
      </div><div class="ph-glass"></div><div class="ph-home"></div></div></div></div>`);
  p.tl.push(`tl.fromTo("#${gi}-f", {y:1250, rotation:6}, ${JSON.stringify({ y: 0, rotation: -1.2, ...spr('heavy') })}, ${n3(chat - 0.3)});`);
  p.tl.push(`tl.to("#${gi}-f", {y:1300, rotation:-9, duration:0.55, ease:"power3.in", immediateRender:false}, ${n3(noside + 0.2)});`);
  p.sound('whoosh-1.mp3', chat - 0.35, -16); p.sound('whoosh-2.mp3', noside + 0.2, -18); p.ev(chat - 0.3);
  p.phoneWin = [[n3(p.T0 + chat - 0.3), n3(p.T0 + noside + 0.8)]];
  p.scene(chat - 0.2, noside - 0.15, `${H(p, 'And a group chat…', chat, { size: 92 })}
    ${(() => { const id = p.id_('ck'); p.grow(id, refused, { from: 0.4, preset: 'heavy' }); return `<div id="${id}" style="position:absolute;left:${LX}px;top:320px">${tw(p, '…that refused to sleep.', refused + 0.1, 84, 'var(--red)', 18)}</div>`; })()}
    ${stk(p, 'groupchat', chat + 0.4, { x: 640, y: 480, w: 420, rot: 4, life: 'bob' })}`, { enter: 'wipeL' });
  // D — no side: the facts in order; you judge
  p.scene(noside - 0.15, s.dur, `${H(p, 'I am not picking a side tonight.', noside, { size: 80, kicker: 'BEFORE WE START' })}
    ${stack(p, [['1897', order, 'chip light'], ['1947', order + 0.25, 'chip light'], ['1957', order + 0.5, 'chip gold'], ['1966', order + 0.75, 'chip red']], { y: 360, pitch: 92 })}
    ${stk(p, 'scales-balance', order + 0.6, { x: 480, y: 330, w: 420, rot: 2, life: 'sway', until: s.dur + 1 })}
    <div style="position:absolute;left:${LX}px;top:760px;font-family:'Playfair Display',serif;font-weight:900;font-size:120px;color:var(--red)">${p.words(p.id_('w'), 'You judge.', judge, { stagger: 0.1 })}</div>`, { enter: 'wipeU' });
  efx(p, 'bell.wav', judge + 0.4, -20);
  return p;
}

// ---------------------------------------------------------------------------
// PINNED CARDS — each question lands as a big pinned message: frame assembles, kicker types, question rises, pin drops.
const PINS = {
  pinq1: { k: 'QUESTION ONE · PINNED 10:21 PM', q: 'What was here before them?', size: 160 },
  pinq2: { k: 'QUESTION TWO · PINNED 10:33 PM', q: 'Who brought Nkrumah home?', size: 160 },
  pinq3: { k: 'QUESTION THREE · PINNED 10:55 PM', q: 'Now, or in the shortest possible time?', size: 130 },
  pinq4: { k: 'QUESTION FOUR · PINNED 11:31 PM', q: 'How did one die in the other’s prison?', size: 130 },
  pinq5: { k: 'QUESTION FIVE · PINNED 12:14 AM', q: 'So who founded Ghana?', size: 170 },
};
const pinned = (key) => () => {
  const s = SEGMENTS[key]; const p = new Part({ ...s }); p.mast = false; p.css.push(SP3_CSS);
  const { k, q, size } = PINS[key];
  const pin = p.id_('pn');
  p.tl.push(`tl.fromTo("#${pin}", {y:-500, rotation:-40}, ${JSON.stringify({ y: 0, rotation: -14, ...spr('playful') })}, 1.35);`); p.ev(1.35);
  fx(p, 'wa-pin.wav', 1.62, -10); fx(p, 'pin-thud.wav', 1.6, -12);
  p.scene(0, s.dur, `${frameCard(p, 0.05)}
    <div style="position:absolute;left:110px;top:296px">${p.typed(k, 0.35, { cps: 30, cls: 'tw' }).replace('class="tw"', 'class="tw" style="font-size:40px"')}</div>
    <div class="hl" style="left:110px;top:375px;width:1580px"><h1 style="font-size:${size}px;line-height:1.0">${p.words(p.id_('w'), q, 0.6, { stagger: 0.08 })}</h1></div>
    <svg id="${pin}" style="position:absolute;left:1700px;top:250px" width="110" height="110" viewBox="0 0 24 24"><path d="M16 3l5 5-3 1-4 4 1 5-2 2-4-4-5 5-1-1 5-5-4-4 2-2 5 1 4-4z" fill="#A4241B" stroke="#1A1612" stroke-width=".8"/></svg>`,
  { bg: 'paper', enter: 'wipeU', drift: 0.03 });
  fx(p, path.join(PSFX, 'heavy-swoosh.mp3'), -0.15, -6);
  fx(p, path.join(PSFX, 'heavy-swoosh.mp3'), s.dur - 0.7, -8);
  return p;
};

// ---------------------------------------------------------------------------
// VERDICT? — 12:52 AM. Kwame types; the phone comes up close; his message lands.
export function askverdict() {
  const s = SEGMENTS.askverdict; const p = new Part({ ...s }); p.mast = false; p.css.push(SP3_CSS);
  p.scene(0, s.dur, `<div class="room"></div>`, { bg: 'none', enter: 'iris', drift: 0 });
  const ph = new Phone(p, { pinned: 'So who founded Ghana?', enter: 0.0, clock0: '12:52', x: 710, y: 25, rot: 0,
    prior: [{ who: 'Kwame', text: 'so even Nigerians are in our palava now 😂', time: '12:31 am' }] });
  ph.typing('Kwame', 0.4, 1.5);
  ph.msg({ who: 'Kwame', text: 'Ok Editor. No dodging. Verdict?', time: '12:52 am', at: 1.5 });
  ph.focus(1.6, 1.2, { s: 1.12, dx: 0, dy: 20 });
  ph.build();
  fx(p, 'clock.wav', 0.1, -22, s.dur);
  p.phoneWin = [];
  return p;
}

// SIGN-OFF — 12:57–12:58 AM: Baaba, Kofi says goodnight, four 🙏🏾.
export function signoff() {
  const s = SEGMENTS.signoff; const p = new Part({ ...s }); p.mast = false; p.css.push(SP3_CSS);
  p.scene(0, s.dur, `<div class="room"></div>`, { bg: 'none', enter: 'iris', drift: 0 });
  const ph = new Phone(p, { pinned: 'So who founded Ghana?', enter: 0.0, exit: s.dur - 0.7, clock0: '12:57', x: 710, y: 25, rot: 0,
    prior: [{ who: 'Kwame', text: 'Ok Editor. No dodging. Verdict?', time: '12:52 am' }] });
  ph.msg({ who: 'Baaba', text: 'Founder. Founders. The facts don’t care 😌', time: '12:57 am', at: 0.5 });
  ph.msg({ who: 'Kofi', text: 'Read both. Judge for yourselves. Goodnight, squad.', time: '12:58 am', at: 1.7 });
  ['Aba', 'Baaba', 'Kwame', 'Amo'].forEach((w, i) => ph.msg({ who: w, text: '🙏🏾', time: '12:58 am', at: 3.0 + i * 0.32 }));
  ph.build();
  p.phoneWin = [];
  return p;
}

// ---------------------------------------------------------------------------
// CLOSE — Kofi's closing line over the closing card, the Nest named; then COMBO2, then black.
export function close() {
  const [p, c, s] = make('close'); p.mast = false; p.css.push(SP3_CSS);
  const nest = cs(c, 'back at the nest'), cheers = cs(c, 'cheers');
  p.scene(0, s.dur, `${frameCard(p, 0.0, { stampText: 'SPECIAL No. 4' })}
    <div style="position:absolute;left:110px;top:296px">${p.typed('THIS HAS BEEN', 0.1, { cps: 22, cls: 'tw' }).replace('class="tw"', 'class="tw" style="font-size:40px"')}</div>
    <div class="hl" style="left:110px;top:370px;width:1150px"><h1 style="font-size:150px;line-height:1.0">${p.words(p.id_('w'), 'A Gold Coast Palava Special', 0.4, { stagger: 0.09 })}</h1></div>
    <div class="hl" style="left:110px;top:720px;width:1150px"><div class="sub" style="font-size:52px;margin-top:0;color:var(--ink)">${p.words(p.id_('w'), 'We will meet you back at the Nest. *Cheers.*', nest - 1.2, { stagger: 0.08 })}</div></div>
    ${p.print(NEST, nest - 0.2, { x: 1270, y: 330, w: 540, rot: 3, caption: 'The Nest · 266 Sandpiper Loop' })}`, { bg: 'paper', enter: 'wipeU', drift: 0.025 });
  fx(p, path.join(PSFX, 'heavy-swoosh.mp3'), -0.15, -8);
  efx(p, 'bell.wav', cheers, -20);
  return p;
}
export function outro() {
  const s = SEGMENTS.outro; const p = new Part({ ...s }); p.mast = false; p.css.push(BANNER_CSS);
  const bn = banner(p, 'ob', { t0: 0.2, speed: 1.15, until: s.dur - 3.0 });
  const sub = p.chip('SUBSCRIBE — so the next one finds you', 3.2, { kind: 'chip red sub-sm' });
  const fold = s.dur - 3.0;
  p.tl.push(`tl.to("#ob-sym", ${JSON.stringify({ x: 494, y: -95, scale: 3.0, duration: SP.heavy, ease: 'sp-heavy', immediateRender: false })}, ${fold});`);
  p.tl.push(`tl.to("#ob > :not(#ob-sym)", {opacity:0, scale:0.6, duration:0.5, ease:"power2.in", immediateRender:false}, ${fold});`);
  p.ev(fold); p.ev(7); p.ev(10);
  p.sound('whoosh-2.mp3', fold, -12);
  p.scene(0, s.dur, `${bn}<div style="position:absolute;left:0;right:0;top:690px;text-align:center">${sub}</div>`, { drift: 0.03, bg: 'plain', enter: 'iris' });
  return p;
}

// COMBO3 — THE COLOPHON, one block at a time, in silence, then black.
const COLOPHON = [
  ['THE COLOPHON', ['SPECIAL No. 4', 'THE MEN WHO FOUNDED GHANA: NKRUMAH AND DANQUAH']],
  ['CORRECTIONS &amp; CLARIFICATIONS', ['NONE THIS SPECIAL.']],
  ['SOURCES &amp; FURTHER READING', ['J. B. DANQUAH. “NEW GHANA”. 1934.', 'MINISTRY OF INFORMATION. THE REBIRTH OF GHANA: THE END OF TYRANNY. 1966.', 'PREVENTIVE DETENTION ACT, 1958 · PUBLIC HOLIDAYS ACTS, 2019 AND 2025.', 'YAW ANOKYE FRIMPONG, GHANAWEB, 2024 · NII MOI THOMPSON, CITINEWSROOM, 2023.', 'CITINEWSROOM · GRAPHIC ONLINE · ASAASE RADIO · THE SPEARHEAD.']],
  ['THE MASTHEAD', ['<span class="dl"><b>EDITOR</b><i></i><b>KOFI</b></span>', '<span class="dl"><b>THE RESTLESS</b><i></i><b>ABA</b></span>', '<span class="dl"><b>THE ASCENDANT</b><i></i><b>BAABA</b></span>', '<span class="dl"><b>THE COMBATIVE</b><i></i><b>KWAME</b></span>', '<span class="dl"><b>THE DISCERNING</b><i></i><b>AMO</b></span>']],
  ['PRODUCTION', ['WRITTEN, EDITED AND NARRATED BY JOSHUA HORLORTU', 'THEME MUSIC BY GONJE GROUP, LEGON']],
  ['FINE PRINT', ['THE NEST NEWSROOM AND THE GCP TEAM CHAT ARE FICTIONAL DEVICES.', 'PRINTED AT THE NEST, 266 SANDPIPER LOOP, ONIPA ENCLAVE.', '© 2026 GOLD COAST PALAVA.']],
];
export function credits() {
  const s = SEGMENTS.credits; const p = new Part({ ...s }); p.mast = false;
  p.css.push(`.colo { position:absolute; inset:0; display:flex; align-items:center; justify-content:center; text-align:center; }
    .colo .slot { position:absolute; left:0; right:0; top:50%; transform:translateY(-50%); display:flex; justify-content:center; overflow:hidden; padding:6px 0; }
    .colo .blk { width:1000px; }
    .colo h4 { font-family:'IBM Plex Mono',monospace; font-weight:700; font-size:19px; letter-spacing:.26em; color:var(--red); margin-bottom:10px; }
    .colo p { font-family:'Playfair Display',serif; font-size:21px; line-height:1.45; color:var(--ink); text-transform:uppercase; letter-spacing:.06em; }
    .colo .dl { display:flex; align-items:baseline; gap:8px; width:480px; margin:0 auto; position:static; border:0; padding:0; background:none; color:var(--ink); font-family:'Playfair Display',serif; letter-spacing:.06em; }
    .colo .dl b { font-weight:400; } .colo .dl i { flex:1; border-bottom:2px dotted rgba(26,22,18,.55); position:relative; top:-5px; }
    .colo .blur { position:absolute; inset:-30px; background:url(assets/papers-bg.jpg) center/cover; filter:blur(11px); opacity:.6; }`);
  const nb = COLOPHON.length, span = (s.dur - 0.8) / nb;
  const blocks = COLOPHON.map(([h, lines], i) => {
    const id = `colo${i}`, t0 = 0.05 + i * span, t1 = t0 + span - 0.12;
    p.tl.push(`tl.fromTo("#${id}", {yPercent:140}, {yPercent:0, duration:0.32, ease:"sp-snappy"}, ${t0.toFixed(3)});`);
    if (i < nb - 1) p.tl.push(`tl.to("#${id}", {yPercent:-140, duration:0.18, ease:"power2.in", immediateRender:false}, ${t1.toFixed(3)});`);
    p.ev(t0);
    return `<div class="slot"><div id="${id}" class="blk"><h4>${h}</h4>${lines.map((l) => `<p>${l}</p>`).join('')}</div></div>`;
  }).join('');
  const fadeAt = s.dur - 0.8;
  p.tl.push(`tl.fromTo("#colo-black", {opacity:0}, {opacity:1, duration:0.6, ease:"power1.inOut"}, ${fadeAt.toFixed(2)});`);
  p.ev(fadeAt);
  p.scene(0, s.dur, `<div class="blur"></div><div class="colo">${blocks}</div><div id="colo-black" style="position:absolute;inset:0;background:#000;opacity:0"></div>`, { enter: 'cut', drift: 0.02, bg: 'paper' });
  p.sfx = [];
  return p;
}

export const BUILDERS = { cold, combo1: combo, welcome, pinq1: pinned('pinq1'), pinq2: pinned('pinq2'), pinq3: pinned('pinq3'), pinq4: pinned('pinq4'), pinq5: pinned('pinq5'), askverdict, signoff, close, outro, credits };
const svgw = (inner) => `<svg style="position:absolute;left:0;top:0" width="1920" height="1080" viewBox="0 0 1920 1080">${inner}</svg>`;
export const HELPERS = { svgw, make, cs, fx, efx, e5, H, chip, stack, stk, prt, nameCard, card, quote, dateline, counter, bigCount, away, strikeWord, sceneP, kick, LX, LW, SP3_CSS, Phone, PHONE, n3, spr, MEDIA, SFX, ED1SFX, ED2SFX, ED4SFX, PSFX, NEST, ART, rclip,
  ghanaFlag, manila, people, clipping, docTyped, nameBox, mapCard, at_, tw, bubble, time, PLACE, CHAT0,
  bed, scape, bang, img, face, pcard, rsign, archive, still, ghana, ALLC, seats, bars, cal, apos, xpost, topple, torn, bonfire, marchers, flash, shake, sky, film82, prisonWall, crowdStrip, soldier, palm, beats, svgMan };
