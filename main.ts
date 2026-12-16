// WRONG SUN — the right picture was painted under a different sun: every shadow points to the wrong hour, ring the objects that betray it · 960 scenes, 48 districts, 8,640 betrayals, 24 shadow kinds, 8 modes, 96 stamps
//
// A spot-the-difference game with a physical twist. Two near-identical
// pictures sit side by side, each painted under its own sun: the left in the
// morning, the right hours later, so every honest shadow rakes the opposite
// way. But 9 objects in every scene betray their sun — a shadow keeping the
// other picture's hour, missing, doubled, crimson, borrowed from another
// object, detached from its feet, pointing into the sun, and 17 more named
// lies (24 shadow kinds in all). Click a betrayer in either picture; a brass
// ring and the kind's name mark the find while the counter of how many
// remain ticks down. Wrong clicks cost hearts and time.
//
// Scale, all of it real and solver-checked: 48 named districts (Sunda Kelapa
// to Queenstown, each with its own palette, biome prop mix and pair of suns)
// x 20 seeded scenes = 960 scenes; 9 betrayals per scene = 8,640 betrayals;
// 96 procedural prop kinds (~98-117 objects per picture, no image assets);
// 8 modes (Campaign, Sundial Sprint, Eclipse, Noon Glare, Long Shadows,
// Mirror Hour, Zen, Daily Sun); 96 collectible stamps; score + combo,
// timer, 3 hearts, sundial-needle hints, freeze-the-sun shade, magnifier
// loupe, pause, full keyboard play, procedural WebAudio, localStorage save.
//
// This program hands the entry in: it copies game/ and screenshots/ beside
// this file to /output (or $MAKEFUN_OUTPUT_DIR) and writes dossier.json with
// the vendored make.fun library, verifying first that every screenshot named
// in shots.json exists. Node 22, standard library only.
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const TITLE = 'WRONG SUN — the right picture was painted under a different sun: every shadow points to the wrong hour, ring the objects that betray it · 960 scenes, 48 districts, 8,640 betrayals, 24 shadow kinds, 8 modes, 96 stamps';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The four screenshots are declared in shots.json; refuse to hand in an entry
// whose declared renders are missing, rather than letting the gate find out.
interface Shot { file: string; url: string }
const shots = JSON.parse(readFileSync(join(here, 'shots.json'), 'utf8')) as Shot[];
for (const shot of shots) {
  const path = join(here, 'screenshots', shot.file);
  if (!existsSync(path)) {
    console.error(`missing screenshot ${shot.file} (state ${shot.url}) — render it before handing in`);
    process.exit(1);
  }
}

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

// The scorer's caps: dossier text budget, at most 4 screenshots of 256 KiB,
// game/ file and byte ceilings. Same numbers the kit's starter declares.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, 'dossier.json'), dossier);
  console.log(TITLE);
  console.log(`dossier.json written to ${join(out, 'dossier.json')} (${dossier.length.toLocaleString('en-US')} bytes, ${shots.length} screenshots)`);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(`dossier refused: ${err.message}`);
  process.exitCode = 1;
}
