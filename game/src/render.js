// render.js — all painting for WRONG SUN (1280x720 canvas).
// Two 590x470 panels side by side: same props, two suns. The left sun sits
// in the morning, the right sun hours later, so every honest shadow rakes
// the opposite way — the screenshot itself teaches the game. Found betrayals
// get a brass ring + kind label on BOTH panels; the counter of how many
// remain is the biggest number on screen (game-ui-ux: one focal HUD value,
// safe-area insets, >=18px text at 720p, colour never the only signal —
// rings carry text labels, hearts are shapes, timer also has a bar).

import { PANEL_W, PANEL_H, HORIZON_Y, honestShadow } from './scene.js';
import { drawProp, PROP_BY_ID } from './props.js';
import { DISTRICTS, MODES, SHADOW_KINDS } from './worlds.js';
import { clamp, lerp } from './rng.js';

export const W = 1280, H = 720;
export const PANEL_L = { x: 28, y: 116, w: PANEL_W, h: PANEL_H };
export const PANEL_R = { x: 662, y: 116, w: PANEL_W, h: PANEL_H };
const SERIF = 'Georgia, "Times New Roman", serif';
const SANS = '"Segoe UI", system-ui, -apple-system, sans-serif';
const INK = '#2b2118';
const PAPER = '#f7ecd4';
const BRASS = '#c9a227';

export function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
function text(ctx, str, x, y, { font = `16px ${SANS}`, fill = INK, align = 'left', baseline = 'alphabetic' } = {}) {
  ctx.font = font; ctx.fillStyle = fill; ctx.textAlign = align; ctx.textBaseline = baseline;
  ctx.fillText(str, x, y);
}
function chip(ctx, x, y, w, h, fill, stroke) {
  rr(ctx, x, y, w, h, h / 2);
  ctx.fillStyle = fill; ctx.fill();
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1.6; ctx.stroke(); }
}
export function hourLabel(hour) {
  const h = Math.floor(hour), m = Math.round((hour - h) * 60);
  return `${String(h).padStart(2, '0')}:${String(m === 60 ? 0 : m).padStart(2, '0')}`;
}

// ---------------------------------------------------------------------------
// Shadows. A spec (scene.js) is painted as a tapered cast shadow along its
// angle; kind shapes (fork/curve/stripes/ring/square/borrowed) branch here.
// ---------------------------------------------------------------------------
function taperPath(ctx, x, y, angle, len, wBase, wTip, bend = 0) {
  const dx = Math.cos(angle), dy = Math.sin(angle);
  const px = -dy, py = dx;
  const tipX = x + dx * len + px * bend, tipY = y + dy * len + py * bend;
  const midX = x + dx * len * 0.55 + px * bend * 0.4, midY = y + dy * len * 0.55 + py * bend * 0.4;
  ctx.beginPath();
  ctx.moveTo(x + px * wBase / 2, y + py * wBase / 2);
  ctx.quadraticCurveTo(midX + px * (wBase + wTip) / 4, midY + py * (wBase + wTip) / 4, tipX + px * wTip / 2, tipY + py * wTip / 2);
  ctx.quadraticCurveTo(tipX + dx * wTip * 0.55, tipY + dy * wTip * 0.55, tipX - px * wTip / 2, tipY - py * wTip / 2);
  ctx.quadraticCurveTo(midX - px * (wBase + wTip) / 4, midY - py * (wBase + wTip) / 4, x - px * wBase / 2, y - py * wBase / 2);
  ctx.closePath();
  return { tipX, tipY, dx, dy, px, py };
}

function borrowedSilhouette(ctx, x, y, angle, len, wid, category, fill) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.fillStyle = fill;
  const L = Math.max(len, 34), Wd = Math.max(wid, 16);
  ctx.beginPath();
  if (category === 'nature') { // canopy blob + trunk
    ctx.ellipse(L * 0.72, 0, L * 0.3, Wd * 0.62, 0, 0, Math.PI * 2);
    ctx.rect(0, -Wd * 0.09, L * 0.55, Wd * 0.18);
  } else if (category === 'harbor') { // hull + sail triangle
    ctx.moveTo(0, -Wd * 0.3); ctx.lineTo(L * 0.55, -Wd * 0.3); ctx.lineTo(L * 0.45, Wd * 0.3); ctx.lineTo(L * 0.08, Wd * 0.3); ctx.closePath();
    ctx.moveTo(L * 0.3, -Wd * 0.3); ctx.lineTo(L * 0.95, 0); ctx.lineTo(L * 0.3, Wd * 0.3); ctx.closePath();
  } else if (category === 'creature') { // body + head
    ctx.ellipse(L * 0.45, 0, L * 0.34, Wd * 0.34, 0, 0, Math.PI * 2);
    ctx.ellipse(L * 0.85, 0, Wd * 0.3, Wd * 0.3, 0, 0, Math.PI * 2);
  } else if (category === 'landmark') { // tall spire
    ctx.moveTo(0, -Wd * 0.34); ctx.lineTo(L * 0.7, -Wd * 0.16); ctx.lineTo(L, 0); ctx.lineTo(L * 0.7, Wd * 0.16); ctx.lineTo(0, Wd * 0.34); ctx.closePath();
  } else if (category === 'street') { // post + lamp head
    ctx.rect(0, -Wd * 0.08, L * 0.8, Wd * 0.16);
    ctx.ellipse(L * 0.9, 0, Wd * 0.34, Wd * 0.34, 0, 0, Math.PI * 2);
  } else { // building / market: block + roof
    ctx.rect(0, -Wd * 0.42, L * 0.62, Wd * 0.84);
    ctx.moveTo(L * 0.62, -Wd * 0.55); ctx.lineTo(L, 0); ctx.lineTo(L * 0.62, Wd * 0.55); ctx.closePath();
  }
  ctx.fill();
  ctx.restore();
}

export function drawShadow(ctx, prop, spec, palette) {
  if (!spec || spec.len <= 0.5) return; // Missing Shadow: nothing at all
  const fill = spec.color ?? palette.shadow;
  const wBase = Math.max(11, prop.wPx * 0.64);
  const wTip = Math.max(7, prop.wPx * 0.38);
  const angles = [spec.angle, ...(spec.copies ?? [])];
  ctx.save();
  ctx.globalAlpha = spec.alpha ?? 1;
  for (const angle of angles) {
    const dx = Math.cos(angle), dy = Math.sin(angle);
    const sx = prop.x + dx * (spec.gap ?? 0);
    const sy = prop.y - 2 + dy * (spec.gap ?? 0) - (spec.lift ?? 0);
    ctx.fillStyle = fill;
    if (spec.shape === 'borrowed' && spec.borrow) {
      const cat = PROP_BY_ID.get(spec.borrow)?.category ?? 'building';
      borrowedSilhouette(ctx, sx, sy, angle, spec.len, wBase * 1.15, cat, fill);
    } else if (spec.shape === 'fork') {
      taperPath(ctx, sx, sy, angle - 0.24, spec.len, wBase * 0.62, wTip * 0.7); ctx.fill();
      taperPath(ctx, sx, sy, angle + 0.24, spec.len, wBase * 0.62, wTip * 0.7); ctx.fill();
    } else if (spec.shape === 'curve') {
      taperPath(ctx, sx, sy, angle, spec.len, wBase, wTip, spec.len * 0.34); ctx.fill();
    } else if (spec.shape === 'square') {
      ctx.save(); ctx.translate(sx, sy); ctx.rotate(angle);
      ctx.fillRect(0, -wBase * 0.55, spec.len, wBase * 1.1);
      ctx.restore();
    } else if (spec.shape === 'ring') {
      taperPath(ctx, sx, sy, angle, spec.len * 0.55, wBase * 0.7, wTip * 0.7); ctx.fill();
      const tipX = sx + dx * spec.len, tipY = sy + dy * spec.len;
      ctx.strokeStyle = fill; ctx.lineWidth = Math.max(5, wBase * 0.22);
      ctx.beginPath(); ctx.ellipse(tipX, tipY, wBase * 0.62, wBase * 0.34, angle, 0, Math.PI * 2); ctx.stroke();
    } else if (spec.shape === 'stripes') {
      taperPath(ctx, sx, sy, angle, spec.len, wBase, wTip); ctx.fill();
      ctx.save();
      taperPath(ctx, sx, sy, angle, spec.len, wBase, wTip); ctx.clip();
      ctx.strokeStyle = 'rgba(255,246,220,0.75)'; ctx.lineWidth = 4;
      for (let d = 12; d < spec.len; d += 15) {
        ctx.beginPath();
        ctx.moveTo(sx + dx * d - dy * wBase, sy + dy * d + dx * wBase);
        ctx.lineTo(sx + dx * d + dy * wBase, sy + dy * d - dx * wBase);
        ctx.stroke();
      }
      ctx.restore();
    } else {
      taperPath(ctx, sx, sy, angle, spec.len, wBase, wTip); ctx.fill();
      // soft contact patch under the prop itself
      ctx.beginPath();
      ctx.ellipse(prop.x, prop.y - 1 - (spec.lift ?? 0), wBase * 0.55, Math.max(3.4, wBase * 0.17), 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

// ---------------------------------------------------------------------------
// One panel: sky, sun, skyline, ground, shadows, props, rings, frame.
// side: 'left' | 'right'. state carries found set, mode, time, fx.
// ---------------------------------------------------------------------------
export function drawPanel(ctx, scene, side, state, timeMs) {
  const origin = side === 'left' ? PANEL_L : PANEL_R;
  const sun = side === 'left' ? scene.leftSun : scene.rightSun;
  const hour = side === 'left' ? scene.leftHour : scene.rightHour;
  const pal = scene.district.palette;
  const mirror = side === 'right' && state.mode.mirror;
  const t = state.frozenTime ?? timeMs / 1000;

  ctx.save();
  rr(ctx, origin.x, origin.y, PANEL_W, PANEL_H, 14);
  ctx.clip();
  ctx.translate(origin.x, origin.y);
  if (mirror) { ctx.translate(PANEL_W, 0); ctx.scale(-1, 1); }

  // sky
  const sky = ctx.createLinearGradient(0, 0, 0, HORIZON_Y + 30);
  sky.addColorStop(0, pal.skyTop); sky.addColorStop(0.62, pal.skyMid); sky.addColorStop(1, pal.skyLow);
  ctx.fillStyle = sky; ctx.fillRect(0, 0, PANEL_W, PANEL_H);

  // sun with rays + glow (the whole game in one glyph: two different suns)
  const sunR = 25 - sun.elev * 5;
  const glow = ctx.createRadialGradient(sun.sunX, sun.sunY, 4, sun.sunX, sun.sunY, 96);
  glow.addColorStop(0, 'rgba(255,226,140,0.85)');
  glow.addColorStop(0.4, 'rgba(255,196,86,0.34)');
  glow.addColorStop(1, 'rgba(255,196,86,0)');
  ctx.fillStyle = glow; ctx.fillRect(sun.sunX - 100, sun.sunY - 100, 200, 200);
  ctx.save();
  ctx.translate(sun.sunX, sun.sunY);
  ctx.rotate(t * 0.05 * (side === 'left' ? 1 : -1));
  ctx.strokeStyle = 'rgba(255,190,64,0.75)'; ctx.lineCap = 'round';
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ctx.lineWidth = i % 2 ? 3 : 4.6;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * (sunR + 5), Math.sin(a) * (sunR + 5));
    ctx.lineTo(Math.cos(a) * (sunR + (i % 2 ? 13 : 19)), Math.sin(a) * (sunR + (i % 2 ? 13 : 19)));
    ctx.stroke();
  }
  ctx.restore();
  ctx.fillStyle = '#ffd94e';
  ctx.beginPath(); ctx.arc(sun.sunX, sun.sunY, sunR, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#fff3c4';
  ctx.beginPath(); ctx.arc(sun.sunX - sunR * 0.28, sun.sunY - sunR * 0.3, sunR * 0.52, 0, Math.PI * 2); ctx.fill();

  // clouds + birds
  for (const cl of scene.clouds) {
    const cx = ((cl.x + t * cl.drift * 4) % (PANEL_W + 90)) - 45;
    ctx.fillStyle = 'rgba(255,252,244,0.88)';
    for (const [ox, oy, r] of [[0, 0, 17], [-17, 4, 12], [17, 4, 13], [4, -7, 12]]) {
      ctx.beginPath(); ctx.ellipse(cx + ox * cl.s, cl.y + oy * cl.s, r * cl.s, r * 0.52 * cl.s, 0, 0, Math.PI * 2); ctx.fill();
    }
  }
  ctx.strokeStyle = 'rgba(43,33,24,0.72)'; ctx.lineWidth = 1.9; ctx.lineCap = 'round';
  for (const b of scene.birds) {
    const flap = Math.sin(t * 5 + b.phase) * 3.4;
    ctx.beginPath();
    ctx.moveTo(b.x - 7 * b.s, b.y + flap);
    ctx.quadraticCurveTo(b.x - 2.4 * b.s, b.y - 3.4 * b.s, b.x, b.y);
    ctx.quadraticCurveTo(b.x + 2.4 * b.s, b.y - 3.4 * b.s, b.x + 7 * b.s, b.y + flap);
    ctx.stroke();
  }

  // distant hills + skyline silhouette
  ctx.fillStyle = pal.farHill;
  ctx.beginPath();
  ctx.moveTo(0, HORIZON_Y + 6);
  for (let x = 0; x <= PANEL_W; x += 30) ctx.lineTo(x, HORIZON_Y - 16 - Math.sin(x * 0.011 + scene.districtIndex) * 13);
  ctx.lineTo(PANEL_W, HORIZON_Y + 6); ctx.closePath(); ctx.fill();
  for (const b of scene.skyline) {
    ctx.fillStyle = pal.farTown;
    ctx.globalAlpha = 0.5 + b.tone * 0.34;
    ctx.fillRect(b.x, HORIZON_Y + 4 - b.h, b.w, b.h);
    if (b.roof === 0) { ctx.beginPath(); ctx.moveTo(b.x - 2, HORIZON_Y + 4 - b.h); ctx.lineTo(b.x + b.w / 2, HORIZON_Y - 8 - b.h); ctx.lineTo(b.x + b.w + 2, HORIZON_Y + 4 - b.h); ctx.closePath(); ctx.fill(); }
    if (b.roof === 1) { ctx.beginPath(); ctx.arc(b.x + b.w / 2, HORIZON_Y + 4 - b.h, b.w * 0.34, Math.PI, 0); ctx.fill(); }
    ctx.globalAlpha = 1;
  }

  // ground
  const ground = ctx.createLinearGradient(0, HORIZON_Y, 0, PANEL_H);
  ground.addColorStop(0, pal.ground); ground.addColorStop(1, pal.groundDark);
  ctx.fillStyle = ground; ctx.fillRect(0, HORIZON_Y + 2, PANEL_W, PANEL_H - HORIZON_Y);
  if (scene.district.biome === 'harbor') {
    const water = ctx.createLinearGradient(0, HORIZON_Y + 2, 0, HORIZON_Y + 74);
    water.addColorStop(0, pal.waterLight); water.addColorStop(1, pal.water);
    ctx.fillStyle = water; ctx.fillRect(0, HORIZON_Y + 2, PANEL_W, 72);
    ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 1.8;
    for (let i = 0; i < 14; i++) {
      const y = HORIZON_Y + 12 + i * 4.6, x = ((i * 67 + t * 9) % (PANEL_W - 60));
      ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 14, y - 3, x + 28, y); ctx.stroke();
    }
    ctx.fillStyle = 'rgba(122,92,62,0.9)'; ctx.fillRect(0, HORIZON_Y + 72, PANEL_W, 7);
  }
  // winding path from horizon to foreground
  ctx.fillStyle = pal.path;
  ctx.beginPath();
  const bend = scene.pathBend;
  ctx.moveTo(PANEL_W / 2 + bend * 0.3 - 13, HORIZON_Y + 4);
  ctx.quadraticCurveTo(PANEL_W / 2 + bend, 300, PANEL_W / 2 - bend * 0.4 - 74, PANEL_H);
  ctx.lineTo(PANEL_W / 2 - bend * 0.4 + 74, PANEL_H);
  ctx.quadraticCurveTo(PANEL_W / 2 + bend + 26, 300, PANEL_W / 2 + bend * 0.3 + 13, HORIZON_Y + 4);
  ctx.closePath(); ctx.globalAlpha = 0.55; ctx.fill(); ctx.globalAlpha = 1;
  // ground speckle / texture
  for (const s of scene.speckle) {
    ctx.fillStyle = s.tone > 0.5 ? 'rgba(255,250,230,0.20)' : 'rgba(40,30,18,0.16)';
    ctx.beginPath(); ctx.ellipse(s.x, s.y, s.r * 1.7, s.r, 0, 0, Math.PI * 2); ctx.fill();
  }

  // shadows first (all props), then props back-to-front
  const betrayalByProp = new Map(scene.betrayals.map((b) => [b.propId, b]));
  for (const prop of scene.props) {
    const betrayal = side === 'right' ? betrayalByProp.get(prop.id) : null;
    const spec = betrayal ? betrayal.shadow : honestShadow(sun, prop.hPx, state.mode.shadowMul);
    drawShadow(ctx, prop, spec, pal);
  }
  for (const prop of scene.props) {
    drawProp(ctx, prop.kind, prop.x, prop.y, prop.s, pal, { flip: prop.flip, tone: prop.tone });
  }

  // mode atmosphere
  if (state.mode.dark > 0) { ctx.fillStyle = `rgba(10,12,38,${state.mode.dark})`; ctx.fillRect(0, 0, PANEL_W, PANEL_H); }
  if (state.mode.glare > 0) { ctx.fillStyle = `rgba(255,252,235,${state.mode.glare})`; ctx.fillRect(0, 0, PANEL_W, PANEL_H); }
  if (state.freezeActive) { ctx.fillStyle = 'rgba(150,210,255,0.16)'; ctx.fillRect(0, 0, PANEL_W, PANEL_H); }

  // found rings + kind labels (both panels; text is never mirrored)
  ctx.save();
  if (mirror) { ctx.translate(PANEL_W, 0); ctx.scale(-1, 1); }
  for (const b of scene.betrayals) {
    if (!state.found.has(b.propId)) continue;
    const bx = mirror ? PANEL_W - b.x : b.x;
    const by = b.y - b.r * 0.42;
    const pulse = 1 + Math.sin(t * 3.2 + b.propId) * 0.045;
    ctx.strokeStyle = '#b8860b'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(bx, by, b.r * pulse, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = '#ffd94e'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(bx, by, b.r * pulse - 3.4, 0, Math.PI * 2); ctx.stroke();
    // label pill above the ring, clamped inside the panel
    ctx.font = `700 14.5px ${SANS}`;
    const label = b.kindName.toUpperCase();
    const lw = ctx.measureText(label).width + 18;
    const lx = clamp(bx - lw / 2, 6, PANEL_W - lw - 6);
    const ly = clamp(by - b.r - 30, 34, PANEL_H - 34);
    chip(ctx, lx, ly, lw, 23, 'rgba(43,33,24,0.92)', BRASS);
    text(ctx, label, lx + lw / 2, ly + 16.5, { font: `700 14.5px ${SANS}`, fill: '#ffd94e', align: 'center' });
  }
  // wrong-click marks
  for (const m of state.wrongMarks) {
    if (m.side !== side) continue;
    const age = (timeMs - m.at) / 1000;
    if (age > 1.1) continue;
    ctx.save(); ctx.globalAlpha = 1 - age / 1.1;
    ctx.strokeStyle = '#c23b2e'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    const r = 13;
    ctx.beginPath();
    ctx.moveTo(m.x - r, m.y - r); ctx.lineTo(m.x + r, m.y + r);
    ctx.moveTo(m.x + r, m.y - r); ctx.lineTo(m.x - r, m.y + r);
    ctx.stroke(); ctx.restore();
  }
  // hint: sundial needle from panel bottom-centre + soft pulse on target
  if (state.hint && timeMs < state.hint.until) {
    const b = state.hint.betrayal;
    const bx = mirror ? PANEL_W - b.x : b.x, by = b.y - b.r * 0.42;
    ctx.save();
    ctx.strokeStyle = 'rgba(201,162,39,0.9)'; ctx.lineWidth = 3; ctx.setLineDash([8, 7]);
    ctx.beginPath(); ctx.moveTo(PANEL_W / 2, PANEL_H - 8); ctx.lineTo(bx, by); ctx.stroke();
    ctx.setLineDash([]);
    const pr = b.r + 12 + Math.sin(t * 6) * 6;
    ctx.strokeStyle = 'rgba(255,217,78,0.95)'; ctx.lineWidth = 3.4;
    ctx.beginPath(); ctx.arc(bx, by, pr, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
  ctx.restore();

  // frame + hour badge (outside clip, never mirrored)
  rr(ctx, origin.x, origin.y, PANEL_W, PANEL_H, 14);
  ctx.strokeStyle = side === 'left' ? '#8a6a42' : '#b8860b';
  ctx.lineWidth = 3.4; ctx.stroke();
  const badge = side === 'left' ? `${hourLabel(hour)} · MORNING SUN` : `${hourLabel(hour)} · A DIFFERENT SUN`;
  ctx.font = `700 16px ${SANS}`;
  const bw = ctx.measureText(badge).width + 52;
  chip(ctx, origin.x + 12, origin.y + 10, bw, 30, 'rgba(43,33,24,0.88)', side === 'left' ? '#8a6a42' : BRASS);
  // mini sun glyph
  const gx = origin.x + 30, gy = origin.y + 25;
  ctx.strokeStyle = '#ffd94e'; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(gx + Math.cos(a) * 8, gy + Math.sin(a) * 8);
    ctx.lineTo(gx + Math.cos(a) * 11.5, gy + Math.sin(a) * 11.5);
    ctx.stroke();
  }
  ctx.fillStyle = '#ffd94e';
  ctx.beginPath(); ctx.arc(gx, gy, 6.4, 0, Math.PI * 2); ctx.fill();
  text(ctx, badge, origin.x + 46, origin.y + 31, { font: `700 16px ${SANS}`, fill: '#f7ecd4' });
}

// ---------------------------------------------------------------------------
// HUD + bottom bar. Buttons are data (rect + id) shared with input handling.
// ---------------------------------------------------------------------------
export function hudButtons() {
  const labels = [
    ['hint', 'Hint (H)'], ['freeze', 'Freeze (F)'], ['loupe', 'Loupe (L)'],
    ['pause', 'Pause (P)'], ['map', 'Atlas (Tab)'], ['mute', 'Sound (M)'],
  ];
  return labels.map(([id, label], i) => ({ id, label, x: 28 + i * 132, y: 606, w: 122, h: 38 }));
}

function heart(ctx, x, y, s, filled) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath();
  ctx.moveTo(0, 7);
  ctx.bezierCurveTo(-11, -3, -7, -12, 0, -6);
  ctx.bezierCurveTo(7, -12, 11, -3, 0, 7);
  ctx.closePath();
  ctx.fillStyle = filled ? '#d94f3d' : 'rgba(120,100,80,0.35)';
  ctx.fill();
  ctx.strokeStyle = filled ? '#8c2e20' : 'rgba(120,100,80,0.6)';
  ctx.lineWidth = 1.4; ctx.stroke();
  ctx.restore();
}

export function drawBackdrop(ctx) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#2e2118'); g.addColorStop(0.5, '#43301f'); g.addColorStop(1, '#241a12');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // faint sun-disc watermark behind the panels
  ctx.save(); ctx.globalAlpha = 0.07; ctx.fillStyle = '#ffd94e';
  ctx.beginPath(); ctx.arc(W / 2, 350, 300, 0, Math.PI * 2); ctx.fill(); ctx.restore();
}

export function drawHud(ctx, state, timeMs) {
  const scene = state.scene;
  // title block (left)
  text(ctx, 'WRONG SUN', 30, 44, { font: `700 34px ${SERIF}`, fill: '#ffd94e' });
  text(ctx, `${scene.district.name} · ${scene.district.region}`, 30, 70, { font: `600 17px ${SANS}`, fill: PAPER });
  text(ctx, `Scene ${state.sceneIndex + 1} of 20 · ${state.mode.name} · ${scene.propCount} objects per picture`, 30, 93, { font: `15px ${SANS}`, fill: 'rgba(247,236,212,0.78)' });

  // the counter: biggest thing on screen
  const remain = 9 - state.found.size;
  const cx = W / 2;
  chip(ctx, cx - 190, 14, 380, 84, 'rgba(247,236,212,0.96)', BRASS);
  text(ctx, String(remain), cx - 118, 82, { font: `700 62px ${SERIF}`, fill: remain === 0 ? '#3f8c4f' : '#b8860b', align: 'center' });
  text(ctx, remain === 1 ? 'BETRAYAL' : 'BETRAYALS', cx + 44, 52, { font: `700 27px ${SANS}`, fill: INK, align: 'center' });
  text(ctx, 'REMAIN', cx + 44, 82, { font: `700 27px ${SANS}`, fill: INK, align: 'center' });
  // nine pips: found = brass, remaining = hollow (not colour-only: filled vs ring)
  for (let i = 0; i < 9; i++) {
    const px = cx - 72 + i * 18, py = 108;
    ctx.beginPath(); ctx.arc(px, py, 6, 0, Math.PI * 2);
    if (i < state.found.size) { ctx.fillStyle = BRASS; ctx.fill(); }
    else { ctx.strokeStyle = 'rgba(247,236,212,0.75)'; ctx.lineWidth = 2; ctx.stroke(); }
  }

  // score / combo / timer / hearts (right)
  text(ctx, `SCORE ${state.score.toLocaleString('en-US')}`, W - 30, 40, { font: `700 24px ${SANS}`, fill: PAPER, align: 'right' });
  if (state.combo >= 2) {
    text(ctx, `COMBO x${state.combo}`, W - 158, 106, { font: `700 18px ${SANS}`, fill: '#ffd94e', align: 'right' });
  }
  if (state.mode.timer > 0) {
    const secs = Math.max(0, Math.ceil(state.timeLeft));
    const mm = Math.floor(secs / 60), ss = String(secs % 60).padStart(2, '0');
    const urgent = secs <= 20 && !state.freezeActive;
    text(ctx, state.freezeActive ? `FROZEN ${mm}:${ss}` : `${mm}:${ss}`, W - 30, 66, {
      font: `700 24px ${SANS}`, fill: urgent ? '#ff7a5c' : state.freezeActive ? '#a8d8f0' : PAPER, align: 'right',
    });
    const frac = clamp(state.timeLeft / state.mode.timer, 0, 1);
    rr(ctx, W - 230, 76, 200, 9, 4.5); ctx.fillStyle = 'rgba(247,236,212,0.25)'; ctx.fill();
    rr(ctx, W - 230, 76, 200 * frac, 9, 4.5); ctx.fillStyle = urgent ? '#ff7a5c' : BRASS; ctx.fill();
  } else {
    const secs = Math.floor(state.elapsed);
    text(ctx, `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`, W - 30, 66, { font: `700 24px ${SANS}`, fill: 'rgba(247,236,212,0.85)', align: 'right' });
  }
  if (state.mode.hearts < 90) {
    for (let i = 0; i < state.mode.hearts; i++) heart(ctx, W - 44 - i * 34, 100, 1.25, i < state.hearts);
  } else {
    text(ctx, 'ZEN — no hearts, no clock', W - 30, 102, { font: `600 15px ${SANS}`, fill: 'rgba(247,236,212,0.8)', align: 'right' });
  }

  // bottom bar: buttons + found-kind ticker + controls line
  for (const b of hudButtons()) {
    const active = (b.id === 'loupe' && state.loupe) || (b.id === 'mute' && state.muted) || (b.id === 'freeze' && state.freezeActive);
    rr(ctx, b.x, b.y, b.w, b.h, 10);
    ctx.fillStyle = active ? BRASS : 'rgba(247,236,212,0.14)'; ctx.fill();
    ctx.strokeStyle = 'rgba(201,162,39,0.75)'; ctx.lineWidth = 1.6; ctx.stroke();
    const label = b.id === 'hint' ? `Hint (H) · ${state.hintsLeft}` : b.id === 'freeze' ? `Freeze (F) · ${state.freezesLeft}` : b.label;
    text(ctx, label, b.x + b.w / 2, b.y + 25, { font: `600 16px ${SANS}`, fill: active ? INK : PAPER, align: 'center' });
  }
  const last = state.foundOrder[state.foundOrder.length - 1];
  if (last) {
    text(ctx, `Last caught: ${last.kindName}`, W - 30, 632, { font: `600 16.5px ${SANS}`, fill: '#ffd94e', align: 'right' });
  } else {
    text(ctx, 'Click the object whose shadow lies.', W - 30, 632, { font: `600 16.5px ${SANS}`, fill: PAPER, align: 'right' });
  }
  text(ctx, 'Arrows move ring · Enter marks · H hint · F freeze · L loupe · P pause · M mute · 1–8 modes · Tab atlas', 28, 676, { font: `15px ${SANS}`, fill: 'rgba(247,236,212,0.72)' });
  text(ctx, `${state.progress.clearedScenes} / 960 scenes cleared · ${state.progress.stamps.length} / 96 stamps`, W - 30, 676, { font: `15px ${SANS}`, fill: 'rgba(247,236,212,0.72)', align: 'right' });
  if (state.message && timeMs < state.message.until) {
    ctx.font = `700 19px ${SANS}`;
    const mw = ctx.measureText(state.message.text).width + 44;
    chip(ctx, W / 2 - mw / 2, 652, mw, 36, 'rgba(43,33,24,0.94)', BRASS);
    text(ctx, state.message.text, W / 2, 677, { font: `700 19px ${SANS}`, fill: '#ffd94e', align: 'center' });
  }
}

// keyboard cursor ring + mouse hover ring, drawn over the panels
export function drawCursor(ctx, state, timeMs) {
  if (state.screen !== 'play' || state.paused) return;
  const draw = (x, y, col, r) => {
    ctx.save();
    ctx.strokeStyle = col; ctx.lineWidth = 3;
    ctx.setLineDash([9, 7]); ctx.lineDashOffset = -(timeMs / 40) % 16;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = col;
    ctx.beginPath(); ctx.arc(x, y, 3.2, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  };
  if (state.cursor.visible) draw(state.cursor.x, state.cursor.y, '#ffd94e', 30);
  if (state.hover && !state.loupe) draw(state.hover.x, state.hover.y, 'rgba(255,217,78,0.55)', 24);
}

// particles for finds (brass sparks) — state.fx: {x,y,vx,vy,at,life}
export function drawFx(ctx, state, timeMs) {
  for (const p of state.fx) {
    const age = (timeMs - p.at) / 1000;
    if (age > p.life) continue;
    const x = p.x + p.vx * age, y = p.y + p.vy * age + 130 * age * age;
    ctx.save(); ctx.globalAlpha = 1 - age / p.life;
    ctx.fillStyle = p.col;
    ctx.beginPath(); ctx.arc(x, y, p.r, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  // floating score popups
  for (const p of state.popups) {
    const age = (timeMs - p.at) / 1000;
    if (age > 1.25) continue;
    ctx.save(); ctx.globalAlpha = 1 - age / 1.25;
    text(ctx, p.text, p.x, p.y - age * 44, { font: `700 24px ${SANS}`, fill: p.col ?? '#ffd94e', align: 'center' });
    ctx.restore();
  }
}

// ---------------------------------------------------------------------------
// Cover screen
// ---------------------------------------------------------------------------
export function coverButtons() {
  return [
    { id: 'play', label: '▶  PLAY — Campaign', x: 440, y: 556, w: 400, h: 56 },
    { id: 'map', label: 'Atlas of 48 Districts', x: 440, y: 626, w: 196, h: 44 },
    { id: 'daily', label: 'Daily Sun', x: 644, y: 626, w: 196, h: 44 },
  ];
}

export function drawCover(ctx, state, timeMs) {
  // live scene behind, dimmed — the cover is the game itself
  drawPanel(ctx, state.scene, 'left', state, timeMs);
  drawPanel(ctx, state.scene, 'right', state, timeMs);
  ctx.fillStyle = 'rgba(24,16,10,0.52)'; ctx.fillRect(0, 0, W, H);

  // title plate
  rr(ctx, 290, 40, 700, 196, 18);
  ctx.fillStyle = 'rgba(247,236,212,0.97)'; ctx.fill();
  ctx.strokeStyle = BRASS; ctx.lineWidth = 3; ctx.stroke();
  text(ctx, 'WRONG SUN', W / 2, 118, { font: `700 74px ${SERIF}`, fill: INK, align: 'center' });
  text(ctx, 'The right picture was painted under a different sun.', W / 2, 152, { font: `italic 600 21px ${SERIF}`, fill: '#6e452c', align: 'center' });
  text(ctx, 'Every shadow points to the wrong hour — ring the 9 objects that betray it.', W / 2, 182, { font: `17.5px ${SANS}`, fill: INK, align: 'center' });
  text(ctx, '960 scenes · 48 districts · 8,640 betrayals · 24 shadow kinds · 8 modes · 96 stamps', W / 2, 214, { font: `700 16.5px ${SANS}`, fill: '#b8860b', align: 'center' });

  // mode strip: all 8 modes, numbered for keys 1-8
  MODES.forEach((m, i) => {
    const x = 92 + i * 138, y = 262;
    const active = state.mode.id === m.id;
    rr(ctx, x, y, 128, 80, 12);
    ctx.fillStyle = active ? BRASS : 'rgba(247,236,212,0.92)'; ctx.fill();
    ctx.strokeStyle = active ? '#8a6a1f' : 'rgba(138,106,66,0.8)'; ctx.lineWidth = 1.8; ctx.stroke();
    text(ctx, `${m.key} · ${m.name}`, x + 64, y + 27, { font: `700 14.5px ${SANS}`, fill: INK, align: 'center' });
    const words = m.blurb.split(' ');
    let line = '', ly = y + 46;
    ctx.font = `11.5px ${SANS}`;
    for (const word of words) {
      if (ctx.measureText(`${line} ${word}`).width > 116 && line) { text(ctx, line, x + 64, ly, { font: `11.5px ${SANS}`, fill: '#5c4a3a', align: 'center' }); line = word; ly += 13; if (ly > y + 73) break; }
      else line = line ? `${line} ${word}` : word;
    }
    if (line && ly <= y + 73) text(ctx, line, x + 64, ly, { font: `11.5px ${SANS}`, fill: '#5c4a3a', align: 'center' });
  });

  // how to play plate
  rr(ctx, 340, 356, 600, 168, 16);
  ctx.fillStyle = 'rgba(43,33,24,0.92)'; ctx.fill();
  ctx.strokeStyle = 'rgba(201,162,39,0.8)'; ctx.lineWidth = 2; ctx.stroke();
  const lines = [
    ['HOW TO PLAY', `700 19px ${SANS}`, '#ffd94e'],
    ['Left picture: morning sun. Right picture: hours later — every honest', `16.5px ${SANS}`, PAPER],
    ['shadow rakes the opposite way. But 9 objects per scene betray their', `16.5px ${SANS}`, PAPER],
    ['sun: wrong hour, missing, double, crimson, borrowed, detached…', `16.5px ${SANS}`, PAPER],
    ['Click a betrayer in either picture. Wrong clicks cost a heart.', `16.5px ${SANS}`, PAPER],
    ['H hint needle · F freeze time · L loupe · arrows + Enter · 1–8 modes', `15px ${SANS}`, 'rgba(247,236,212,0.8)'],
  ];
  lines.forEach(([str, font, fill], i) => text(ctx, str, W / 2, 392 + i * 25, { font, fill, align: 'center' }));

  for (const b of coverButtons()) {
    rr(ctx, b.x, b.y, b.w, b.h, 14);
    ctx.fillStyle = b.id === 'play' ? BRASS : 'rgba(247,236,212,0.94)'; ctx.fill();
    ctx.strokeStyle = '#8a6a1f'; ctx.lineWidth = 2.2; ctx.stroke();
    text(ctx, b.label, b.x + b.w / 2, b.y + b.h / 2 + 8, { font: `700 ${b.id === 'play' ? 24 : 18}px ${SANS}`, fill: INK, align: 'center' });
  }
  text(ctx, `${state.progress.clearedScenes} / 960 scenes cleared · ${state.progress.stamps.length} / 96 stamps · best score ${state.progress.bestScore.toLocaleString('en-US')}`, W / 2, 706, { font: `15px ${SANS}`, fill: 'rgba(247,236,212,0.85)', align: 'center' });
}

// ---------------------------------------------------------------------------
// Atlas (district map): 48 cards, 8 x 6
// ---------------------------------------------------------------------------
export function mapCards() {
  return DISTRICTS.map((d, i) => ({
    id: `district-${i}`, district: i,
    x: 36 + (i % 8) * 153, y: 128 + Math.floor(i / 8) * 86, w: 144, h: 78,
  }));
}

export function drawMap(ctx, state, timeMs) {
  text(ctx, 'ATLAS OF THE WRONG SUN', 36, 56, { font: `700 36px ${SERIF}`, fill: '#ffd94e' });
  text(ctx, '48 districts × 20 scenes = 960 scenes · 9 betrayals in every scene · click a district to play', 36, 86, { font: `16.5px ${SANS}`, fill: PAPER });
  text(ctx, `Mode: ${state.mode.name} (keys 1–8) · Esc back`, W - 36, 56, { font: `600 16px ${SANS}`, fill: PAPER, align: 'right' });
  for (const card of mapCards()) {
    const d = DISTRICTS[card.district];
    const cleared = state.progress.districtCleared[card.district] ?? 0;
    const current = card.district === state.districtIndex;
    rr(ctx, card.x, card.y, card.w, card.h, 11);
    const g = ctx.createLinearGradient(card.x, card.y, card.x, card.y + card.h);
    g.addColorStop(0, d.palette.skyMid); g.addColorStop(0.55, d.palette.ground); g.addColorStop(1, d.palette.groundDark);
    ctx.fillStyle = g; ctx.fill();
    ctx.strokeStyle = current ? '#ffd94e' : 'rgba(43,33,24,0.55)';
    ctx.lineWidth = current ? 3.2 : 1.4; ctx.stroke();
    // mini suns: morning left, evening right
    ctx.fillStyle = '#ffd94e';
    ctx.beginPath(); ctx.arc(card.x + 16, card.y + 15, 6, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(card.x + card.w - 16, card.y + 15, 6, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(38,34,72,0.6)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(card.x + 22, card.y + 24); ctx.lineTo(card.x + 46, card.y + 31); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(card.x + card.w - 22, card.y + 24); ctx.lineTo(card.x + card.w - 46, card.y + 31); ctx.stroke();
    // name (wrap to at most 2 lines, 13px)
    ctx.font = `700 13.5px ${SANS}`;
    const words = d.name.split(' ');
    let line1 = '', line2 = '';
    for (const word of words) {
      if (ctx.measureText(`${line1} ${word}`).width <= card.w - 14 && !line2) line1 = line1 ? `${line1} ${word}` : word;
      else line2 = line2 ? `${line2} ${word}` : word;
    }
    text(ctx, line1, card.x + card.w / 2, card.y + 42, { font: `700 13.5px ${SANS}`, fill: INK, align: 'center' });
    if (line2) text(ctx, line2, card.x + card.w / 2, card.y + 57, { font: `700 13.5px ${SANS}`, fill: INK, align: 'center' });
    text(ctx, d.biome.toUpperCase(), card.x + card.w / 2, card.y + 19, { font: `700 10.5px ${SANS}`, fill: 'rgba(43,33,24,0.75)', align: 'center' });
    text(ctx, `${hourLabel(d.leftHour)} → ${hourLabel(d.rightHour)} · ${cleared}/20`, card.x + card.w / 2, card.y + 72, { font: `11.5px ${SANS}`, fill: 'rgba(43,33,24,0.85)', align: 'center' });
    if (cleared > 0) {
      rr(ctx, card.x + 8, card.y + card.h - 6, card.w - 16, 3.4, 1.7);
      ctx.fillStyle = 'rgba(43,33,24,0.3)'; ctx.fill();
      rr(ctx, card.x + 8, card.y + card.h - 6, (card.w - 16) * (cleared / 20), 3.4, 1.7);
      ctx.fillStyle = BRASS; ctx.fill();
    }
  }
  text(ctx, 'Every district has its own palette, prop set and pair of suns. Progress and stamps save automatically.', W / 2, 676, { font: `15px ${SANS}`, fill: 'rgba(247,236,212,0.8)', align: 'center' });
  text(ctx, `${state.progress.clearedScenes} / 960 scenes cleared · ${state.progress.stamps.length} / 96 stamps`, W / 2, 702, { font: `15px ${SANS}`, fill: 'rgba(247,236,212,0.8)', align: 'center' });
}

// ---------------------------------------------------------------------------
// End screen (scene cleared / game over / sprint finished)
// ---------------------------------------------------------------------------
export function endButtons() {
  return [
    { id: 'next', label: 'Next Scene →', x: 370, y: 586, w: 250, h: 54 },
    { id: 'replay', label: 'Replay Scene', x: 640, y: 586, w: 250, h: 54 },
    { id: 'map', label: 'Atlas', x: 370, y: 652, w: 250, h: 44 },
    { id: 'cover', label: 'Cover', x: 640, y: 652, w: 250, h: 44 },
  ];
}

export function drawEnd(ctx, state, timeMs) {
  drawPanel(ctx, state.scene, 'left', state, timeMs);
  drawPanel(ctx, state.scene, 'right', state, timeMs);
  ctx.fillStyle = 'rgba(24,16,10,0.58)'; ctx.fillRect(0, 0, W, H);
  const won = state.endResult === 'cleared';
  rr(ctx, 330, 92, 620, 466, 20);
  ctx.fillStyle = 'rgba(247,236,212,0.98)'; ctx.fill();
  ctx.strokeStyle = BRASS; ctx.lineWidth = 3.2; ctx.stroke();
  // sun seal
  const sx = W / 2, sy = 168;
  ctx.strokeStyle = BRASS; ctx.lineWidth = 4; ctx.lineCap = 'round';
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2 + timeMs / 4000;
    ctx.beginPath();
    ctx.moveTo(sx + Math.cos(a) * 34, sy + Math.sin(a) * 34);
    ctx.lineTo(sx + Math.cos(a) * 46, sy + Math.sin(a) * 46);
    ctx.stroke();
  }
  ctx.fillStyle = won ? '#ffd94e' : '#c9b490';
  ctx.beginPath(); ctx.arc(sx, sy, 29, 0, Math.PI * 2); ctx.fill();
  text(ctx, won ? '✓' : '☾', sx, sy + 12, { font: `700 34px ${SANS}`, fill: INK, align: 'center' });
  text(ctx, won ? 'THE SUN IS HONEST AGAIN' : state.endResult === 'sprint' ? 'THE SUNDIAL RUNS OUT' : 'THE WRONG SUN WINS', W / 2, 252, { font: `700 35px ${SERIF}`, fill: INK, align: 'center' });
  text(ctx, `${state.scene.district.name} · Scene ${state.sceneIndex + 1} of 20 · ${state.mode.name}`, W / 2, 282, { font: `16.5px ${SANS}`, fill: '#6e452c', align: 'center' });

  const rows = [
    ['Betrayals ringed', `${state.found.size} / 9`],
    ['Score', state.score.toLocaleString('en-US')],
    ['Best combo', `x${state.bestCombo}`],
    ['Wrong clicks', String(state.wrongClicks)],
    ['Time', `${Math.floor(state.elapsed / 60)}:${String(Math.floor(state.elapsed % 60)).padStart(2, '0')}`],
    ['Atlas progress', `${state.progress.clearedScenes} / 960 scenes · ${state.progress.stamps.length} / 96 stamps`],
  ];
  rows.forEach(([k, v], i) => {
    const y = 326 + i * 32;
    text(ctx, k, 430, y, { font: `16.5px ${SANS}`, fill: '#5c4a3a' });
    text(ctx, v, 850, y, { font: `700 17.5px ${SANS}`, fill: INK, align: 'right' });
    if (i < rows.length - 1) { ctx.strokeStyle = 'rgba(138,106,66,0.3)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(430, y + 10); ctx.lineTo(850, y + 10); ctx.stroke(); }
  });
  if (state.newStamps.length) {
    text(ctx, `New stamp${state.newStamps.length > 1 ? 's' : ''}: ${state.newStamps.map((s) => s.name).join(' · ')}`, W / 2, 536, { font: `700 16px ${SANS}`, fill: '#b8860b', align: 'center' });
  }
  for (const b of endButtons()) {
    rr(ctx, b.x, b.y, b.w, b.h, 13);
    ctx.fillStyle = b.id === 'next' ? BRASS : 'rgba(247,236,212,0.94)'; ctx.fill();
    ctx.strokeStyle = '#8a6a1f'; ctx.lineWidth = 2.2; ctx.stroke();
    text(ctx, b.label, b.x + b.w / 2, b.y + b.h / 2 + 8, { font: `700 20px ${SANS}`, fill: INK, align: 'center' });
  }
}

export function drawPause(ctx, state) {
  ctx.fillStyle = 'rgba(24,16,10,0.62)'; ctx.fillRect(0, 0, W, H);
  rr(ctx, 440, 232, 400, 256, 18);
  ctx.fillStyle = 'rgba(247,236,212,0.98)'; ctx.fill();
  ctx.strokeStyle = BRASS; ctx.lineWidth = 3; ctx.stroke();
  text(ctx, 'PAUSED', W / 2, 306, { font: `700 44px ${SERIF}`, fill: INK, align: 'center' });
  text(ctx, 'The sun waits for no one — except now.', W / 2, 340, { font: `italic 16.5px ${SERIF}`, fill: '#6e452c', align: 'center' });
  text(ctx, 'P or Esc to resume · Tab for atlas', W / 2, 386, { font: `16px ${SANS}`, fill: INK, align: 'center' });
  text(ctx, `${9 - state.found.size} betrayals remain in ${state.scene.district.name}`, W / 2, 416, { font: `600 16px ${SANS}`, fill: '#b8860b', align: 'center' });
  rr(ctx, 520, 432, 240, 42, 12);
  ctx.fillStyle = BRASS; ctx.fill();
  text(ctx, 'Resume (P)', W / 2, 460, { font: `700 19px ${SANS}`, fill: INK, align: 'center' });
}

export { SHADOW_KINDS, lerp };
