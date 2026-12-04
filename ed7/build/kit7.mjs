// Edition 7 "Ghana Must Go" — drawn kit (code-drawn props, client: real photos where they exist, the rest drawn in code)
// and the shared helpers lifted from Ed6 (sign, pop, ledger, rise, blackout). Seeded noise only (mulberry32).
import { SP } from '/home/user/gcp/build/lib.mjs';
import { fx, r3, SFX1, card, mono, H } from '/home/user/gcp/ed5/build/ed5.mjs';
import { fx6, mul, loop } from '/home/user/gcp/ed6/build/kit6.mjs';
export const SFX7 = '/home/user/gcp/ed7/media/sfx';
export const S5 = '/home/user/gcp/ed5/media/sfx/';
export const REAL7 = '/home/user/gcp/ed7/media/real';
export const fx7 = (p, f, at, db = -16, len) => fx(p, `${SFX7}/${f}`, at, db, len);
export const svgF = (inner, extra = '') => `<svg style="position:absolute;left:0;top:0;overflow:visible${extra}" width="1920" height="1080" viewBox="0 0 1920 1080">${inner}</svg>`;
export const INK = '#1A1612', RED = '#A4241B', GOLD = '#C8962F', CREAM = '#FCF5E8';

// ---- helpers (from Ed6) ---------------------------------------------------------------------------------------
export const sign = (p, at, name, sub, { x = 1300, y = 300, w = 520 } = {}) => {
  const id = p.id_('rs'), sg = p.id_('sg');
  p.tl.push(`tl.fromTo("#${id}", {scaleY:0}, {scaleY:1, duration:${SP.default}, ease:"sp-default"}, ${r3(at)});`); p.ev(at);
  p.tl.push(`tl.fromTo("#${id}-b", {rotation:-14, y:-60}, {rotation:-2, y:0, duration:${SP.snappy}, ease:"sp-snappy"}, ${r3(at + 0.18)});`);
  fx(p, SFX1 + '/knock.wav', at + 0.2, -16); fx(p, 'pin.wav', at + 0.5, -14);
  const rings = [0, 1, 2].map((k) => { const rid = `${sg}-r${k}`;
    p.tl.push(`tl.fromTo("#${rid}", {scale:.2, opacity:.9}, {scale:2.6, opacity:0, duration:1.5, ease:"none", repeat:6}, ${r3(at + 0.6 + k * 0.5)});`);
    return `<div id="${rid}" style="position:absolute;left:-40px;top:-40px;width:80px;height:80px;border-radius:50%;border:5px solid #E9C46A;opacity:0"></div>`; }).join('');
  p.tl.push(`tl.fromTo("#${sg}", {scale:0, y:-40}, {scale:1, y:0, duration:${SP.snappy}, ease:"sp-snappy"}, ${r3(at + 0.5)});`);
  return `<div id="${id}" style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${Math.round(w * 1.0)}px;transform-origin:50% 100%;z-index:30">
    <div style="position:absolute;left:${w / 2 - 12}px;top:120px;width:24px;bottom:0;background:linear-gradient(90deg,#5C5F63,#9EA2A6,#5C5F63)"></div>
    <div id="${id}-b" style="position:absolute;left:0;top:90px;width:${w}px;padding:18px 20px;background:#1F6B3A;border:6px solid #F2F2F2;border-radius:10px;box-shadow:0 18px 30px -10px rgba(0,0,0,.7);text-align:center;transform-origin:50% 0">
      <div style="font-family:'GCP Round',sans-serif;font-weight:700;font-size:${Math.round(Math.min(w / 7.4, w * 1.18 / name.length))}px;letter-spacing:.06em;color:#FFFFFF;line-height:1;white-space:nowrap">${name}</div>
      <div class="mono" style="font-size:20px;color:#DDEBDD;letter-spacing:.3em;margin-top:6px">${sub}</div></div>
    <div id="${sg}" style="position:absolute;left:${w / 2}px;top:20px">${rings}<svg width="70" height="90" viewBox="0 0 70 90" style="position:absolute;left:-35px;top:-80px"><path d="M35 88 C 20 60, 4 46, 4 32 A31 31 0 1 1 66 32 C 66 46, 50 60, 35 88 Z" fill="#A4241B" stroke="#FCF5E8" stroke-width="5"/><circle cx="35" cy="32" r="11" fill="#FCF5E8"/></svg></div></div>`;
};
export const rise = (p, html, at) => { const id = p.id_('rs'); p.tl.push(`tl.fromTo("#${id}", {y:46, opacity:0}, {y:0, opacity:1, duration:${SP.default}, ease:"sp-default"}, ${r3(at)});`); p.ev(at); fx(p, SFX1 + '/pop-1.wav', at, -22); return `<div id="${id}" style="opacity:0">${html}</div>`; };
export const pop = (p, html, at, { x, y, w, rot = 0, snd = SFX1 + '/pop-2.wav', db = -16, preset = 'playful', z = 20, out } = {}) => { const id = p.id_('pp');
  p.tl.push(`tl.fromTo("#${id}", {opacity:0}, {opacity:1, duration:0.08, ease:"none"}, ${r3(at)});`);
  p.tl.push(`tl.fromTo("#${id}", {scale:0.3, rotation:${rot + (p.uid % 2 ? -14 : 14)}, y:40}, {scale:1, rotation:${rot}, y:0, duration:${SP[preset]}, ease:"sp-${preset}"}, ${r3(at)});`);
  if (out != null) { p.tl.push(`tl.to("#${id}", {y:-1300, rotation:${rot - 10}, duration:${SP.snappy}, ease:"sp-snappy", immediateRender:false}, ${r3(out)});`); p.ev(out); fx(p, '/home/user/gcp/project/media/sfx/whoosh-1.mp3', out, -22); }
  p.ev(at); if (snd) fx(p, snd, at + 0.03, db);
  return `<div id="${id}" style="position:absolute;left:${x}px;top:${y}px;${w ? `width:${w}px;` : ''}opacity:0;transform-origin:50% 70%;z-index:${z}">${html}</div>`; };
export const blackout = (p, at, op = 0.92) => { const id = p.id_('bo'); p.tl.push(`tl.set("#${id}", {opacity:${op}}, ${r3(at)});`); p.ev(at); return `<div id="${id}" style="position:absolute;inset:0;background:#000;opacity:0;pointer-events:none"></div>`; };
export const ledger = (p, title, rows, { x, y, w = 820, size = 34, mark = null, at = null } = {}) => {
  const body = rows.map(([txt, t, red, extra = '']) => { const id = p.id_('lg'); if (t != null) { p.tl.push(`tl.fromTo("#${id}", {opacity:0, x:-20}, {opacity:1, x:0, duration:${SP.snappy}, ease:"sp-snappy"}, ${r3(t)});`); p.ev(t); fx(p, S5 + 'key.wav', t, -20); }
    return `<div id="${id}" style="display:flex;align-items:center;justify-content:space-between;gap:14px;border-bottom:2px dashed rgba(26,22,18,.35);padding:8px 0;${t != null ? 'opacity:0' : ''}"><span class="elite" style="font-size:${size}px;color:${red ? 'var(--red)' : '#1A1612'}">${txt}</span>${extra}${mark ? `<span style="font-family:'IBM Plex Mono',monospace;font-weight:700;font-size:18px;letter-spacing:.14em;color:var(--red);border:3px solid var(--red);padding:2px 10px;transform:rotate(-6deg)">${mark}</span>` : ''}</div>`; }).join('');
  return card(p, `${mono(title)}<div style="margin-top:10px">${body}</div>`, at, { x, y, w });
};
// a seeded slow push-in on a block (camera move inside a scene)
export const push = (p, id, t0, t1, { from = 1.0, to = 1.08, x = 0, y = 0 } = {}) => { p.tl.push(`tl.fromTo("#${id}", {scale:${from}, x:0, y:0}, {scale:${to}, x:${x}, y:${y}, duration:${r3(Math.max(0.5, t1 - t0))}, ease:"sine.inOut"}, ${r3(t0)});`); };
// a yellow note in Kofi's hand (pidgin asides), with a drop of sweat running down (Ed5 rule)
export const note = (p, at, text, { x, y, w = 460, size = 62, rot = 4 } = {}) => { const id = p.id_('yn');
  p.grow(id, at, { rot, from: 0.4, preset: 'default', dy: -80 }); fx(p, SFX1 + '/paper-slap.wav', at + 0.15, -12);
  return `<div id="${id}" style="position:absolute;left:${x}px;top:${y}px;width:${w}px;padding:36px 26px;background:linear-gradient(180deg,#F8E36A,#F2D643);box-shadow:0 20px 30px -10px rgba(0,0,0,.6);text-align:center;transform:rotate(${rot}deg);z-index:50"><div class="hand" style="font-size:${size}px;line-height:1.02;color:#1A1612">${text}</div></div>`; };

// ---- the bag (client photo) -----------------------------------------------------------------------------------
export const BAG = `${REAL7}/bag.png`;
export const bagImg = (p, w, { gray = false, extra = '' } = {}) => `<img src="${p.asset(BAG)}" style="display:block;width:${w}px;height:auto;${gray ? 'filter:grayscale(1) contrast(1.1) brightness(.92);' : 'filter:saturate(1.1) contrast(1.04);'}${extra}">`;
// a blank luggage tag on a string (turns in a draught)
export const tag = (w = 120) => `<svg viewBox="0 0 120 180" width="${w}" style="display:block;overflow:visible"><path d="M60 0 C 58 20, 64 30, 60 46" stroke="#1A1612" stroke-width="3" fill="none"/><path d="M20 46 L100 46 L100 168 Q100 176 92 176 L28 176 Q20 176 20 168 Z" fill="#F1E2B8" stroke="#1A1612" stroke-width="4"/><circle cx="60" cy="62" r="7" fill="#FCF5E8" stroke="#1A1612" stroke-width="3"/><path d="M36 96 L84 96 M36 116 L84 116 M36 136 L70 136" stroke="rgba(26,22,18,.25)" stroke-width="3"/></svg>`;

// ---- props ----------------------------------------------------------------------------------------------------
export const newspaper83 = (w = 520, { blackout: bo = true } = {}) => `<div style="width:${w}px;background:#EDE4CC;border:3px solid #1A1612;box-shadow:10px 12px 0 rgba(26,22,18,.6);padding:${w * 0.04}px;transform-origin:50% 50%">
  <div style="height:${w * 0.1}px;background:${bo ? '#1A1612' : 'transparent'};margin-bottom:${w * 0.02}px"></div>
  <div class="elite" style="font-size:${w * 0.032}px;letter-spacing:.2em;border-top:2px solid #1A1612;border-bottom:2px solid #1A1612;padding:4px 0;display:flex;justify-content:space-between"><span>JANUARY 1983</span><span>No. 4,112</span></div>
  <div style="font-family:'Playfair Display',serif;font-weight:900;font-size:${w * 0.085}px;line-height:1.02;margin:${w * 0.03}px 0">ALIENS: TWO WEEKS TO GO</div>
  <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:${w * 0.02}px">${[0, 1, 2].map(() => `<div>${Array.from({ length: 7 }, (_, i) => `<div style="height:${w * 0.012}px;background:rgba(26,22,18,.45);margin:${w * 0.012}px 0;width:${88 + (i * 7) % 12}%"></div>`).join('')}</div>`).join('')}</div></div>`;
export const nurseCap = (w = 260) => `<svg viewBox="0 0 260 150" width="${w}" style="display:block;overflow:visible"><path d="M20 120 L 40 40 Q 130 0 220 40 L 240 120 Q 130 140 20 120 Z" fill="#FFFFFF" stroke="#1A1612" stroke-width="5"/><path d="M40 40 Q 130 70 220 40" fill="none" stroke="#1A1612" stroke-width="4"/><path d="M20 120 Q 130 100 240 120" fill="none" stroke="#1A1612" stroke-width="3"/><rect x="112" y="64" width="36" height="12" fill="#A4241B"/><rect x="124" y="52" width="12" height="36" fill="#A4241B"/></svg>`;
export const phoneBooking = (w = 230, { blur = true } = {}) => `<div style="width:${w}px;height:${w * 2}px;border-radius:${w * 0.15}px;background:#111;border:6px solid #2A2A2E;padding:${w * 0.055}px;box-shadow:0 24px 40px -14px rgba(0,0,0,.6)"><div style="width:100%;height:100%;border-radius:${w * 0.1}px;background:#F4F6FA;overflow:hidden;position:relative">
  <div style="height:${w * 0.34}px;background:#1E4FA0"></div>
  <svg viewBox="0 0 100 40" width="${w * 0.6}" style="position:absolute;left:${w * 0.17}px;top:${w * 0.1}px"><path d="M4 22 L 80 20 Q 96 21 96 24 Q 92 27 80 27 L 4 26 Z M40 24 L 58 24 L 44 40 L 36 40 Z M44 20 L 58 20 L 46 4 L 38 4 Z" fill="#FFFFFF"/></svg>
  <div style="padding:${w * 0.08}px;${blur ? 'filter:blur(3px)' : ''}">${[70, 90, 55, 80, 65, 90, 40].map((v, i) => `<div style="height:${w * (i === 2 ? 0.1 : 0.045)}px;background:${i === 2 ? '#1E4FA0' : '#B9C2D0'};width:${v}%;margin:${w * 0.05}px 0;border-radius:4px"></div>`).join('')}</div>
  <div style="position:absolute;left:${w * 0.1}px;right:${w * 0.1}px;bottom:${w * 0.12}px;height:${w * 0.16}px;border-radius:${w * 0.08}px;background:#E7522B"></div></div></div>`;
export const passport = (w = 220, { sleeve = false, face = 'front' } = {}) => `<div style="width:${w}px;height:${w * 1.38}px;position:relative;${sleeve ? `padding:${w * 0.05}px;background:rgba(220,235,245,.55);border:3px solid rgba(255,255,255,.8);border-radius:8px;` : ''}"><div style="width:100%;height:100%;background:#1F3B2C;border-radius:6px;border:3px solid #10221A;box-shadow:6px 8px 0 rgba(0,0,0,.4);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:${w * 0.06}px">
  <div class="mono" style="color:#D9B45A;font-size:${w * 0.08}px;letter-spacing:.2em;font-weight:700">PASSPORT</div>
  <svg viewBox="0 0 60 60" width="${w * 0.36}"><circle cx="30" cy="30" r="26" fill="none" stroke="#D9B45A" stroke-width="3"/><path d="M30 10 L35 25 L50 25 L38 34 L43 49 L30 40 L17 49 L22 34 L10 25 L25 25 Z" fill="#D9B45A"/></svg>
  <div style="width:40%;height:${w * 0.03}px;background:#D9B45A"></div></div></div>`;
export const photoBack = (w = 160) => `<div style="width:${w}px;height:${w * 1.25}px;background:#F3EEE2;border:2px solid #BDB29A;box-shadow:4px 5px 0 rgba(0,0,0,.25);display:flex;align-items:flex-end;justify-content:center;padding-bottom:${w * 0.1}px"><div class="hand" style="font-size:${w * 0.16}px;color:#6A5A40">Lagos, '82</div></div>`;
// a desk calendar page (big date), torn sheets
export const calPage = (w, top, big, sub = '', { red = false } = {}) => `<div style="width:${w}px;background:#FCF5E8;border:5px solid #1A1612;box-shadow:12px 14px 0 #1A1612;text-align:center"><div class="mono" style="background:${red ? '#A4241B' : '#1A1612'};color:#FCF5E8;font-size:${w * 0.075}px;letter-spacing:.2em;padding:${w * 0.03}px 0;font-weight:700">${top}</div><div style="font-family:'Playfair Display',serif;font-weight:900;font-size:${w * 0.42}px;line-height:1.1">${big}</div>${sub ? `<div class="mono" style="font-size:${w * 0.06}px;letter-spacing:.18em;padding-bottom:${w * 0.05}px">${sub}</div>` : ''}</div>`;
// 14 day boxes, crossed out one by one between t0 and t1
export const days = (p, n, t0, t1, { x, y, cell = 86, cols = 7, label = '' } = {}) => {
  const step = (t1 - t0) / n;
  const cells = Array.from({ length: n }, (_, i) => { const id = p.id_('dx'); const at = t0 + i * step;
    p.tl.push(`tl.fromTo("#${id}", {strokeDashoffset:200}, {strokeDashoffset:0, duration:${r3(Math.min(0.3, step))}, ease:"power2.out"}, ${r3(at)});`); if (i % 2 === 0) fx(p, S5 + 'pencil.wav', at, -24, 0.4);
    return `<div style="position:relative;width:${cell}px;height:${cell}px;border:3px solid #1A1612;background:#FCF5E8;display:flex;align-items:flex-start;justify-content:flex-start"><span class="mono" style="font-size:${cell * 0.22}px;padding:4px 6px">${i + 1}</span><svg style="position:absolute;inset:0" viewBox="0 0 100 100"><path id="${id}" d="M14 14 L86 86 M86 14 L14 86" stroke="#A4241B" stroke-width="9" fill="none" stroke-dasharray="200" style="stroke-dashoffset:200" pathLength="200"/></svg></div>`; }).join('');
  p.ev(t0); p.ev(t1);
  return `<div style="position:absolute;left:${x}px;top:${y}px">${label ? `<div class="mono" style="font-size:22px;letter-spacing:.2em;color:#A4241B;font-weight:700;margin-bottom:10px">${label}</div>` : ''}<div style="display:grid;grid-template-columns:repeat(${cols},${cell}px);gap:8px">${cells}</div></div>`;
};
// an on-air studio microphone with a lit ON AIR sign (1983 radio)
export const onAir = (p, at, { x, y, w = 420 } = {}) => { const lit = p.id_('oa');
  p.tl.push(`tl.fromTo("#${lit}", {opacity:.25}, {opacity:1, duration:0.12, ease:"none", repeat:5, yoyo:true}, ${r3(at)});`); p.ev(at); fx7(p, 'radio-tune.wav', at - 0.2, -20);
  return `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px">
    <div id="${lit}" style="margin:0 auto 20px;width:${w * 0.62}px;padding:12px 0;background:#C0281E;border:5px solid #1A1612;border-radius:10px;text-align:center;font-family:'IBM Plex Mono',monospace;font-weight:700;font-size:${w * 0.1}px;letter-spacing:.2em;color:#FFE9C4;box-shadow:0 0 0 4px #FCF5E8;opacity:.25">ON AIR</div>
    <svg viewBox="0 0 200 300" width="${w * 0.7}" style="display:block;margin:0 auto"><rect x="60" y="10" width="80" height="130" rx="40" fill="#2A2A2E" stroke="#1A1612" stroke-width="6"/>${Array.from({ length: 6 }, (_, i) => `<path d="M66 ${40 + i * 16} L134 ${40 + i * 16}" stroke="#6A6A70" stroke-width="4"/>`).join('')}<path d="M40 100 Q 40 180 100 180 Q 160 180 160 100" fill="none" stroke="#1A1612" stroke-width="8"/><rect x="92" y="180" width="16" height="80" fill="#1A1612"/><rect x="50" y="260" width="100" height="16" rx="6" fill="#1A1612"/></svg></div>`; };
// oil barrel price line falling + ballot box
export const oilChart = (p, at, { x, y, w = 760, h = 420 } = {}) => { const ln = p.id_('oc');
  p.tl.push(`tl.fromTo("#${ln}", {strokeDashoffset:1000}, {strokeDashoffset:0, duration:2.2, ease:"power1.inOut"}, ${r3(at)});`); p.ev(at); fx(p, S5 + 'pencil.wav', at, -18, 2.2);
  const pts = [[0, 0.62], [0.12, 0.6], [0.24, 0.5], [0.34, 0.2], [0.44, 0.12], [0.54, 0.18], [0.64, 0.3], [0.74, 0.46], [0.86, 0.66], [1, 0.8]].map(([a, b]) => `${r3(40 + a * (w - 80))} ${r3(30 + b * (h - 110))}`).join(' L ');
  return `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;background:#FCF5E8;border:5px solid #1A1612;box-shadow:12px 14px 0 #1A1612">
    <svg width="${w}" height="${h}" style="position:absolute;inset:0">${[0, 1, 2, 3].map((k) => `<path d="M40 ${30 + k * (h - 110) / 3} L ${w - 40} ${30 + k * (h - 110) / 3}" stroke="rgba(26,22,18,.15)" stroke-width="2"/>`).join('')}
    <path id="${ln}" d="M ${pts}" pathLength="1000" fill="none" stroke="#A4241B" stroke-width="8" stroke-linejoin="round" stroke-dasharray="1000" style="stroke-dashoffset:1000"/></svg>
    <div class="elite" style="position:absolute;left:40px;right:40px;bottom:16px;display:flex;justify-content:space-between;font-size:24px"><span>1970</span><span>1974</span><span>1979</span><span>1983</span></div>
    <div class="mono" style="position:absolute;left:44px;top:8px;font-size:18px;letter-spacing:.18em;color:#A4241B;font-weight:700">NIGERIA · OIL MONEY (ILLUSTRATIVE)</div></div>`; };
export const barrel = (w = 160) => `<svg viewBox="0 0 120 160" width="${w}" style="display:block"><rect x="10" y="10" width="100" height="140" rx="14" fill="#2C5E8E" stroke="#1A1612" stroke-width="6"/><path d="M10 50 L110 50 M10 110 L110 110" stroke="#1A1612" stroke-width="6"/><circle cx="80" cy="28" r="7" fill="#1A1612"/></svg>`;
export const ballotBox = (w = 200) => `<svg viewBox="0 0 200 180" width="${w}" style="display:block"><rect x="20" y="50" width="160" height="120" fill="#F2F2F2" stroke="#1A1612" stroke-width="6"/><rect x="70" y="44" width="60" height="12" fill="#1A1612"/><path d="M84 10 L120 10 L120 52 L84 52 Z" fill="#FCF5E8" stroke="#1A1612" stroke-width="4"/><path d="M90 30 L100 40 L114 18" stroke="#A4241B" stroke-width="5" fill="none"/><path d="M20 100 L180 100" stroke="#1A6B3A" stroke-width="10"/></svg>`;
// occupations as simple cut-out icons
const ICO = {
  teacher: `<rect x="10" y="20" width="140" height="90" fill="#24513A" stroke="#1A1612" stroke-width="6"/><path d="M30 50 L80 50 M30 70 L110 70 M30 90 L70 90" stroke="#FCF5E8" stroke-width="5"/><path d="M40 110 L30 150 M120 110 L130 150" stroke="#1A1612" stroke-width="6"/>`,
  mason: `<path d="M20 120 L90 50 L120 80 L50 150 Z" fill="#B0B4B8" stroke="#1A1612" stroke-width="6"/><rect x="100" y="20" width="22" height="70" rx="6" transform="rotate(45 111 55)" fill="#8B5A2B" stroke="#1A1612" stroke-width="5"/>${[0, 1, 2].map((r) => [0, 1].map((c) => `<rect x="${10 + c * 70 + (r % 2) * 30}" y="${118 + r * 0}" width="0" height="0"/>`).join('')).join('')}`,
  driver: `<circle cx="80" cy="80" r="62" fill="none" stroke="#1A1612" stroke-width="14"/><circle cx="80" cy="80" r="14" fill="#1A1612"/><path d="M80 80 L80 142 M80 80 L22 62 M80 80 L138 62" stroke="#1A1612" stroke-width="12"/>`,
  seamstress: `<path d="M20 130 L140 130 L140 115 L60 115 L60 60 L120 60 L120 40 L40 40 L40 115 L20 115 Z" fill="#3A3A3E" stroke="#1A1612" stroke-width="5"/><path d="M100 60 L100 100" stroke="#C8C8C8" stroke-width="5"/><circle cx="128" cy="50" r="10" fill="#C8962F" stroke="#1A1612" stroke-width="4"/>`,
  trader: `<ellipse cx="80" cy="110" rx="70" ry="30" fill="#C8962F" stroke="#1A1612" stroke-width="6"/><path d="M10 110 Q 80 160 150 110" fill="#B07A22" stroke="#1A1612" stroke-width="6"/>${[[40, 92], [70, 80], [100, 88], [124, 96], [56, 70], [88, 64]].map(([a, b], i) => `<circle cx="${a}" cy="${b}" r="16" fill="${['#E8A33D', '#5E8C31', '#C0392B'][i % 3]}" stroke="#1A1612" stroke-width="4"/>`).join('')}`,
  nurse: `<path d="M20 120 L 34 50 Q 80 24 126 50 L 140 120 Q 80 136 20 120 Z" fill="#FFFFFF" stroke="#1A1612" stroke-width="6"/><rect x="66" y="66" width="28" height="10" fill="#A4241B"/><rect x="75" y="57" width="10" height="28" fill="#A4241B"/>`,
};
export const job = (k, w = 150, label) => `<div style="width:${w + 40}px;text-align:center"><div style="background:#FCF5E8;border:4px solid #1A1612;border-radius:50%;width:${w + 30}px;height:${w + 30}px;display:flex;align-items:center;justify-content:center;box-shadow:6px 8px 0 #1A1612;margin:0 auto"><svg viewBox="0 0 160 160" width="${w}">${ICO[k]}</svg></div>${label ? `<div class="mono" style="font-size:20px;letter-spacing:.14em;font-weight:700;margin-top:12px">${label}</div>` : ''}</div>`;

// ---- greyscale 1983 reconstruction pieces (silhouettes, never faces) ------------------------------------------
export const lorry = (w = 900, { load = true, col = '#1C1A17' } = {}) => `<svg viewBox="0 0 900 460" width="${w}" style="display:block;overflow:visible">
  ${load ? `<rect x="250" y="40" width="560" height="60" rx="18" fill="#8E8A82" stroke="${col}" stroke-width="6"/><rect x="270" y="0" width="500" height="50" rx="16" fill="#A7A39A" stroke="${col}" stroke-width="6"/>
  ${Array.from({ length: 6 }, (_, i) => `<rect x="${262 + i * 92}" y="100" width="84" height="70" fill="${['#77736C', '#5F5B55', '#8A867E'][i % 3]}" stroke="${col}" stroke-width="5"/><path d="M${262 + i * 92} 120 L ${346 + i * 92} 120 M${262 + i * 92} 145 L ${346 + i * 92} 145 M${284 + i * 92} 100 L ${284 + i * 92} 170 M${316 + i * 92} 100 L ${316 + i * 92} 170" stroke="rgba(255,255,255,.35)" stroke-width="4"/>`).join('')}
  <path d="M250 30 L 820 170 M820 30 L 250 170 M 520 0 L 520 170" stroke="#3B3833" stroke-width="5" fill="none"/>` : ''}
  <rect x="240" y="170" width="590" height="160" fill="#4A4743" stroke="${col}" stroke-width="7"/>${Array.from({ length: 6 }, (_, i) => `<path d="M${240 + i * 100} 170 L ${240 + i * 100} 330" stroke="${col}" stroke-width="4"/>`).join('')}
  <path d="M40 330 L 40 230 Q 40 190 80 180 L 200 170 L 240 170 L 240 330 Z" fill="#3A3734" stroke="${col}" stroke-width="7"/><path d="M70 230 L 90 190 L 200 184 L 200 240 Z" fill="#A9B3B8" stroke="${col}" stroke-width="5"/>
  <rect x="20" y="320" width="830" height="36" fill="${col}"/>
  ${[150, 600, 740].map((cx) => `<circle cx="${cx}" cy="380" r="58" fill="${col}"/><circle cx="${cx}" cy="380" r="22" fill="#77736C"/>`).join('')}</svg>`;
export const bagStack = (p, n, w, { gray = true, seed = 3 } = {}) => { const R = mul(seed);
  return Array.from({ length: n }, (_, i) => `<div style="position:absolute;left:${(i % 4) * w * 0.82 + (Math.floor(i / 4) % 2) * w * 0.4}px;top:${-Math.floor(i / 4) * w * 0.7}px;transform:rotate(${r3((R() - 0.5) * 8)}deg)">${bagImg(p, w, { gray })}</div>`).join(''); };
export const sandal = (w = 120) => `<svg viewBox="0 0 120 60" width="${w}" style="display:block"><path d="M6 40 Q 10 20 40 18 L 96 16 Q 116 18 114 34 Q 110 50 80 50 L 20 52 Q 6 52 6 40 Z" fill="#5A4636" stroke="#1A1612" stroke-width="4"/><path d="M36 20 Q 50 2 66 18 M60 18 Q 74 4 88 17" stroke="#1A1612" stroke-width="6" fill="none"/></svg>`;
export const mattress = (w = 400) => `<svg viewBox="0 0 400 90" width="${w}" style="display:block"><rect x="4" y="10" width="392" height="70" rx="22" fill="#9C978E" stroke="#1A1612" stroke-width="6"/>${[80, 160, 240, 320].map((x) => `<circle cx="${x}" cy="45" r="6" fill="#5F5B55"/>`).join('')}<path d="M60 4 L 60 86 M340 4 L 340 86" stroke="#3B3833" stroke-width="6"/></svg>`;
// a dusty road with a border barrier (the boom can lift)
export const barrierSvg = (id, w = 900) => `<svg viewBox="0 0 900 360" width="${w}" style="display:block;overflow:visible"><rect x="100" y="120" width="40" height="240" fill="#1A1612"/><rect x="86" y="110" width="68" height="40" fill="#A4241B" stroke="#1A1612" stroke-width="5"/>
  <g id="${id}" style="transform-origin:120px 130px"><rect x="120" y="118" width="720" height="26" fill="#F2F2F2" stroke="#1A1612" stroke-width="5"/>${Array.from({ length: 9 }, (_, i) => `<rect x="${150 + i * 80}" y="121" width="40" height="20" fill="#A4241B"/>`).join('')}</g>
  <rect x="820" y="140" width="22" height="220" fill="#1A1612"/></svg>`;

// ---- 1969 / the Moon --------------------------------------------------------------------------------------------
export const permitForm = (w = 560) => `<div style="width:${w}px;background:#F4EEDC;border:3px solid #1A1612;box-shadow:12px 14px 0 rgba(26,22,18,.7);padding:${w * 0.05}px">
  <div class="mono" style="text-align:center;font-size:${w * 0.03}px;letter-spacing:.24em;font-weight:700">GHANA IMMIGRATION SERVICE</div>
  <div style="font-family:'Playfair Display',serif;font-weight:900;text-align:center;font-size:${w * 0.06}px;margin:${w * 0.02}px 0 ${w * 0.04}px">RESIDENCE PERMIT · APPLICATION</div>
  ${['NAME', 'NATIONALITY', 'ADDRESS IN GHANA', 'YEARS RESIDENT', 'OCCUPATION'].map((l) => `<div style="display:flex;align-items:flex-end;gap:12px;margin:${w * 0.022}px 0"><span class="elite" style="font-size:${w * 0.032}px;white-space:nowrap">${l}</span><span style="flex:1;border-bottom:2px dotted #1A1612;height:${w * 0.03}px"></span></div>`).join('')}
  <div style="display:flex;justify-content:space-between;margin-top:${w * 0.05}px"><div style="width:${w * 0.2}px;height:${w * 0.24}px;border:2px dashed #1A1612;display:flex;align-items:center;justify-content:center" class="mono"><span style="font-size:${w * 0.024}px">PHOTO</span></div><div style="width:${w * 0.28}px;height:${w * 0.28}px;border-radius:50%;border:4px double rgba(164,36,27,.8);display:flex;align-items:center;justify-content:center;transform:rotate(-12deg)"><span class="mono" style="color:rgba(164,36,27,.85);font-size:${w * 0.026}px;text-align:center;font-weight:700">MINISTRY<br>OF THE<br>INTERIOR</span></div></div></div>`;
export const moonScene = (p, t0, t1, { seed = 12, footAt = null, flagAt = null } = {}) => { const R = mul(seed), id = p.id_('mn');
  const stars = Array.from({ length: 140 }, () => `<circle cx="${r3(R() * 1920)}" cy="${r3(R() * 560)}" r="${r3(0.8 + R() * 2.2)}" fill="#FFFFFF" opacity="${r3(0.3 + R() * 0.7)}"/>`).join('');
  const craters = Array.from({ length: 22 }, () => { const cx = R() * 1920, cy = 640 + R() * 440, rx = 30 + R() * 120; return `<ellipse cx="${r3(cx)}" cy="${r3(cy)}" rx="${r3(rx)}" ry="${r3(rx * 0.28)}" fill="#7E7E80" stroke="#5E5E60" stroke-width="3"/>`; }).join('');
  p.tl.push(`tl.fromTo("#${id}", {scale:1.08, x:-30}, {scale:1, x:20, duration:${r3(t1 - t0 + 0.6)}, ease:"none"}, ${r3(t0)});`);
  let extra = '';
  if (footAt != null) { const f = p.id_('ft'); p.tl.push(`tl.fromTo("#${f}", {opacity:0, scale:1.3}, {opacity:1, scale:1, duration:${SP.snappy}, ease:"sp-snappy"}, ${r3(footAt)});`); p.ev(footAt); fx7(p, 'drum-hit.wav', footAt, -22);
    extra += `<g id="${f}" style="opacity:0;transform-origin:1180px 900px"><path d="M1140 880 Q 1150 840 1190 846 Q 1226 852 1222 890 Q 1218 930 1180 936 Q 1140 930 1140 880 Z" fill="#5A5A5C"/>${Array.from({ length: 6 }, (_, i) => `<path d="M${1146 + i * 13} 868 L ${1146 + i * 13} 920" stroke="#3E3E40" stroke-width="5"/>`).join('')}</g>`; }
  if (flagAt != null) { const f = p.id_('mf'); p.tl.push(`tl.fromTo("#${f}", {scaleY:0}, {scaleY:1, duration:${SP.default}, ease:"sp-default"}, ${r3(flagAt)});`); p.ev(flagAt);
    extra += `<g id="${f}" style="transform-origin:1500px 820px"><rect x="1496" y="560" width="8" height="260" fill="#D8D8D8"/><rect x="1504" y="562" width="190" height="10" fill="#D8D8D8"/><g transform="translate(1504 572)">${Array.from({ length: 7 }, (_, i) => `<rect x="0" y="${i * 16}" width="190" height="16" fill="${i % 2 ? '#FFFFFF' : '#B22234'}"/>`).join('')}<rect x="0" y="0" width="80" height="64" fill="#3C3B6E"/></g></g>`; }
  return `<div style="position:absolute;inset:0;background:#05060A;overflow:hidden"><svg id="${id}" width="1920" height="1080" viewBox="0 0 1920 1080" style="position:absolute;inset:0;transform-origin:50% 60%">${stars}
    <circle cx="1620" cy="190" r="70" fill="#3F7FD0"/><path d="M1580 160 Q 1620 150 1640 190 Q 1610 230 1590 210 Z" fill="#6FAF5A"/>
    <path d="M0 620 Q 300 590 640 615 Q 1000 640 1300 600 Q 1640 570 1920 610 L1920 1080 L0 1080 Z" fill="#A4A4A6"/>${craters}${extra}
    <g transform="translate(330 470)"><path d="M0 150 L 30 60 L 170 60 L 200 150 Z" fill="#C9A646" stroke="#1A1612" stroke-width="5"/><rect x="40" y="0" width="120" height="70" fill="#B8B8BA" stroke="#1A1612" stroke-width="5"/><path d="M10 150 L -20 200 M190 150 L 220 200 M40 150 L 30 205 M160 150 L 170 205" stroke="#1A1612" stroke-width="6"/></g></svg></div>`;
};
export const rocket = (p, t0, { x = 1300, y = 120, h = 760, boltsAt = [] } = {}) => { const id = p.id_('rk');
  const bolts = boltsAt.map((t, k) => { const b = p.id_('bt'); p.tl.push(`tl.fromTo("#${b}", {opacity:0}, {opacity:1, duration:0.04, ease:"none", repeat:3, yoyo:true}, ${r3(t)});`); p.ev(t); fx(p, S5 + 'thunder.wav', t, -10);
    return `<path id="${b}" d="M${k ? 60 : 340} -40 L ${k ? 120 : 280} 120 L ${k ? 90 : 310} 130 L ${k ? 170 : 230} 300" stroke="#FFF7B0" stroke-width="10" fill="none" style="opacity:0;filter:drop-shadow(0 0 10px #FFF)"/>`; }).join('');
  p.tl.push(`tl.fromTo("#${id}-r", {y:120}, {y:-160, duration:6, ease:"power1.in"}, ${r3(t0)});`); fx7(p, 'jet.wav', t0, -18);
  return `<svg style="position:absolute;left:${x - 200}px;top:${y}px;overflow:visible" width="400" height="${h}" viewBox="0 0 400 ${h}"><g id="${id}-r"><path d="M200 0 L 230 80 L 230 520 L 170 520 L 170 80 Z" fill="#F4F4F4" stroke="#1A1612" stroke-width="6"/><path d="M170 200 L 230 200 M170 330 L 230 330 M170 440 L 230 440" stroke="#1A1612" stroke-width="5"/><path d="M170 470 L 140 540 L 170 520 Z M230 470 L 260 540 L 230 520 Z" fill="#1A1612"/>
    <path d="M178 520 Q 200 640 222 520 Z" fill="#FFB03A"/><path d="M186 520 Q 200 600 214 520 Z" fill="#FFF0A0"/></g>${bolts}</svg>`; };
// rain streaks over a stormy sky panel
export const stormSky = (seed = 4) => { const R = mul(seed); return `<div style="position:absolute;inset:0;background:linear-gradient(180deg,#2B3038,#4A515C 70%,#5D646E)"></div><svg style="position:absolute;inset:0" width="1920" height="1080">${Array.from({ length: 160 }, () => { const x = R() * 1920, y = R() * 1080; return `<path d="M${r3(x)} ${r3(y)} L ${r3(x - 14)} ${r3(y + 44)}" stroke="rgba(220,230,240,.35)" stroke-width="2"/>`; }).join('')}</svg>`; };

// ---- now: departure board, envelopes, clock --------------------------------------------------------------------
export const departures = (p, at, rows, { x, y, w = 820, blur = 0 } = {}) => { const body = rows.map(([dest, time, gate], i) => { const id = p.id_('dp'); p.tl.push(`tl.fromTo("#${id}", {rotationX:90}, {rotationX:0, duration:0.35, ease:"sp-snappy"}, ${r3(at + 0.15 * i)});`);
    return `<div id="${id}" style="display:grid;grid-template-columns:2fr 1fr 1fr;gap:10px;padding:10px 16px;border-bottom:2px solid #2C2C30;transform-origin:50% 50%"><span>${dest}</span><span style="color:#FFD23F">${time}</span><span>${gate}</span></div>`; }).join('');
  p.ev(at); for (let k = 0; k < rows.length; k++) fx(p, S5 + 'tick.wav', at + 0.15 * k, -20);
  return `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;background:#121216;border:8px solid #2C2C30;border-radius:12px;box-shadow:0 30px 50px -16px rgba(0,0,0,.6);font-family:'IBM Plex Mono',monospace;font-weight:700;font-size:34px;color:#F2F2F2;letter-spacing:.08em;${blur ? `filter:blur(${blur}px)` : ''}"><div style="display:grid;grid-template-columns:2fr 1fr 1fr;gap:10px;padding:12px 16px;background:#FFD23F;color:#121216;font-size:24px"><span>DEPARTURES</span><span>TIME</span><span>GATE</span></div>${body}</div>`; };
export const envelope = (city, w = 230) => `<div style="width:${w}px;height:${w * 0.62}px;background:#F1E6CC;border:4px solid #1A1612;position:relative;box-shadow:6px 8px 0 rgba(26,22,18,.6)"><svg viewBox="0 0 100 62" width="${w}" height="${w * 0.62}" preserveAspectRatio="none" style="position:absolute;inset:0"><path d="M0 0 L50 36 L100 0" fill="none" stroke="#1A1612" stroke-width="1.6"/></svg><div class="mono" style="position:absolute;left:0;right:0;bottom:${w * 0.05}px;text-align:center;font-size:${w * 0.09}px;font-weight:700;letter-spacing:.12em">${city}</div><div style="position:absolute;right:${w * 0.05}px;top:${w * 0.05}px;width:${w * 0.14}px;height:${w * 0.17}px;background:#A4241B;border:2px dashed #FCF5E8"></div></div>`;
export const clock90 = (p, t0, dur, { x, y, w = 420 } = {}) => { const hd = p.id_('ck'); const n = 90;
  p.tl.push(`tl.fromTo("#${hd}", {rotation:0}, {rotation:360, duration:${r3(dur)}, ease:"none"}, ${r3(t0)});`); p.ev(t0);
  for (let t = t0; t < t0 + dur; t += 0.5) fx(p, S5 + 'tick.wav', t, -22);
  const ticks = Array.from({ length: n }, (_, i) => `<path d="M200 ${i % 10 ? 22 : 12} L200 40" stroke="#1A1612" stroke-width="${i % 10 ? 3 : 6}" transform="rotate(${r3(i * 4)} 200 200)"/>`).join('');
  return `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${w}px"><svg viewBox="0 0 400 400" width="${w}" height="${w}"><circle cx="200" cy="200" r="190" fill="#FCF5E8" stroke="#1A1612" stroke-width="10"/>${ticks}<text x="200" y="250" text-anchor="middle" font-family="Playfair Display" font-weight="900" font-size="90" fill="#A4241B">90</text><text x="200" y="290" text-anchor="middle" font-family="IBM Plex Mono" font-weight="700" font-size="22" letter-spacing="5" fill="#1A1612">DAYS</text></svg>
    <div id="${hd}" style="position:absolute;inset:0;transform-origin:50% 50%"><svg viewBox="0 0 400 400" width="${w}" height="${w}"><path d="M200 200 L200 46" stroke="#A4241B" stroke-width="8" stroke-linecap="round"/><circle cx="200" cy="200" r="14" fill="#1A1612"/></svg></div></div>`; };
// a balance scale (the choice Aba is weighing)
export const scale = (id, w = 520) => `<svg viewBox="0 0 520 420" width="${w}" style="display:block;overflow:visible"><rect x="250" y="60" width="20" height="320" fill="#8B6A2E" stroke="#1A1612" stroke-width="5"/><rect x="170" y="370" width="180" height="30" rx="8" fill="#8B6A2E" stroke="#1A1612" stroke-width="5"/>
  <g id="${id}" style="transform-origin:260px 70px"><rect x="40" y="62" width="440" height="16" rx="6" fill="#C8962F" stroke="#1A1612" stroke-width="5"/><path d="M60 78 L 20 200 M60 78 L 100 200 M460 78 L 420 200 M460 78 L 500 200" stroke="#1A1612" stroke-width="4"/><path d="M10 200 Q 60 240 110 200 Z M410 200 Q 460 240 510 200 Z" fill="#C8962F" stroke="#1A1612" stroke-width="5"/></g><circle cx="260" cy="70" r="16" fill="#C8962F" stroke="#1A1612" stroke-width="5"/></svg>`;
export const braille = (w = 420) => { const R = mul(9); return `<div style="width:${w}px;height:${w * 0.7}px;background:#F2EEE4;border:4px solid #1A1612;box-shadow:8px 10px 0 rgba(26,22,18,.6);padding:${w * 0.06}px;display:grid;grid-template-columns:repeat(9,1fr);gap:${w * 0.02}px">${Array.from({ length: 54 }, () => `<svg viewBox="0 0 20 30" width="${w * 0.07}">${[[5, 5], [15, 5], [5, 15], [15, 15], [5, 25], [15, 25]].filter(() => R() > 0.5).map(([a, b]) => `<circle cx="${a}" cy="${b}" r="3.4" fill="#BDB49E" stroke="#8F866F" stroke-width="1"/>`).join('')}</svg>`).join('')}</div>`; };
export const sink = (w = 900) => `<svg viewBox="0 0 900 520" width="${w}" style="display:block"><rect x="0" y="0" width="900" height="520" fill="#DDE6E4"/>${Array.from({ length: 6 }, (_, i) => `<path d="M0 ${i * 90} L900 ${i * 90}" stroke="#C3CFCC" stroke-width="3"/>`).join('')}${Array.from({ length: 9 }, (_, i) => `<path d="M${i * 110} 0 L${i * 110} 520" stroke="#C3CFCC" stroke-width="3"/>`).join('')}
  <path d="M120 300 L 780 300 L 730 470 Q 450 520 170 470 Z" fill="#F7FAFA" stroke="#1A1612" stroke-width="7"/><ellipse cx="450" cy="420" rx="26" ry="9" fill="#5A6468"/><path d="M450 120 L450 200 Q 450 230 420 230" fill="none" stroke="#9AA4A8" stroke-width="26" stroke-linecap="round"/><rect x="420" y="90" width="60" height="40" rx="10" fill="#9AA4A8" stroke="#1A1612" stroke-width="5"/></svg>`;
export const plane = (w = 300, col = '#1A1612') => `<svg viewBox="0 0 300 120" width="${w}" style="display:block"><path d="M10 60 L 260 54 Q 296 58 296 64 Q 290 72 260 72 L 10 70 Z" fill="${col}"/><path d="M110 64 L 170 64 L 120 118 L 96 118 Z M120 58 L 170 58 L 130 4 L 106 4 Z M14 62 L 4 26 L 30 26 L 50 62 Z" fill="${col}"/></svg>`;
// a word-keyed red underline that springs across a phrase as the voice says it (a beat inside a long read)
export const mk = (p, html, at, col = '#A4241B') => { const id = p.id_('mk');
  p.tl.push(`tl.fromTo("#${id}", {scaleX:0}, {scaleX:1, duration:${SP.snappy}, ease:"sp-snappy"}, ${r3(at)});`); p.ev(at);
  return `<span style="position:relative;display:inline">${html}<span id="${id}" style="position:absolute;left:0;right:0;bottom:-2px;height:7px;background:${col};transform:scaleX(0);transform-origin:0 50%"></span></span>`; };
