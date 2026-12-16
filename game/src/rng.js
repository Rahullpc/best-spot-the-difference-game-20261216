// rng.js — deterministic seeded randomness for WRONG SUN.
// Every scene in the game is a pure function of (district, sceneIndex, modeSalt),
// so the 960 campaign scenes are identical for every player, the Daily Sun is
// the same for everyone on a given date, and the solver-check can replay all
// 960 scenes headlessly and prove each one hides exactly 9 betrayals.

/** Hash a string seed into a 32-bit integer (FNV-1a + avalanche). */
export function hashSeed(str) {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  h ^= h >>> 16;
  h = Math.imul(h, 0x85ebca6b);
  h ^= h >>> 13;
  h = Math.imul(h, 0xc2b2ae35);
  h ^= h >>> 16;
  return h >>> 0;
}

/** mulberry32: tiny, fast, good-enough distribution for placement jitter. */
export function makeRng(seed) {
  let a = (typeof seed === 'string' ? hashSeed(seed) : seed >>> 0) || 1;
  const next = () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  return {
    next,
    range: (lo, hi) => lo + next() * (hi - lo),
    int: (lo, hi) => lo + Math.floor(next() * (hi - lo + 1)),
    pick: (arr) => arr[Math.floor(next() * arr.length)],
    chance: (p) => next() < p,
    sign: () => (next() < 0.5 ? -1 : 1),
    shuffle(arr) {
      const a2 = arr.slice();
      for (let i = a2.length - 1; i > 0; i--) {
        const j = Math.floor(next() * (i + 1));
        [a2[i], a2[j]] = [a2[j], a2[i]];
      }
      return a2;
    },
    /** Weighted pick: items = [[value, weight], ...]. */
    weighted(items) {
      let total = 0;
      for (const [, w] of items) total += w;
      let r = next() * total;
      for (const [v, w] of items) { r -= w; if (r <= 0) return v; }
      return items[items.length - 1][0];
    },
  };
}

/** Seed string for one campaign scene. District 0..47, scene 0..19. */
export function sceneSeed(district, scene, salt = '') {
  return `wrongsun:d${district}:s${scene}${salt ? ':' + salt : ''}`;
}

/** Seed string for the Daily Sun: one shared scene per calendar date. */
export function dailySeed(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `wrongsun:daily:${y}-${m}-${d}`;
}

/** Clamp helper shared by scene generation and rendering. */
export const clamp = (v, lo, hi) => (v < lo ? lo : v > hi ? hi : v);
export const lerp = (a, b, t) => a + (b - a) * t;
export const TAU = Math.PI * 2;
