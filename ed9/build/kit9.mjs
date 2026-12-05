// Edition 9 kit — "The Last Time" (football). Drawn props on the Ed3 paper look (cut-outs, ink outlines, hard shadows):
// card stars, the whiteboard table, a transistor radio, ticket stub, ball, white jersey, the old trophy, scoreboards
// with flip digits, a penalty shootout tally, a group table, an Africa map with pins. Seeded only; springs for enters.
import { SP } from '/home/user/gcp/build/lib.mjs';
import { fx, r3, SFX1 } from '/home/user/gcp/ed5/build/ed5.mjs';
import * as M from '/home/user/gcp/ed5/build/maps.mjs';
import { mul, loop } from '/home/user/gcp/ed6/build/kit6.mjs';
import { pop, INK, RED, GOLD, CREAM } from '/home/user/gcp/ed8/build/kit8.mjs';
export { pop, INK, RED, GOLD, CREAM };
export const SFX9 = '/home/user/gcp/ed9/media/sfx';
export const fx9 = (p, f, at, db = -16, len) => fx(p, `${SFX9}/${f}`, at, db, len);
export const S5 = (f) => '/home/user/gcp/ed5/media/sfx/' + f;
export const S8 = (f) => '/home/user/gcp/ed8/media/sfx/' + f;
export const S6 = (f) => '/home/user/gcp/ed6/media/sfx/' + f;
export const FLAGF = (k) => `/home/user/gcp/ed9/media/real/flags/${k}.png`;
export const GREEN = '#1F6B3A', PITCH = '#3E7D45';

// a gold star cut out of card (slightly uneven edges, a fold line)
export const star = (w = 120, { fill = GOLD, empty = false, label = '' } = {}) => `<svg viewBox="0 0 120 120" width="${w}" style="display:block;overflow:visible">
  <path d="M60 6 L74 44 L115 45 L82 70 L94 111 L60 87 L26 111 L38 70 L5 45 L46 44 Z" fill="${empty ? 'none' : fill}" stroke="${INK}" stroke-width="${empty ? 4 : 5}" stroke-dasharray="${empty ? '9 7' : 'none'}" stroke-linejoin="round"/>
  ${empty ? '' : `<path d="M60 10 L60 86" stroke="#9C7420" stroke-width="2" opacity=".6"/>`}
  ${label ? `<text x="60" y="70" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-weight="700" font-size="20" fill="${INK}">${label}</text>` : ''}</svg>`;

// a white (away) jersey, no crest or sponsor
export const jersey = (w = 200, { col = '#F7F4EC', num = '', trim = INK } = {}) => `<svg viewBox="0 0 200 200" width="${w}" style="display:block;overflow:visible">
  <path d="M60 14 L84 8 Q100 24 116 8 L140 14 L190 46 L170 92 L148 80 L148 192 L52 192 L52 80 L30 92 L10 46 Z" fill="${col}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M84 8 Q100 30 116 8" fill="none" stroke="${trim}" stroke-width="5"/>
  ${num ? `<text x="100" y="140" text-anchor="middle" font-family="Playfair Display, serif" font-weight="900" font-size="64" fill="${INK}">${num}</text>` : ''}</svg>`;

// a battered football
export const ball = (w = 150) => `<svg viewBox="0 0 150 150" width="${w}" style="display:block;overflow:visible"><circle cx="75" cy="75" r="68" fill="${CREAM}" stroke="${INK}" stroke-width="6"/>
  <path d="M75 48 L99 65 L90 93 L60 93 L51 65 Z" fill="${INK}"/><path d="M75 48 V14 M99 65 L132 52 M90 93 L110 122 M60 93 L40 122 M51 65 L18 52" stroke="${INK}" stroke-width="5"/>
  <path d="M30 30 L42 42 M120 100 L110 110" stroke="#B9AD8F" stroke-width="3"/></svg>`;

// a transistor radio (dial needle id for a sweep)
export const radio = (w = 320, { id = '' } = {}) => `<svg viewBox="0 0 320 220" width="${w}" style="display:block;overflow:visible">
  <path d="M60 30 L250 4" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
  <rect x="8" y="30" width="304" height="182" rx="22" fill="#B84A2E" stroke="${INK}" stroke-width="7"/>
  <rect x="28" y="52" width="150" height="140" rx="12" fill="#3A2E24" stroke="${INK}" stroke-width="5"/>
  ${Array.from({ length: 7 }, (_, i) => `<path d="M40 ${70 + i * 18} H166" stroke="#6B5A48" stroke-width="5" stroke-linecap="round"/>`).join('')}
  <rect x="196" y="56" width="96" height="44" fill="${CREAM}" stroke="${INK}" stroke-width="4"/>
  ${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M${206 + i * 15} 66 V${i % 2 ? 80 : 88}" stroke="${INK}" stroke-width="2"/>`).join('')}
  <path ${id ? `id="${id}"` : ''} d="M226 60 V96" stroke="${RED}" stroke-width="4"/>
  <circle cx="244" cy="152" r="34" fill="${GOLD}" stroke="${INK}" stroke-width="5"/><circle cx="244" cy="152" r="10" fill="${INK}"/>
  <text x="200" y="200" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="${CREAM}" letter-spacing="2">AM · MW</text></svg>`;

// an old ticket stub
export const ticket = (w = 360, { top = 'ACCRA SPORTS STADIUM', big = 'GHANA v —', sub = 'POPULAR STAND · ¢ 50' } = {}) => `<div style="width:${w}px;background:#EFD9A8;border:4px solid ${INK};box-shadow:8px 9px 0 ${INK};padding:14px 18px 12px 26px;position:relative;font-family:'IBM Plex Mono',monospace">
  <div style="position:absolute;left:-4px;top:0;bottom:0;width:14px;background:repeating-linear-gradient(180deg, ${INK} 0 4px, transparent 4px 12px)"></div>
  <div style="font-size:${Math.round(w / 24)}px;letter-spacing:.16em;font-weight:700;color:${RED}">${top}</div>
  <div style="font-family:'Playfair Display',serif;font-weight:900;font-size:${Math.round(w / 9)}px;line-height:1.1">${big}</div>
  <div style="font-size:${Math.round(w / 26)}px;letter-spacing:.12em">${sub}</div></div>`;

// the original Cup of Nations trophy (drawn, generic two-handled gold cup on a plinth)
export const trophy = (w = 260) => `<svg viewBox="0 0 260 360" width="${w}" style="display:block;overflow:visible">
  <path d="M70 40 H190 Q192 150 130 190 Q68 150 70 40 Z" fill="${GOLD}" stroke="${INK}" stroke-width="7"/>
  <path d="M70 60 Q20 60 24 100 Q30 140 84 150" fill="none" stroke="${INK}" stroke-width="12"/><path d="M70 60 Q20 60 24 100 Q30 140 84 150" fill="none" stroke="${GOLD}" stroke-width="5"/>
  <path d="M190 60 Q240 60 236 100 Q230 140 176 150" fill="none" stroke="${INK}" stroke-width="12"/><path d="M190 60 Q240 60 236 100 Q230 140 176 150" fill="none" stroke="${GOLD}" stroke-width="5"/>
  <path d="M96 56 Q100 130 128 170" stroke="#F3D78A" stroke-width="8" fill="none" stroke-linecap="round"/>
  <path d="M116 190 H144 V246 H116 Z" fill="${GOLD}" stroke="${INK}" stroke-width="6"/>
  <path d="M80 246 H180 L192 286 H68 Z" fill="${GOLD}" stroke="${INK}" stroke-width="6"/>
  <rect x="52" y="286" width="156" height="66" fill="#4A3523" stroke="${INK}" stroke-width="6"/>
  <rect x="82" y="302" width="96" height="30" fill="${CREAM}" stroke="${INK}" stroke-width="3"/>
  <text x="130" y="323" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="${INK}">GHANA · 1978</text></svg>`;

// a lunch pack (Kwame's bet: a week of lunch)
export const lunch = (w = 220) => `<svg viewBox="0 0 220 150" width="${w}" style="display:block;overflow:visible"><path d="M10 50 H210 L196 140 H24 Z" fill="#E9E2D0" stroke="${INK}" stroke-width="6"/><path d="M4 40 H216 V58 H4 Z" fill="${GREEN}" stroke="${INK}" stroke-width="6"/><path d="M40 90 Q110 70 180 92" stroke="#B9AD8F" stroke-width="5" fill="none"/></svg>`;

// a hand (Team Aside: hands only, never faces)
export const handPt = (w = 260, { skin = '#6B4429', flip = false, marker = false } = {}) => `<svg viewBox="0 0 300 160" width="${w}" style="display:block;overflow:visible;${flip ? 'transform:scaleX(-1)' : ''}">
  <path d="M0 70 H120 Q140 60 160 64 L262 58 Q282 60 278 76 Q274 88 252 86 L190 88 Q200 104 186 116 L150 130 Q120 140 100 128 L0 128 Z" fill="${skin}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M0 64 H70 V134 H0 Z" fill="#2E5E8C" stroke="${INK}" stroke-width="6"/>
  ${marker ? `<rect x="196" y="30" width="22" height="110" rx="6" fill="${INK}" transform="rotate(30 207 85)"/><rect x="196" y="22" width="22" height="22" fill="${RED}" transform="rotate(30 207 85)"/>` : ''}</svg>`;

// a small flag on a card (no motion; for tables and rows)
export const flagChip = (p, k, w = 70) => `<img src="${p.asset(FLAGF(k))}" style="display:inline-block;width:${w}px;height:${Math.round(w * 0.66)}px;object-fit:cover;border:3px solid ${INK};vertical-align:middle">`;

// a scoreboard: two teams, flip-digit scores; changes = [[at, homeScore, awayScore], ...]; minute = [[at, '35′'], ...]
export const scoreboard = (p, at, { x, y, w = 760, home = 'GHA', away = 'LBY', hf, af, score = [0, 0], changes = [], minutes = [], label = '', rot = 0, snd = true } = {}) => {
  const id = p.id_('sb'), dh = Math.round(w * 0.22);
  const digit = (side) => { const all = [score[side], ...changes.map((c) => c[1 + side])];
    const uniq = []; all.forEach((v) => { if (uniq[uniq.length - 1] !== v) uniq.push(v); });
    return { uniq, html: `<div style="height:${dh}px;overflow:hidden;width:${Math.round(dh * (Math.max(...uniq.map((v) => String(v).length)) > 1 ? 1.25 : 0.78))}px;background:${INK};color:#FFE9A8;border-radius:8px;text-align:center"><div id="${id}-${side}" style="font-family:'IBM Plex Mono',monospace;font-weight:700;font-size:${Math.round(dh * (Math.max(...uniq.map((v) => String(v).length)) > 1 ? 0.7 : 0.86))}px;line-height:${dh}px">${uniq.map((v) => `<div>${v}</div>`).join('')}</div></div>` }; };
  const H0 = digit(0), A0 = digit(1);
  [[0, H0], [1, A0]].forEach(([side, d]) => { let k = 0, last = score[side];
    changes.forEach(([t, h, a]) => { const v = side ? a : h; if (v !== last) { k++; last = v;
      p.tl.push(`tl.to("#${id}-${side}", {y:${-k * dh}, duration:${SP.snappy}, ease:"sp-snappy", immediateRender:false}, ${r3(t)});`); p.ev(t); fx(p, '/home/user/gcp/ed9/media/sfx/flaps.wav', t - 0.05, -16); } }); });
  const mid = p.id_('mn');
  const mins = minutes.length ? `<div style="position:relative;height:40px;margin-top:10px">${minutes.map(([t, m], i) => { const mm = `${mid}-${i}`;
    p.tl.push(`tl.set("#${mm}", {visibility:"hidden"}, 0); tl.set("#${mm}", {visibility:"visible"}, ${r3(t)});`); if (i) p.tl.push(`tl.set("#${mid}-${i - 1}", {visibility:"hidden"}, ${r3(t)});`);
    return `<div id="${mm}" class="mono" style="position:absolute;left:0;right:0;text-align:center;font-size:30px;font-weight:700;letter-spacing:.12em;color:${RED}">${m}</div>`; }).join('')}</div>` : '';
  const team = (t, f) => `<div style="display:flex;flex-direction:column;align-items:center;gap:8px;width:${Math.round(w * 0.24)}px">${f ? flagChip(p, f, Math.round(w * 0.14)) : ''}<div class="mono" style="font-size:${Math.round(w / 16)}px;font-weight:700;letter-spacing:.14em">${t}</div></div>`;
  const html = `<div style="width:${w}px;background:${CREAM};border:6px solid ${INK};box-shadow:14px 16px 0 ${INK};padding:18px 22px">
    ${label ? `<div class="mono" style="text-align:center;font-size:${Math.max(18, Math.round(w / 34))}px;font-weight:700;letter-spacing:.2em;color:${RED};margin-bottom:12px">${label}</div>` : ''}
    <div style="display:flex;align-items:center;justify-content:space-between">${team(home, hf)}${H0.html}<div style="font-family:'Playfair Display',serif;font-weight:900;font-size:${Math.round(dh * 0.5)}px">–</div>${A0.html}${team(away, af)}</div>${mins}</div>`;
  return pop(p, html, at, { x, y, rot, snd: snd ? '/home/user/gcp/ed5/media/sfx/thump.wav' : null, db: -12, preset: 'default' });
};

// penalty shootout tally: rows of circles (1 scored, 0 missed) revealed one kick at a time
export const shootout = (p, at, rows, { x, y, w = 900, step = 0.32, title = '' } = {}) => {
  const n = Math.max(...rows.map((r) => r.kicks.length)), cell = Math.min(64, (w - 260) / n);
  let k = 0; const out = rows.map((r) => `<div style="display:flex;align-items:center;gap:10px;margin:8px 0"><div style="width:220px;display:flex;align-items:center;gap:10px">${r.flag ? flagChip(p, r.flag, 56) : ''}<span class="mono" style="font-size:26px;font-weight:700;letter-spacing:.12em">${r.team}</span></div>${r.kicks.map((v) => { const id = p.id_('pk'), t = at + 0.3 + (k++) * step;
    p.tl.push(`tl.fromTo("#${id}", {scale:0}, {scale:1, duration:${SP.snappy}, ease:"sp-snappy"}, ${r3(t)});`); p.ev(t); fx(p, v ? '/home/user/gcp/ed9/media/sfx/kick.wav' : S5('blip.wav'), t, v ? -16 : -20);
    return `<div id="${id}" style="width:${cell - 10}px;height:${cell - 10}px;border-radius:50%;border:4px solid ${INK};background:${v ? GREEN : CREAM};display:flex;align-items:center;justify-content:center;color:${v ? CREAM : RED};font-family:'IBM Plex Mono',monospace;font-weight:700;font-size:${Math.round(cell * 0.42)}px">${v ? '✓' : '✕'}</div>`; }).join('')}<div class="mono" style="margin-left:14px;font-size:34px;font-weight:700">${r.total}</div></div>`).join('');
  return { html: `<div style="width:${w}px;background:${CREAM};border:5px solid ${INK};box-shadow:12px 14px 0 ${INK};padding:18px 24px">${title ? `<div class="mono" style="font-size:22px;font-weight:700;letter-spacing:.2em;color:${RED};margin-bottom:6px">${title}</div>` : ''}${out}</div>`, end: at + 0.3 + k * step };
};

// a group table (rows: [team, flagKey, pts, highlight]) with point bars; deltas = [[rowIndex, at, newPts, note]]
export const groupTable = (p, at, rows, { x, y, w = 820, title = 'GROUP C', max = 13, deltas = [], cut = 2, id = p.id_('gt') } = {}) => {
  const bw = w - 545;
  const body = rows.map(([t, f, pts, hi], i) => { const bid = `${id}-b${i}`, nid = `${id}-n${i}`, ra = at + 0.25 + i * 0.22;
    p.tl.push(`tl.fromTo("#${bid}", {scaleX:0}, {scaleX:${r3(Math.max(0.02, pts / max))}, duration:${SP.default}, ease:"sp-default"}, ${r3(ra)});`); p.ev(ra);
    deltas.filter((d) => d[0] === i).forEach(([, t1, np, note]) => {
      p.tl.push(`tl.to("#${bid}", {scaleX:${r3(np / max)}, duration:${SP.default}, ease:"sp-default", immediateRender:false}, ${r3(t1)});`);
      p.tl.push(`tl.to("#${nid}", {y:-54, duration:${SP.snappy}, ease:"sp-snappy", immediateRender:false}, ${r3(t1)});`); p.ev(t1); fx(p, S8('marker.wav'), t1, -14);
      if (note) { p.tl.push(`tl.fromTo("#${id}-x${i}", {scale:0, rotation:-20}, {scale:1, rotation:-6, duration:${SP.snappy}, ease:"sp-snappy"}, ${r3(t1)});`); } });
    const d = deltas.find((q) => q[0] === i);
    return `<div style="display:flex;align-items:center;gap:14px;padding:10px 0;${i === cut - 1 ? `border-bottom:5px dashed ${RED};` : `border-bottom:2px solid #D8CDB2;`}${hi ? 'background:rgba(200,150,47,.18);' : ''}">
      <div class="mono" style="width:34px;flex-shrink:0;font-size:26px;font-weight:700">${i + 1}</div>${flagChip(p, f, 64)}
      <div style="width:250px;flex-shrink:0;font-family:'Playfair Display',serif;font-weight:900;font-size:38px;white-space:nowrap">${t}</div>
      <div style="width:${bw}px;flex-shrink:0;height:30px;position:relative"><div id="${bid}" style="position:absolute;left:0;top:0;bottom:0;width:${bw}px;background:${hi ? RED : INK};transform-origin:0 50%"></div></div>
      <div style="height:54px;overflow:hidden;width:70px;flex-shrink:0;text-align:right"><div id="${nid}" class="mono" style="font-size:44px;font-weight:700;line-height:54px"><div>${pts}</div>${d ? `<div style="color:${RED}">${d[2]}</div>` : ''}</div></div>
      ${d && d[3] ? `<div id="${id}-x${i}" class="hand" style="position:absolute;right:-90px;font-size:56px;color:${RED}">${d[3]}</div>` : ''}</div>`; }).join('');
  return pop(p, `<div style="width:${w}px;background:${CREAM};border:6px solid ${INK};box-shadow:14px 16px 0 ${INK};padding:20px 28px;position:relative">
    <div style="display:flex;justify-content:space-between;align-items:baseline"><div class="mono" style="font-size:24px;font-weight:700;letter-spacing:.22em;color:${RED}">${title}</div><div class="mono" style="font-size:20px;letter-spacing:.16em">PTS</div></div>${body}
    <div class="mono" style="font-size:18px;letter-spacing:.16em;color:${RED};margin-top:10px">TOP TWO QUALIFY</div></div>`, at, { x, y, snd: S5('thump.wav'), db: -12 });
};

// the whiteboard (Kwame's): marker table rows written on cue, two circled dates
export const whiteboard = (p, { x = 160, y = 90, w = 1100, rows = [], dates = [], extra = '', id = p.id_('wb') } = {}) => {
  const rh = 116;
  const rws = rows.map(([t, pts, at, f], i) => { const rid = `${id}-r${i}`;
    p.tl.push(`tl.fromTo("#${rid}", {clipPath:"inset(0 100% 0 0)"}, {clipPath:"inset(0 0% 0 0)", duration:0.55, ease:"power1.out"}, ${r3(at)});`); p.ev(at); fx(p, S5('squeak.wav'), at, -14);
    return `<div id="${rid}" style="display:flex;align-items:center;gap:22px;height:${rh}px;clip-path:inset(0 100% 0 0)">${f ? flagChip(p, f, 70) : ''}<div class="hand" style="font-size:100px;line-height:1;color:#1C3F8F;width:${w * 0.45}px">${t}</div><div class="hand" style="font-size:104px;line-height:1;color:#1C3F8F">${pts}</div></div>`; }).join('');
  const dts = dates.map(([t, at], i) => { const did = `${id}-d${i}`, cid = `${id}-c${i}`;
    p.tl.push(`tl.fromTo("#${did}", {clipPath:"inset(0 100% 0 0)"}, {clipPath:"inset(0 0% 0 0)", duration:0.45, ease:"power1.out"}, ${r3(at)});`);
    p.tl.push(`tl.fromTo("#${cid}", {strokeDashoffset:1}, {strokeDashoffset:0, duration:0.7, ease:"power1.inOut"}, ${r3(at + 0.5)});`); p.ev(at); fx(p, S5('squeak.wav'), at, -14); fx(p, S5('squeak.wav'), at + 0.55, -16);
    return `<div style="position:relative;display:inline-block;margin-right:70px"><div id="${did}" class="hand" style="font-size:72px;color:${RED};padding:14px 30px;clip-path:inset(0 100% 0 0)">${t}</div>
      <svg style="position:absolute;left:-14px;top:-10px;overflow:visible" width="330" height="130" viewBox="0 0 330 130"><path id="${cid}" d="M165 8 C 40 6 2 40 14 76 C 26 114 150 124 240 114 C 320 104 330 60 300 34 C 270 10 200 2 140 12 C 70 22 40 50 60 84" fill="none" stroke="${RED}" stroke-width="6" pathLength="1" stroke-dasharray="1" style="stroke-dashoffset:1"/></svg></div>`; }).join('');
  return `<div id="${id}" style="position:absolute;left:${x}px;top:${y}px;width:${w}px;background:#FBFBF7;border:12px solid #9AA0A6;outline:5px solid ${INK};box-shadow:16px 18px 0 ${INK};padding:34px 46px 40px">
    <div class="mono" style="font-size:22px;letter-spacing:.2em;color:#7A8088;margin-bottom:6px">GROUP C</div>${rws}<div style="margin-top:22px">${dts}</div>${extra}
    <div style="position:absolute;left:30px;bottom:-30px;width:200px;height:20px;background:#9AA0A6;border:4px solid ${INK}"></div></div>`;
};

// Africa map (res 50) with optional highlighted countries and pins [{ll:[lon,lat], label, at, color, left}]
export const africaMap = (p, { x = 0, y = 0, w = 900, h = 1000, bbox = [-19, -36, 53, 38], hi = [], pins = [], sea = '#D7DCD2', id = p.id_('af'), others = [] } = {}) => {
  const P = M.projection(bbox, w, h);
  const AF = ['Morocco', 'Algeria', 'Tunisia', 'Libya', 'Egypt', 'Mauritania', 'Mali', 'Niger', 'Chad', 'Sudan', 'S. Sudan', 'Eritrea', 'Ethiopia', 'Djibouti', 'Somalia', 'Somaliland', 'Kenya', 'Uganda', 'Tanzania', 'Rwanda', 'Burundi', 'Dem. Rep. Congo', 'Congo', 'Gabon', 'Eq. Guinea', 'Cameroon', 'Central African Rep.', 'Nigeria', 'Benin', 'Togo', 'Ghana', "Côte d'Ivoire", 'Burkina Faso', 'Liberia', 'Sierra Leone', 'Guinea', 'Guinea-Bissau', 'Senegal', 'Gambia', 'Angola', 'Zambia', 'Malawi', 'Mozambique', 'Zimbabwe', 'Botswana', 'Namibia', 'South Africa', 'Lesotho', 'eSwatini', 'Madagascar', 'W. Sahara', ...others];
  const lands = AF.map((c) => { let d = ''; try { d = M.countryPath(P, c, 50); } catch { return ''; }
    const h_ = hi.find((q) => q[0] === c); return `<path d="${d}" fill="${h_ ? h_[1] : '#EFE4C8'}" stroke="${INK}" stroke-width="${h_ ? 3.5 : 1.6}"/>`; }).join('');
  const pn = pins.map((q) => { const [px, py] = P(q.ll), pid = p.id_('pn'), fs = q.fs ?? 26;
    if (q.at != null) { p.tl.push(`tl.fromTo("#${pid}", {opacity:0, scale:2.2}, {opacity:1, scale:1, duration:${SP.snappy}, ease:"sp-snappy"}, ${r3(q.at)});`); p.ev(q.at); fx(p, S5('pin.wav'), q.at, -14); }
    const lw = q.label.length * fs * 0.62 + 26, dx = 18, dy = -54;
    return `<g id="${pid}" style="transform-origin:${r3(px)}px ${r3(py)}px" opacity="${q.at != null ? 0 : 1}"><circle cx="${r3(px)}" cy="${r3(py)}" r="12" fill="${q.color ?? GOLD}" stroke="${INK}" stroke-width="4"/>
      <g transform="translate(${r3(px + (q.left ? -lw - dx : dx))} ${r3(py + dy)})"><rect width="${r3(lw)}" height="${fs + 18}" fill="${CREAM}" stroke="${INK}" stroke-width="3"/><text x="13" y="${fs + 4}" font-family="Special Elite, IBM Plex Mono, monospace" font-size="${fs}" fill="${INK}">${q.label}</text></g></g>`; }).join('');
  return { html: `<svg id="${id}" style="position:absolute;left:${x}px;top:${y}px" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><rect width="${w}" height="${h}" fill="${sea}" stroke="${INK}" stroke-width="6"/>${lands}${pn}</svg>`, P };
};

// a coat-hook board: jackets hang one after another, each labelled with a coach; hangs = [[at, label, colour, off?]]
export const hooks = (p, hangs, { x, y, w = 1600 } = {}) => {
  const n = hangs.length, gap = w / n;
  const j = hangs.map(([at, lab, col, off], i) => { const id = p.id_('hk');
    p.tl.push(`tl.fromTo("#${id}", {y:-500, rotation:-12}, {y:0, rotation:0, duration:${SP.default}, ease:"sp-default"}, ${r3(at)});`); p.ev(at); fx(p, S5('rustle.wav'), at, -14); fx(p, S5('key.wav'), at + 0.2, -18);
    if (off) { p.tl.push(`tl.to("#${id}", {y:900, rotation:14, duration:${SP.snappy}, ease:"sp-snappy", immediateRender:false}, ${r3(off)});`); p.ev(off); p.sound('whoosh-1.mp3', off, -20); }
    return `<div id="${id}" style="position:absolute;left:${r3(i * gap + gap / 2 - 110)}px;top:36px;width:220px;transform-origin:50% 0"><svg viewBox="0 0 220 260" width="220" style="display:block;overflow:visible"><path d="M110 0 L110 22" stroke="${INK}" stroke-width="6"/><path d="M60 24 H160 L210 70 L186 120 L170 110 V250 H50 V110 L34 120 L10 70 Z" fill="${col}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M110 24 V250" stroke="${INK}" stroke-width="4"/></svg>
      <div class="mono" style="margin-top:10px;text-align:center;background:${CREAM};border:4px solid ${INK};padding:6px 4px;font-size:22px;font-weight:700;letter-spacing:.08em;box-shadow:5px 6px 0 ${INK}">${lab}</div></div>`; }).join('');
  return `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:520px"><div style="position:absolute;left:0;right:0;top:0;height:34px;background:#8A5A2E;border:5px solid ${INK};box-shadow:8px 9px 0 ${INK}"></div>
    ${hangs.map((_, i) => `<div style="position:absolute;left:${r3(i * gap + gap / 2 - 9)}px;top:22px;width:18px;height:26px;background:#5A4A30;border:3px solid ${INK};border-radius:0 0 9px 9px"></div>`).join('')}${j}</div>`;
};

// a television (the tournament watched on TV): inner html inside the screen
export const tv = (w = 640, inner = '') => `<div style="width:${w}px;position:relative"><div style="background:#5A3E26;border:7px solid ${INK};border-radius:26px;padding:26px;box-shadow:14px 16px 0 ${INK}">
  <div style="height:${Math.round(w * 0.52)}px;background:#2A3A2E;border:6px solid ${INK};border-radius:18px;overflow:hidden;position:relative">${inner}</div></div>
  <div style="display:flex;justify-content:space-between;padding:0 80px"><div style="width:16px;height:60px;background:${INK}"></div><div style="width:16px;height:60px;background:${INK}"></div></div></div>`;

// a seeded confetti fall over a region (for the 2024 plot twist)
export const confetti = (p, t0, t1, { x = 0, y = 0, w = 1920, h = 600, n = 40, seed = 4 } = {}) => { const R = mul(seed);
  return Array.from({ length: n }, (_, i) => { const id = p.id_('cf'), cx = R() * w, d = 2 + R() * 2.5, st = t0 + R() * 1.5, col = [GOLD, RED, GREEN, '#F07A1E', CREAM][i % 5];
    p.tl.push(`tl.set("#${id}", {visibility:"visible"}, ${r3(st)}); tl.set("#${id}", {visibility:"hidden"}, ${r3(t1)});`);
    p.tl.push(`tl.fromTo("#${id}", {y:-60, rotation:${Math.round(R() * 180)}}, {y:${h}, rotation:${Math.round(360 + R() * 360)}, duration:${r3(d)}, ease:"none", repeat:${Math.max(0, Math.floor((t1 - st) / d) - 1)}}, ${r3(st)});`);
    return `<div id="${id}" style="position:absolute;visibility:hidden;left:${r3(x + cx)}px;top:${y}px;width:${r3(10 + R() * 12)}px;height:${r3(16 + R() * 14)}px;background:${col};border:2px solid ${INK}"></div>`; }).join(''); };
