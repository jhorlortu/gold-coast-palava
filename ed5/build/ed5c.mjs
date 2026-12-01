// Edition 5 revision blocks (client notes on v1):
//  film82  — 1982 black-and-white film look (grain, flicker, gate weave, scratches, vignette) around any shot
//  jeepShot — the real Fiat Nuova Campagnola, black and white, driving through the curfew night (tracking shot)
//  photoCard — a typed file card with a real black-and-white portrait
//  roadSign — a roadside place-name post with a pulsing location signal
//  seated / staked — cartoon figures, blindfolded (the condemned), house sticker style; non-graphic
//  routeCar — a small jeep that drives along a map route
import fs from 'node:fs';
import { SP } from '/home/user/gcp/build/lib.mjs';
import { fx, r3, SFX, SFX1 } from './ed5.mjs';
const MED = '/home/user/gcp/ed5/media';
export const PEOPLE = `${MED}/people`;
export const person = (k) => { for (const f of [`${PEOPLE}/${k}-bw.jpg`, `${PEOPLE}/${k}.jpg`]) if (fs.existsSync(f)) return f; return null; };
const mul = (a) => () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

// ---------------------------------------------------------------------------------------------------------------
// 1982 film: everything inside turns black and white; grain changes 12x a second, the gate weaves, the exposure
// flickers, a scratch or two runs down the frame, a heavy vignette. All tl.set steps, seeded (seek-safe).
export function film82(p, t0, t1, inner, { seed = 82, sound = true, grainOp = 0.32 } = {}) {
  const R = mul(seed * 7919), id = p.id_('fm'), D = t1 - t0 + 0.6;
  const steps = Math.ceil(D * 12);
  const grains = Array.from({ length: 8 }, (_, k) => `<img id="${id}-g${k}" src="${p.asset(`${MED}/film/grain${k}.png`)}" style="position:absolute;inset:0;width:1920px;height:1080px;mix-blend-mode:overlay;opacity:0">`).join('');
  let last = -1;
  for (let s = 0; s < steps; s++) {
    const at = r3(t0 + s / 12);
    let k = Math.floor(R() * 8); if (k === last) k = (k + 3) % 8;
    if (last >= 0) p.tl.push(`tl.set("#${id}-g${last}", {opacity:0}, ${at});`);
    p.tl.push(`tl.set("#${id}-g${k}", {opacity:${grainOp}}, ${at});`); last = k;
    p.tl.push(`tl.set("#${id}-wv", {x:${r3((R() - 0.5) * 4)}, y:${r3((R() - 0.5) * 3)}}, ${at});`);
    p.tl.push(`tl.set("#${id}-fl", {opacity:${r3(0.04 + R() * 0.12)}}, ${at});`);
  }
  // scratches and dust: short-lived
  const marks = Array.from({ length: Math.max(2, Math.round(D * 1.4)) }, (_, i) => {
    const mid = `${id}-m${i}`, at = t0 + R() * D, len = 2 + Math.floor(R() * 4), sc = R() > 0.45;
    p.tl.push(`tl.set("#${mid}", {opacity:${sc ? 0.55 : 0.8}}, ${r3(at)});`); p.tl.push(`tl.set("#${mid}", {opacity:0}, ${r3(at + len / 24)});`);
    return sc ? `<i id="${mid}" style="position:absolute;left:${r3(80 + R() * 1760)}px;top:0;width:${r3(1 + R() * 2)}px;height:1080px;background:rgba(235,235,235,.8);opacity:0"></i>`
      : `<i id="${mid}" style="position:absolute;left:${r3(R() * 1900)}px;top:${r3(R() * 1060)}px;width:${r3(4 + R() * 10)}px;height:${r3(3 + R() * 8)}px;border-radius:50%;background:#0A0A0A;opacity:0"></i>`;
  }).join('');
  if (sound) for (let t = t0; t < t1 - 0.3; t += 5.5) fx(p, 'projector.wav', t, -27, Math.min(6, t1 - t + 0.2));
  return `<div style="position:absolute;inset:0;background:#0B0B0B;overflow:hidden">
    <div id="${id}-wv" style="position:absolute;inset:-6px;filter:grayscale(1) contrast(1.22) brightness(.92)">${inner}</div>
    ${grains}
    <div id="${id}-fl" style="position:absolute;inset:0;background:#000;opacity:.08"></div>
    ${marks}
    <div style="position:absolute;inset:0;background:radial-gradient(ellipse 75% 70% at 50% 50%, rgba(0,0,0,0) 55%, rgba(0,0,0,.72) 100%)"></div></div>`;
}

// ---------------------------------------------------------------------------------------------------------------
// The jeep at night: camera tracks a Fiat Nuova Campagnola down an unlit road. Far treeline drifts, telegraph poles
// whip past, the road surface streams, the jeep bounces on its springs with its headlight beam cutting ahead.
export function jeepShot(p, t0, t1, { seed = 3, enter = 'in', engineDb = -16 } = {}) {
  const R = mul(seed * 104729), id = p.id_('jp'), D = r3(t1 - t0 + 0.6);
  const tl = (s) => p.tl.push(s);
  const loop = (sel, from, to, per) => tl(`tl.fromTo("${sel}", ${JSON.stringify(from)}, ${JSON.stringify({ ...to, duration: r3(per), ease: 'none', repeat: Math.max(0, Math.ceil(D / per)) })}, ${r3(t0)});`);
  // background layers
  const tree = (() => { let d = 'M0 560'; let x = 0; while (x < 3900) { const w = 40 + R() * 120, h = 30 + R() * 90; d += ` Q${r3(x + w / 2)} ${r3(560 - h)} ${r3(x + w)} 560`; x += w; } return d + ' L3900 600 L0 600 Z'; })();
  loop(`#${id}-tr`, { x: -1950 }, { x: 0 }, 26);
  const poles = Array.from({ length: 5 }, (_, i) => `<div style="position:absolute;left:${i * 640}px;top:250px;width:22px;height:520px;background:#161616"><div style="position:absolute;left:-60px;top:30px;width:142px;height:12px;background:#161616"></div></div>`).join('');
  loop(`#${id}-po`, { x: -640 }, { x: 0 }, 0.62);
  const streaks = Array.from({ length: 26 }, () => `<i style="position:absolute;left:${r3(R() * 2400)}px;top:${r3(800 + R() * 260)}px;width:${r3(60 + R() * 260)}px;height:${r3(2 + R() * 3)}px;background:rgba(160,160,160,${r3(0.15 + R() * 0.3)})"></i>`).join('');
  loop(`#${id}-rd`, { x: -480 }, { x: 0 }, 0.28);
  // the jeep: slides in from the right on a spring, then holds in frame with a slow push; springs and body roll
  if (enter === 'in') tl(`tl.fromTo("#${id}-car", {x:900}, {x:0, duration:${SP.heavy}, ease:"sp-heavy"}, ${r3(t0)});`);
  tl(`tl.fromTo("#${id}-cs", {scale:0.94}, {scale:1.04, duration:${D}, ease:"none"}, ${r3(t0)});`);
  tl(`tl.fromTo("#${id}-bn", {y:-3}, {y:4, duration:0.17, ease:"sine.inOut", repeat:${Math.ceil(D / 0.17)}, yoyo:true}, ${r3(t0)});`);
  tl(`tl.fromTo("#${id}-rl", {rotation:-0.5}, {rotation:0.6, duration:0.41, ease:"sine.inOut", repeat:${Math.ceil(D / 0.41)}, yoyo:true}, ${r3(t0 + 0.05)});`);
  for (let k = 0; k < Math.floor(D / 1.3); k++) { const at = t0 + 0.6 + k * 1.3 + R() * 0.5; tl(`tl.to("#${id}-bm", {keyframes:[{y:-12, rotation:-0.8, duration:.08}, {y:3, rotation:0.4, duration:.12}, {y:0, rotation:0, duration:.18}], ease:"none", immediateRender:false}, ${r3(at)});`); }
  // headlight flicker with the bumps
  tl(`tl.fromTo("#${id}-hl", {opacity:.75}, {opacity:.95, duration:0.23, ease:"sine.inOut", repeat:${Math.ceil(D / 0.23)}, yoyo:true}, ${r3(t0)});`);
  // dust thrown up behind
  const dust = Array.from({ length: 6 }, (_, i) => { const did = `${id}-du${i}`, per = 0.9 + R() * 0.5;
    tl(`tl.fromTo("#${did}", {x:0, y:0, scale:.4, opacity:.5}, {x:${r3(260 + R() * 200)}, y:${r3(-40 - R() * 60)}, scale:2.2, opacity:0, duration:${r3(per)}, ease:"none", repeat:${Math.ceil(D / per)}}, ${r3(t0 - R() * per)});`);
    return `<i id="${did}" style="position:absolute;left:${r3(640 + R() * 40)}px;top:${r3(460 + R() * 30)}px;width:120px;height:80px;border-radius:50%;background:radial-gradient(circle, rgba(170,170,170,.55), rgba(170,170,170,0) 70%)"></i>`; }).join('');
  fx(p, 'jeep-engine.wav', t0 - 0.2, engineDb, Math.min(12, t1 - t0 + 0.6));
  return `<div style="position:absolute;inset:0;background:linear-gradient(180deg,#1E1E1E 0%,#2C2C2C 46%,#121212 52%)"></div>
    <div style="position:absolute;left:1500px;top:120px;width:140px;height:140px;border-radius:50%;background:radial-gradient(circle,#E8E8E8 0%,#BDBDBD 40%,rgba(180,180,180,0) 70%);opacity:.7"></div>
    <svg id="${id}-tr" style="position:absolute;left:0;top:0" width="3900" height="600"><path d="${tree}" fill="#0E0E0E"/></svg>
    <div style="position:absolute;left:0;right:0;top:590px;bottom:0;background:linear-gradient(180deg,#1A1A1A,#3A3A3A 60%,#242424)"></div>
    <div id="${id}-rd" style="position:absolute;left:0;top:0;width:2400px;height:1080px">${streaks}</div>
    <div id="${id}-car" style="position:absolute;left:520px;top:290px;width:900px;height:680px"><div id="${id}-cs" style="position:absolute;inset:0;transform-origin:50% 90%">
      <div id="${id}-bn" style="position:absolute;inset:0"><div id="${id}-rl" style="position:absolute;inset:0;transform-origin:50% 85%"><div id="${id}-bm" style="position:absolute;inset:0">
      <div id="${id}-hl" style="position:absolute;left:-700px;top:240px;width:900px;height:360px;background:radial-gradient(ellipse 70% 50% at 100% 50%, rgba(255,255,255,.55), rgba(255,255,255,.12) 45%, rgba(255,255,255,0) 75%);clip-path:polygon(100% 44%, 100% 56%, 0 100%, 0 0)"></div>
      <div style="position:absolute;left:140px;top:345px;width:110px;height:110px;border-radius:50%;background:radial-gradient(circle, rgba(255,255,255,.95), rgba(255,255,255,0) 65%)"></div>
      <img src="${p.asset(`${MED}/cut/jeep-bw.png`)}" style="position:absolute;left:0;top:0;width:900px">
      <div style="position:absolute;left:60px;top:640px;width:840px;height:40px;border-radius:50%;background:radial-gradient(ellipse, rgba(0,0,0,.7), rgba(0,0,0,0) 70%)"></div>
      </div></div></div>${dust}</div></div>
    <div id="${id}-po" style="position:absolute;left:0;top:0;width:3300px;height:1080px">${poles}</div>`;
}

// ---------------------------------------------------------------------------------------------------------------
// typed file card with a real black-and-white portrait on the left
export function photoCard(p, at, { x, y, w = 760, rot = 0, img, name, meta = '', line = '', red = false, pw = 0.27, caption = '' } = {}) {
  const id = p.id_('pc');
  if (at != null) { p.grow(id, at, { rot, from: 0.85, preset: 'default', dy: 50 }); fx(p, 'thump.wav', at + 0.2, -16); fx(p, 'shutter.wav', at + 0.05, -18); fx(p, '/home/user/gcp/project/media/sfx/typewriter-1.mp3', at + 0.15, -22, 1.2); }
  const ph = img ? `<div style="flex:none;width:${Math.round(w * pw)}px;background:#FCF5E8;padding:8px 8px ${caption ? 4 : 8}px;box-shadow:0 8px 14px -6px rgba(0,0,0,.5);transform:rotate(-2deg);align-self:flex-start"><img src="${p.asset(img)}" style="width:100%;aspect-ratio:4/5;object-fit:cover;object-position:50% 25%;display:block;filter:grayscale(1) contrast(1.08)">${caption ? `<div class="mono" style="font-size:13px;padding-top:4px;color:#5A4A30">${caption}</div>` : ''}</div>` : '';
  return `<div id="${id}" style="position:absolute;left:${x}px;top:${y}px;width:${w}px;background:#F4EEDF;border-top:14px solid ${red ? 'var(--red)' : '#C9A361'};box-shadow:0 22px 34px -14px rgba(0,0,0,.6);padding:20px 26px;transform:rotate(${rot}deg);display:flex;gap:24px">
    ${ph}<div style="flex:1;min-width:0"><div class="elite" style="font-size:${img ? 38 : 44}px;line-height:1.1">${name}</div>${meta ? `<div class="elite" style="font-size:24px;color:#5A4A30;margin-top:6px">${meta}</div>` : ''}${line ? `<div style="font-family:'Playfair Display',serif;font-size:26px;line-height:1.25;margin-top:10px">${line}</div>` : ''}</div></div>`;
}

// ---------------------------------------------------------------------------------------------------------------
// roadside place-name post (green board, white letters) with a location signal pulsing above it
export function roadSign(p, at, name, { x = 1300, y = 300, w = 520 } = {}) {
  const id = p.id_('rs'), sg = p.id_('sg');
  p.tl.push(`tl.fromTo("#${id}", {scaleY:0}, {scaleY:1, duration:${SP.default}, ease:"sp-default"}, ${r3(at)});`); p.ev(at);
  p.tl.push(`tl.fromTo("#${id}-b", {rotation:-14, y:-60}, {rotation:-2, y:0, duration:${SP.snappy}, ease:"sp-snappy"}, ${r3(at + 0.18)});`);
  fx(p, SFX1 + '/knock.wav', at + 0.2, -16); fx(p, 'pin.wav', at + 0.5, -14);
  const rings = [0, 1, 2].map((k) => { const rid = `${sg}-r${k}`;
    p.tl.push(`tl.fromTo("#${rid}", {scale:.2, opacity:.9}, {scale:2.6, opacity:0, duration:1.5, ease:"none", repeat:12}, ${r3(at + 0.6 + k * 0.5)});`);
    return `<div id="${rid}" style="position:absolute;left:-40px;top:-40px;width:80px;height:80px;border-radius:50%;border:5px solid #E9C46A;opacity:0"></div>`; }).join('');
  p.tl.push(`tl.fromTo("#${sg}", {scale:0, y:-40}, {scale:1, y:0, duration:${SP.snappy}, ease:"sp-snappy"}, ${r3(at + 0.5)});`);
  for (let k = 0; k < 3; k++) fx(p, 'glint.wav', at + 0.6 + k * 0.5, -24);
  return `<div id="${id}" style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${Math.round(w * 1.25)}px;transform-origin:50% 100%">
    <div style="position:absolute;left:${w / 2 - 12}px;top:120px;width:24px;bottom:0;background:linear-gradient(90deg,#5C5F63,#9EA2A6,#5C5F63)"></div>
    <div id="${id}-b" style="position:absolute;left:0;top:90px;width:${w}px;padding:18px 20px;background:#1F6B3A;border:6px solid #F2F2F2;border-radius:10px;box-shadow:0 18px 30px -10px rgba(0,0,0,.7);text-align:center;transform-origin:50% 0">
      <div style="font-family:'GCP Round',sans-serif;font-weight:700;font-size:${Math.round(w / 7.4)}px;letter-spacing:.06em;color:#FFFFFF;line-height:1">${name}</div>
      <div class="mono" style="font-size:20px;color:#DDEBDD;letter-spacing:.3em;margin-top:6px">ACCRA</div></div>
    <div id="${sg}" style="position:absolute;left:${w / 2}px;top:20px">${rings}<svg width="70" height="90" viewBox="0 0 70 90" style="position:absolute;left:-35px;top:-80px"><path d="M35 88 C 20 60, 4 46, 4 32 A31 31 0 1 1 66 32 C 66 46, 50 60, 35 88 Z" fill="#A4241B" stroke="#FCF5E8" stroke-width="5"/><circle cx="35" cy="32" r="11" fill="#FCF5E8"/></svg></div></div>`;
}

// ---------------------------------------------------------------------------------------------------------------
// cartoon figures, house sticker style (white rim, ink outline). Blindfolded; hands behind; no faces drawn.
const INK = '#1A1612';
const rimmed = (body, vb, w) => {
  const rim = body.replace(/stroke="[^"]*"/g, '').replace(/fill="[^"]*"/g, 'fill="#FFFFFF"').replace(/<(path|rect|circle|ellipse)/g, '<$1 stroke="#FFFFFF" stroke-width="22" stroke-linejoin="round"');
  return `<svg viewBox="${vb}" width="${w}" style="overflow:visible;filter:drop-shadow(0 14px 16px rgba(0,0,0,.4))"><g>${rim}</g><g>${body}</g></svg>`;
};
const shirt = ['#8D99A6', '#A8875E', '#6F7C88', '#9A7558'];
const skin = '#5B3A24', trou = '#3A3F46';
const head = (cx, cy) => `<circle cx="${cx}" cy="${cy}" r="34" fill="${skin}" stroke="${INK}" stroke-width="7"/>
  <path d="M${cx - 36} ${cy - 8} Q ${cx} ${cy - 16} ${cx + 36} ${cy - 8} L${cx + 36} ${cy + 10} Q ${cx} ${cy + 2} ${cx - 36} ${cy + 10} Z" fill="#F4F1EA" stroke="${INK}" stroke-width="5"/>
  <path d="M${cx + 34} ${cy} L${cx + 56} ${cy - 8} M${cx + 34} ${cy + 4} L${cx + 52} ${cy + 18}" stroke="#F4F1EA" stroke-width="7" stroke-linecap="round" fill="none"/>`;
export const seatedSvg = (w, k = 0, empty = false) => rimmed(`
  <path d="M52 230 L46 390 M200 230 L206 390 M70 250 L70 360 M182 250 L182 360" stroke="${INK}" stroke-width="12" stroke-linecap="round" fill="none"/>
  <rect x="44" y="40" width="164" height="170" rx="10" fill="#7A4D28" stroke="${INK}" stroke-width="7"/>
  <rect x="30" y="204" width="192" height="32" rx="6" fill="#8A5A31" stroke="${INK}" stroke-width="7"/>
  ${empty ? '' : `
  <path d="M96 214 L92 300 L84 380 M156 214 L160 300 L168 380" fill="none" stroke="${trou}" stroke-width="34" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M66 380 L100 380 M152 380 L188 380" stroke="${INK}" stroke-width="16" stroke-linecap="round"/>
  <path d="M70 218 C 64 160, 74 112, 126 104 C 178 112, 188 160, 182 218 Z" fill="${shirt[k % 4]}" stroke="${INK}" stroke-width="7"/>
  <path d="M74 126 C 52 160, 50 196, 70 214 M178 126 C 200 160, 202 196, 182 214" stroke="${shirt[k % 4]}" stroke-width="24" stroke-linecap="round" fill="none"/>
  <path d="M60 206 L192 206" stroke="#C8A86A" stroke-width="8" stroke-linecap="round"/>
  <rect x="112" y="80" width="28" height="28" fill="${skin}" stroke="${INK}" stroke-width="6"/>
  ${head(126, 58)}`}`, '0 0 250 400', w);
export const stakedSvg = (w, k = 0) => rimmed(`
  <rect x="110" y="0" width="30" height="430" rx="4" fill="#6B4A2E" stroke="${INK}" stroke-width="6"/>
  <path d="M104 270 L96 410 M146 270 L154 410" fill="none" stroke="${trou}" stroke-width="32" stroke-linecap="round"/>
  <path d="M78 410 L108 410 M142 410 L172 410" stroke="${INK}" stroke-width="16" stroke-linecap="round"/>
  <path d="M74 280 C 68 210, 74 162, 125 154 C 176 162, 182 210, 176 280 Z" fill="${shirt[k % 4]}" stroke="${INK}" stroke-width="7"/>
  <path d="M78 176 C 58 200, 66 250, 108 262 M172 176 C 192 200, 184 250, 142 262" stroke="${shirt[k % 4]}" stroke-width="24" stroke-linecap="round" fill="none"/>
  <path d="M70 214 L180 214 M72 252 L178 252 M92 350 L158 350" stroke="#C8A86A" stroke-width="9" stroke-linecap="round" fill="none"/>
  <rect x="111" y="130" width="28" height="30" fill="${skin}" stroke="${INK}" stroke-width="6"/>
  ${head(125, 104)}`, '0 0 250 430', w);
export const figure = (p, kind, at, { x, y, w = 220, k = 0, empty = false, sfx = SFX1 + '/knock.wav', db = -18 } = {}) => {
  const id = p.id_('fg');
  if (at != null) { p.tl.push(`tl.fromTo("#${id}", {opacity:0}, {opacity:1, duration:0.1, ease:"none"}, ${r3(at)});`);
    p.tl.push(`tl.fromTo("#${id}", {scale:0.6, y:50}, {scale:1, y:0, duration:${SP.default}, ease:"sp-default"}, ${r3(at)});`); p.ev(at); if (sfx) fx(p, sfx, at + 0.05, db); }
  return `<div id="${id}" style="position:absolute;left:${x}px;top:${y}px;width:${w}px;${at != null ? 'opacity:0;' : ''}transform-origin:50% 100%">${kind === 'stake' ? stakedSvg(w, k) : seatedSvg(w, k, empty)}</div>`;
};

// ---------------------------------------------------------------------------------------------------------------
// a small jeep (the real one, black and white, facing right) that drives along a polyline route between t0 and t1
export function routeCar(p, pts, t0, t1, { w = 170 } = {}) {
  const id = p.id_('rc');
  const L = pts.slice(1).map((q, i) => Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1])), tot = L.reduce((a, b) => a + b, 0);
  const h = Math.round(w * 535 / 724);
  p.tl.push(`tl.fromTo("#${id}", {opacity:0, scale:.4}, {opacity:1, scale:1, duration:${SP.snappy}, ease:"sp-snappy"}, ${r3(t0)});`);
  p.tl.push(`tl.set("#${id}", {x:${pts[0][0] - w / 2}, y:${pts[0][1] - h + 14}}, ${r3(t0)});`);
  let at = t0 + 0.2;
  pts.slice(1).forEach((q, i) => { const d = (t1 - t0 - 0.2) * L[i] / tot;
    p.tl.push(`tl.to("#${id}", {x:${r3(q[0] - w / 2)}, y:${r3(q[1] - h + 14)}, duration:${r3(d)}, ease:"none", immediateRender:false}, ${r3(at)});`); at += d; });
  p.tl.push(`tl.fromTo("#${id}-b", {y:-2, rotation:-1}, {y:2, rotation:1, duration:0.14, ease:"sine.inOut", repeat:${Math.ceil((t1 - t0) / 0.14)}, yoyo:true}, ${r3(t0)});`);
  p.ev(t0);
  return `<div id="${id}" style="position:absolute;left:0;top:0;width:${w}px;opacity:0;z-index:5"><div id="${id}-b" style="filter:drop-shadow(0 6px 6px rgba(0,0,0,.45))"><img src="${p.asset(`${MED}/cut/jeep-bw-r.png`)}" style="width:${w}px;display:block;background:none;border:4px solid transparent"></div></div>`;
}

// figure tied to a stake as a silhouette against headlight haze (reads in black and white): dark body, pale blindfold
// and ropes, the post rising above the head
export const stakeSilhouette = (w, k = 0) => {
  const lean = [-2, 1.5, -1, 2][k % 4];
  return `<svg viewBox="0 0 260 520" width="${w}" style="overflow:visible"><g transform="rotate(${lean} 130 500)">
  <rect x="117" y="0" width="26" height="515" fill="#2A2420"/>
  <path d="M130 118 C 100 118, 86 128, 78 146 L 66 250 C 62 280, 70 300, 84 304 L 88 330 L 90 500 L 122 500 L 126 352 L 134 352 L 138 500 L 170 500 L 172 330 L 176 304 C 190 300, 198 280, 194 250 L 182 146 C 174 128, 160 118, 130 118 Z" fill="#0C0C0C"/>
  <rect x="116" y="92" width="28" height="34" fill="#0C0C0C"/>
  <ellipse cx="130" cy="66" rx="34" ry="40" fill="#0C0C0C"/>
  <path d="M95 60 Q 130 52 165 60 L 165 76 Q 130 68 95 76 Z" fill="#E6E6E6"/>
  <path d="M164 64 L 186 56 M164 70 L 184 84" stroke="#E6E6E6" stroke-width="6" stroke-linecap="round"/>
  <path d="M70 200 L190 200 M68 262 L192 262 M88 430 L172 430" stroke="#CFC7B4" stroke-width="8" stroke-linecap="round"/>
  </g></svg>`;
};

// score cue: long, soft in and out (sfx bus: fadein/fade honoured), looped if longer than the file
export function music(p, file, t0, t1, db = -21, { flen = 96, fadein = 2.5, fade = 3.0 } = {}) {
  for (let t = t0, k = 0; t < t1 - 0.5; t += flen - 4, k++) {
    const len = Math.min(flen, t1 - t + 0.2);
    p.sfx.push({ file: `/home/user/gcp/ed5/media/sfx/${file}`, T: r3(p.T0 + t), db, len: r3(len), fadein: k ? 4 : fadein, fade: t + flen - 4 < t1 - 0.5 ? 4 : fade });
  }
}
// a shot: the transient must survive (no fade-in), long echo tail
export const bang = (p, file, at, db = -2) => p.sfx.push({ file: `/home/user/gcp/ed5/media/sfx/${file}`, T: r3(p.T0 + at), db, fadein: 0.001, fade: 1.6 });
