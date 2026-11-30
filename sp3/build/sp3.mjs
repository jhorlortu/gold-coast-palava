// Gold Coast Palava Special No. 3 — "One For Eight: The Accra Love Affair That Cracked the CIA".
// Same device as Specials 1 and 2: the team's late-night WhatsApp chat on Kofi's iPhone holds the right third; the left
// two-thirds carry the story. Motif: a manila file stamped CONFIDENTIAL, and a second stamp, ONE FOR EIGHT, that thumps
// down at the title and again at the verdict. Run with GCP_WORK=/home/user/gcp/sp3/work GCP_EDITION="SPECIAL No. 3".
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { Part, cuer, SP } from '/home/user/gcp/build/lib.mjs';
import { banner, BANNER_CSS } from '/home/user/gcp/build/banner.mjs';
import { combo1 } from '/home/user/gcp/build/combo1.mjs';
import { Phone, PHONE, SYMBOL_SVG, PHONE_CSS } from './phone.mjs';
import { projection, countryPath, PLACE } from '/home/user/gcp/ed3/build/maps.mjs';

const WORK = '/home/user/gcp/sp3/work';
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
  pinq5: seg('pinq5', 'pin-q5', ''), q5: seg('q5', 'q5', ''), pinq6: seg('pinq6', 'pin-q6', ''), q6: seg('q6', 'q6', ''),
  whowon: seg('whowon', 'whowon', ''), verdict: seg('verdict', 'verdict', ''), signoff: seg('signoff', 'signoff', ''),
  close: seg('close', 'close', ''), outro: seg('outro', 'outro', ''), credits: seg('credits', 'credits', ''),
};
{ const c0 = SEGMENTS.cold; const d = c0.T0; c0.T0 = 0; c0.dur = +(c0.dur + d).toFixed(3); c0.pieces = c0.pieces.map((q) => ({ ...q, local0: +(q.local0 + d).toFixed(3) })); }

const MEDIA = '/home/user/gcp/sp3/media';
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
const RDIR = '/home/user/gcp/sp3/build/remotion';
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
// COLD OPEN — 10:41 pm, Tuesday 24 November 2026. Aba drops a photo of a book page into the group.
export function cold() {
  const [p, c, s] = make('cold');
  p.mast = false; p.css.push(SP3_CSS);
  const t = (...q) => cs(c, ...q);
  const lit = 0.35, unlock = t('on tuesday night') + 0.2, toRight = unlock + 0.55;
  const almost = t('almost forty-one years'), aba = t('aba the restless'), dropped = t('dropped a photo'), book = t('the book is'), mem = t('memoir'),
    page = t('and the page described'), nearly = t('nearly one hundred ghanaians'), claimed = t('that the cia claimed'), spouses = t('with their spouses'),
    homes = t('down to home addresses'), schools = t('childrens schools'), flown = t('all to be flown'), tamale = t('out of tamale airport'), mil = t('military transport plane'), c130 = t('a c-130'),
    four = t('about four hundred ghanaians'), single = t('in a single flight'), because = t('all because ghana'), oneman = t('one man the americans'),
    in85 = t('in 1985 ronald'), reagan = t('ronald reagan'), rawl = t('and jerry john rawlings'), pndc = t('chairman of the pndc'),
    under = t('under their watch'), audacious = t('one of the most audacious'), exch = t('the exchange of'), assets = t('ghanaian assets'), polite = t('washingtons polite word'), forone = t('for one ghanaian citizen');
  p.scene(0, s.dur, `<div class="room"></div>`, { bg: 'none', enter: 'cut', drift: 0 });
  // the phone: lock screen lights up with Aba's notification, unlocks, slides to the right third
  const ph = new Phone(p, { pinned: null, start: 0, enter: null, clock0: '10:41', x: 710, y: 25, rot: 0 });
  ph.divider('Today', lit + 0.05);
  ph.msg({ who: 'Aba', img: path.join(ART, 'book-page.jpg'), text: '', time: '10:41 pm', at: lit + 0.1 });
  ph.typing('Aba', page - 1.2, flown);
  ph.msg({ who: 'Aba', text: 'Guys. The CIA wanted to land a MILITARY PLANE in TAMALE and fly 400 Ghanaians to America?? 😳', time: '10:42 pm', at: flown });
  ph.focus(flown + 0.2, 3.2, { s: 1.08, dx: -60 });
  ph.msg({ who: 'Kwame', text: '400?? When??', time: '10:42 pm', at: single + 0.2 });
  ph.typing('Aba', because, in85 - 0.3);
  ph.msg({ who: 'Aba', text: '1985. All because of ONE man.', time: '10:43 pm', at: in85 - 0.3 });
  const pid = ph.build();
  p.tl.push(`tl.fromTo("#${pid}", {x:0}, ${JSON.stringify({ x: PHONE.x - 710, ...spr('heavy') })}, ${n3(toRight)});`); p.ev(toRight);
  p.tl.push(`tl.fromTo("#${pid}", {opacity:0}, {opacity:1, duration:0.1, ease:"none"}, 0.25);`);
  const lk = p.id_('lk');
  p.html.push(`<div id="${lk}" class="clip" data-start="0" data-duration="${n3(unlock + 0.6)}" data-track-index="6" style="position:absolute;left:${710 + 19}px;top:${25 + 19}px;width:${PHONE.w - 38}px;height:${PHONE.h - 38}px;border-radius:60px;overflow:hidden;z-index:760;font-family:'Inter','Noto Color Emoji',sans-serif;color:#fff">
    <div class="lock"></div>
    <div style="position:absolute;left:0;right:0;top:120px;text-align:center;z-index:31;font-size:22px;font-weight:600;opacity:.85">Tuesday 24 November</div>
    <div style="position:absolute;left:0;right:0;top:146px;text-align:center;z-index:31;font-size:120px;font-weight:700;letter-spacing:-2px">10:41</div>
    <div id="${lk}-n" style="position:absolute;left:16px;right:16px;top:330px;z-index:32;background:rgba(60,52,46,.82);border-radius:26px;padding:16px 18px;display:flex;gap:14px">
      <div style="width:46px;height:46px;border-radius:12px;background:#25D366;flex:none"></div>
      <div style="min-width:0"><div style="font-size:17px;font-weight:700">GCP Team 🗞️ <span style="font-weight:400;opacity:.6;float:right;margin-left:20px">now</span></div><div style="font-size:18px;margin-top:3px;line-height:1.3">Aba: 📷 Photo</div></div></div>
  </div>`);
  p.tl.push(`tl.fromTo("#${lk}-n", {y:-260, scale:0.9}, ${JSON.stringify({ y: 0, scale: 1, ...spr('snappy') })}, ${n3(lit + 0.35)});`);
  p.tl.push(`tl.fromTo("#${lk}", {opacity:0}, {opacity:1, duration:0.1, ease:"none"}, ${n3(lit)});`);
  p.tl.push(`tl.to("#${lk}", {yPercent:-102, duration:0.5, ease:"power3.in", immediateRender:false}, ${n3(unlock)});`);
  p.ev(lit); p.ev(unlock);
  fx(p, 'vibrate.wav', lit + 0.3, -12); fx(p, 'wa-notify.wav', lit + 0.38, -12); fx(p, 'unlock.wav', unlock, -14);
  const cream = (h) => h.replace('class="tw"', 'class="tw" style="font-size:66px;color:#F3EBD7"');
  // left side, on the dark room
  p.scene(toRight + 0.4, aba - 0.3, `
    <div style="position:absolute;left:${LX}px;top:170px">${cream(p.typed('10:41 PM · TUESDAY', toRight + 0.5, { cps: 18, cls: 'tw' }))}</div>
    ${chip(p, '24 NOVEMBER 2026', t('the twenty-fourth of november'), LX, 300, 'chip light')}
    ${chip(p, '41 years to the week since it happened', almost, LX, 396, 'chip gold')}`, { bg: 'none', enter: 'cut', drift: 0 });
  p.scene(aba - 0.3, book - 0.3, `
    ${nameCard(p, aba, { y: 150, role: 'IN THE TEAM CHAT · GCP TEAM 🗞️', name: 'Aba, The Restless' })}
    ${prt(p, path.join(ART, 'book-page.jpg'), dropped + 0.1, { x: LX + 30, y: 380, w: 620, rot: -3, caption: 'a photo of a book page' })}`, { bg: 'none', enter: 'wipeL', drift: 0 });
  p.scene(book - 0.3, page - 0.25, `
    ${prt(p, BOOK, book, { x: LX + 10, y: 120, w: 400, rot: -2.5 })}
    ${nameCard(p, mem - 0.4, { x: 560, y: 260, role: 'THE MEMOIR · 2020', name: 'Kwamena Ahwoi' })}
    ${chip(p, '“Working with Rawlings”', t('working with rawlings'), 560, 470, 'chip gold')}`, { bg: 'none', enter: 'wipeU', drift: 0 });
  // the list: a hundred names, then the families
  p.scene(page - 0.25, spouses - 0.2, `
    ${redactList(p, page, { x: LX, y: 140, w: 700, rows: 10, barAt: claimed - 0.2 })}
    ${bigCount(p, nearly, 100, { x: 860, y: 200, size: 190, prefix: '~', color: '#F3EBD7' })}
    ${chip(p, 'Ghanaians “claimed” by the CIA', claimed, 860, 420, 'chip red sub-sm')}`, { bg: 'none', enter: 'cut', drift: 0 });
  p.scene(spouses - 0.2, flown - 0.25, `
    ${stk(p, 'family-table', spouses, { x: 600, y: 160, w: 560, rot: 3, life: 'bob', until: flown })}
    ${stack(p, [['+ spouses', t('spouses'), 'chip light'], ['+ children', t('children and parents'), 'chip light'], ['+ parents', t('parents') + 0.1, 'chip light'], ['+ home addresses', homes + 0.3, 'chip gold'], ['+ the children’s schools', schools, 'chip red']], { y: 170, pitch: 104 })}`, { bg: 'none', enter: 'wipeL', drift: 0 });
  // Tamale airport and the plane
  p.scene(flown - 0.25, four - 0.2, `
    ${prt(p, 'tamale-airport', tamale - 0.1, { x: LX, y: 120, w: 760, rot: -2, caption: 'Tamale airport' })}
    ${plane(p, mil, { x: 560, y: 300, w: 520, rot: -30 })}
    ${chip(p, 'one American military transport plane', mil + 0.3, LX, 720, 'chip light')}
    ${chip(p, 'C-130 Hercules', c130, LX, 816, 'chip red')}`, { bg: 'none', enter: 'wipeU', drift: 0 });
  // four hundred people in one flight -> one man
  p.scene(four - 0.2, in85 - 0.3, `
    ${people(p, four, { x: LX, y: 150, cols: 25, n: 400, size: 24, gap: 8, keep: [212], keepAt: oneman, color: '#E9DFC6' })}
    ${bigCount(p, four + 0.15, 400, { x: 880, y: 160, size: 170, color: '#F3EBD7' })}
    ${chip(p, 'in a single flight', single, 880, 360, 'chip gold')}
    ${chip(p, 'all because of ONE man', oneman + 0.2, 880, 460, 'chip red')}`, { bg: 'none', enter: 'iris', drift: 0 });
  // 1985: Washington and Accra
  p.scene(in85 - 0.3, under - 0.25, `
    ${dateline(p, 'WASHINGTON · ACCRA · 1985', in85, { y: 110, size: 54 })}
    ${prt(p, 'reagan-1985', reagan, { x: LX, y: 230, w: 380, rot: -2.5, caption: 'Ronald Reagan · the White House' })}
    ${prt(p, 'rawlings-civilian', rawl, { x: 620, y: 230, w: 400, rot: 2.5, caption: 'Flt-Lt Jerry John Rawlings' })}
    ${chip(p, 'Chairman of the PNDC', pndc, 640, 780, 'chip red')}`, { bg: 'none', enter: 'wipeL', drift: 0 });
  p.scene(under - 0.25, exch - 0.25, `
    ${quote(p, '“one of the most *audacious and dramatic* incidents of international espionage”', audacious, { who: 'KWAMENA AHWOI · WORKING WITH RAWLINGS', y: 260, w: 1080, size: 62 })}
    ${prt(p, BOOK, cs(c, 'international espionage') + 0.3, { x: 840, y: 560, w: 260, rot: 4 })}
    ${chip(p, 'Ahwoi’s words', under + 0.4, LX, 170, 'chip gold')}`, { bg: 'none', enter: 'wipeU', drift: 0 });
  p.scene(exch - 0.25, s.dur, `
    ${H(p, 'The exchange of America’s Ghanaian…', exch, { size: 72, y: 130, color: '#F3EBD7' })}
    <div style="position:absolute;left:${LX}px;top:330px">${strikeWord(p, '“assets”', polite + 0.2, { size: 120, color: '#F3EBD7' })}</div>
    ${chip(p, 'Washington’s polite word for spies', polite, LX, 500, 'chip gold')}
    ${chip(p, '…for ONE Ghanaian citizen', forone, LX, 600, 'chip red')}
    ${manila(p, forone - 0.6, { x: 640, y: 640, w: 520, h: 300, label: 'GHANA / USA · 1985', stampAt: forone + 0.4 })}`, { bg: 'none', enter: 'push', drift: 0 });
  fx(p, 'crickets.wav', 0.2, -24, Math.min(24, s.dur));
  fx(p, path.join(PSFX, 'syn-suspense.wav'), forone + 1.0, -16);
  return p;
}

// ---------------------------------------------------------------------------
export function combo() { const p = combo1(SEGMENTS.combo1); return p; }

// ---------------------------------------------------------------------------
// The newsprint frame of the cards (title, pinned questions, closing).
const PLACES = 'ONE FOR EIGHT · ACCRA · TAMALE · OSU CASTLE · SPRINGFIELD, VA · HEATHROW · LOMÉ · CID HEADQUARTERS · WASHINGTON';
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

// WELCOME — "Chale, how the thing dey go?" The live title card with the ONE FOR EIGHT stamp, the shape of tonight, the rule.
export function welcome() {
  const [p, c, s] = make('welcome');
  p.mast = false; p.css.push(SP3_CSS, PHONE_CSS);
  const t = (...q) => cs(c, ...q);
  const kofi = t('i am kofi'), title = t('and this is a gold coast'), nofront = t('no front page'), love = t('just one love affair'), two = t('two governments'),
    swap = t('a spy swap'), half = t('half forgotten'), chat = t('and the group chat'), past = t('past two in the morning'), noside = t('i take no side'),
    wash = t('washington called it'), accra = t('accra called it'), decide = t('and you can decide');
  // A — the title card, live
  const myp = p.id_('mp');
  p.tl.push(`tl.to("#${myp}", {y:-1150, duration:0.55, ease:"power3.in", immediateRender:false}, ${n3(title - 0.6)});`); p.ev(title - 0.6); p.sound('whoosh-2.mp3', title - 0.6, -20);
  p.scene(0, love - 0.2, `${frameCard(p, 0.05, { stampText: 'SPECIAL No. 3' })}
    <div id="${myp}" class="hl" style="left:110px;top:330px;width:1700px"><h1 style="font-size:150px">${p.words(p.id_('w'), 'Chale, how the thing dey go?', 0.15, { stagger: 0.08 })}</h1>
      <div class="sub" style="font-size:58px">${p.words(p.id_('w'), 'I am *Kofi*, the Editor.', kofi, { stagger: 0.08 })}</div></div>
    <div style="position:absolute;left:110px;top:270px">${p.typed('THIS IS A GOLD COAST PALAVA SPECIAL', title - 0.2, { cps: 26, cls: 'tw' }).replace('class="tw"', 'class="tw" style="font-size:42px"')}</div>
    <div class="hl" style="left:110px;top:340px;width:1100px"><h1 style="font-size:150px;line-height:.98">${p.words(p.id_('w'), 'One For Eight', title + 0.35, { stagger: 0.12 })}</h1>
      <div class="sub" style="font-size:50px;margin-top:18px">${p.words(p.id_('w'), 'The Accra love affair that cracked the CIA', title + 1.0, { stagger: 0.06 })}</div></div>
    ${manila(p, title + 0.6, { x: 1210, y: 300, w: 600, h: 440, rot: 3, label: 'FILE · 1985', stampText: 'CONFIDENTIAL', stampAt: title + 1.1 })}
    ${oneForEight(p, Math.min(title + 1.9, nofront - 0.3), { x: 1150, y: 660, size: 62, rot: -7 })}
    ${(() => { const a = p.id_('nf'), b = p.id_('nf'); p.grow(a, nofront, { from: 0.6, dy: 30, preset: 'snappy' }); p.grow(b, t('no sections'), { from: 0.6, dy: 30, preset: 'snappy' });
      return `<div id="${a}" style="position:absolute;left:110px;top:700px">${strikeWord(p, 'front page', nofront + 0.35, { size: 64 })}</div><div id="${b}" style="position:absolute;left:520px;top:700px">${strikeWord(p, 'sections', t('no sections') + 0.35, { size: 64 })}</div>`; })()}`,
  { bg: 'paper', enter: 'cut', drift: 0.02 });
  // B — no front page, no sections: one love affair, two governments, a spy swap, half forgotten
  const gi = p.id_('gi');
  p.scene(love - 0.2, chat - 0.2, `${H(p, 'Tonight: *just one story.*', love - 0.1, { size: 80, y: 140 })}
    ${(() => { const id = p.id_('ht'); p.grow(id, love, { from: 0.2, dy: 40, preset: 'playful' }); efx(p, 'heartbeat.wav', love, -14); return `<div id="${id}" style="position:absolute;left:${LX}px;top:330px">${HEART(170)}</div>`; })()}
    ${chip(p, 'one love affair', love + 0.2, LX + 200, 380, 'chip red')}
    ${(() => { const a = p.id_('fg'), b = p.id_('fg'); p.grow(a, two, { rot: -4, from: 0.5 }); p.grow(b, two + 0.25, { rot: 4, from: 0.5 }); return `<div id="${a}" style="position:absolute;left:${LX}px;top:560px">${ghanaFlag(220)}</div><div id="${b}" style="position:absolute;left:${LX + 250}px;top:560px">${usFlag(220)}</div>`; })()}
    ${chip(p, 'two governments', two + 0.4, LX + 520, 590, 'chip light')}
    ${chip(p, 'a spy swap', swap, LX + 520, 690, 'chip gold')}
    ${chip(p, '…this country has half forgotten', half, LX, 820, 'chip light')}`, { enter: 'wipeU' });
  // the group: five members (phone info screen)
  p.html.push(`<div id="${gi}" class="clip" data-start="${n3(chat - 0.3)}" data-duration="${n3(noside - chat + 1.0)}" data-track-index="7" style="position:absolute;left:${PHONE.x}px;top:${PHONE.y}px;width:${PHONE.w}px;height:${PHONE.h}px;z-index:700">
    <div id="${gi}-f" class="ph" style="left:0;top:0"><div class="ph-body"></div><div class="ph-bez"></div><div class="ph-scr" style="background:#0B141A">
      <div class="ph-island"></div><div class="ph-status"><div class="clk"><span style="opacity:1">2:07</span></div></div>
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
    ${(() => { const id = p.id_('ck'); p.grow(id, past, { from: 0.4, preset: 'heavy' }); return `<div id="${id}" style="position:absolute;left:${LX}px;top:320px">${tw(p, '…past 2:00 AM', past + 0.1, 110, 'var(--red)', 16)}</div>`; })()}
    ${stk(p, 'groupchat', chat + 0.4, { x: 700, y: 480, w: 420, rot: 4, life: 'bob' })}`, { enter: 'wipeL' });
  // C — I take no side: Washington vs Accra; you decide
  p.scene(noside - 0.15, s.dur, `${H(p, 'I take no side tonight.', noside, { size: 84, kicker: 'BEFORE WE START' })}
    ${card(p, `<div class="mono" style="font-size:22px;letter-spacing:.2em;color:var(--red);font-weight:700">WASHINGTON CALLED IT</div><div style="font-family:'Playfair Display',serif;font-weight:900;font-size:68px">espionage</div>`, wash, { x: LX, y: 330, w: 520, rot: -2 })}
    ${card(p, `<div class="mono" style="font-size:22px;letter-spacing:.2em;color:var(--red);font-weight:700">ACCRA CALLED IT</div><div style="font-family:'Playfair Display',serif;font-weight:900;font-size:68px">national security</div>`, accra, { x: 690, y: 330, w: 640, rot: 2 })}
    ${stk(p, 'scales-balance', accra + 0.8, { x: 1360, y: 280, w: 420, rot: 2, life: 'sway', until: s.dur + 1 })}
    <div style="position:absolute;left:${LX}px;top:680px;font-family:'Playfair Display',serif;font-weight:900;font-size:120px;color:var(--red)">${p.words(p.id_('w'), 'You decide.', decide, { stagger: 0.1 })}</div>`, { enter: 'wipeU' });
  return p;
}

// ---------------------------------------------------------------------------
// PINNED CARDS — each question lands as a big pinned message: frame assembles, kicker types, question rises, pin drops.
const PINS = {
  pinq1: { k: 'QUESTION ONE · PINNED 10:48 PM', q: 'Who was the one man?', size: 170 },
  pinq2: { k: 'QUESTION TWO · PINNED 10:58 PM', q: 'How did the CIA’s secrets walk out?', size: 136 },
  pinq3: { k: 'QUESTION THREE · PINNED 11:23 PM', q: 'How did it fall apart?', size: 170 },
  pinq4: { k: 'QUESTION FOUR · PINNED 11:47 PM', q: 'How do you trade a spy?', size: 160 },
  pinq5: { k: 'QUESTION FIVE · PINNED 12:31 AM', q: 'Who were the eight?', size: 170 },
  pinq6: { k: 'QUESTION SIX · PINNED 1:31 AM', q: 'If it was secret, how do we know?', size: 130 },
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
// WHO WON? — 1:58 am. Kwame types; the phone comes up close; his message lands big.
export function whowon() {
  const s = SEGMENTS.whowon; const p = new Part({ ...s }); p.mast = false; p.css.push(SP3_CSS);
  p.scene(0, s.dur, `<div class="room"></div>`, { bg: 'none', enter: 'iris', drift: 0 });
  const ph = new Phone(p, { pinned: 'If it was secret, how do we know?', enter: 0.0, clock0: '1:58', x: 710, y: 25, rot: 0,
    prior: [{ who: 'Baaba', text: 'If the deal was confidential… how is it in a book? 🧐', time: '1:31 am' }] });
  ph.typing('Kwame', 0.4, 1.5);
  ph.msg({ who: 'Kwame', text: 'Ok Editor. Straight answer. Who won?', time: '1:58 am', at: 1.5 });
  ph.focus(1.6, 1.2, { s: 1.12, dx: 0, dy: 20 });
  ph.build();
  p.phoneWin = [];
  return p;
}

// SIGN-OFF — 2:05–2:07 am: Aba quotes the line, Kofi says goodnight, four 🙏🏾.
export function signoff() {
  const s = SEGMENTS.signoff; const p = new Part({ ...s }); p.mast = false; p.css.push(SP3_CSS);
  p.scene(0, s.dur, `<div class="room"></div>`, { bg: 'none', enter: 'iris', drift: 0 });
  const ph = new Phone(p, { pinned: 'If it was secret, how do we know?', enter: 0.0, exit: s.dur - 0.7, clock0: '2:05', x: 710, y: 25, rot: 0,
    prior: [{ who: 'Kwame', text: 'Ok Editor. Straight answer. Who won?', time: '1:58 am' }] });
  ph.msg({ who: 'Aba', text: 'kept by two governments. broken by one denial. 😮‍💨', time: '2:05 am', at: 0.5 });
  ph.msg({ who: 'Kofi', text: 'Read Ahwoi. Read his critics. Judge for yourselves. Goodnight, squad.', time: '2:07 am', at: 1.7 });
  ['Aba', 'Baaba', 'Kwame', 'Amo'].forEach((w, i) => ph.msg({ who: w, text: '🙏🏾', time: '2:07 am', at: 3.0 + i * 0.32 }));
  ph.build();
  p.phoneWin = [];
  return p;
}

// ---------------------------------------------------------------------------
// CLOSE — Kofi's closing line over the closing card, the Nest named; then COMBO2 and COMBO3.
export function close() {
  const [p, c, s] = make('close'); p.mast = false; p.css.push(SP3_CSS);
  const nest = cs(c, 'back at the nest'), cheers = cs(c, 'cheers');
  p.scene(0, s.dur, `${frameCard(p, 0.0, { stampText: 'SPECIAL No. 3' })}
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
  ['THE COLOPHON', ['SPECIAL No. 3', 'ONE FOR EIGHT: THE ACCRA LOVE AFFAIR THAT CRACKED THE CIA']],
  ['CORRECTIONS &amp; CLARIFICATIONS', ['NONE THIS SPECIAL.']],
  ['SOURCES &amp; FURTHER READING', ['KWAMENA AHWOI. WORKING WITH RAWLINGS. 2020. “THE SOUSSOUDIS AFFAIR”.', 'THE NEW YORK TIMES, 13 JULY 1985 · USA TODAY, 12 JULY 1985.', 'TALKING DRUMS, 2 DECEMBER 1985.', 'NATIONAL RECONCILIATION COMMISSION REPORT, 2004.', 'GHANAWEB · MODERNGHANA · PEOPLE’S DAILY GRAPHIC.']],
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

export const BUILDERS = { cold, combo1: combo, welcome, pinq1: pinned('pinq1'), pinq2: pinned('pinq2'), pinq3: pinned('pinq3'), pinq4: pinned('pinq4'), pinq5: pinned('pinq5'), pinq6: pinned('pinq6'), whowon, signoff, close, outro, credits };
export const HELPERS = { make, cs, fx, efx, H, chip, stack, stk, prt, nameCard, card, quote, dateline, counter, bigCount, away, strikeWord, sceneP, kick, LX, LW, SP3_CSS, Phone, PHONE, n3, spr, MEDIA, SFX, ED1SFX, ED2SFX, ED4SFX, PSFX, NEST, BOOK, ART, rclip,
  ghanaFlag, usFlag, HEART, manila, oneForEight, redactList, plane, C130, people, clipping, docTyped, nameBox, mapCard, recon, at_, tw, bubble, time, PLACE };
