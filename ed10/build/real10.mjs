// Edition 9 (from Ed8): framed prints of real photographs (Commons, free licences, verified) on the paper. Credits go to the description.
// photos with a slow camera move, short silent free-licence clips (p.vprint). Credits go to the description, never on screen.
import fs from 'node:fs';
import { SP } from '/home/user/gcp/build/lib.mjs';
import { fx, r3, SFX1 } from '/home/user/gcp/ed5/build/ed5.mjs';
import { fx6 } from '/home/user/gcp/ed6/build/kit6.mjs';
const REAL = '/home/user/gcp/ed10/media/real';
export const FLAG = (k) => `${REAL}/flags/${k}.png`;
export const PERSON = (k) => k.includes('/') ? `${REAL}/${k}.jpg` : (fs.existsSync(`${REAL}/people/${k}.jpg`) ? `${REAL}/people/${k}.jpg` : `${REAL}/people2/${k}.jpg`);
export const PLACE = (k) => k.includes('/') ? `${REAL}/${k}.jpg` : `${REAL}/places/${k}.jpg`;
export const CLIP = (k) => `${REAL}/clips/${k}.mp4`;
const have = (f) => fs.existsSync(f);

// spring enter (+ optional spring exit) for an absolutely placed element
const enter = (p, id, at, { rot = 0, from = 0.7, dy = 50, preset = 'default', out } = {}) => {
  p.tl.push(`tl.set("#${id}", {visibility:"hidden"}, 0); tl.set("#${id}", {visibility:"visible"}, ${r3(at)});`);
  p.tl.push(`tl.fromTo("#${id}", {scale:${from}, y:${dy}, rotation:${rot + 6}}, {scale:1, y:0, rotation:${rot}, duration:${SP[preset]}, ease:"sp-${preset}"}, ${r3(at)});`);
  if (out != null) { p.tl.push(`tl.to("#${id}", {y:-1200, rotation:${rot - 8}, duration:${SP.snappy}, ease:"sp-snappy", immediateRender:false}, ${r3(out)});`); p.ev(out); }
  p.ev(at);
};

// a flag on a short card, with a cloth flap; a slow seeded sway after landing
export const flag = (p, key, at, { x, y, w = 150, rot = -3, out, db = -15 } = {}) => {
  const f = FLAG(key); if (!have(f)) return '';
  const id = p.id_('fl'); enter(p, id, at, { rot, from: 0.4, dy: 30, preset: 'snappy', out });
  fx6(p, 'flag-flap.wav', at, db);
  p.tl.push(`tl.fromTo("#${id} img", {skewY:-1.5}, {skewY:1.5, duration:1.3, ease:"sine.inOut", repeat:${Math.max(1, Math.ceil(((out ?? at + 30) - at) / 1.3))}, yoyo:true}, ${r3(at + 0.4)});`);
  return `<div id="${id}" style="position:absolute;left:${x}px;top:${y}px;z-index:40;padding:7px;background:#FCF5E8;border:4px solid #1A1612;box-shadow:7px 8px 0 #1A1612;transform-origin:50% 100%"><img src="${p.asset(f)}" style="display:block;width:${w}px;height:auto;transform-origin:0 50%"></div>`;
};

// a framed real photograph of a person with a name strip; optional flag badge on the corner
export const face = (p, key, at, { x, y, w = 340, h, name = '', role = '', flag: fk, rot = 2, pos = '50% 25%', out, bw = false, db = -14, card: nc = true } = {}) => {
  const f = PERSON(key);
  if (!have(f)) { // no verified free photograph: a name card (never an invented face)
    if (!name || !nc) return '';
    const id = p.id_('nc'); enter(p, id, at, { rot, from: 0.75, dy: 60, preset: 'default', out }); fx(p, SFX1 + '/paper-slap.wav', at + 0.12, -17);
    const badge = fk && have(FLAG(fk)) ? `<img src="${p.asset(FLAG(fk))}" style="display:block;width:${Math.round(w * 0.34)}px;border:3px solid #1A1612;margin-bottom:14px">` : '';
    return `<div id="${id}" style="position:absolute;left:${x}px;top:${y}px;width:${w}px;z-index:45;background:#FCF5E8;padding:22px 20px 18px;border:4px solid #1A1612;box-shadow:10px 12px 0 #1A1612">${badge}<div style="font-family:'Playfair Display',serif;font-weight:900;font-size:${Math.max(30, Math.round(w / 8))}px;line-height:1.05">${name}</div>${role ? `<div class="mono" style="font-size:${Math.max(15, Math.round(w / 20))}px;letter-spacing:.14em;color:var(--red);margin-top:8px">${role}</div>` : ''}<div style="height:6px;background:var(--red);margin-top:14px;width:40%"></div></div>`;
  }
  const id = p.id_('fc'); h = h ?? Math.round(w * 1.18);
  enter(p, id, at, { rot, from: 0.75, dy: 60, preset: 'default', out });
  fx(p, SFX1 + '/paper-slap.wav', at + 0.12, -17); fx6(p, 'flash.wav', at + 0.05, db);
  const badge = fk && have(FLAG(fk)) ? `<img src="${p.asset(FLAG(fk))}" style="position:absolute;right:-22px;top:-20px;width:${Math.round(w * 0.3)}px;border:4px solid #1A1612;box-shadow:5px 6px 0 #1A1612;transform:rotate(8deg)">` : '';
  return `<div id="${id}" style="position:absolute;left:${x}px;top:${y}px;width:${w}px;z-index:45;background:#FCF5E8;padding:12px 12px 10px;border:4px solid #1A1612;box-shadow:10px 12px 0 #1A1612">
    <img src="${p.asset(f)}" style="display:block;width:100%;height:${h}px;object-fit:cover;object-position:${pos};filter:${bw ? 'grayscale(1) contrast(1.06)' : 'saturate(1.12) contrast(1.04)'}">
    ${name ? `<div style="font-family:'Playfair Display',serif;font-weight:900;font-size:${Math.max(24, Math.round(w / 10.5))}px;line-height:1.05;margin-top:10px">${name}</div>` : ''}${role ? `<div class="mono" style="font-size:${Math.max(14, Math.round(w / 22))}px;letter-spacing:.14em;color:var(--red);margin-top:4px">${role}</div>` : ''}${badge}</div>`;
};

// a real place photograph as a big print, with a slow drift inside the frame (camera move, not an enter)
export const place = (p, key, at, until, { x, y, w = 760, h, caption = '', rot = -1.5, pos = '50% 50%', zoom = 1.12, out, bw = false, z = 35, pan = -3 } = {}) => {
  const f = PLACE(key); if (!have(f)) return '';
  const id = p.id_('pl'); h = h ?? Math.round(w * 0.6);
  enter(p, id, at, { rot, from: 0.8, dy: 70, preset: 'default', out });
  fx(p, SFX1 + '/paper-slap.wav', at + 0.15, -15); fx(p, '/home/user/gcp/ed5/media/sfx/shutter.wav', at + 0.05, -17);
  p.tl.push(`tl.fromTo("#${id} img", {scale:${zoom}, xPercent:${pan}}, {scale:1, xPercent:0, duration:${r3(Math.max(1, until - at))}, ease:"none"}, ${r3(at)});`);
  return `<div id="${id}" style="position:absolute;left:${x}px;top:${y}px;width:${w}px;z-index:${z};background:#FCF5E8;padding:14px 14px ${caption ? 10 : 14}px;border:4px solid #1A1612;box-shadow:12px 14px 0 #1A1612"><div style="width:100%;height:${h}px;overflow:hidden"><img src="${p.asset(f)}" style="display:block;width:100%;height:100%;object-fit:cover;object-position:${pos};filter:${bw ? 'grayscale(1) sepia(.12) contrast(1.08)' : 'saturate(1.15) contrast(1.05)'}"></div>${caption ? `<div class="mono" style="font-size:18px;letter-spacing:.14em;color:#5A4A30;margin-top:8px">${caption}</div>` : ''}</div>`;
};

// a short silent clip in a print frame (stage-root sibling clips via lib's vprint); returns '' so it can sit in a template
export const clip = (p, key, at, until, { x = 1000, y = 160, w = 780, rot = 2, caption = '', mediaStart = 0 } = {}) => {
  const f = CLIP(key); if (!have(f)) return '';
  p.vprint(f, at, until, { x, y, w, rot, caption, mediaStart }); fx6(p, 'reel.wav', at + 0.1, -22);
  return '';
};
