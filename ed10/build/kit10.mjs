// Edition 10 kit — "The Gold in the River". Drawn props on the Ed3 paper look (cut-outs, ink outlines, hard shadows):
// two tall glasses (clear / cocoa-brown), the Fomena paper, a share certificate, law documents, shovel → excavator,
// pan → dredge, a pollution gauge, an alarm bell, a balance, a clay pot, hands (never faces), a road sign, a TV,
// a newspaper. Seeded only; springs for every enter.
import fs from 'node:fs';
import { SP } from '/home/user/gcp/build/lib.mjs';
import { fx, r3, SFX1 } from '/home/user/gcp/ed5/build/ed5.mjs';
import * as M from '/home/user/gcp/ed5/build/maps.mjs';
import { mul, loop } from '/home/user/gcp/ed6/build/kit6.mjs';
import { pop, INK, RED, GOLD, CREAM } from '/home/user/gcp/ed8/build/kit8.mjs';
export { pop, INK, RED, GOLD, CREAM, loop, mul };
export const SFX10 = '/home/user/gcp/ed10/media/sfx';
export const fx10 = (p, f, at, db = -16, len) => fx(p, `${SFX10}/${f}`, at, db, len);
export const fx9 = (p, f, at, db = -16, len) => fx(p, `/home/user/gcp/ed9/media/sfx/${f}`, at, db, len);
export const S1 = (f) => '/home/user/gcp/ed1/media/sfx/' + f;
export const S5 = (f) => '/home/user/gcp/ed5/media/sfx/' + f;
export const S6 = (f) => '/home/user/gcp/ed6/media/sfx/' + f;
export const S8 = (f) => '/home/user/gcp/ed8/media/sfx/' + f;
export const FLAGF = (k) => `/home/user/gcp/ed10/media/real/flags/${k}.png`;
export const BROWN = '#7A4E24', MUD = '#8C5A2B', WATER = '#CFE3EA', GREEN = '#1F6B3A';

// a tall glass of water; brown = river water. Optional id on the liquid (for a fill / ripple)
export const glass = (w = 160, { brown = false, id = '', level = 0.82 } = {}) => { const h = w * 2.1, top = h * (1 - level);
  return `<svg viewBox="0 0 100 210" width="${w}" style="display:block;overflow:visible">
  <defs><clipPath id="gc${id || (brown ? 'b' : 'c')}${w}"><path d="M8 6 L92 6 L84 202 L16 202 Z"/></clipPath></defs>
  <g clip-path="url(#gc${id || (brown ? 'b' : 'c')}${w})"><rect ${id ? `id="${id}"` : ''} x="0" y="${r3(top * 210 / h)}" width="100" height="210" fill="${brown ? MUD : WATER}" opacity="${brown ? 1 : 0.75}"/>
  ${brown ? `<rect x="0" y="${r3(top * 210 / h + 120)}" width="100" height="90" fill="#5E3A18" opacity=".7"/>${[18, 40, 62, 30, 75].map((x, i) => `<circle cx="${x}" cy="${150 + (i * 13) % 40}" r="${1.5 + (i % 3)}" fill="#4A2C10"/>`).join('')}` : `<path d="M22 ${r3(top * 210 / h + 20)} V196" stroke="#FFFFFF" stroke-width="6" opacity=".6" stroke-linecap="round"/>`}</g>
  <path d="M8 6 L92 6 L84 202 L16 202 Z" fill="none" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
  <path d="M8 ${r3(top * 210 / h)} Q50 ${r3(top * 210 / h + 6)} 92 ${r3(top * 210 / h)}" fill="none" stroke="${INK}" stroke-width="2.5" opacity=".7"/></svg>`; };

// a folded yellowed paper stamped FOMENA · 1874 (the Ed1 treaty), typed lines
export const fomena = (w = 520, { id = '' } = {}) => `<div ${id ? `id="${id}"` : ''} style="width:${w}px;background:#EAD9A6;border:4px solid ${INK};box-shadow:12px 14px 0 ${INK};padding:${Math.round(w / 16)}px ${Math.round(w / 13)}px;position:relative">
  <div style="position:absolute;left:0;right:0;top:50%;height:3px;background:rgba(90,60,20,.35)"></div>
  <div class="elite" style="font-size:${Math.round(w / 20)}px;letter-spacing:.06em;text-align:center">TREATY OF PEACE</div>
  <div class="elite" style="font-size:${Math.round(w / 30)}px;text-align:center;margin:6px 0 14px">between Her Majesty and the King of Ashantee</div>
  ${[96, 88, 94, 70, 90, 82].map((x) => `<div style="height:${Math.round(w / 60)}px;width:${x}%;background:#B9A577;margin:${Math.round(w / 50)}px 0"></div>`).join('')}
  <div class="elite" style="font-size:${Math.round(w / 26)}px;margin-top:10px">… 50,000 ounces of approved gold …</div>
  <div style="position:absolute;right:${Math.round(w / 14)}px;bottom:${Math.round(w / 16)}px;transform:rotate(-9deg);border:5px solid ${RED};color:${RED};font-family:'IBM Plex Mono',monospace;font-weight:700;font-size:${Math.round(w / 17)}px;letter-spacing:.12em;padding:4px 12px;opacity:.9">FOMENA · 1874</div></div>`;

// an 1897 share certificate (typed, ornamental border)
export const share = (w = 640) => `<div style="width:${w}px;background:#F2E7C6;border:5px solid ${INK};box-shadow:14px 16px 0 ${INK};padding:14px"><div style="border:3px double #6B5A30;outline:6px solid #D9C48C;outline-offset:-14px;padding:${Math.round(w / 18)}px;text-align:center">
  <div class="mono" style="font-size:${Math.round(w / 34)}px;letter-spacing:.24em;color:#6B5A30">INCORPORATED · LONDON · JUNE 1897</div>
  <div style="font-family:'Playfair Display',serif;font-weight:900;font-size:${Math.round(w / 15)}px;line-height:1.05;margin:10px 0">Ashanti Goldfields Corporation Ltd</div>
  <div class="elite" style="font-size:${Math.round(w / 30)}px">Share Certificate · Concession at Obuasi</div>
  <div style="display:flex;justify-content:space-between;align-items:center;margin-top:${Math.round(w / 22)}px"><div style="width:${Math.round(w / 6)}px;height:${Math.round(w / 6)}px;border-radius:50%;border:4px solid ${GOLD};background:radial-gradient(circle,#F3D78A,#C8962F)"></div>
  <div class="elite" style="font-size:${Math.round(w / 22)}px">ONE POUND · £1</div><div class="elite" style="font-size:${Math.round(w / 30)}px">No. 01897</div></div></div></div>`;

// a law document (PNDC 1989), title + typed lines
export const lawDoc = (w = 400, title = '', sub = '') => `<div style="width:${w}px;background:#FFFDF6;border:4px solid ${INK};box-shadow:10px 12px 0 ${INK};padding:22px 26px">
  <div class="mono" style="font-size:${Math.round(w / 22)}px;letter-spacing:.2em;color:${RED};font-weight:700">PNDC · 1989</div>
  <div style="font-family:'Playfair Display',serif;font-weight:900;font-size:${Math.round(w / 11)}px;line-height:1.05;margin:8px 0 10px">${title}</div>
  <div style="font-family:'Playfair Display',serif;font-style:italic;font-size:${Math.round(w / 17)}px;line-height:1.2">${sub}</div>
  ${[92, 86, 70].map((x) => `<div style="height:10px;width:${x}%;background:#DDD3BB;margin:12px 0"></div>`).join('')}</div>`;

// a shovel and an excavator arm; a pan and a floating dredge (cut-out silhouettes)
export const shovel = (w = 200) => `<svg viewBox="0 0 120 300" width="${w}" style="display:block;overflow:visible"><path d="M56 10 H64 V200 H56 Z" fill="#9C6B3A" stroke="${INK}" stroke-width="5"/><path d="M40 10 H80 V24 H40 Z" fill="#6B4A2A" stroke="${INK}" stroke-width="5"/><path d="M30 200 H90 L86 260 Q60 296 34 260 Z" fill="#9AA0A6" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/></svg>`;
export const excavator = (w = 520) => `<svg viewBox="0 0 520 320" width="${w}" style="display:block;overflow:visible">
  <rect x="20" y="250" width="260" height="50" rx="25" fill="#3A3530" stroke="${INK}" stroke-width="6"/>${[60, 110, 160, 210, 250].map((x) => `<circle cx="${x}" cy="275" r="14" fill="#6B6258" stroke="${INK}" stroke-width="4"/>`).join('')}
  <path d="M40 160 H230 V250 H40 Z" fill="#E8B41E" stroke="${INK}" stroke-width="6"/><path d="M60 100 H160 V160 H60 Z" fill="#E8B41E" stroke="${INK}" stroke-width="6"/><path d="M72 112 H148 V150 H72 Z" fill="#9FC3CF" stroke="${INK}" stroke-width="4"/>
  <path d="M200 170 L360 60 L380 84 L224 196 Z" fill="#E8B41E" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M360 60 L470 150 L450 170 L350 88 Z" fill="#E8B41E" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M450 150 L500 170 L480 230 Q440 240 420 200 Z" fill="#6B6258" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/></svg>`;
export const pan = (w = 260) => `<svg viewBox="0 0 260 110" width="${w}" style="display:block;overflow:visible"><ellipse cx="130" cy="40" rx="122" ry="30" fill="#5A4636" stroke="${INK}" stroke-width="6"/><path d="M8 40 Q130 150 252 40" fill="#4A382A" stroke="${INK}" stroke-width="6"/><ellipse cx="130" cy="42" rx="90" ry="18" fill="#7A5E44"/>${[110, 128, 146, 138].map((x, i) => `<circle cx="${x}" cy="${44 + (i % 2) * 6}" r="4" fill="${GOLD}" stroke="${INK}" stroke-width="1.5"/>`).join('')}</svg>`;
export const dredge = (w = 560) => `<svg viewBox="0 0 560 300" width="${w}" style="display:block;overflow:visible">
  <path d="M0 240 Q70 222 140 240 T280 240 T420 240 T560 240 V300 H0 Z" fill="${MUD}" stroke="${INK}" stroke-width="5"/>
  <path d="M60 200 H460 L430 248 H90 Z" fill="#B0A89A" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M140 110 H330 V200 H140 Z" fill="#E7E1D3" stroke="${INK}" stroke-width="6"/><path d="M160 130 H210 V170 H160 Z M240 130 H300 V170 H240 Z" fill="#7A8B92" stroke="${INK}" stroke-width="4"/>
  <path d="M120 110 H350 L330 84 H140 Z" fill="${RED}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M270 60 V110" stroke="${INK}" stroke-width="12"/><path d="M380 200 L540 150 L548 170 L392 222 Z" fill="#6B6258" stroke="${INK}" stroke-width="5"/>
  <path d="M520 168 Q530 220 510 260" stroke="#5E3A18" stroke-width="16" fill="none" stroke-linecap="round"/></svg>`;

// a semicircular gauge; needle id rotates from -90 (0%) to +90 (100%)
export const gauge = (w = 520, { id, label = 'WATER BODIES POLLUTED' } = {}) => `<div style="width:${w}px;background:${CREAM};border:6px solid ${INK};box-shadow:14px 16px 0 ${INK};padding:20px 24px 18px;text-align:center">
  <svg viewBox="0 0 400 220" width="${w - 48}" style="display:block;overflow:visible">
  <path d="M30 200 A170 170 0 0 1 370 200" fill="none" stroke="#D8CDB2" stroke-width="34"/>
  <path d="M30 200 A170 170 0 0 1 370 200" fill="none" stroke="${MUD}" stroke-width="34" pathLength="100" stroke-dasharray="60 100"/>
  ${[0, 25, 50, 75, 100].map((v) => { const a = Math.PI * (1 - v / 100); return `<path d="M${r3(200 + 130 * Math.cos(a))} ${r3(200 - 130 * Math.sin(a))} L${r3(200 + 148 * Math.cos(a))} ${r3(200 - 148 * Math.sin(a))}" stroke="${INK}" stroke-width="4"/>`; }).join('')}
  <g id="${id}" style="transform-origin:200px 200px"><path d="M196 200 L200 52 L204 200 Z" fill="${RED}" stroke="${INK}" stroke-width="3"/></g><circle cx="200" cy="200" r="16" fill="${INK}"/></svg>
  <div class="mono" style="font-size:${Math.round(w / 24)}px;font-weight:700;letter-spacing:.16em;margin-top:6px">${label}</div></div>`;

// an old electric alarm bell (dome + striker); id on the dome for shaking
export const bell = (w = 320, { id = '', lamp = '' } = {}) => `<svg viewBox="0 0 320 320" width="${w}" style="display:block;overflow:visible">
  <rect x="120" y="10" width="80" height="60" rx="8" fill="#5A5A5A" stroke="${INK}" stroke-width="6"/>
  ${lamp ? `<circle id="${lamp}" cx="160" cy="40" r="14" fill="${RED}" stroke="${INK}" stroke-width="4"/>` : ''}
  <g ${id ? `id="${id}"` : ''} style="transform-origin:160px 180px"><circle cx="160" cy="180" r="120" fill="${RED}" stroke="${INK}" stroke-width="8"/><circle cx="160" cy="180" r="74" fill="none" stroke="#7E1A12" stroke-width="6"/><path d="M110 120 Q130 96 160 92" stroke="#E46A5A" stroke-width="10" fill="none" stroke-linecap="round"/></g>
  <circle cx="160" cy="180" r="18" fill="${INK}"/><path d="M160 180 L160 300" stroke="${INK}" stroke-width="10"/><circle cx="160" cy="300" r="16" fill="#9AA0A6" stroke="${INK}" stroke-width="5"/></svg>`;

// a goldsmith's balance with two pans; id on the beam (tilt)
export const balance = (w = 460, { id = '', left = '', right = '' } = {}) => `<div style="position:relative;width:${w}px;height:${w * 0.8}px">
  <svg viewBox="0 0 460 368" width="${w}" style="position:absolute;left:0;top:0;overflow:visible"><path d="M230 40 V330 M150 340 H310" stroke="${INK}" stroke-width="10" stroke-linecap="round"/><path d="M170 330 H290 L300 350 H160 Z" fill="${GOLD}" stroke="${INK}" stroke-width="5"/><circle cx="230" cy="40" r="14" fill="${GOLD}" stroke="${INK}" stroke-width="5"/></svg>
  <div ${id ? `id="${id}"` : ''} style="position:absolute;left:0;top:${w * 0.087 - 4}px;width:${w}px;height:8px;transform-origin:50% 50%">
    <div style="position:absolute;left:${w * 0.07}px;right:${w * 0.07}px;top:0;height:8px;background:${GOLD};border:3px solid ${INK}"></div>
    ${[0.07, 0.93].map((fx_, i) => `<div style="position:absolute;left:${w * fx_ - w * 0.15}px;top:4px;width:${w * 0.3}px;height:${w * 0.42}px"><svg viewBox="0 0 138 190" width="${w * 0.3}" style="display:block;overflow:visible"><path d="M69 0 L14 150 M69 0 L124 150" stroke="${INK}" stroke-width="3"/><path d="M4 150 H134 Q120 186 69 186 Q18 186 4 150 Z" fill="${GOLD}" stroke="${INK}" stroke-width="5"/></svg>
      <div style="position:absolute;left:0;right:0;bottom:${w * 0.07}px;display:flex;justify-content:center">${i ? right : left}</div></div>`).join('')}</div></div>`;

// gold dust: a little heap
export const dust = (w = 90) => `<svg viewBox="0 0 90 40" width="${w}" style="display:block;overflow:visible"><path d="M4 38 Q45 -6 86 38 Z" fill="${GOLD}" stroke="${INK}" stroke-width="3"/>${[20, 34, 50, 62, 44].map((x, i) => `<circle cx="${x}" cy="${30 - (i % 3) * 6}" r="2.2" fill="#FFE9A8"/>`).join('')}</svg>`;

// Baaba's grandmother's clay pot
export const pot = (w = 300) => `<svg viewBox="0 0 300 300" width="${w}" style="display:block;overflow:visible"><path d="M100 30 H200 L196 60 Q290 110 270 200 Q250 290 150 292 Q50 290 30 200 Q10 110 104 60 Z" fill="#A3552E" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M96 22 H204 V40 H96 Z" fill="#8A4524" stroke="${INK}" stroke-width="6"/><path d="M50 160 Q150 190 250 160 M44 200 Q150 230 256 200" stroke="#6E3418" stroke-width="5" fill="none"/>${[70, 110, 150, 190, 230].map((x) => `<path d="M${x} 168 l10 14 l10 -14" stroke="#E3B48A" stroke-width="3" fill="none"/>`).join('')}
  <path d="M80 100 Q70 140 76 180" stroke="#D58A5E" stroke-width="10" fill="none" stroke-linecap="round" opacity=".7"/></svg>`;

// a hand, flat or pointing (Team Aside: hands only, never faces). skin tones vary per person
export const hand = (w = 300, { skin = '#6B4429', flip = false, cuff = '#2E5E8C', finger = false, beads = false, rot = 0 } = {}) => `<svg viewBox="0 0 300 160" width="${w}" style="display:block;overflow:visible;transform:${flip ? 'scaleX(-1) ' : ''}rotate(${rot}deg)">
  ${finger ? `<path d="M0 70 H130 Q150 60 168 66 L270 62 Q288 66 284 78 Q280 90 262 88 L196 88 Q206 104 192 116 L150 130 Q120 140 100 128 L0 128 Z" fill="${skin}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`
    : `<path d="M0 66 H120 Q150 50 190 56 L262 60 Q284 64 282 80 L276 86 L284 96 Q284 110 266 110 L272 118 Q268 132 250 130 L180 132 Q140 140 110 130 L0 130 Z" fill="${skin}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M200 86 H262 M196 108 H252" stroke="${INK}" stroke-width="3" opacity=".5"/>`}
  <path d="M0 60 H70 V136 H0 Z" fill="${cuff}" stroke="${INK}" stroke-width="6"/>
  ${beads ? [78, 92, 106].map((x, i) => `<circle cx="${x}" cy="${76 + i * 18}" r="9" fill="${['#E0482A', GOLD, '#2E8B57'][i]}" stroke="${INK}" stroke-width="3"/>`).join('') : ''}</svg>`;

// a green road sign
export const roadSign = (w = 520, top = 'BIRIM RIVER', sub = 'KYEBI 12 km') => `<div style="width:${w}px;text-align:center"><div style="background:#1E6B45;border:6px solid ${INK};outline:4px solid #FFFFFF;outline-offset:-14px;box-shadow:12px 14px 0 ${INK};padding:26px 20px;border-radius:12px">
  <div style="font-family:'GCP Round','IBM Plex Mono',sans-serif;font-weight:700;font-size:${Math.round(w / 9)}px;color:#FFFFFF;letter-spacing:.04em">${top}</div>
  <div style="font-family:'GCP Round','IBM Plex Mono',sans-serif;font-size:${Math.round(w / 13)}px;color:#FFFFFF;margin-top:6px">→ ${sub}</div></div>
  <div style="display:flex;justify-content:space-around;padding:0 ${w * 0.2}px"><div style="width:16px;height:150px;background:#9AA0A6;border:4px solid ${INK}"></div><div style="width:16px;height:150px;background:#9AA0A6;border:4px solid ${INK}"></div></div></div>`;

// a television with inner html
export const tv = (w = 640, inner = '') => `<div style="width:${w}px;position:relative"><div style="background:#3E3A36;border:7px solid ${INK};border-radius:24px;padding:24px;box-shadow:14px 16px 0 ${INK}">
  <div style="height:${Math.round(w * 0.52)}px;background:#1E2420;border:6px solid ${INK};border-radius:14px;overflow:hidden;position:relative">${inner}</div></div>
  <div style="display:flex;justify-content:space-between;padding:0 80px"><div style="width:16px;height:50px;background:${INK}"></div><div style="width:16px;height:50px;background:${INK}"></div></div></div>`;

// a 1897 newspaper front with a banner headline
export const paper1897 = (w = 560, { mast = 'THE SEATTLE DAILY', head = 'A TON OF GOLD', sub = 'The steamer Portland docks with Klondike miners', date = 'SATURDAY, JULY 17, 1897' } = {}) => `<div style="width:${w}px;background:#F1E8D0;border:4px solid ${INK};box-shadow:14px 16px 0 ${INK};padding:18px 24px">
  <div style="font-family:'Playfair Display',serif;font-weight:900;font-size:${Math.round(w / 13)}px;text-align:center;line-height:1">${mast}</div>
  <div class="mono" style="font-size:${Math.round(w / 40)}px;letter-spacing:.2em;text-align:center;border-top:3px solid ${INK};border-bottom:3px solid ${INK};margin:8px 0 12px;padding:4px 0">${date}</div>
  <div style="font-family:'Playfair Display',serif;font-weight:900;font-size:${Math.round(w / 7.2)}px;text-align:center;line-height:1;color:${INK}">${head}</div>
  <div style="font-family:'Playfair Display',serif;font-style:italic;font-size:${Math.round(w / 24)}px;text-align:center;margin:10px 0">${sub}</div>
  <div style="display:flex;gap:14px">${[0, 1, 2].map(() => `<div style="flex:1">${[100, 92, 96, 70, 88].map((x) => `<div style="height:8px;width:${x}%;background:#CFC4A8;margin:7px 0"></div>`).join('')}</div>`).join('')}</div></div>`;

// a ledger page (company's ledger): columns of figures
export const ledger = (w = 520, rows = [['OBUASI', '£ 30,000'], ['LONDON', '£ 250,000']]) => `<div style="width:${w}px;background:#F6F0DE;border:4px solid ${INK};box-shadow:12px 14px 0 ${INK};padding:20px 26px;background-image:repeating-linear-gradient(180deg, transparent 0 46px, #B8C7D8 46px 48px)">
  <div class="mono" style="font-size:${Math.round(w / 26)}px;letter-spacing:.2em;color:${RED};font-weight:700;border-bottom:3px solid ${RED};padding-bottom:6px">LEDGER · 1897</div>
  ${rows.map(([a, b]) => `<div class="elite" style="display:flex;justify-content:space-between;font-size:${Math.round(w / 22)}px;line-height:48px">${a}<span>${b}</span></div>`).join('')}</div>`;

// a small flag on a card (no motion)
export const flagChip = (p, k, w = 70) => fs.existsSync(FLAGF(k)) ? `<img src="${p.asset(FLAGF(k))}" style="display:inline-block;width:${w}px;height:${Math.round(w * 0.6)}px;object-fit:cover;border:3px solid ${INK};vertical-align:middle">` : '';

// a calendar-style date card
export const calCard = (top, bigT, sub, { w = 300, red = true } = {}) => `<div style="width:${w}px;background:${CREAM};border:5px solid ${INK};box-shadow:12px 14px 0 ${INK};text-align:center"><div class="mono" style="background:${red ? RED : INK};color:${CREAM};font-size:${Math.round(w / 13)}px;font-weight:700;letter-spacing:.2em;padding:8px 0">${top}</div><div style="font-family:'Playfair Display',serif;font-weight:900;font-size:${Math.round(w / 2.9)}px;line-height:1.1">${bigT}</div><div class="mono" style="font-size:${Math.round(w / 15)}px;font-weight:700;letter-spacing:.14em;padding-bottom:10px">${sub}</div></div>`;

// a tag label
export const tag = (t, { bg = CREAM, col = INK, size = 26 } = {}) => `<div class="mono" style="background:${bg};color:${col};border:4px solid ${INK};padding:6px 16px;font-size:${size}px;font-weight:700;letter-spacing:.16em;box-shadow:6px 7px 0 ${INK};white-space:nowrap">${t}</div>`;

// Africa map with highlighted countries and pins
export const africaMap = (p, { x = 0, y = 0, w = 900, h = 1000, bbox = [-19, -36, 53, 38], hi = [], pins = [], sea = '#D7DCD2', id = p.id_('af') } = {}) => {
  const P = M.projection(bbox, w, h);
  const AF = ['Morocco', 'Algeria', 'Tunisia', 'Libya', 'Egypt', 'Mauritania', 'Mali', 'Niger', 'Chad', 'Sudan', 'S. Sudan', 'Eritrea', 'Ethiopia', 'Djibouti', 'Somalia', 'Somaliland', 'Kenya', 'Uganda', 'Tanzania', 'Rwanda', 'Burundi', 'Dem. Rep. Congo', 'Congo', 'Gabon', 'Eq. Guinea', 'Cameroon', 'Central African Rep.', 'Nigeria', 'Benin', 'Togo', 'Ghana', "Côte d'Ivoire", 'Burkina Faso', 'Liberia', 'Sierra Leone', 'Guinea', 'Guinea-Bissau', 'Senegal', 'Gambia', 'Angola', 'Zambia', 'Malawi', 'Mozambique', 'Zimbabwe', 'Botswana', 'Namibia', 'South Africa', 'Lesotho', 'eSwatini', 'Madagascar', 'W. Sahara'];
  const lands = AF.map((c) => { let d = ''; try { d = M.countryPath(P, c, 50); } catch { return ''; }
    const h_ = hi.find((q) => q[0] === c); return `<path d="${d}" fill="${h_ ? h_[1] : '#EFE4C8'}" stroke="${INK}" stroke-width="${h_ ? 3.5 : 1.6}"/>`; }).join('');
  const pn = pins.map((q) => { const [px, py] = P(q.ll), pid = p.id_('pn'), fs_ = q.fs ?? 26;
    if (q.at != null) { p.tl.push(`tl.fromTo("#${pid}", {opacity:0, scale:2.2}, {opacity:1, scale:1, duration:${SP.snappy}, ease:"sp-snappy"}, ${r3(q.at)});`); p.ev(q.at); fx(p, S5('pin.wav'), q.at, -14); }
    const lw = q.label.length * fs_ * 0.62 + 26, dx = 18, dy = q.dy ?? -54;
    return `<g id="${pid}" style="transform-origin:${r3(px)}px ${r3(py)}px" opacity="${q.at != null ? 0 : 1}"><circle cx="${r3(px)}" cy="${r3(py)}" r="12" fill="${q.color ?? GOLD}" stroke="${INK}" stroke-width="4"/>
      <g transform="translate(${r3(px + (q.left ? -lw - dx : dx))} ${r3(py + dy)})"><rect width="${r3(lw)}" height="${fs_ + 18}" fill="${CREAM}" stroke="${INK}" stroke-width="3"/><text x="13" y="${fs_ + 4}" font-family="Special Elite, IBM Plex Mono, monospace" font-size="${fs_}" fill="${INK}">${q.label}</text></g></g>`; }).join('');
  return { html: `<svg id="${id}" style="position:absolute;left:${x}px;top:${y}px" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><rect width="${w}" height="${h}" fill="${sea}" stroke="${INK}" stroke-width="6"/>${lands}${pn}</svg>`, P };
};
