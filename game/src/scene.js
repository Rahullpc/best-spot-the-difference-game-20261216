// scene.js — seeded scene generation for WRONG SUN.
// A scene is plain data: ~110 props placed on a jittered grid inside one
// 590x470 panel, plus exactly 9 betrayals. The same prop list is painted
// twice: left under the morning sun, right under a different, later sun.
// Every honest shadow is recomputed from its panel's hour at render time;
// a betraying prop carries a baked shadow spec that breaks the rule named
// by its kind (worlds.js SHADOW_KINDS). Pure data in, pure data out — the
// solver-check imports this file in node and replays all 960 scenes.

import { makeRng, sceneSeed, clamp, lerp } from './rng.js';
import { DISTRICTS, SHADOW_KINDS, BIOME_MIX, BETRAYALS_PER_SCENE } from './worlds.js';
import { PROP_DEFS, PROP_BY_ID } from './props.js';

export const PANEL_W = 590;
export const PANEL_H = 470;
export const HORIZON_Y = 118;

const PROPS_BY_CATEGORY = {};
for (const p of PROP_DEFS) (PROPS_BY_CATEGORY[p.category] ??= []).push(p);

/**
 * Sun geometry for an hour (6 = sunrise left, 12 = noon, 18 = sunset right).
 * Returns sun disc position inside the panel plus the honest shadow vector
 * per unit of object height: shadows fall away from the sun, long when the
 * sun is low, short at noon, always raking slightly toward the viewer.
 */
export function sunGeometry(hour) {
  const t = clamp((hour - 6) / 12, 0.02, 0.98);
  const elev = Math.sin(Math.PI * t); // 0 at horizon, 1 at noon
  const sunX = 46 + t * (PANEL_W - 92);
  const sunY = 96 - elev * 62;
  const dx = Math.cos(Math.PI * t); // morning: +1 (shadow right), evening: -1
  const dy = 0.34 + (1 - elev) * 0.16;
  const lenFactor = clamp(1.85 - elev * 1.35, 0.34, 1.85);
  const mag = Math.hypot(dx, dy) || 1;
  return {
    hour, t, elev, sunX, sunY,
    dirX: dx / mag, dirY: dy / mag,
    angle: Math.atan2(dy, dx),
    lenFactor,
  };
}

/** Honest shadow spec for a prop of pixel height h under a sun. */
export function honestShadow(sun, h, shadowMul = 1) {
  return {
    angle: sun.angle,
    len: h * sun.lenFactor * shadowMul,
    color: null, alpha: 1, shape: 'taper', gap: 0, lift: 0, copies: [], borrow: null,
  };
}

/**
 * Bake the lying shadow for one betrayal. `kind` is a SHADOW_KINDS entry;
 * `rightSun`/`leftSun` are the two panels' suns; `h` is prop pixel height.
 * The result is a complete spec the renderer can paint without knowing rules.
 */
export function betrayalShadow(kind, rightSun, leftSun, h, shadowMul, rng) {
  const base = honestShadow(rightSun, h, shadowMul);
  const spec = { ...base, kindId: kind.id };
  switch (kind.dirMode) {
    case 'other': spec.angle = leftSun.angle; spec.len = h * leftSun.lenFactor * shadowMul; break;
    case 'toward': spec.angle = rightSun.angle + Math.PI; break;
    case 'noon': spec.angle = Math.PI / 2; break;
    case 'rot90': spec.angle = rightSun.angle + Math.PI / 2; break;
    case 'mirror': spec.angle = Math.PI - rightSun.angle; break;
    default: break; // 'panel': honest direction, the lie is elsewhere
  }
  spec.len = Math.max(0, spec.len * (kind.lenMul ?? 1));
  if (kind.color) spec.color = kind.color;
  if (kind.alpha !== undefined) spec.alpha = kind.alpha;
  if (kind.shape) spec.shape = kind.shape;
  if (kind.gap) spec.gap = kind.gap;
  if (kind.lift) spec.lift = kind.lift;
  if (kind.copies) spec.copies = kind.copies.map((deg) => spec.angle + (deg * Math.PI) / 180);
  if (kind.borrow) {
    const others = PROP_DEFS.filter((p) => p.category !== rng.pick(PROP_DEFS).category);
    spec.borrow = rng.pick(others).id;
    spec.shape = 'borrowed';
  }
  return spec;
}

function pickKindForBiome(rng, biome) {
  const mix = BIOME_MIX[biome] ?? BIOME_MIX.village;
  const category = rng.weighted(Object.entries(mix).filter(([, w]) => w > 0));
  return rng.pick(PROPS_BY_CATEGORY[category]);
}

/**
 * Generate one scene. districtIndex 0..47, sceneIndex 0..19, optional salt
 * (Daily Sun passes its date seed through `seedOverride` + district pick).
 * Guarantees (asserted by the solver-check over all 960):
 *   - 90..130 props, every prop inside the panel with margin
 *   - exactly 9 betrayals, distinct props, distinct kinds, one per 3x3 zone
 *   - betrayal props are large enough to click (scale >= 0.5) and separated
 */
export function generateScene(districtIndex, sceneIndex, opts = {}) {
  const district = DISTRICTS[districtIndex % DISTRICTS.length];
  const seed = opts.seedOverride ?? sceneSeed(districtIndex, sceneIndex, opts.salt ?? '');
  const rng = makeRng(seed);
  const shadowMul = opts.shadowMul ?? 1;

  // Slight per-scene hour drift so neighbouring scenes feel like different
  // moments, while the two suns always stay clearly apart (>= 5 hours).
  const leftHour = clamp(district.leftHour + rng.range(-0.4, 0.4), 6.4, 10.4);
  const rightHour = clamp(district.rightHour + rng.range(-0.4, 0.4), leftHour + 5, 17.6);
  const leftSun = sunGeometry(leftHour);
  const rightSun = sunGeometry(rightHour);

  // --- prop placement: jittered grid, back rows small, front rows large ---
  const props = [];
  const COLS = 12, ROWS = 10;
  let id = 0;
  for (let row = 0; row < ROWS; row++) {
    const depth = row / (ROWS - 1); // 0 = horizon, 1 = foreground
    const baseY = lerp(152, 452, Math.pow(depth, 1.12));
    const scale = lerp(0.3, 0.98, Math.pow(depth, 1.05));
    for (let col = 0; col < COLS; col++) {
      if (rng.chance(0.1)) continue; // breathing holes in the grid
      const def = district.biome === 'harbor' && row < 2
        ? rng.pick(PROPS_BY_CATEGORY.harbor)
        : pickKindForBiome(rng, district.biome);
      const x = clamp(34 + (col + 0.5) * ((PANEL_W - 68) / COLS) + rng.range(-15, 15), 26, PANEL_W - 26);
      const y = clamp(baseY + rng.range(-9, 9), 140, PANEL_H - 8);
      const s = scale * rng.range(0.86, 1.14);
      props.push({
        id: id++, kind: def.id, category: def.category,
        x, y, s, row,
        flip: rng.chance(0.5), tone: rng.next(),
        hPx: def.h * s, wPx: def.w * s,
      });
    }
  }
  // Paint order: back to front so foreground props overlap honestly.
  props.sort((a, b) => a.y - b.y);

  // --- betrayals: one per cell of a 3x3 zone grid over the prop field ----
  const kinds = rng.shuffle(SHADOW_KINDS).slice(0, BETRAYALS_PER_SCENE);
  const betrayals = [];
  const used = new Set();
  for (let zone = 0; zone < 9; zone++) {
    const zx = zone % 3, zy = Math.floor(zone / 3);
    const x0 = 30 + zx * ((PANEL_W - 60) / 3), x1 = 30 + (zx + 1) * ((PANEL_W - 60) / 3);
    const y0 = 185 + zy * 92, y1 = y0 + 92;
    let candidates = props.filter((p) =>
      !used.has(p.id) && p.s >= 0.48 && p.x >= x0 && p.x < x1 && p.y >= y0 && p.y < y1 + 26);
    if (!candidates.length) {
      candidates = props.filter((p) => !used.has(p.id) && p.s >= 0.44 && p.x >= x0 - 26 && p.x < x1 + 26);
    }
    if (!candidates.length) candidates = props.filter((p) => !used.has(p.id) && p.s >= 0.4);
    // Keep betrayals separated so rings never overlap: prefer candidates at
    // least 84px from every already-chosen betrayal, relaxing only if the
    // zone is starved (the solver-check reports the true minimum).
    for (const minDist of [96, 84, 72, 60]) {
      const spaced = candidates.filter((p) =>
        betrayals.every((b) => Math.hypot(b.x - p.x, b.y - p.y) >= minDist));
      if (spaced.length) { candidates = spaced; break; }
    }
    // Prefer big, readable props; rng breaks ties so scenes vary.
    candidates.sort((a, b) => (b.hPx + rng.range(0, 26)) - (a.hPx + rng.range(0, 26)));
    const prop = candidates[0];
    used.add(prop.id);
    const kind = kinds[zone];
    betrayals.push({
      propId: prop.id, kindId: kind.id, kindName: kind.name, rule: kind.rule,
      x: prop.x, y: prop.y, r: Math.max(26, prop.wPx * 0.62),
      shadow: betrayalShadow(kind, rightSun, leftSun, prop.hPx, shadowMul, rng),
    });
  }

  // --- deterministic set dressing: clouds, birds, skyline, ground speckle -
  const clouds = Array.from({ length: 7 }, () => ({
    x: rng.range(20, PANEL_W - 20), y: rng.range(16, 84), s: rng.range(0.6, 1.5), drift: rng.range(0.6, 1.8),
  }));
  const birds = Array.from({ length: 6 }, () => ({
    x: rng.range(30, PANEL_W - 30), y: rng.range(22, 92), s: rng.range(0.7, 1.3), phase: rng.range(0, 6.28),
  }));
  const skyline = [];
  for (let x = -6; x < PANEL_W + 6;) {
    const w = rng.range(20, 46);
    skyline.push({ x, w, h: rng.range(16, 52), roof: rng.int(0, 2), tone: rng.next() });
    x += w + rng.range(1, 7);
  }
  const speckle = Array.from({ length: 260 }, () => ({
    x: rng.range(4, PANEL_W - 4), y: rng.range(HORIZON_Y + 8, PANEL_H - 4),
    r: rng.range(0.8, 2.6), tone: rng.next(),
  }));
  const pathBend = rng.range(-70, 70);

  return {
    districtIndex, sceneIndex, district, seed,
    leftHour, rightHour, leftSun, rightSun,
    props, betrayals, clouds, birds, skyline, speckle, pathBend,
    propCount: props.length,
  };
}

/** Click test in panel coordinates: nearest unfound betrayal within radius. */
export function betrayalAt(scene, foundIds, x, y) {
  let best = null, bestD = Infinity;
  for (const b of scene.betrayals) {
    if (foundIds.has(b.propId)) continue;
    const d = Math.hypot(b.x - x, b.y - b.r * 0.42 - y);
    if (d < b.r + 12 && d < bestD) { best = b; bestD = d; }
  }
  return best;
}

export { PROP_BY_ID };
