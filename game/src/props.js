// props.js — 96 procedural prop kinds for WRONG SUN, drawn as rich vector
// silhouettes on canvas. No images, no network: every house, boat, pine and
// market stall in the 960 scenes is painted by the functions below.
// A prop is drawn with its base centre at (x, y), `s` = pixels per unit,
// facing right unless variant.flip. Nominal heights (h) drive shadow length:
// a tall pagoda throws a long honest shadow, a cat throws a short one — and
// a betrayal is only readable because honest shadows obey that rule.

export const PROP_DEFS = [
  // building (16)
  ['house', 'House', 'building', 46, 52], ['cottage', 'Cottage', 'building', 40, 44],
  ['shophouse', 'Shophouse', 'building', 44, 62], ['apartment', 'Apartment Block', 'building', 48, 84],
  ['temple', 'Temple', 'building', 52, 66], ['dome-hall', 'Dome Hall', 'building', 54, 60],
  ['church', 'Church', 'building', 44, 78], ['pagoda', 'Pagoda', 'building', 44, 88],
  ['barn', 'Barn', 'building', 52, 50], ['hut', 'Hut', 'building', 38, 42],
  ['longhouse', 'Longhouse', 'building', 72, 48], ['villa', 'Villa', 'building', 58, 56],
  ['office', 'Office', 'building', 46, 92], ['warehouse', 'Warehouse', 'building', 60, 48],
  ['school', 'Schoolhouse', 'building', 56, 54], ['inn', 'Inn', 'building', 50, 60],
  // nature (16)
  ['pine', 'Pine', 'nature', 34, 78], ['palm', 'Palm', 'nature', 44, 72],
  ['banyan', 'Banyan', 'nature', 62, 64], ['acacia', 'Acacia', 'nature', 58, 56],
  ['bamboo', 'Bamboo Clump', 'nature', 30, 76], ['cactus', 'Cactus', 'nature', 26, 58],
  ['oak', 'Oak', 'nature', 54, 68], ['willow', 'Willow', 'nature', 52, 62],
  ['banana', 'Banana Plant', 'nature', 44, 52], ['frangipani', 'Frangipani', 'nature', 42, 48],
  ['rock', 'Boulder', 'nature', 36, 30], ['bush', 'Bush', 'nature', 34, 28],
  ['flowerbed', 'Flower Bed', 'nature', 40, 22], ['mushrooms', 'Mushrooms', 'nature', 30, 26],
  ['reeds', 'Reeds', 'nature', 32, 48], ['baobab', 'Baobab', 'nature', 52, 74],
  // harbor (12)
  ['sailboat', 'Sailboat', 'harbor', 52, 78], ['fishing-boat', 'Fishing Boat', 'harbor', 58, 44],
  ['cargo-ship', 'Cargo Ship', 'harbor', 84, 62], ['crane', 'Harbor Crane', 'harbor', 56, 96],
  ['rowboat', 'Rowboat', 'harbor', 46, 24], ['ferry', 'Ferry', 'harbor', 78, 58],
  ['container', 'Containers', 'harbor', 56, 44], ['net-rack', 'Net Rack', 'harbor', 50, 46],
  ['buoy', 'Buoy', 'harbor', 24, 36], ['anchor-post', 'Anchor Post', 'harbor', 28, 42],
  ['dock-crates', 'Dock Crates', 'harbor', 44, 36], ['lifering-post', 'Life-Ring Post', 'harbor', 24, 48],
  // market (12)
  ['stall', 'Market Stall', 'market', 54, 52], ['cart', 'Push Cart', 'market', 48, 40],
  ['umbrella-stall', 'Umbrella Stall', 'market', 52, 58], ['spice-sacks', 'Spice Sacks', 'market', 44, 30],
  ['fruit-crates', 'Fruit Crates', 'market', 46, 34], ['cloth-rack', 'Cloth Rack', 'market', 48, 54],
  ['pottery-stand', 'Pottery Stand', 'market', 46, 42], ['flower-stall', 'Flower Stall', 'market', 52, 50],
  ['food-cart', 'Food Cart', 'market', 50, 56], ['scale-stand', 'Scale Stand', 'market', 36, 52],
  ['basket-pile', 'Basket Pile', 'market', 42, 32], ['lantern-pole', 'Lantern Pole', 'market', 30, 72],
  // street (16)
  ['lamp', 'Street Lamp', 'street', 22, 72], ['bench', 'Bench', 'street', 46, 30],
  ['signpost', 'Signpost', 'street', 30, 58], ['fountain', 'Fountain', 'street', 52, 48],
  ['bicycle', 'Bicycle', 'street', 46, 34], ['scooter', 'Scooter', 'street', 46, 38],
  ['bus-stop', 'Bus Stop', 'street', 52, 58], ['mailbox', 'Mailbox', 'street', 24, 40],
  ['hydrant', 'Hydrant', 'street', 20, 30], ['fence', 'Fence', 'street', 56, 32],
  ['gate', 'Gate', 'street', 54, 64], ['well', 'Well', 'street', 40, 48],
  ['sundial', 'Sundial', 'street', 36, 40], ['clock-post', 'Clock Post', 'street', 26, 78],
  ['planter', 'Planter', 'street', 38, 34], ['bridge-post', 'Bridge Post', 'street', 30, 52],
  // creature (12)
  ['person', 'Walker', 'creature', 22, 52], ['child', 'Child', 'creature', 18, 36],
  ['elder', 'Elder with Cane', 'creature', 22, 48], ['vendor', 'Vendor', 'creature', 26, 52],
  ['fisherman', 'Fisherman', 'creature', 28, 54], ['cat', 'Cat', 'creature', 26, 20],
  ['dog', 'Dog', 'creature', 30, 26], ['goat', 'Goat', 'creature', 34, 34],
  ['chicken', 'Chicken', 'creature', 22, 24], ['buffalo', 'Buffalo', 'creature', 56, 44],
  ['horse', 'Horse', 'creature', 56, 56], ['heron', 'Heron', 'creature', 28, 44],
  // landmark (12)
  ['lighthouse', 'Lighthouse', 'landmark', 36, 104], ['minaret', 'Minaret', 'landmark', 28, 108],
  ['bell-tower', 'Bell Tower', 'landmark', 36, 96], ['obelisk', 'Obelisk', 'landmark', 26, 92],
  ['arch', 'Stone Arch', 'landmark', 64, 72], ['windmill', 'Windmill', 'landmark', 54, 92],
  ['water-tower', 'Water Tower', 'landmark', 44, 88], ['monument', 'Monument', 'landmark', 40, 76],
  ['torii', 'Torii Gate', 'landmark', 58, 68], ['stupa', 'Stupa', 'landmark', 48, 72],
  ['clock-tower', 'Clock Tower', 'landmark', 40, 110], ['observatory', 'Observatory', 'landmark', 56, 64],
].map(([id, name, category, w, h]) => ({ id, name, category, w, h }));

export const PROP_BY_ID = new Map(PROP_DEFS.map((p) => [p.id, p]));
export const PROP_CATEGORIES = [...new Set(PROP_DEFS.map((p) => p.category))];

// --- tiny painting helpers (all coordinates in prop units, y up = negative) --
function R(c, x, y, w, h, fill) { c.fillStyle = fill; c.fillRect(x, y, w, h); }
function C(c, x, y, r, fill) { c.fillStyle = fill; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); }
function E(c, x, y, rx, ry, fill) { c.fillStyle = fill; c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); c.fill(); }
function P(c, pts, fill) {
  c.fillStyle = fill; c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
  c.closePath(); c.fill();
}
function L(c, x1, y1, x2, y2, w, stroke) {
  c.strokeStyle = stroke; c.lineWidth = w; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
}
function Q(c, x1, y1, cx, cy, x2, y2, w, stroke) {
  c.strokeStyle = stroke; c.lineWidth = w; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x1, y1); c.quadraticCurveTo(cx, cy, x2, y2); c.stroke();
}
const WALLS = ['#f3e2c2', '#f6d9b8', '#e8eef2', '#f2c9c0', '#dfe8c8', '#f7ecd4', '#e3d5f0', '#cfe4e0'];
const ROOFS = ['#b44a32', '#8c4a2f', '#31556e', '#6e3b5e', '#a03d2d', '#3f6b4f', '#c46a28', '#54426e'];
const CLOTH = ['#d94f3d', '#e9a13b', '#2e7d8c', '#7a4fa3', '#3f8c4f', '#d96a9b', '#3868b8', '#c23b5e'];
const SKIN = ['#8c5a3c', '#a06a42', '#c08a5a', '#6e452c', '#d9a878'];
const pick = (arr, v) => arr[Math.floor(v * arr.length) % arr.length];

function windows(c, x, y, cols, rows, dx, dy, lit) {
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
    R(c, x + i * dx, y + j * dy, 6, 8, (i + j) % 3 === 0 ? lit : '#2c3e50');
    R(c, x + i * dx, y + j * dy, 6, 2, 'rgba(255,255,255,0.35)');
  }
}
function door(c, x, y, w, h, fill) {
  R(c, x, y, w, h, fill); C(c, x + w - 2.4, y + h * 0.52, 1.1, '#f2c14e');
  c.strokeStyle = 'rgba(0,0,0,0.25)'; c.lineWidth = 1; c.strokeRect(x, y, w, h);
}
function gable(c, w, topY, eaveY, fill) { P(c, [[-w / 2 - 4, eaveY], [0, topY], [w / 2 + 4, eaveY]], fill); }
function treeCanopy(c, x, y, r, pal, v) {
  C(c, x - r * 0.55, y + r * 0.18, r * 0.72, pal.leafDark);
  C(c, x + r * 0.55, y + r * 0.15, r * 0.7, pal.leaf);
  C(c, x, y - r * 0.28, r * 0.85, pal.leaf);
  C(c, x - r * 0.3, y - r * 0.5, r * 0.34, 'rgba(255,255,220,0.28)');
  if (v > 0.55) { C(c, x - r * 0.4, y, 2.2, '#e2543e'); C(c, x + r * 0.45, y - r * 0.3, 2.2, '#e9a13b'); C(c, x + r * 0.1, y + r * 0.3, 2, '#e2543e'); }
}
function personBody(c, v, opts = {}) {
  const shirt = pick(CLOTH, v), pants = pick(['#33415c', '#5c4033', '#3c5c46', '#6e3b5e'], v * 3.7);
  const skin = pick(SKIN, v * 5.3);
  const legSwing = opts.walk ? 6 : 3;
  L(c, 0, -24, -legSwing, -1, 5, pants); L(c, 0, -24, legSwing, -1, 5, pants);
  E(c, -legSwing, -1, 4, 2, '#33302c'); E(c, legSwing, -1, 4, 2, '#33302c');
  R(c, -6, -44, 12, 21, shirt);
  L(c, -5, -42, opts.armL ?? -11, opts.armLy ?? -26, 4.4, skin);
  L(c, 5, -42, opts.armR ?? 11, opts.armRy ?? -26, 4.4, skin);
  C(c, 0, -49, 6, skin);
  if (opts.hat === 'cap') { P(c, [[-7, -52], [7, -52], [4, -57], [-4, -57]], pick(ROOFS, v * 2.1)); R(c, 4, -53, 7, 2.4, pick(ROOFS, v * 2.1)); }
  else if (opts.hat === 'cone') { P(c, [[-11, -51], [11, -51], [0, -60]], '#e3c878'); }
  else if (opts.hat === 'scarf') { c.fillStyle = pick(CLOTH, v * 4.9); c.beginPath(); c.arc(0, -50, 7, Math.PI, 0); c.fill(); R(c, -7, -51, 14, 4, pick(CLOTH, v * 4.9)); }
  else { c.fillStyle = '#2c2620'; c.beginPath(); c.arc(0, -50.5, 6.2, Math.PI, 0); c.fill(); }
  if (opts.bag) { R(c, 8, -34, 8, 10, pick(CLOTH, v * 6.1)); L(c, 5, -43, 11, -34, 2, '#5c4033'); }
}

// --- painters: buildings -----------------------------------------------------
const PAINTERS = {
  house(c, pal, v) {
    R(c, -20, -34, 40, 34, pick(WALLS, v)); gable(c, 44, -52, -33, pick(ROOFS, v * 2.3));
    R(c, 10, -50, 7, 13, '#9a8a7a'); E(c, 13.5, -54, 4, 3, 'rgba(255,255,255,0.75)'); E(c, 16, -59, 5, 3.6, 'rgba(255,255,255,0.55)');
    door(c, -5, -20, 10, 20, pick(ROOFS, v * 3.1)); windows(c, -16, -28, 1, 1, 0, 0, '#ffd98a'); windows(c, 9, -28, 1, 1, 0, 0, '#ffd98a');
    R(c, -22, -3, 44, 3, 'rgba(0,0,0,0.14)');
  },
  cottage(c, pal, v) {
    R(c, -17, -28, 34, 28, pick(WALLS, v * 1.7));
    P(c, [[-22, -27], [-8, -44], [14, -44], [22, -27]], '#c9a45c');
    for (let i = -3; i <= 3; i++) L(c, i * 5, -42, i * 6, -28, 1.4, 'rgba(120,90,40,0.5)');
    door(c, -4, -17, 9, 17, '#6e452c'); windows(c, -14, -23, 1, 1, 0, 0, '#ffe2a0'); windows(c, 8, -23, 1, 1, 0, 0, '#ffe2a0');
    C(c, -19, -4, 5, pal.leaf); C(c, 19, -4, 5, pal.leafDark);
  },
  shophouse(c, pal, v) {
    R(c, -20, -58, 40, 58, pick(WALLS, v * 2.9)); R(c, -23, -62, 46, 6, pick(ROOFS, v));
    windows(c, -15, -54, 3, 2, 12, 14, '#ffe2a0');
    P(c, [[-22, -24], [22, -24], [18, -16], [-18, -16]], pick(CLOTH, v * 3.3));
    for (let i = 0; i < 6; i++) if (i % 2) P(c, [[-22 + i * 7.3, -24], [-14.7 + i * 7.3, -24], [-15.7 + i * 7.3, -16], [-21 + i * 7.3, -16]], 'rgba(255,255,255,0.75)');
    R(c, -17, -15, 15, 15, '#31485e'); door(c, 4, -15, 10, 15, pick(ROOFS, v * 4.1));
    R(c, -14, -66, 28, 5, pick(CLOTH, v * 5.7));
  },
  apartment(c, pal, v) {
    R(c, -22, -80, 44, 80, pick(WALLS, v * 3.7)); R(c, -22, -84, 44, 5, '#7a6a5c');
    windows(c, -17, -76, 4, 5, 10, 13, '#ffd98a');
    for (let j = 0; j < 3; j++) { R(c, -19, -58 + j * 26, 38, 3, 'rgba(0,0,0,0.18)'); }
    door(c, -5, -16, 10, 16, '#33415c'); R(c, 12, -90, 3, 8, '#555'); C(c, 13.5, -91, 2.4, '#c23b2e');
    C(c, -18, -5, 6, pal.leaf); C(c, 18, -5, 6, pal.leafDark);
  },
  temple(c, pal, v) {
    R(c, -24, -8, 48, 8, '#8a7a68'); R(c, -20, -30, 40, 22, pick(WALLS, v * 1.3));
    for (const x of [-17, -6, 6, 17]) R(c, x - 2, -30, 4, 22, '#c9b490');
    P(c, [[-28, -30], [0, -52], [28, -30]], pick(ROOFS, v * 2.7));
    P(c, [[-18, -44], [0, -62], [18, -44]], pick(ROOFS, v * 2.7));
    L(c, 0, -62, 0, -70, 2.4, '#c9a227'); C(c, 0, -72, 3, '#e9c44a');
    door(c, -5, -24, 10, 16, '#4a3220'); E(c, -20, -3, 5, 3, '#d94f3d'); E(c, 20, -3, 5, 3, '#e9a13b');
  },
  'dome-hall'(c, pal, v) {
    R(c, -25, -32, 50, 32, pick(WALLS, v * 4.3));
    c.fillStyle = pal.accent; c.beginPath(); c.arc(0, -32, 22, Math.PI, 0); c.fill();
    c.fillStyle = 'rgba(255,255,255,0.3)'; c.beginPath(); c.arc(-7, -40, 12, Math.PI, Math.PI * 1.6); c.fill();
    L(c, 0, -54, 0, -62, 2.4, '#c9a227'); C(c, 0, -64, 3.2, '#e9c44a');
    for (const x of [-18, 18]) { R(c, x - 4, -44, 8, 44, pick(WALLS, v)); c.fillStyle = pal.accentDark; c.beginPath(); c.arc(x, -44, 6, Math.PI, 0); c.fill(); }
    windows(c, -16, -26, 3, 1, 13, 0, '#ffe2a0'); door(c, -5, -18, 10, 18, '#4a3220');
  },
  church(c, pal, v) {
    R(c, -18, -40, 36, 40, '#f0e8da'); gable(c, 40, -56, -39, '#5c4a3a');
    R(c, -8, -74, 16, 36, '#f0e8da'); P(c, [[-11, -74], [0, -88], [11, -74]], '#8c3b2e');
    L(c, 0, -88, 0, -96, 2.2, '#e9c44a'); L(c, -4, -93, 4, -93, 2.2, '#e9c44a');
    R(c, -4, -68, 8, 12, '#31485e'); c.fillStyle = '#31485e'; c.beginPath(); c.arc(0, -68, 4, Math.PI, 0); c.fill();
    windows(c, -14, -32, 1, 1, 0, 0, '#b8d4e8'); windows(c, 8, -32, 1, 1, 0, 0, '#b8d4e8');
    door(c, -4.5, -17, 9, 17, '#5c4033');
  },
  pagoda(c, pal, v) {
    let w = 38, y = 0;
    for (let tier = 0; tier < 4; tier++) {
      R(c, -w / 2, y - 15, w, 15, tier % 2 ? '#e8dcc4' : '#d94f3d');
      P(c, [[-w / 2 - 7, y - 15], [0, y - 25], [w / 2 + 7, y - 15]], '#33415c');
      R(c, -3.5, y - 12, 7, 9, '#ffd98a');
      y -= 21; w -= 7;
    }
    L(c, 0, y - 4, 0, y - 14, 2.2, '#c9a227'); C(c, 0, y - 16, 2.8, '#e9c44a');
  },
  barn(c, pal, v) {
    R(c, -24, -32, 48, 32, '#a03d2d');
    P(c, [[-27, -32], [-14, -48], [14, -48], [27, -32]], '#6e3b2e');
    R(c, -11, -26, 22, 26, '#7c2e20'); L(c, -11, -26, 11, 0, 2.4, '#f0e0cc'); L(c, 11, -26, -11, 0, 2.4, '#f0e0cc');
    R(c, -11, -26, 22, 3, '#f0e0cc'); windows(c, -4, -42, 1, 1, 0, 0, '#ffe2a0');
    E(c, 20, -4, 8, 5, '#e3c878'); E(c, -21, -3, 6, 4, '#e3c878');
  },
  hut(c, pal, v) {
    for (const x of [-13, 13]) L(c, x, 0, x, -16, 3.4, '#6e452c');
    R(c, -16, -34, 32, 19, '#c9a86a');
    for (let i = 0; i < 5; i++) L(c, -16, -30 + i * 4, 16, -30 + i * 4, 1.2, 'rgba(110,80,40,0.45)');
    P(c, [[-21, -33], [0, -48], [21, -33]], '#a8843f');
    door(c, -4, -30, 8, 15, '#4a3220'); L(c, -16, -15, 16, -15, 2, '#6e452c');
  },
  longhouse(c, pal, v) {
    for (let i = -3; i <= 3; i++) L(c, i * 10, 0, i * 10, -14, 3, '#6e452c');
    R(c, -34, -36, 68, 23, '#b98a52');
    P(c, [[-39, -35], [-24, -52], [24, -52], [39, -35]], '#7c5a2e');
    for (let i = 0; i < 6; i++) { R(c, -30 + i * 11, -31, 7, 9, i % 2 ? '#ffd98a' : '#31485e'); }
    L(c, 26, 0, 20, -14, 2.6, '#6e452c'); L(c, 30, 0, 24, -14, 2.6, '#6e452c');
    for (let i = 0; i < 4; i++) L(c, 25 - i * 1.4, -3 - i * 3.4, 29 - i * 1.4, -3 - i * 3.4, 2, '#8a6a42');
  },
  villa(c, pal, v) {
    R(c, -27, -38, 54, 38, pick(WALLS, v * 5.1)); P(c, [[-31, -38], [-16, -54], [16, -54], [31, -38]], pick(ROOFS, v * 1.9));
    for (const x of [-22, -8, 8, 22]) { R(c, x - 2, -30, 4, 30, '#f6efe0'); R(c, x - 3.4, -32, 6.8, 3, '#e0d4bc'); }
    windows(c, -17, -30, 3, 1, 14, 0, '#ffe2a0'); door(c, -5, -19, 10, 19, '#4a3220');
    C(c, -27, -6, 7, pal.leaf); C(c, 27, -6, 7, pal.leafDark); E(c, 0, -2, 12, 2.6, 'rgba(0,0,0,0.12)');
  },
  office(c, pal, v) {
    R(c, -21, -88, 42, 88, '#b8c8d4'); R(c, -21, -92, 42, 5, '#5c6e7c');
    for (let i = 0; i < 4; i++) for (let j = 0; j < 7; j++) R(c, -17 + i * 9.4, -84 + j * 11, 7, 8, (i * 7 + j) % 4 === 0 ? '#ffe2a0' : '#7fa8c4');
    R(c, -8, -14, 16, 14, '#31485e'); R(c, -11, -17, 22, 3.4, pal.accent);
  },
  warehouse(c, pal, v) {
    R(c, -28, -36, 56, 36, '#9a8a76');
    c.fillStyle = '#6e5a44'; c.beginPath(); c.arc(0, -36, 28, Math.PI, 0); c.fill();
    for (let i = -2; i <= 2; i++) Q(c, i * 11, -36, i * 12, -58, i * 6, -63, 1.6, 'rgba(0,0,0,0.25)');
    R(c, -13, -26, 26, 26, '#5c6e7c');
    for (let i = 0; i < 5; i++) L(c, -13, -21 + i * 5, 13, -21 + i * 5, 1.6, 'rgba(0,0,0,0.3)');
    R(c, 18, -12, 9, 12, '#b98a52'); R(c, -27, -9, 8, 9, '#a8843f');
  },
  school(c, pal, v) {
    R(c, -26, -36, 52, 36, '#e8cfa8'); gable(c, 56, -52, -35, '#8c4a2f');
    R(c, -6, -60, 12, 12, '#f0e0cc'); P(c, [[-8, -60], [0, -70], [8, -60]], '#8c4a2f'); C(c, 0, -54, 3.6, '#fff8e8');
    windows(c, -21, -30, 2, 1, 12, 0, '#b8d4e8'); windows(c, 10, -30, 2, 1, 12, 0, '#b8d4e8');
    door(c, -4.5, -17, 9, 17, '#5c4033'); L(c, 24, 0, 24, -44, 2, '#888'); P(c, [[24, -44], [36, -40], [24, -36]], pal.accent);
  },
  inn(c, pal, v) {
    R(c, -23, -46, 46, 46, pick(WALLS, v * 6.3));
    P(c, [[-27, -46], [-12, -60], [12, -60], [27, -46]], pick(ROOFS, v * 2.1));
    R(c, -25, -24, 50, 4, '#8a6a42');
    for (const x of [-21, 21]) L(c, x, 0, x, -24, 3, '#6e452c');
    windows(c, -17, -42, 3, 1, 13, 0, '#ffe2a0'); windows(c, -17, -18, 1, 1, 0, 0, '#ffd98a');
    door(c, 2, -17, 10, 17, '#4a3220');
    L(c, -23, -30, -30, -30, 2, '#555'); R(c, -36, -38, 12, 9, '#f6ecd4'); C(c, -30, -33.5, 2.6, '#e9a13b');
  },
  // --- nature ---------------------------------------------------------------
  pine(c, pal, v) {
    R(c, -2.4, -16, 4.8, 16, pal.trunk);
    for (let i = 0; i < 4; i++) { const w = 30 - i * 6.4, y = -12 - i * 16; P(c, [[-w / 2, y], [0, y - 24], [w / 2, y]], i % 2 ? pal.leaf : pal.leafDark); }
    C(c, 0, -80, 2.4, '#e9c44a');
  },
  palm(c, pal, v) {
    Q(c, 0, 0, 4, -34, 10, -58, 5, pal.trunk);
    for (let i = 0; i < 7; i++) { const a = -0.25 - i * 0.42; Q(c, 10, -58, 10 + Math.cos(a) * 20, -58 + Math.sin(a) * 16 - 6, 10 + Math.cos(a) * 27, -58 + Math.sin(a) * 22 + 8, 3.2, i % 2 ? pal.leaf : pal.leafDark); }
    C(c, 7, -55, 3.4, '#8a6a42'); C(c, 13, -54, 3.4, '#a8843f');
  },
  banyan(c, pal, v) {
    P(c, [[-7, 0], [-4, -34], [5, -34], [8, 0]], pal.trunk);
    for (const x of [-22, -12, 14, 24]) Q(c, x * 0.4, -44, x, -30, x, -6, 2, 'rgba(90,64,40,0.7)');
    treeCanopy(c, 0, -52, 26, pal, v);
  },
  acacia(c, pal, v) {
    L(c, 0, 0, -3, -30, 5, pal.trunk); L(c, -3, -30, -18, -44, 3.4, pal.trunk); L(c, -3, -30, 14, -46, 3.4, pal.trunk); L(c, -3, -30, -2, -48, 3, pal.trunk);
    E(c, -16, -48, 17, 7, pal.leafDark); E(c, 14, -50, 18, 7.4, pal.leaf); E(c, -1, -54, 20, 8, pal.leaf);
  },
  bamboo(c, pal, v) {
    for (let i = -2; i <= 2; i++) {
      const x = i * 6, h = 66 - Math.abs(i) * 7;
      L(c, x, 0, x + i * 2, -h, 3.6, i % 2 ? '#5c9a4f' : '#74b45e');
      for (let j = 1; j < 5; j++) L(c, x + i * 2 * j / 5 - 2.4, -h * j / 5, x + i * 2 * j / 5 + 2.4, -h * j / 5, 1.6, '#3f7a34');
      for (let j = 0; j < 4; j++) Q(c, x + i * 2, -h + j * 8, x + i * 2 + 12, -h + j * 8 - 5, x + i * 2 + 17, -h + j * 8 + 3, 2.2, pal.leaf);
    }
  },
  cactus(c, pal, v) {
    const g = '#3f8c5c';
    R(c, -5, -56, 10, 56, g); C(c, 0, -56, 5, g);
    Q(c, -5, -34, -15, -34, -15, -48, 7, g); Q(c, 5, -26, 14, -26, 14, -40, 7, g);
    for (let i = 0; i < 6; i++) L(c, -2 + (i % 3) * 2, -10 - i * 8, -2 + (i % 3) * 2, -14 - i * 8, 1.2, 'rgba(255,255,255,0.5)');
    C(c, 0, -62, 3.4, '#e96a9b'); E(c, 10, -3, 7, 3.4, '#c9a86a');
  },
  oak(c, pal, v) {
    P(c, [[-5, 0], [-3, -30], [4, -30], [6, 0]], pal.trunk);
    L(c, 0, -28, -16, -44, 4, pal.trunk); L(c, 0, -30, 15, -46, 4, pal.trunk);
    treeCanopy(c, 0, -56, 24, pal, v);
    Q(c, 15, -44, 18, -30, 18, -22, 1.8, '#8a6a42'); R(c, 12, -22, 12, 2.6, '#a8843f');
  },
  willow(c, pal, v) {
    P(c, [[-5, 0], [-3, -28], [4, -28], [6, 0]], pal.trunk);
    for (let i = -4; i <= 4; i++) Q(c, i * 3, -52, i * 6.4, -36, i * 5.6, -12 - Math.abs(i) * 2, 3, i % 2 ? pal.leaf : pal.leafDark);
    E(c, 0, -54, 20, 10, pal.leaf);
  },
  banana(c, pal, v) {
    L(c, 0, 0, 0, -30, 6, '#74b45e');
    for (let i = 0; i < 6; i++) { const a = -2.6 + i * 0.52; Q(c, 0, -30, Math.cos(a) * 16, -30 + Math.sin(a) * 14, Math.cos(a) * 25, -30 + Math.sin(a) * 20 + 9, 4.4, i % 2 ? '#4fae4f' : '#67c25e'); }
    for (let i = 0; i < 5; i++) E(c, 4 + (i % 2) * 4, -24 + i * 3.4, 2.6, 4, '#f2d24b');
  },
  frangipani(c, pal, v) {
    L(c, 0, 0, -2, -22, 4.6, '#8a7a68'); L(c, -2, -22, -15, -36, 3.2, '#8a7a68'); L(c, -2, -22, 13, -38, 3.2, '#8a7a68'); L(c, -2, -22, 0, -40, 3, '#8a7a68');
    treeCanopy(c, 0, -44, 17, pal, v);
    for (const [x, y] of [[-14, -42], [10, -48], [2, -36], [16, -38]]) { C(c, x, y, 2.8, '#fff4f6'); C(c, x, y, 1.2, '#f2c14e'); }
  },
  rock(c, pal, v) {
    P(c, [[-17, 0], [-12, -18], [-2, -28], [11, -24], [17, -8], [15, 0]], '#8d9299');
    P(c, [[-2, -28], [11, -24], [8, -8], [-4, -10]], '#a8adb4');
    L(c, -10, -16, 0, -8, 1.6, 'rgba(0,0,0,0.25)'); C(c, -13, -3, 4.4, pal.leafDark);
  },
  bush(c, pal, v) {
    C(c, -10, -12, 11, pal.leafDark); C(c, 10, -12, 11, pal.leaf); C(c, 0, -19, 13, pal.leaf);
    for (const [x, y] of [[-12, -16], [4, -24], [13, -13], [-3, -12]]) C(c, x, y, 2.2, pick(CLOTH, v + x * 0.01));
  },
  flowerbed(c, pal, v) {
    E(c, 0, -4, 20, 6, '#5c4033'); E(c, 0, -7, 18, 6, pal.leafDark);
    for (let i = 0; i < 11; i++) { const x = -16 + i * 3.3, y = -10 - (i % 3) * 3.4; L(c, x, -6, x, y, 1.6, pal.leaf); C(c, x, y - 2, 2.8, pick(CLOTH, v + i * 0.13)); C(c, x, y - 2, 1.1, '#fff2c8'); }
  },
  mushrooms(c, pal, v) {
    for (const [x, h, r] of [[-9, 13, 8], [3, 19, 10], [12, 10, 6.4]]) {
      R(c, x - 2.6, -h, 5.2, h, '#f0e4cc');
      c.fillStyle = pick(['#c23b2e', '#e9a13b', '#7a4fa3'], v + x * 0.02);
      c.beginPath(); c.arc(x, -h, r, Math.PI, 0); c.fill();
      C(c, x - r * 0.4, -h - r * 0.45, 1.7, '#fff8e8'); C(c, x + r * 0.35, -h - r * 0.6, 1.4, '#fff8e8');
    }
    E(c, 0, -2, 16, 3.4, pal.leafDark);
  },
  reeds(c, pal, v) {
    for (let i = -4; i <= 4; i++) {
      const x = i * 3.6, h = 40 - Math.abs(i) * 3;
      Q(c, x, 0, x + i, -h * 0.6, x + i * 1.8, -h, 2.2, i % 2 ? pal.leaf : pal.leafDark);
      if (i % 3 === 0) E(c, x + i * 1.8, -h - 3, 2.2, 5, '#7c5a2e');
    }
    E(c, 0, -2, 17, 3.6, 'rgba(90,140,180,0.55)');
  },
  baobab(c, pal, v) {
    P(c, [[-11, 0], [-8, -40], [8, -40], [12, 0]], '#a8846a');
    for (const [x, y] of [[-20, -58], [-8, -64], [6, -66], [19, -56]]) L(c, 0, -40, x, y, 4.4, '#a8846a');
    E(c, -18, -60, 13, 6.4, pal.leafDark); E(c, 4, -68, 16, 7, pal.leaf); E(c, 19, -58, 12, 6, pal.leaf);
    E(c, -4, -20, 4.4, 7, 'rgba(0,0,0,0.18)');
  },
  // --- harbor ---------------------------------------------------------------
  sailboat(c, pal, v) {
    P(c, [[-24, -8], [24, -8], [16, 0], [-16, 0]], pick(ROOFS, v * 2.2));
    R(c, -24, -11, 48, 3.4, '#f0e0cc'); L(c, 0, -10, 0, -72, 2.8, '#6e452c');
    P(c, [[2, -70], [2, -16], [21, -16]], '#fdf6e8'); P(c, [[-2, -64], [-2, -16], [-17, -16]], pick(CLOTH, v * 3.9));
    P(c, [[0, -72], [10, -68], [0, -64]], '#d94f3d');
    Q(c, -26, -2, -12, -6, 0, -2, 2, 'rgba(255,255,255,0.8)'); Q(c, 2, -2, 14, -6, 26, -2, 2, 'rgba(255,255,255,0.8)');
  },
  'fishing-boat'(c, pal, v) {
    P(c, [[-27, -14], [27, -14], [18, -2], [-18, -2]], pick(CLOTH, v * 1.9));
    R(c, -27, -17, 54, 3.6, '#f0e0cc'); R(c, -8, -30, 18, 13, '#f6efe0'); windows(c, -4, -27, 2, 1, 8, 0, '#31485e');
    L(c, 16, -16, 16, -42, 2.4, '#6e452c'); L(c, 16, -42, 26, -30, 1.6, '#555');
    C(c, -20, -20, 4.4, '#e9a13b'); C(c, -13, -20, 4.4, '#d94f3d');
    Q(c, -28, -1, -14, -5, 0, -1, 2, 'rgba(255,255,255,0.8)');
  },
  'cargo-ship'(c, pal, v) {
    P(c, [[-40, -16], [40, -16], [32, -2], [-32, -2]], '#33415c'); R(c, -40, -19, 80, 3.6, '#c23b2e');
    const cols = ['#d94f3d', '#2e7d8c', '#e9a13b', '#3f8c4f'];
    for (let i = 0; i < 4; i++) { R(c, -36 + i * 15, -32, 14, 13, cols[(i + Math.floor(v * 4)) % 4]); R(c, -36 + i * 15, -45 + (i % 2) * 4, 14, 13, cols[(i + 2) % 4]); }
    R(c, 26, -44, 13, 25, '#f0e8da'); windows(c, 29, -41, 1, 3, 0, 8, '#31485e');
    R(c, 30, -56, 6, 12, '#22262c'); E(c, 33, -60, 5, 3.4, 'rgba(255,255,255,0.7)');
  },
  crane(c, pal, v) {
    L(c, -14, 0, -10, -88, 5, '#c46a28'); L(c, 12, 0, 8, -88, 5, '#c46a28');
    for (let i = 0; i < 5; i++) { L(c, -13 + i, -12 - i * 16, 11 - i, -24 - i * 16, 2.2, '#a8561f'); L(c, 11 - i, -12 - i * 16, -13 + i, -24 - i * 16, 2.2, '#a8561f'); }
    L(c, -26, -92, 30, -92, 5, '#c46a28'); L(c, -10, -88, 0, -98, 3, '#a8561f'); L(c, 8, -88, 0, -98, 3, '#a8561f');
    R(c, -30, -96, 10, 9, '#33415c'); L(c, 22, -92, 22, -58, 1.8, '#333');
    R(c, 13, -58, 18, 13, pick(CLOTH, v * 4.7)); L(c, 13, -58, 22, -66, 1.6, '#333'); L(c, 31, -58, 22, -66, 1.6, '#333');
  },
  rowboat(c, pal, v) {
    P(c, [[-22, -10], [22, -10], [15, -1], [-15, -1]], '#8a6a42');
    R(c, -22, -12.6, 44, 3, '#a8843f'); R(c, -12, -11, 7, 2.6, '#c9a86a'); R(c, 4, -11, 7, 2.6, '#c9a86a');
    L(c, 8, -12, 22, -24, 2.4, '#6e452c'); E(c, 23, -25, 4.4, 2.2, '#8a6a42');
    Q(c, -24, -1, -10, -5, 4, -1, 2, 'rgba(255,255,255,0.8)');
  },
  ferry(c, pal, v) {
    P(c, [[-37, -14], [37, -14], [29, -2], [-29, -2]], '#eef2f4'); R(c, -37, -17, 74, 3.4, pal.accent);
    R(c, -30, -32, 60, 15, '#f8fbfc'); windows(c, -26, -29, 7, 1, 8.4, 0, '#31485e');
    R(c, -20, -44, 40, 12, '#f8fbfc'); windows(c, -16, -41, 5, 1, 8.4, 0, '#7fa8c4');
    R(c, 22, -52, 6, 10, '#c23b2e'); L(c, -26, -44, -26, -56, 2, '#888'); P(c, [[-26, -56], [-15, -52], [-26, -48]], '#e9a13b');
  },
  container(c, pal, v) {
    const cols = ['#d94f3d', '#2e7d8c', '#e9a13b'];
    R(c, -26, -15, 52, 15, cols[Math.floor(v * 3) % 3]); R(c, -22, -30, 46, 15, cols[(Math.floor(v * 3) + 1) % 3]);
    R(c, -14, -43, 34, 13, cols[(Math.floor(v * 3) + 2) % 3]);
    for (let i = 0; i < 7; i++) L(c, -22 + i * 7.4, -14, -22 + i * 7.4, -2, 1.8, 'rgba(0,0,0,0.22)');
    for (let i = 0; i < 6; i++) L(c, -18 + i * 7.4, -29, -18 + i * 7.4, -17, 1.8, 'rgba(0,0,0,0.22)');
  },
  'net-rack'(c, pal, v) {
    L(c, -22, 0, -22, -44, 3.4, '#6e452c'); L(c, 22, 0, 22, -44, 3.4, '#6e452c'); L(c, -24, -44, 24, -44, 3, '#8a6a42');
    for (let i = 0; i <= 6; i++) L(c, -21 + i * 7, -44, -21 + i * 7, -12, 1.2, 'rgba(70,90,90,0.65)');
    for (let j = 0; j <= 4; j++) L(c, -22, -42 + j * 7.4, 22, -42 + j * 7.4, 1.2, 'rgba(70,90,90,0.65)');
    for (let i = 0; i < 6; i++) C(c, -18 + i * 7.2, -10, 2.4, i % 2 ? '#e9a13b' : '#d94f3d');
    E(c, 14, -4, 9, 4.4, '#7a8c7c');
  },
  buoy(c, pal, v) {
    P(c, [[-10, -6], [10, -6], [6, -24], [-6, -24]], '#d94f3d'); R(c, -8, -16, 16, 5, '#fdf6e8');
    L(c, 0, -24, 0, -34, 2.6, '#555'); C(c, 0, -37, 3.6, '#ffd94e');
    Q(c, -14, -3, -6, -7, 2, -3, 2.2, 'rgba(255,255,255,0.85)'); Q(c, 2, -3, 9, -7, 15, -3, 2.2, 'rgba(255,255,255,0.85)');
  },
  'anchor-post'(c, pal, v) {
    R(c, -4, -40, 8, 40, '#6e452c'); R(c, -8, -44, 16, 5, '#8a6a42');
    c.strokeStyle = '#33415c'; c.lineWidth = 3.4;
    c.beginPath(); c.arc(0, -30, 4.4, 0, Math.PI * 2); c.stroke();
    L(c, 0, -26, 0, -8, 3.6, '#33415c'); L(c, -9, -21, 9, -21, 3.2, '#33415c');
    c.beginPath(); c.arc(0, -14, 10, Math.PI * 0.15, Math.PI * 0.85); c.stroke();
    P(c, [[-12, -12], [-6, -16], [-5, -8]], '#33415c'); P(c, [[12, -12], [6, -16], [5, -8]], '#33415c');
    Q(c, -4, -42, -16, -30, -18, -14, 2.2, '#c9a86a');
  },
  'dock-crates'(c, pal, v) {
    const crate = (x, y, s, col) => { R(c, x, y, s, s, col); L(c, x, y, x + s, y + s, 1.8, 'rgba(90,60,30,0.55)'); L(c, x + s, y, x, y + s, 1.8, 'rgba(90,60,30,0.55)'); c.strokeStyle = 'rgba(90,60,30,0.7)'; c.lineWidth = 1.8; c.strokeRect(x, y, s, s); };
    crate(-21, -17, 17, '#c9a86a'); crate(-3, -17, 17, '#b98a52'); crate(-12, -33, 17, '#d4b078');
    R(c, 15, -13, 9, 13, '#7c5a2e'); E(c, 19.5, -13, 4.5, 2, '#a8843f');
  },
  'lifering-post'(c, pal, v) {
    R(c, -2.6, -46, 5.2, 46, '#8a6a42'); R(c, -7, -50, 14, 4.4, '#6e452c');
    C(c, 0, -34, 11, '#fdf6e8'); C(c, 0, -34, 5.4, pal.ground);
    for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + 0.4; E(c, Math.cos(a) * 8.4, -34 + Math.sin(a) * 8.4, 3.6, 3.6, '#d94f3d'); }
    R(c, -9, -16, 18, 7, '#fdf6e8'); R(c, -9, -16, 18, 2.4, '#d94f3d');
  },
  // --- market ---------------------------------------------------------------
  stall(c, pal, v) {
    for (const x of [-24, 24]) L(c, x, 0, x, -38, 3.4, '#6e452c');
    R(c, -26, -22, 52, 5, '#8a6a42'); R(c, -24, -17, 48, 17, '#a8843f');
    P(c, [[-29, -38], [29, -38], [22, -50], [-22, -50]], pick(CLOTH, v * 2.6));
    for (let i = 0; i < 7; i++) if (i % 2) P(c, [[-29 + i * 8.3, -38], [-20.7 + i * 8.3, -38], [-21.7 + i * 8.3, -50], [-28 + i * 8.3, -50]], 'rgba(255,255,255,0.8)');
    for (let i = 0; i < 6; i++) { C(c, -19 + i * 7.6, -25, 3.6, pick(CLOTH, v + i * 0.17)); C(c, -16 + i * 7.6, -28.6, 3.2, pick(['#e9a13b', '#d94f3d', '#7ab648'], v + i * 0.11)); }
  },
  cart(c, pal, v) {
    R(c, -22, -26, 44, 13, '#a8843f'); R(c, -22, -29, 44, 3.6, '#8a6a42');
    for (let i = 0; i < 5; i++) E(c, -16 + i * 8, -31, 4.6, 3.6, pick(['#e9a13b', '#d94f3d', '#7ab648', '#f2d24b'], v + i * 0.19));
    C(c, -13, -7, 7, '#4a3a2c'); C(c, -13, -7, 2.6, '#c9a86a'); C(c, 14, -7, 7, '#4a3a2c'); C(c, 14, -7, 2.6, '#c9a86a');
    L(c, 22, -22, 31, -30, 2.8, '#6e452c'); L(c, -22, -22, -29, -12, 2.8, '#6e452c');
    L(c, -14, -38, -14, -29, 2.2, '#6e452c'); L(c, 14, -38, 14, -29, 2.2, '#6e452c'); P(c, [[-18, -38], [18, -38], [12, -45], [-12, -45]], pick(CLOTH, v * 4.3));
  },
  'umbrella-stall'(c, pal, v) {
    L(c, 0, 0, 0, -46, 3, '#6e452c');
    c.fillStyle = pick(CLOTH, v * 3.1); c.beginPath(); c.arc(0, -44, 27, Math.PI, 0); c.fill();
    for (let i = 0; i < 6; i++) if (i % 2) { c.fillStyle = 'rgba(255,255,255,0.85)'; c.beginPath(); c.moveTo(0, -44); c.arc(0, -44, 27, Math.PI + i * Math.PI / 6, Math.PI + (i + 1) * Math.PI / 6); c.fill(); }
    L(c, 0, -71, 0, -58, 2.4, '#6e452c'); C(c, 0, -73, 2.6, '#e9c44a');
    R(c, -20, -20, 40, 5, '#8a6a42'); R(c, -18, -15, 36, 15, '#b98a52');
    for (let i = 0; i < 5; i++) C(c, -14 + i * 7, -23.4, 3.4, pick(CLOTH, v + i * 0.23));
  },
  'spice-sacks'(c, pal, v) {
    const sack = (x, col, mound) => {
      P(c, [[x - 9, 0], [x - 7, -15], [x + 7, -15], [x + 9, 0]], '#c9b490');
      E(c, x, -15, 7.4, 3, col); E(c, x, -17.4, 4.6, 2.6, mound);
      L(c, x - 7, -12, x + 7, -12, 1.8, 'rgba(110,80,40,0.6)');
    };
    sack(-13, '#d94f3d', '#e2543e'); sack(2, '#e9a13b', '#f2b64b'); sack(16, '#7ab648', '#8cc25e');
    E(c, -2, -26, 6, 3, '#c23b5e'); P(c, [[-8, -24], [4, -24], [2, -15], [-6, -15]], '#b8a078');
  },
  'fruit-crates'(c, pal, v) {
    const crate = (x, y, fruit) => {
      R(c, x, y, 21, 11, '#b98a52');
      for (let i = 0; i < 4; i++) L(c, x + 2, y + 2.6 + i * 2.6, x + 19, y + 2.6 + i * 2.6, 1.4, 'rgba(90,60,30,0.5)');
      for (let i = 0; i < 4; i++) C(c, x + 4 + i * 4.6, y - 1.6, 2.9, fruit);
    };
    crate(-22, -11, '#e2543e'); crate(1, -11, '#f2a13b'); crate(-11, -23, '#a8c256');
  },
  'cloth-rack'(c, pal, v) {
    L(c, -21, 0, -21, -50, 3.2, '#6e452c'); L(c, 21, 0, 21, -50, 3.2, '#6e452c'); L(c, -23, -50, 23, -50, 3, '#8a6a42');
    for (let i = 0; i < 4; i++) {
      const x = -19 + i * 10.4, col = pick(CLOTH, v + i * 0.29);
      P(c, [[x, -50], [x + 9, -50], [x + 8, -24 - (i % 2) * 6], [x + 1, -24 - (i % 2) * 6]], col);
      L(c, x + 2, -46, x + 2.6, -28, 1.6, 'rgba(255,255,255,0.45)'); L(c, x + 6, -46, x + 6.4, -28, 1.6, 'rgba(0,0,0,0.18)');
    }
  },
  'pottery-stand'(c, pal, v) {
    R(c, -21, -18, 42, 4.4, '#8a6a42'); R(c, -21, -32, 42, 4, '#8a6a42');
    for (const x of [-19, 19]) L(c, x, 0, x, -32, 3, '#6e452c');
    const pot = (x, y, s, col) => { P(c, [[x - s, y], [x - s * 0.7, y - s * 1.5], [x + s * 0.7, y - s * 1.5], [x + s, y]], col); E(c, x, y - s * 1.5, s * 0.72, s * 0.3, col); };
    pot(-14, -32, 5.4, '#b4622f'); pot(-2, -32, 6.4, '#2e7d8c'); pot(11, -32, 5, '#c23b5e');
    pot(-15, -18, 4.6, '#7a4fa3'); pot(-4, -18, 5.2, '#d98a3b'); pot(8, -18, 4.4, '#3f8c4f'); pot(17, -18, 3.8, '#b4622f');
    pot(0, 0, 7, '#a8561f');
  },
  'flower-stall'(c, pal, v) {
    for (const x of [-23, 23]) L(c, x, 0, x, -36, 3.2, '#6e452c');
    P(c, [[-27, -36], [27, -36], [20, -48], [-20, -48]], '#7ab648');
    R(c, -24, -20, 48, 5, '#8a6a42'); R(c, -22, -15, 44, 15, '#a8843f');
    for (let i = 0; i < 6; i++) {
      const x = -19 + i * 7.6;
      P(c, [[x - 3, -20], [x + 3, -20], [x + 2.2, -27], [x - 2.2, -27]], '#5c7a8c');
      for (let j = 0; j < 4; j++) C(c, x - 2.6 + j * 1.8, -29 - (j % 2) * 2.4, 2.2, pick(CLOTH, v + i * 0.17 + j * 0.07));
    }
  },
  'food-cart'(c, pal, v) {
    R(c, -22, -34, 44, 20, '#e8e0cc'); R(c, -22, -38, 44, 4.6, pal.accent);
    R(c, -18, -31, 24, 13, '#31485e'); R(c, -18, -31, 24, 4, 'rgba(255,255,255,0.35)');
    C(c, -13, -7, 7, '#33302c'); C(c, -13, -7, 2.6, '#c9a86a'); L(c, 16, -14, 16, -1, 3, '#555');
    L(c, -20, -38, -20, -50, 2.6, '#6e452c'); L(c, 20, -38, 20, -50, 2.6, '#6e452c');
    P(c, [[-25, -50], [25, -50], [18, -58], [-18, -58]], pick(CLOTH, v * 2.9));
    for (let i = 0; i < 3; i++) { E(c, 12, -42 - i * 5, 4.4, 3, 'rgba(255,255,255,0.75)'); }
    R(c, 8, -31, 11, 8, '#f6ecd4'); C(c, 13.5, -27, 2.8, '#e9a13b');
  },
  'scale-stand'(c, pal, v) {
    L(c, 0, 0, 0, -46, 3.6, '#5c4a3a'); P(c, [[-11, 0], [11, 0], [6, -6], [-6, -6]], '#5c4a3a');
    L(c, -16, -46, 16, -46, 3, '#8a6a42'); C(c, 0, -49, 3, '#c9a227');
    for (const sx of [-15, 15]) {
      L(c, sx, -46, sx - 6, -34, 1.4, '#777'); L(c, sx, -46, sx + 6, -34, 1.4, '#777');
      c.fillStyle = '#c9a227'; c.beginPath(); c.arc(sx, -34, 7.4, 0, Math.PI); c.fill();
    }
    C(c, -17, -37, 3, '#e2543e'); C(c, -12.4, -37, 3, '#f2a13b'); R(c, 11, -40, 8, 5, '#555c66');
    R(c, -8, -14, 16, 14, '#b98a52');
  },
  'basket-pile'(c, pal, v) {
    const basket = (x, y, s) => {
      P(c, [[x - s, y - s * 0.9], [x + s, y - s * 0.9], [x + s * 0.8, y], [x - s * 0.8, y]], '#c9a86a');
      for (let i = 1; i < 4; i++) L(c, x - s + i * s / 2, y - s * 0.9, x - s * 0.8 + i * s * 0.4, y, 1.4, 'rgba(110,80,40,0.55)');
      E(c, x, y - s * 0.9, s, s * 0.26, '#a8843f');
    };
    basket(-11, 0, 10); basket(11, 0, 10); basket(0, -13, 9);
    for (let i = 0; i < 4; i++) C(c, -5 + i * 3.6, -24, 2.6, pick(CLOTH, v + i * 0.21));
  },
  'lantern-pole'(c, pal, v) {
    L(c, 0, 0, 0, -68, 3.4, '#5c4033');
    L(c, -14, -62, 14, -62, 2.6, '#5c4033'); L(c, -11, -48, 11, -48, 2.6, '#5c4033');
    const lantern = (x, y, col) => { L(c, x, y + 8, x, y + 3, 1.4, '#555'); E(c, x, y - 3, 5.4, 6.4, col); L(c, x - 5, y - 3, x + 5, y - 3, 1.2, 'rgba(0,0,0,0.25)'); L(c, x, y - 9.4, x, y - 13, 1.6, '#c9a227'); };
    lantern(-13, -56, '#d94f3d'); lantern(0, -56, '#e9a13b'); lantern(13, -56, '#d96a9b');
    lantern(-10, -42, '#e9a13b'); lantern(10, -42, '#d94f3d');
  },
  // --- street ---------------------------------------------------------------
  lamp(c, pal, v) {
    R(c, -4, -6, 8, 6, '#33415c'); L(c, 0, -4, 0, -62, 3.4, '#33415c');
    Q(c, 0, -62, 8, -68, 13, -64, 3, '#33415c');
    C(c, 13, -60, 5.4, '#ffe9a8'); C(c, 13, -60, 9, 'rgba(255,220,130,0.30)');
    P(c, [[6, -63], [20, -63], [16, -69], [10, -69]], '#33415c');
  },
  bench(c, pal, v) {
    for (const x of [-17, 17]) { L(c, x, 0, x, -14, 3.4, '#4a3a2c'); L(c, x, -14, x, -27, 3, '#4a3a2c'); }
    for (let i = 0; i < 3; i++) R(c, -21, -15 + i * 0.1, 42, 3.2, '#8a6a42');
    R(c, -21, -24, 42, 3.4, '#a8843f'); R(c, -21, -19.6, 42, 3.4, '#8a6a42');
    R(c, -21, -12, 42, 3, '#b98a52');
    C(c, 8, -19, 3, '#d94f3d');
  },
  signpost(c, pal, v) {
    L(c, 0, 0, 0, -56, 4, '#6e452c'); C(c, 0, -58, 3, '#8a6a42');
    const board = (y, dir, col) => { P(c, [[0, y], [dir * 17, y], [dir * 21, y + 4], [dir * 17, y + 8], [0, y + 8]], col); };
    board(-54, 1, pick(CLOTH, v * 2.2)); board(-43, -1, pick(CLOTH, v * 3.8)); board(-32, 1, '#f0e0cc');
    E(c, 0, -2, 9, 3, pal.leafDark);
  },
  fountain(c, pal, v) {
    E(c, 0, -4, 25, 7, '#9ab4c4'); E(c, 0, -6.4, 22, 5.6, '#7fc4e8');
    R(c, -3.4, -30, 6.8, 24, '#b8c8d4'); E(c, 0, -30, 13, 4.4, '#9ab4c4'); E(c, 0, -31.6, 11, 3.6, '#a8d8f0');
    L(c, 0, -32, 0, -44, 3, '#b8c8d4'); C(c, 0, -46, 3.4, '#e9c44a');
    for (const sx of [-1, 1]) {
      Q(c, 0, -44, sx * 10, -40, sx * 12, -31, 2.2, 'rgba(168,216,240,0.9)');
      Q(c, sx * 12, -29, sx * 19, -24, sx * 20, -8, 2.2, 'rgba(168,216,240,0.9)');
    }
  },
  bicycle(c, pal, v) {
    const wheel = (x) => { c.strokeStyle = '#33302c'; c.lineWidth = 2.6; c.beginPath(); c.arc(x, -10, 10, 0, Math.PI * 2); c.stroke(); C(c, x, -10, 2, '#888'); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 4; L(c, x - Math.cos(a) * 9, -10 - Math.sin(a) * 9, x + Math.cos(a) * 9, -10 + Math.sin(a) * 9, 1, 'rgba(120,120,120,0.7)'); } };
    wheel(-14); wheel(15);
    const col = pick(CLOTH, v * 4.9);
    L(c, -14, -10, -3, -26, 2.8, col); L(c, -3, -26, 11, -26, 2.8, col); L(c, 11, -26, 15, -10, 2.8, col);
    L(c, -3, -26, 2, -11, 2.8, col); L(c, 2, -11, -14, -10, 2.8, col); L(c, 2, -11, 11, -26, 2.4, col);
    R(c, -8, -29.6, 10, 3, '#4a3a2c'); L(c, 11, -26, 13, -32, 2.4, '#555'); L(c, 9, -32, 17, -32, 2.4, '#555');
    R(c, 14, -30, 9, 8, '#c9a86a');
  },
  scooter(c, pal, v) {
    const col = pick(CLOTH, v * 5.3);
    C(c, -14, -8, 8, '#33302c'); C(c, -14, -8, 3.4, '#c8ccd0'); C(c, 15, -8, 8, '#33302c'); C(c, 15, -8, 3.4, '#c8ccd0');
    Q(c, -14, -10, -16, -26, -4, -27, 6, col); R(c, -6, -28, 15, 4.4, '#33302c');
    Q(c, 6, -24, 14, -22, 15, -10, 6, col); L(c, 13, -24, 16, -36, 3.4, col);
    L(c, 11, -37, 21, -37, 3, '#555'); C(c, 17, -33, 3.4, '#ffe9a8');
    R(c, -20, -34, 11, 9, '#8a6a42');
  },
  'bus-stop'(c, pal, v) {
    for (const x of [-22, 22]) L(c, x, 0, x, -48, 3.4, '#5c6e7c');
    P(c, [[-27, -48], [27, -48], [21, -57], [-21, -57]], pal.accent);
    R(c, -22, -46, 30, 30, 'rgba(168,208,232,0.45)');
    c.strokeStyle = '#5c6e7c'; c.lineWidth = 2; c.strokeRect(-22, -46, 30, 30);
    R(c, 11, -44, 9, 26, '#fdf6e8'); R(c, 12.6, -42, 5.8, 8, pal.accent); R(c, 12.6, -31, 5.8, 2, '#999'); R(c, 12.6, -27, 5.8, 2, '#bbb');
    R(c, -18, -15, 34, 3.4, '#8a6a42'); L(c, -15, -12, -15, 0, 3, '#6e452c'); L(c, 13, -12, 13, 0, 3, '#6e452c');
  },
  mailbox(c, pal, v) {
    L(c, -6, 0, -6, -16, 3, '#555c66'); L(c, 6, 0, 6, -16, 3, '#555c66');
    R(c, -10, -36, 20, 21, pick(['#c23b2e', '#3868b8', '#3f8c4f'], v * 3));
    c.fillStyle = pick(['#c23b2e', '#3868b8', '#3f8c4f'], v * 3); c.beginPath(); c.arc(0, -36, 10, Math.PI, 0); c.fill();
    R(c, -6.4, -31, 12.8, 2.6, '#22262c'); R(c, -6, -24, 12, 6, '#fdf6e8');
  },
  hydrant(c, pal, v) {
    R(c, -6, -22, 12, 22, '#c23b2e'); C(c, 0, -22, 6, '#c23b2e'); C(c, 0, -29, 3, '#8c2e20');
    C(c, -8, -16, 3.6, '#e2543e'); C(c, 8, -16, 3.6, '#e2543e'); C(c, 0, -13, 4, '#e9c44a');
    R(c, -8, -4, 16, 4, '#8c2e20');
  },
  fence(c, pal, v) {
    for (let i = 0; i < 7; i++) { const x = -26 + i * 8.6; P(c, [[x - 2.6, 0], [x - 2.6, -26], [x, -31], [x + 2.6, -26], [x + 2.6, 0]], '#e8e0cc'); }
    R(c, -28, -22, 56, 3.4, '#d8cbb0'); R(c, -28, -11, 56, 3.4, '#d8cbb0');
    C(c, -20, -4, 4.6, pal.leaf); C(c, 18, -4, 4.6, pal.leafDark);
  },
  gate(c, pal, v) {
    for (const x of [-23, 23]) { R(c, x - 4.4, -52, 8.8, 52, '#c9b490'); P(c, [[x - 7, -52], [x, -62], [x + 7, -52]], pick(ROOFS, v * 2.5)); }
    L(c, -19, -46, 19, -46, 3.4, '#5c4033');
    for (let i = 0; i < 7; i++) L(c, -16 + i * 5.4, -46, -16 + i * 5.4, -6, 2.2, '#7a5c3e');
    L(c, -18, -30, 18, -30, 2.6, '#5c4033'); L(c, -18, -12, 18, -12, 2.6, '#5c4033');
    C(c, 0, -50, 4.4, '#e9c44a');
  },
  well(c, pal, v) {
    P(c, [[-15, 0], [-13, -16], [13, -16], [15, 0]], '#9a8a76');
    E(c, 0, -16, 13.4, 3.8, '#5c4a3a'); E(c, 0, -16.6, 11, 3, '#31485e');
    for (const x of [-14, 14]) L(c, x, -14, x, -40, 3.2, '#6e452c');
    P(c, [[-19, -40], [0, -52], [19, -40]], pick(ROOFS, v * 3.3));
    L(c, -14, -37, 14, -37, 3, '#8a6a42'); L(c, 0, -37, 0, -26, 1.6, '#777');
    P(c, [[-4.4, -26], [4.4, -26], [3.4, -19], [-3.4, -19]], '#7c5a2e');
  },
  sundial(c, pal, v) {
    P(c, [[-9, 0], [-6, -26], [6, -26], [9, 0]], '#b8a888');
    E(c, 0, -28, 17, 6, '#e8dcc0'); E(c, 0, -28.6, 15, 5, '#f6ecd4');
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; L(c, Math.cos(a) * 11, -28.6 + Math.sin(a) * 3.6, Math.cos(a) * 14, -28.6 + Math.sin(a) * 4.7, 1.4, '#8a6a42'); }
    P(c, [[-2, -28], [2, -28], [0, -42]], '#c9a227');
    L(c, 0, -28, 12, -24.6, 2.4, 'rgba(38,34,72,0.55)');
  },
  'clock-post'(c, pal, v) {
    R(c, -4.4, -8, 8.8, 8, '#33415c'); L(c, 0, -6, 0, -58, 3.6, '#33415c');
    C(c, 0, -68, 11, '#33415c'); C(c, 0, -68, 9, '#fdf6e8');
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; C(c, Math.cos(a) * 7, -68 + Math.sin(a) * 7, 0.9, '#33415c'); }
    L(c, 0, -68, 3.6, -72.6, 2, '#22262c'); L(c, 0, -68, -5.4, -66, 1.6, '#c23b2e'); C(c, 0, -68, 1.6, '#22262c');
    P(c, [[-8, -77], [0, -84], [8, -77]], '#33415c');
  },
  planter(c, pal, v) {
    P(c, [[-16, -16], [16, -16], [12, 0], [-12, 0]], '#b4622f');
    R(c, -17.4, -19.4, 34.8, 4.4, '#c9743f');
    C(c, -9, -25, 8, pal.leafDark); C(c, 9, -25, 8, pal.leaf); C(c, 0, -30, 9, pal.leaf);
    for (const [x, y] of [[-11, -28], [3, -34], [12, -27], [-2, -24]]) C(c, x, y, 2.4, pick(CLOTH, v + x * 0.02));
  },
  'bridge-post'(c, pal, v) {
    R(c, -6, -48, 12, 48, '#8a7a68'); R(c, -9, -52, 18, 5.4, '#6e5a44');
    C(c, 0, -56, 4.6, '#e9c44a'); C(c, 0, -56, 7.4, 'rgba(255,220,130,0.3)');
    L(c, -6, -34, -16, -26, 2.6, '#555c66'); L(c, 6, -34, 16, -26, 2.6, '#555c66');
    R(c, -7.4, -22, 14.8, 8, '#f0e0cc'); C(c, 0, -18, 2.6, pal.accent);
  },
  // --- creatures ------------------------------------------------------------
  person(c, pal, v) { personBody(c, v, { walk: true, hat: v > 0.6 ? 'cap' : 'hair', bag: v > 0.35 }); },
  child(c, pal, v) {
    c.save(); c.scale(0.68, 0.68); personBody(c, v, { walk: true, hat: 'cap', armR: 15, armRy: -38 }); c.restore();
    C(c, 15, -44, 7, pick(CLOTH, v * 6.7)); Q(c, 10, -38, 6, -28, 8, -20, 1.4, '#888');
  },
  elder(c, pal, v) {
    personBody(c, v, { hat: 'scarf', armR: 12, armRy: -22 });
    L(c, 12, -22, 15, 0, 2.6, '#6e452c'); Q(c, 12, -22, 9, -26, 7, -23, 2.6, '#6e452c');
    C(c, 0, -44, 6.4, 'rgba(240,240,240,0.85)');
  },
  vendor(c, pal, v) {
    personBody(c, v, { hat: 'cone', armL: -14, armLy: -34, armR: 14, armRy: -34 });
    L(c, -7, -46, -14, -58, 1.8, '#8a6a42'); L(c, 7, -46, 14, -58, 1.8, '#8a6a42');
    E(c, -14, -56, 8.4, 4.4, '#c9a86a'); E(c, 14, -56, 8.4, 4.4, '#c9a86a');
    C(c, -16, -59, 2.8, '#e2543e'); C(c, -11, -59.4, 2.8, '#f2a13b');
    C(c, 12, -59, 2.8, '#7ab648'); C(c, 17, -59.4, 2.8, '#f2d24b');
  },
  fisherman(c, pal, v) {
    personBody(c, v, { hat: 'cone', armR: 16, armRy: -40, armL: 8, armLy: -34 });
    L(c, 8, -34, 34, -58, 2.2, '#6e452c');
    Q(c, 34, -58, 36, -38, 34, -24, 1.1, 'rgba(90,90,90,0.8)'); C(c, 34, -22, 2.2, '#d94f3d');
    E(c, -13, -4, 8, 4.6, '#c9a86a'); P(c, [[-17, -6], [-9, -6], [-11, -11]], '#7fa8c4');
  },
  cat(c, pal, v) {
    const col = pick(['#e08a3c', '#555c66', '#f0e0cc', '#33302c'], v * 4);
    E(c, 0, -8, 12, 6.4, col); C(c, 11, -14, 5.6, col);
    P(c, [[7, -18], [8.4, -23], [11, -19]], col); P(c, [[12, -19], [15, -23], [16, -18]], col);
    Q(c, -11, -10, -19, -18, -16, -26, 3.4, col);
    L(c, -7, -5, -7, 0, 3.4, col); L(c, 7, -5, 7, 0, 3.4, col);
    C(c, 13, -14.6, 1, '#222'); L(c, 15, -12, 20, -13, 0.9, 'rgba(0,0,0,0.5)');
  },
  dog(c, pal, v) {
    const col = pick(['#b98a52', '#8a6a42', '#e8dcc4', '#5c4a3a'], v * 4);
    E(c, 0, -13, 14, 7, col); C(c, 14, -19, 6.4, col); E(c, 19, -16.4, 4.4, 3, col);
    P(c, [[10, -24], [14, -27], [15, -21]], '#6e452c');
    Q(c, -13, -16, -20, -22, -18, -28, 3.4, col);
    for (const x of [-9, -4, 7, 12]) L(c, x, -8, x, 0, 3.6, col);
    C(c, 16, -20, 1.2, '#222'); C(c, 22.4, -16, 1.6, '#222'); R(c, 8, -16.4, 7, 3, '#c23b2e');
  },
  goat(c, pal, v) {
    const col = pick(['#f0e8da', '#c9b490', '#8a7a68'], v * 3);
    E(c, 0, -18, 15, 8, col); P(c, [[12, -22], [20, -30], [24, -24], [16, -15]], col);
    Q(c, 18, -30, 14, -37, 9, -36, 2.6, '#c9a86a'); Q(c, 21, -30, 19, -38, 14, -38, 2.6, '#c9a86a');
    P(c, [[20, -20], [22, -13], [17, -15]], col);
    for (const x of [-10, -5, 8, 13]) L(c, x, -12, x, 0, 3.2, col);
    C(c, 20, -26, 1.3, '#222'); E(c, -15, -24, 3.4, 5, col);
  },
  chicken(c, pal, v) {
    const col = pick(['#fdf6e8', '#e8a13b', '#b4622f'], v * 3);
    E(c, 0, -11, 10, 7.4, col); C(c, 9, -19, 4.6, col);
    C(c, 8, -24, 2.4, '#d94f3d'); C(c, 11, -24.4, 2.2, '#d94f3d'); P(c, [[13, -19], [18, -17.6], [13, -16]], '#f2a13b');
    P(c, [[-9, -14], [-17, -22], [-13, -9]], col); P(c, [[-8, -12], [-15, -17], [-11, -7]], 'rgba(0,0,0,0.14)');
    L(c, -3, -5, -3, 0, 1.8, '#e9a13b'); L(c, 4, -5, 4, 0, 1.8, '#e9a13b');
    C(c, 10, -19.6, 1, '#222');
  },
  buffalo(c, pal, v) {
    const col = '#5c5248';
    E(c, 0, -24, 26, 13, col); E(c, -8, -34, 12, 7, col);
    P(c, [[20, -30], [30, -26], [29, -15], [19, -16]], col);
    Q(c, 22, -32, 30, -40, 36, -34, 4, '#e8dcc4'); Q(c, 20, -30, 14, -39, 8, -36, 3.6, '#e8dcc4');
    for (const x of [-18, -10, 12, 20]) L(c, x, -14, x, 0, 5.4, col);
    Q(c, -25, -28, -31, -16, -29, -6, 3, col); C(c, -29, -4, 3.4, '#33302c');
    C(c, 26, -24, 1.6, '#111'); E(c, 28, -18, 4, 3, '#8a7a6e');
    L(c, 18, -33, 24, -20, 2, '#c23b2e'); C(c, 24.6, -18, 2.8, '#e9c44a');
  },
  horse(c, pal, v) {
    const col = pick(['#8a5a34', '#5c4033', '#c9a86a', '#3c3430'], v * 4);
    E(c, 0, -30, 25, 11, col);
    P(c, [[16, -36], [27, -52], [33, -47], [24, -27]], col);
    P(c, [[27, -52], [38, -46], [36, -40], [28, -43]], col);
    for (let i = 0; i < 5; i++) Q(c, 18 + i * 2.4, -40 - i * 2.6, 14 + i * 2.4, -34 - i * 2.6, 15 + i * 2.4, -26 - i * 2, 3.4, '#33302c');
    Q(c, -24, -34, -31, -20, -28, -6, 4.4, '#33302c');
    for (const [x, bend] of [[-17, 0], [-9, 3], [13, -3], [20, 0]]) { L(c, x, -22, x + bend, -11, 4.6, col); L(c, x + bend, -11, x + bend, 0, 3.6, col); }
    R(c, -9, -42, 17, 7, pick(CLOTH, v * 6.1)); C(c, 32, -47, 1.5, '#111');
  },
  heron(c, pal, v) {
    L(c, -2, -18, -3, 0, 2.2, '#e9a13b'); L(c, 3, -18, 5, 0, 2.2, '#e9a13b');
    E(c, 0, -24, 13, 7, '#c8d4dc'); P(c, [[-12, -27], [-20, -21], [-11, -19]], '#9ab4c4');
    Q(c, 10, -27, 16, -36, 13, -43, 4.4, '#eef2f4');
    P(c, [[13, -46], [21, -43], [14, -40]], '#eef2f4'); P(c, [[20, -43.4], [31, -41], [20, -40.6]], '#e9a13b');
    C(c, 16, -43.4, 1.3, '#111'); E(c, 0, -2, 14, 3, 'rgba(90,140,180,0.5)');
  },
  // --- landmarks ------------------------------------------------------------
  lighthouse(c, pal, v) {
    P(c, [[-13, 0], [-9, -78], [9, -78], [13, 0]], '#fdf6e8');
    for (let i = 0; i < 3; i++) { const y = -14 - i * 24, w = 12.4 - i * 1.4; P(c, [[-w, y], [w, y], [w - 1, y - 12], [-w + 1, y - 12]], '#d94f3d'); }
    R(c, -11, -84, 22, 6, '#33415c'); R(c, -7, -96, 14, 12, '#ffe9a8');
    P(c, [[-10, -96], [0, -106], [10, -96]], '#33415c'); C(c, 0, -90, 4.4, '#ffd94e');
    P(c, [[7, -92], [34, -84], [34, -98]], 'rgba(255,233,168,0.4)');
    door(c, -4, -14, 8, 14, '#33415c'); windows(c, -3, -58, 1, 1, 0, 0, '#31485e');
  },
  minaret(c, pal, v) {
    R(c, -9, -18, 18, 18, pick(WALLS, v)); P(c, [[-6, -18], [-4.4, -82], [4.4, -82], [6, -18]], pick(WALLS, v * 2.4));
    R(c, -9, -58, 18, 5, pal.accentDark); R(c, -8, -82, 16, 4.6, pal.accentDark);
    for (let i = 0; i < 5; i++) L(c, -8 + i * 4, -58, -8 + i * 4, -53, 1.6, 'rgba(0,0,0,0.3)');
    c.fillStyle = pal.accent; c.beginPath(); c.arc(0, -86, 7.4, Math.PI, 0); c.fill();
    L(c, 0, -93, 0, -102, 2.2, '#c9a227'); C(c, 0, -104, 2.8, '#e9c44a');
    windows(c, -3, -48, 1, 2, 0, 14, '#ffd98a'); door(c, -4, -13, 8, 13, '#4a3220');
  },
  'bell-tower'(c, pal, v) {
    R(c, -15, -78, 30, 78, '#c9a888');
    for (let j = 0; j < 5; j++) L(c, -15, -14 - j * 14, 15, -14 - j * 14, 1.6, 'rgba(90,64,40,0.35)');
    R(c, -10, -76, 20, 22, '#4a3a2c');
    c.fillStyle = '#e9c44a'; c.beginPath(); c.arc(0, -62, 7, Math.PI, 0); c.fill(); R(c, -7, -62, 14, 6, '#d9a83b'); C(c, 0, -54, 2.4, '#8a6a1f');
    P(c, [[-18, -78], [0, -94], [18, -78]], '#8c3b2e'); L(c, 0, -94, 0, -100, 2, '#c9a227');
    windows(c, -3, -44, 1, 2, 0, 16, '#31485e'); door(c, -4.4, -15, 8.8, 15, '#4a3220');
  },
  obelisk(c, pal, v) {
    R(c, -12, -8, 24, 8, '#8a7a68'); R(c, -9, -14, 18, 6, '#9a8a76');
    P(c, [[-6.4, -14], [-4.6, -80], [4.6, -80], [6.4, -14]], '#d8cbb0');
    P(c, [[-4.6, -80], [0, -92], [4.6, -80]], '#e9c44a');
    for (let i = 0; i < 6; i++) C(c, 0, -24 - i * 9, 1.8, 'rgba(90,64,40,0.55)');
    L(c, -6, -14, -4.6, -80, 1.6, 'rgba(0,0,0,0.18)');
  },
  arch(c, pal, v) {
    R(c, -30, -58, 14, 58, '#c9b490'); R(c, 16, -58, 14, 58, '#c9b490');
    R(c, -32, -68, 64, 12, '#b8a078'); R(c, -32, -72, 64, 4.4, '#a89068');
    c.fillStyle = '#c9b490'; c.beginPath(); c.arc(0, -56, 16, Math.PI, 0); c.lineTo(16, -56); c.lineTo(-16, -56); c.fill();
    for (let j = 0; j < 4; j++) { L(c, -30, -12 - j * 13, -16, -12 - j * 13, 1.5, 'rgba(90,64,40,0.35)'); L(c, 16, -12 - j * 13, 30, -12 - j * 13, 1.5, 'rgba(90,64,40,0.35)'); }
    C(c, 0, -62, 4.4, '#e9c44a');
  },
  windmill(c, pal, v) {
    P(c, [[-15, 0], [-9, -62], [9, -62], [15, 0]], pick(WALLS, v * 1.6));
    P(c, [[-12, -62], [0, -74], [12, -62]], pick(ROOFS, v * 2.8));
    for (let i = 0; i < 4; i++) {
      const a = i * Math.PI / 2 + v * 0.8;
      const x2 = Math.cos(a) * 30, y2 = -66 + Math.sin(a) * 30;
      L(c, 0, -66, x2, y2, 3, '#8a6a42');
      P(c, [[x2 * 0.45, -66 + (y2 + 66) * 0.45], [x2, y2], [x2 - Math.sin(a) * 9, y2 + Math.cos(a) * 9]], 'rgba(253,246,232,0.92)');
    }
    C(c, 0, -66, 3.6, '#5c4033'); door(c, -4.4, -15, 8.8, 15, '#4a3220'); windows(c, -3, -44, 1, 1, 0, 0, '#ffd98a');
  },
  'water-tower'(c, pal, v) {
    for (const [x1, x2] of [[-16, -10], [16, 10], [-6, -4], [6, 4]]) L(c, x1, 0, x2, -56, 3.6, '#7a5c3e');
    L(c, -14, -18, 14, -34, 2.4, '#8a6a42'); L(c, 14, -18, -14, -34, 2.4, '#8a6a42');
    R(c, -19, -82, 38, 27, '#b4622f');
    for (let i = 0; i < 5; i++) L(c, -19, -76 + i * 5.4, 19, -76 + i * 5.4, 1.8, 'rgba(0,0,0,0.22)');
    P(c, [[-22, -82], [0, -94], [22, -82]], '#6e3b2e');
    L(c, 12, -55, 12, -20, 2.2, '#555c66');
  },
  monument(c, pal, v) {
    R(c, -18, -10, 36, 10, '#9a8a76'); R(c, -13, -18, 26, 8, '#b8a888');
    R(c, -6, -58, 12, 40, '#d8cbb0');
    for (let i = 0; i < 4; i++) L(c, -3.4 + i * 2.3, -56, -3.4 + i * 2.3, -20, 1.4, 'rgba(90,64,40,0.4)');
    R(c, -9, -63, 18, 5.4, '#b8a888');
    c.save(); c.translate(0, -63); c.scale(0.62, 0.62); c.translate(0, 52);
    c.fillStyle = '#8a7a68'; c.beginPath(); c.arc(0, -49, 6, 0, Math.PI * 2); c.fill();
    R(c, -6, -44, 12, 24, '#8a7a68'); L(c, 5, -42, 16, -56, 4.4, '#8a7a68'); L(c, -5, -42, -11, -28, 4.4, '#8a7a68');
    c.restore();
  },
  torii(c, pal, v) {
    const col = '#c23b2e';
    for (const x of [-19, 19]) { P(c, [[x - 4.4, 0], [x - 3.4, -54], [x + 3.4, -54], [x + 4.4, 0]], col); R(c, x - 5.4, -6, 10.8, 6, '#8c2e20'); }
    Q(c, -29, -62, 0, -56, 29, -62, 6.4, col);
    R(c, -24, -48, 48, 5.4, col); R(c, -3, -56, 6, 14, col);
    R(c, -29, -66, 58, 3, '#8c2e20');
  },
  stupa(c, pal, v) {
    R(c, -22, -10, 44, 10, '#c9b490'); R(c, -17, -18, 34, 8, '#d8cbb0');
    c.fillStyle = '#f0e8da'; c.beginPath(); c.arc(0, -18, 17, Math.PI, 0); c.fill();
    R(c, -6, -44, 12, 9, '#e9c44a');
    for (let i = 0; i < 4; i++) R(c, -7 + i * 1.2, -50 - i * 5, 14 - i * 2.4, 4.4, '#d9a83b');
    L(c, 0, -70, 0, -78, 2.4, '#c9a227'); C(c, 0, -80, 2.8, '#e9c44a');
    for (const x of [-20, 20]) { L(c, x, 0, x, -26, 2.2, '#8a6a42'); P(c, [[x, -26], [x + 9, -22], [x, -18]], pick(CLOTH, v + x * 0.01)); }
  },
  'clock-tower'(c, pal, v) {
    R(c, -16, -88, 32, 88, '#b4622f');
    for (let j = 0; j < 6; j++) L(c, -16, -14 - j * 13, 16, -14 - j * 13, 1.5, 'rgba(90,40,20,0.35)');
    R(c, -18, -92, 36, 5, '#8c4a2f');
    C(c, 0, -76, 11.4, '#fdf6e8'); C(c, 0, -76, 12.6, 'rgba(0,0,0,0)');
    c.strokeStyle = '#5c4033'; c.lineWidth = 2.4; c.beginPath(); c.arc(0, -76, 11.4, 0, Math.PI * 2); c.stroke();
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; C(c, Math.cos(a) * 8.8, -76 + Math.sin(a) * 8.8, 1, '#5c4033'); }
    L(c, 0, -76, 4.4, -82, 2.2, '#22262c'); L(c, 0, -76, -6.4, -73.4, 1.8, '#c23b2e');
    P(c, [[-13, -92], [0, -110], [13, -92]], '#33415c'); L(c, 0, -110, 0, -116, 2, '#c9a227');
    windows(c, -3, -52, 1, 2, 0, 15, '#ffd98a'); door(c, -4.4, -15, 8.8, 15, '#4a3220');
  },
  observatory(c, pal, v) {
    R(c, -26, -34, 52, 34, pick(WALLS, v * 3.9));
    c.fillStyle = '#b8c8d4'; c.beginPath(); c.arc(0, -34, 24, Math.PI, 0); c.fill();
    P(c, [[2, -57], [12, -55], [26, -34], [14, -34]], '#5c6e7c');
    L(c, 8, -46, 30, -66, 7, '#33415c'); L(c, 27, -63, 34, -70, 9, '#22262c');
    windows(c, -20, -27, 3, 1, 14, 0, '#ffd98a'); door(c, -4.4, -15, 8.8, 15, '#33415c');
  },
};

/** Draw one prop. variant: {flip:boolean, tone:0..1}. */
export function drawProp(ctx, kindId, x, y, s, palette, variant = { flip: false, tone: 0.5 }) {
  const painter = PAINTERS[kindId];
  if (!painter) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(variant.flip ? -s : s, s);
  painter(ctx, palette, variant.tone ?? 0.5);
  ctx.restore();
}

export function propHeight(kindId) { return PROP_BY_ID.get(kindId)?.h ?? 40; }
export function propWidth(kindId) { return PROP_BY_ID.get(kindId)?.w ?? 40; }
