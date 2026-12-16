// worlds.js — the atlas of WRONG SUN: 48 districts, 24 shadow kinds, 8 modes,
// 96 stamps. Pure data + palette derivation; no DOM, so node can import this
// file for the solver-check that proves the advertised scale is real:
//   48 districts x 20 scenes = 960 scenes
//   960 scenes x 9 betrayals = 8,640 betrayals
//   24 named shadow kinds, 8 modes, 96 stamps, 96 prop kinds (props.js).

export const DISTRICTS_PER_GAME = 48;
export const SCENES_PER_DISTRICT = 20;
export const BETRAYALS_PER_SCENE = 9;
export const TOTAL_SCENES = DISTRICTS_PER_GAME * SCENES_PER_DISTRICT; // 960
export const TOTAL_BETRAYALS = TOTAL_SCENES * BETRAYALS_PER_SCENE; // 8,640

// District rows: [name, region, biome, skyHue, groundHue, accentHue, leftHour, rightHour]
// biome drives the prop set + ground treatment in scene.js / render.js:
//   harbor | market | village | city | desert | snow | jungle | steppe
// leftHour/rightHour are the two suns: the left picture was painted in the
// morning, the right picture under a different, later sun. Every honest
// shadow in each panel obeys that panel's sun; the 9 betrayals do not.
const DISTRICT_ROWS = [
  ['Sunda Kelapa', 'Jakarta, Indonesia', 'harbor', 205, 38, 12, 7, 17],
  ['Pasar Beringharjo', 'Yogyakarta, Indonesia', 'market', 32, 30, 350, 8, 16],
  ['Kampung Naga', 'Tasikmalaya, Indonesia', 'village', 140, 95, 25, 7, 16],
  ['Pelabuhan Ratu', 'Sukabumi, Indonesia', 'harbor', 195, 42, 200, 8, 17],
  ['Kota Tua Semarang', 'Semarang, Indonesia', 'city', 28, 35, 210, 7, 15],
  ['Desa Penglipuran', 'Bali, Indonesia', 'village', 150, 100, 40, 8, 17],
  ['Pasar Terapung Lok Baintan', 'Kalimantan, Indonesia', 'harbor', 170, 80, 15, 6, 16],
  ['Malioboro', 'Yogyakarta, Indonesia', 'city', 265, 32, 45, 9, 17],
  ['Pelabuhan Makassar', 'Sulawesi, Indonesia', 'harbor', 200, 40, 355, 7, 16],
  ['Kampung Warna-Warni', 'Malang, Indonesia', 'village', 320, 90, 190, 8, 15],
  ['Pasar Klewer', 'Solo, Indonesia', 'market', 24, 28, 160, 7, 17],
  ['Danau Toba', 'Sumatra, Indonesia', 'jungle', 185, 110, 30, 8, 16],
  ['Banda Neira', 'Maluku, Indonesia', 'harbor', 175, 45, 20, 7, 17],
  ['Tana Toraja', 'Sulawesi, Indonesia', 'village', 130, 85, 10, 8, 16],
  ['Kota Lama Surabaya', 'Surabaya, Indonesia', 'city', 210, 34, 35, 9, 16],
  ['Pasar Baru Bandung', 'Bandung, Indonesia', 'market', 45, 36, 280, 8, 15],
  ['Raja Ampat', 'Papua, Indonesia', 'jungle', 190, 120, 45, 7, 17],
  ['Pelabuhan Belawan', 'Medan, Indonesia', 'harbor', 215, 38, 5, 8, 16],
  ['Desa Sade', 'Lombok, Indonesia', 'village', 38, 55, 15, 7, 17],
  ['Bukittinggi', 'Sumatra, Indonesia', 'city', 160, 70, 40, 8, 16],
  ['Venice Canals', 'Veneto, Italy', 'harbor', 200, 30, 350, 8, 17],
  ['Marrakech Medina', 'Morocco', 'market', 22, 30, 190, 7, 16],
  ['Kyoto Gion', 'Kansai, Japan', 'city', 330, 60, 350, 8, 16],
  ['Santorini Cliffs', 'Aegean, Greece', 'harbor', 205, 40, 220, 9, 17],
  ['Cairo Bazaar', 'Egypt', 'market', 36, 38, 200, 7, 15],
  ['Reykjavik Old Town', 'Iceland', 'snow', 210, 200, 15, 10, 14],
  ['Havana Malecon', 'Cuba', 'city', 190, 42, 340, 8, 17],
  ['Jaipur Pink City', 'Rajasthan, India', 'city', 18, 32, 320, 7, 16],
  ['Cappadocia', 'Anatolia, Turkiye', 'desert', 30, 34, 200, 8, 17],
  ['Provence Lavender', 'France', 'village', 270, 95, 45, 8, 16],
  ['Bergen Wharf', 'Norway', 'harbor', 205, 60, 10, 9, 15],
  ['Cusco Plaza', 'Peru', 'city', 28, 36, 170, 8, 16],
  ['Hoi An Lanterns', 'Vietnam', 'market', 42, 44, 355, 7, 17],
  ['Petra Siq', 'Jordan', 'desert', 20, 28, 210, 8, 16],
  ['Zermatt Village', 'Switzerland', 'snow', 215, 205, 0, 9, 15],
  ['Oaxaca Market', 'Mexico', 'market', 32, 40, 300, 8, 17],
  ['Table Mountain Foot', 'Cape Town, South Africa', 'steppe', 195, 70, 25, 7, 16],
  ['Ulaanbaatar Steppe', 'Mongolia', 'steppe', 200, 75, 15, 8, 17],
  ['Sahara Caravanserai', 'Algeria', 'desert', 34, 40, 220, 7, 16],
  ['Amazon Riverbank', 'Brazil', 'jungle', 150, 115, 40, 8, 16],
  ['Banff Pine Town', 'Alberta, Canada', 'snow', 205, 150, 20, 9, 15],
  ['Lisbon Alfama', 'Portugal', 'city', 38, 36, 200, 8, 17],
  ['Bangkok Canal Market', 'Thailand', 'market', 165, 65, 30, 7, 16],
  ['Faroe Grass Roofs', 'North Atlantic', 'village', 195, 105, 45, 10, 14],
  ['Atacama Salt Town', 'Chile', 'desert', 205, 42, 15, 8, 17],
  ['Borneo Longhouse', 'Sabah, Malaysia', 'jungle', 145, 100, 35, 7, 16],
  ['Tallinn Old Town', 'Estonia', 'city', 215, 55, 25, 9, 15],
  ['Queenstown Lakeside', 'New Zealand', 'village', 200, 110, 40, 8, 16],
];

function paletteFor(row, index) {
  const [, , biome, skyHue, groundHue, accentHue] = row;
  const snow = biome === 'snow';
  const desert = biome === 'desert';
  return {
    skyTop: `hsl(${skyHue} 72% ${snow ? 72 : 58}%)`,
    skyMid: `hsl(${skyHue - 18} 82% ${snow ? 82 : 72}%)`,
    skyLow: `hsl(${38 + (index % 5) * 4} 92% 80%)`,
    farHill: `hsl(${groundHue + 40} 34% ${snow ? 78 : 52}%)`,
    farTown: `hsl(${skyHue} 30% ${snow ? 66 : 46}%)`,
    ground: snow ? `hsl(210 40% 92%)` : desert ? `hsl(${groundHue} 62% 72%)` : `hsl(${groundHue} 42% 58%)`,
    groundDark: snow ? `hsl(212 38% 80%)` : `hsl(${groundHue} 44% ${desert ? 60 : 44}%)`,
    path: snow ? `hsl(215 30% 84%)` : `hsl(${groundHue + 8} 38% ${desert ? 80 : 66}%)`,
    water: `hsl(${skyHue + 8} 68% 52%)`,
    waterLight: `hsl(${skyHue + 8} 80% 70%)`,
    accent: `hsl(${accentHue} 78% 52%)`,
    accentDark: `hsl(${accentHue} 70% 38%)`,
    roof: `hsl(${accentHue} 58% 42%)`,
    wall: `hsl(${(skyHue + 160) % 360} 44% 82%)`,
    wall2: `hsl(${(accentHue + 40) % 360} 52% 76%)`,
    leaf: `hsl(${105 + (index % 6) * 9} 46% ${snow ? 34 : 38}%)`,
    leafDark: `hsl(${112 + (index % 6) * 9} 48% 28%)`,
    trunk: `hsl(24 42% 30%)`,
    shadow: 'rgba(28,24,66,0.46)',
    ink: '#26221c',
  };
}

export const DISTRICTS = DISTRICT_ROWS.map((row, i) => ({
  index: i,
  name: row[0],
  region: row[1],
  biome: row[2],
  leftHour: row[6],
  rightHour: row[7],
  palette: paletteFor(row, i),
  scenes: SCENES_PER_DISTRICT,
}));

// ---------------------------------------------------------------------------
// The 24 shadow kinds. Each kind is a named, learnable betrayal: a rule the
// shadow breaks. `rule` is shown on the ring label when the player finds it,
// so a run teaches the full taxonomy. Transform fields are consumed by
// scene.js when it bakes the right-panel shadow for a betraying prop:
//   dirMode: 'panel' honest direction | 'other' other panel's hour |
//            'toward' toward the sun | 'noon' straight down, tiny |
//            'rot90' rotated a quarter turn | 'mirror' mirrored angle |
//            'fixed' absolute angle in degrees
//   lenMul: length multiplier, alpha: opacity override, color: fill override,
//   copies: extra shadow copies at angle offsets, gap: detached offset px,
//   borrow: draw another prop's silhouette, shape: 'ellipse'|'square'|'ring'|
//   'stripes'|'fork'|'curve'|'halo', lift: shadow floats above the ground.
// ---------------------------------------------------------------------------
export const SHADOW_KINDS = [
  { id: 'wrong-hour', name: 'Wrong Hour', rule: 'shadow keeps the other picture’s hour', dirMode: 'other', lenMul: 1 },
  { id: 'missing', name: 'Missing Shadow', rule: 'no shadow at all under this sun', dirMode: 'panel', lenMul: 0 },
  { id: 'double', name: 'Double Shadow', rule: 'two suns would be needed for this', dirMode: 'panel', lenMul: 1, copies: [-26, 0] },
  { id: 'giant', name: 'Giant Shadow', rule: 'three times too long for this hour', dirMode: 'panel', lenMul: 3.1 },
  { id: 'stub', name: 'Stub Shadow', rule: 'far too short for a low sun', dirMode: 'panel', lenMul: 0.18 },
  { id: 'crimson', name: 'Crimson Shadow', rule: 'shadows are not red', dirMode: 'panel', lenMul: 1, color: 'rgba(196,30,42,0.55)' },
  { id: 'indigo', name: 'Indigo Shadow', rule: 'shadows are not deep blue', dirMode: 'panel', lenMul: 1.15, color: 'rgba(38,52,196,0.58)' },
  { id: 'golden', name: 'Golden Shadow', rule: 'this shadow is made of sunlight', dirMode: 'panel', lenMul: 1, color: 'rgba(255,176,0,0.62)' },
  { id: 'borrowed', name: 'Borrowed Shadow', rule: 'that silhouette belongs to another object', dirMode: 'panel', lenMul: 1.2, borrow: true },
  { id: 'detached', name: 'Detached Shadow', rule: 'the shadow has walked away from its feet', dirMode: 'panel', lenMul: 1, gap: 26 },
  { id: 'backwards', name: 'Backwards Shadow', rule: 'it points into the sun', dirMode: 'toward', lenMul: 1.1 },
  { id: 'noon', name: 'Noon Shadow', rule: 'a midday puddle under a low sun', dirMode: 'noon', lenMul: 0.22 },
  { id: 'midnight', name: 'Midnight Shadow', rule: 'pitch black and far too long', dirMode: 'panel', lenMul: 2.2, color: 'rgba(5,5,18,0.82)' },
  { id: 'split', name: 'Split Shadow', rule: 'one object, a forked shadow', dirMode: 'panel', lenMul: 1.25, shape: 'fork' },
  { id: 'curved', name: 'Curved Shadow', rule: 'light does not bend like that', dirMode: 'panel', lenMul: 1.3, shape: 'curve' },
  { id: 'floating', name: 'Floating Shadow', rule: 'it hovers above the ground', dirMode: 'panel', lenMul: 1, lift: 20 },
  { id: 'mirrored', name: 'Mirrored Shadow', rule: 'flipped across the vertical', dirMode: 'mirror', lenMul: 1 },
  { id: 'quarter-turn', name: 'Quarter-Turn Shadow', rule: 'rotated ninety degrees from honest', dirMode: 'rot90', lenMul: 1 },
  { id: 'ghost', name: 'Ghost Shadow', rule: 'barely there, as if fading', dirMode: 'panel', lenMul: 1.1, alpha: 0.1 },
  { id: 'solid', name: 'Solid Shadow', rule: 'opaque as a hole in the world', dirMode: 'panel', lenMul: 1, color: 'rgba(12,10,24,0.95)' },
  { id: 'striped', name: 'Striped Shadow', rule: 'banded like a blind', dirMode: 'panel', lenMul: 1.2, shape: 'stripes' },
  { id: 'ringed', name: 'Ringed Shadow', rule: 'a halo where a shadow should lie', dirMode: 'panel', lenMul: 0.9, shape: 'ring' },
  { id: 'square', name: 'Square Shadow', rule: 'corners no object here owns', dirMode: 'panel', lenMul: 1, shape: 'square' },
  { id: 'tomorrow', name: 'Shadow of Tomorrow', rule: 'sunrise colours at a sunset hour', dirMode: 'other', lenMul: 1.6, color: 'rgba(255,110,64,0.55)' },
];

// ---------------------------------------------------------------------------
// The 8 modes. Keys 1-8 select them. Each mode is a real rule change, not a
// label: timer, hearts, darkness, glare, shadow length, mirroring, seed.
// ---------------------------------------------------------------------------
export const MODES = [
  { id: 'campaign', name: 'Campaign', key: '1', blurb: '960 scenes, 48 districts, 3 hearts', timer: 0, hearts: 3, shadowMul: 1, dark: 0, glare: 0, mirror: false, chain: false },
  { id: 'sprint', name: 'Sundial Sprint', key: '2', blurb: '90s chain; each find buys 4s', timer: 90, hearts: 3, shadowMul: 1, dark: 0, glare: 0, mirror: false, chain: true, findBonus: 4 },
  { id: 'eclipse', name: 'Eclipse', key: '3', blurb: 'Dark panels; lies still glow', timer: 240, hearts: 3, shadowMul: 1.2, dark: 0.52, glare: 0, mirror: false, chain: false },
  { id: 'noon-glare', name: 'Noon Glare', key: '4', blurb: 'White glare; short shadows', timer: 240, hearts: 3, shadowMul: 0.55, dark: 0, glare: 0.34, mirror: false, chain: false },
  { id: 'long-shadows', name: 'Long Shadows', key: '5', blurb: 'Shadows stretch 1.8x. Hard.', timer: 300, hearts: 2, shadowMul: 1.8, dark: 0.12, glare: 0, mirror: false, chain: false },
  { id: 'mirror-hour', name: 'Mirror Hour', key: '6', blurb: 'Right picture mirrored', timer: 300, hearts: 3, shadowMul: 1, dark: 0, glare: 0, mirror: true, chain: false },
  { id: 'zen', name: 'Zen', key: '7', blurb: 'No timer, no hearts', timer: 0, hearts: 99, shadowMul: 1, dark: 0, glare: 0, mirror: false, chain: false },
  { id: 'daily', name: 'Daily Sun', key: '8', blurb: 'One seeded scene a day', timer: 300, hearts: 3, shadowMul: 1.1, dark: 0, glare: 0, mirror: false, chain: false, daily: true },
];

// ---------------------------------------------------------------------------
// The 96 stamps: 48 district stamps + 24 kind stamps + 8 mode stamps +
// 16 mastery stamps = 96. Names are unique; the check script asserts it.
// ---------------------------------------------------------------------------
const MASTERY_STAMPS = [
  ['First Betrayal', 'Ring your first lying shadow'],
  ['Sharp Eye', 'Finish a scene with no wrong clicks'],
  ['Sundial Reader', 'Finish a scene in under 60 seconds'],
  ['Combo x5', 'Chain five finds without a mistake'],
  ['Combo x9', 'Clear a whole scene in one unbroken chain'],
  ['No Hints', 'Clear a scene without the sundial needle'],
  ['Heartkeeper', 'Clear ten scenes losing no hearts'],
  ['Century', 'Ring 100 betrayals in total'],
  ['Five Hundred', 'Ring 500 betrayals in total'],
  ['Thousand', 'Ring 1,000 betrayals in total'],
  ['Half the Atlas', 'Clear at least one scene in 24 districts'],
  ['Full Atlas', 'Clear at least one scene in all 48 districts'],
  ['Sprint Survivor', 'Score 5,000 in Sundial Sprint'],
  ['Eclipse Watcher', 'Clear an Eclipse scene'],
  ['Mirror Walker', 'Clear a Mirror Hour scene'],
  ['Daily Devotee', 'Clear seven Daily Suns'],
];

export const STAMPS = [
  ...DISTRICTS.map((d) => ({ id: `district-${d.index}`, name: `Sun over ${d.name}`, how: `Clear a scene in ${d.name} (${d.region})`, group: 'district' })),
  ...SHADOW_KINDS.map((k) => ({ id: `kind-${k.id}`, name: `Caught: ${k.name}`, how: `Ring a ${k.name.toLowerCase()} — ${k.rule}`, group: 'kind' })),
  ...MODES.map((m) => ({ id: `mode-${m.id}`, name: `${m.name} Initiate`, how: `Clear a scene in ${m.name} mode`, group: 'mode' })),
  ...MASTERY_STAMPS.map(([name, how], i) => ({ id: `mastery-${i}`, name, how, group: 'mastery' })),
];

// Biome prop pools are resolved in props.js by category; this table says how
// much of each category a biome wants, so a harbor fills with boats and
// cranes while a snow village fills with pines and sledges.
export const BIOME_MIX = {
  harbor: { building: 3, nature: 2, harbor: 6, market: 2, street: 3, creature: 2, landmark: 1 },
  market: { building: 3, nature: 2, harbor: 0, market: 7, street: 3, creature: 3, landmark: 1 },
  village: { building: 5, nature: 5, harbor: 0, market: 2, street: 2, creature: 3, landmark: 1 },
  city: { building: 7, nature: 2, harbor: 0, market: 2, street: 5, creature: 2, landmark: 2 },
  desert: { building: 3, nature: 3, harbor: 0, market: 3, street: 2, creature: 3, landmark: 2 },
  snow: { building: 5, nature: 5, harbor: 1, market: 1, street: 3, creature: 2, landmark: 1 },
  jungle: { building: 2, nature: 8, harbor: 2, market: 1, street: 1, creature: 4, landmark: 1 },
  steppe: { building: 2, nature: 4, harbor: 0, market: 2, street: 2, creature: 5, landmark: 1 },
};

export const TITLE = 'WRONG SUN — the right picture was painted under a different sun: every shadow points to the wrong hour, ring the objects that betray it · 960 scenes, 48 districts, 8,640 betrayals, 24 shadow kinds, 8 modes, 96 stamps';
export const SHORT_TITLE = 'WRONG SUN';
