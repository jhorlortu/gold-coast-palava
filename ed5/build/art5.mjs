// Edition 5 code-drawn props (night, rain, paper): manila folder, transistor radio, cassette, open padlock, army jeep,
// port logbook, native sandals, a supper plate, white wreath, empty chair, phone, desk lamp. House sticker style.
import { ART as A4 } from './art4.mjs';
const INK = '#1A1612', RIM = 16;
const sticker = (body, { vb = '0 0 400 400', w = 300 } = {}) => {
  const rim = body.replace(/stroke="[^"]*"/g, '').replace(/fill="[^"]*"/g, 'fill="#FFFFFF"').replace(/<(path|rect|circle|ellipse|polygon)/g, `<$1 stroke="#FFFFFF" stroke-width="${RIM * 2}" stroke-linejoin="round"`);
  return `<svg viewBox="${vb}" width="${w}" style="overflow:visible;filter:drop-shadow(0 14px 16px rgba(0,0,0,.35))"><g>${rim}</g><g>${body}</g></svg>`;
};
const s = (o) => Object.entries(o).map(([k, v]) => `${k}="${v}"`).join(' ');
const ink = { stroke: INK, 'stroke-width': 7, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' };
const thin = { stroke: INK, 'stroke-width': 4, 'stroke-linecap': 'round', fill: 'none' };
export const ART = {
  ...A4,
  radio: (w) => sticker(`
    <rect ${s({ ...ink, fill: '#7A4E2C' })} x="40" y="120" width="320" height="200" rx="26"/>
    <rect ${s({ ...ink, fill: '#E9D8B4', 'stroke-width': 5 })} x="70" y="150" width="170" height="140" rx="10"/>
    ${[0, 1, 2, 3, 4, 5].map((i) => `<path ${s({ ...thin, 'stroke-width': 3 })} d="M84 ${168 + i * 20} L226 ${168 + i * 20}"/>`).join('')}
    <circle ${s({ ...ink, fill: '#C8962F', 'stroke-width': 5 })} cx="300" cy="185" r="28"/><circle ${s({ ...ink, fill: '#C8962F', 'stroke-width': 5 })} cx="300" cy="260" r="22"/>
    <path ${s({ ...thin, 'stroke-width': 6 })} d="M120 120 L90 40 M90 40 L74 36"/>`, { w }),
  cassette: (w) => sticker(`
    <rect ${s({ ...ink, fill: '#2B2B30' })} x="40" y="100" width="320" height="200" rx="16"/>
    <rect ${s({ ...ink, fill: '#E9D8B4', 'stroke-width': 5 })} x="70" y="125" width="260" height="90" rx="8"/>
    <rect ${s({ ...ink, fill: '#1A1612', 'stroke-width': 4 })} x="120" y="150" width="160" height="44" rx="20"/>
    <circle cx="150" cy="172" r="14" fill="#E9D8B4"/><circle cx="250" cy="172" r="14" fill="#E9D8B4"/>
    <path ${s({ ...ink, fill: '#3A3A40', 'stroke-width': 5 })} d="M110 300 L130 250 L270 250 L290 300 Z"/>`, { w }),
  padlock: (w) => sticker(`
    <path ${s({ stroke: '#9A9EA6', 'stroke-width': 26, fill: 'none', 'stroke-linecap': 'round' })} d="M140 200 L140 120 C 140 60, 250 60, 250 120 L250 140"/>
    <path ${s({ stroke: INK, 'stroke-width': 7, fill: 'none' })} d="M127 200 L127 120 C 127 45, 263 45, 263 120 L263 140 M153 200 L153 120 C 153 78, 237 78, 237 120 L237 140"/>
    <rect ${s({ ...ink, fill: '#C8962F' })} x="90" y="190" width="220" height="170" rx="22"/>
    <circle cx="200" cy="260" r="16" fill="${INK}"/><rect x="193" y="262" width="14" height="44" rx="5" fill="${INK}"/>
    ${[0, 1, 2, 3, 4].map((i) => `<path ${s({ stroke: '#7FB2E0', 'stroke-width': 4, fill: 'none', 'stroke-linecap': 'round' })} d="M${110 + i * 45} ${200 + (i % 2) * 30} l0 ${22 + i * 3}"/>`).join('')}`, { w }),
  jeep: (w) => sticker(`
    <path ${s({ ...ink, fill: '#4E5A3A' })} d="M30 250 L60 180 L150 175 L180 120 L300 120 L330 180 L370 190 L370 260 L30 260 Z"/>
    <path ${s({ ...ink, fill: '#9FB4C4', 'stroke-width': 5 })} d="M190 135 L290 135 L310 178 L175 178 Z"/>
    <circle ${s({ ...ink, fill: '#1A1612' })} cx="105" cy="265" r="42"/><circle cx="105" cy="265" r="16" fill="#8C8F96"/>
    <circle ${s({ ...ink, fill: '#1A1612' })} cx="300" cy="265" r="42"/><circle cx="300" cy="265" r="16" fill="#8C8F96"/>
    <circle ${s({ ...ink, fill: '#FFF1B0', 'stroke-width': 5 })} cx="40" cy="215" r="14"/>
    <path d="M30 215 L-120 170 L-120 270 Z" fill="rgba(255,240,170,.35)"/>`, { w, vb: '-130 0 530 400' }),
  logbook: (w) => sticker(`
    <path ${s({ ...ink, fill: '#7A2E24' })} d="M30 90 L200 110 L370 90 L370 330 L200 350 L30 330 Z"/>
    <path ${s({ ...ink, fill: '#F4EEDF', 'stroke-width': 5 })} d="M45 100 L195 118 L195 335 L45 318 Z M205 118 L355 100 L355 318 L205 335 Z"/>
    ${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<path ${s({ stroke: '#9A8E78', 'stroke-width': 3, fill: 'none' })} d="M60 ${140 + i * 22} L180 ${150 + i * 22} M220 ${150 + i * 22} L340 ${140 + i * 22}"/>`).join('')}
    <path ${s({ stroke: '#2B4F8C', 'stroke-width': 4, fill: 'none' })} d="M230 262 c 10 -14, 18 10, 28 -4 s 16 8, 30 -6"/>`, { w }),
  sandals: (w) => sticker(`
    <ellipse ${s({ ...ink, fill: '#3B2A1C' })} cx="140" cy="220" rx="70" ry="150" transform="rotate(-8 140 220)"/>
    <ellipse ${s({ ...ink, fill: '#3B2A1C' })} cx="270" cy="220" rx="70" ry="150" transform="rotate(8 270 220)"/>
    <path ${s({ ...ink, fill: '#C8962F', 'stroke-width': 6 })} d="M90 160 C 120 120, 170 120, 190 160 L180 190 C 160 170, 120 170, 100 190 Z"/>
    <path ${s({ ...ink, fill: '#C8962F', 'stroke-width': 6 })} d="M220 160 C 240 120, 290 120, 320 160 L310 190 C 290 170, 250 170, 230 190 Z"/>`, { w }),
  plate: (w) => sticker(`
    <ellipse ${s({ ...ink, fill: '#F4F1EA' })} cx="200" cy="230" rx="170" ry="110"/>
    <ellipse ${s({ stroke: '#C9C2B4', 'stroke-width': 4, fill: 'none' })} cx="200" cy="230" rx="130" ry="82"/>
    <path ${s({ ...ink, fill: '#E2B832', 'stroke-width': 5 })} d="M130 230 C 150 190, 220 190, 250 220 C 230 260, 160 265, 130 230 Z"/>
    <path ${s({ ...ink, fill: '#A4241B', 'stroke-width': 5 })} d="M230 200 C 260 185, 290 200, 285 225 C 265 235, 240 228, 230 200 Z"/>
    <path ${s({ ...ink, fill: '#B5B9BF', 'stroke-width': 6 })} d="M90 300 L330 170"/><ellipse ${s({ ...ink, fill: '#B5B9BF', 'stroke-width': 5 })} cx="320" cy="175" rx="26" ry="16" transform="rotate(-28 320 175)"/>`, { w }),
  wreath: (w) => sticker(`
    <circle ${s({ stroke: '#2F5D3A', 'stroke-width': 46, fill: 'none' })} cx="200" cy="200" r="120"/>
    ${Array.from({ length: 18 }, (_, i) => { const a = i / 18 * Math.PI * 2; return `<circle ${s({ ...ink, fill: '#FFFFFF', 'stroke-width': 4 })} cx="${(200 + 120 * Math.cos(a)).toFixed(1)}" cy="${(200 + 120 * Math.sin(a)).toFixed(1)}" r="20"/>`; }).join('')}
    <path ${s({ ...ink, fill: '#1A1612', 'stroke-width': 5 })} d="M170 300 L140 380 L200 340 L260 380 L230 300 Z"/>`, { w }),
  chair: (w) => sticker(`
    <path ${s({ ...ink, fill: '#8A5A31' })} d="M110 60 L290 60 L290 220 L110 220 Z"/>
    <path ${s({ ...ink, fill: '#7A4D28' })} d="M90 220 L310 220 L300 260 L100 260 Z"/>
    <path ${s({ ...ink, fill: 'none', 'stroke-width': 12 })} d="M110 260 L100 370 M290 260 L300 370 M140 260 L140 340 M260 260 L260 340"/>`, { w }),
  phone: (w) => sticker(`
    <rect ${s({ ...ink, fill: '#1A1612' })} x="110" y="30" width="180" height="340" rx="28"/>
    <rect ${s({ fill: '#EAF2FB' })} x="124" y="60" width="152" height="280" rx="10"/>
    <rect x="124" y="60" width="152" height="50" fill="#2350A0"/><path d="M150 85 l40 0 l-8 -8 m8 8 l-8 8" stroke="#FFFFFF" stroke-width="4" fill="none"/>
    <text x="200" y="150" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-weight="700" font-size="22" fill="#1A1612">ACC → ✈</text>
    <rect x="140" y="175" width="120" height="14" rx="6" fill="#B8C4D6"/><rect x="140" y="200" width="90" height="14" rx="6" fill="#B8C4D6"/>
    <rect x="140" y="280" width="120" height="36" rx="10" fill="#A4241B"/>`, { w }),
  lamp: (w) => sticker(`
    <path ${s({ ...ink, fill: '#2F5D3A' })} d="M110 140 L290 140 L330 220 L70 220 Z"/>
    <path ${s({ ...ink, fill: '#C8962F' })} d="M190 220 L210 220 L215 330 L185 330 Z"/>
    <rect ${s({ ...ink, fill: '#3B2A1C' })} x="110" y="330" width="180" height="30" rx="8"/>`, { w }),
};
