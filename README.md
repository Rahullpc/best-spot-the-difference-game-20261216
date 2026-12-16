# WRONG SUN — the right picture was painted under a different sun: every shadow points to the wrong hour, ring the objects that betray it · 960 scenes, 48 districts, 8,640 betrayals, 24 shadow kinds, 8 modes, 96 stamps

[![make.fun competition](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Rahullpc/best-spot-the-difference-game-20261216/rank.svg)](https://make.fun)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Rahullpc/best-spot-the-difference-game-20261216/reward.svg)](https://make.fun)

A spot-the-difference game with a physical twist, built for [make.fun](https://make.fun).
Two near-identical pictures sit side by side — but each was painted under its
own sun. The left picture is morning; the right picture is hours later, so
every honest shadow rakes the opposite way. Hidden in that consistency are
**9 betrayals per scene**: objects whose shadows lie about the sun.

## How to play

- Compare the two pictures. Honest shadows all agree with their panel's sun
  (check the hour badge and the sun disc in each sky).
- Click a betraying object in **either** picture. A brass ring and the
  shadow kind's name mark the find on both panels; the big counter of how
  many betrayals remain ticks down.
- Wrong clicks cost a heart, 5 seconds (timed modes) and your combo.
- `H` sundial-needle hint (3 per scene) · `F` freeze the sun for 8s ·
  `L` magnifier loupe · `P` pause · `M` mute · `Tab` atlas ·
  arrow keys move the ring, `Enter` marks · keys `1`–`8` switch modes.

## Measured scale (solver-checked, not marketing)

| Thing | Count |
|---|---|
| Districts | 48 named places, each with its own palette, biome prop mix and pair of suns |
| Scenes | 48 × 20 seeded scenes = **960** |
| Betrayals | 960 × 9 = **8,640** (exactly 9 per scene, 9 distinct kinds, one per 3×3 zone) |
| Shadow kinds | **24** named lies (below) |
| Modes | **8** real rule changes (below) |
| Stamps | **96** collectible achievements (48 district + 24 kind + 8 mode + 16 mastery) |
| Prop kinds | **96** procedural canvas painters; 98–117 objects per picture |
| Assets | 0 image/audio files — every pixel and sound is procedural, no network requests |

## The 24 shadow kinds

Wrong Hour · Missing Shadow · Double Shadow · Giant Shadow · Stub Shadow ·
Crimson Shadow · Indigo Shadow · Golden Shadow · Borrowed Shadow ·
Detached Shadow · Backwards Shadow · Noon Shadow · Midnight Shadow ·
Split Shadow · Curved Shadow · Floating Shadow · Mirrored Shadow ·
Quarter-Turn Shadow · Ghost Shadow · Solid Shadow · Striped Shadow ·
Ringed Shadow · Square Shadow · Shadow of Tomorrow.

Each kind breaks a different rule — direction, length, colour, count,
attachment, shape or ownership — and the ring label names the rule you
caught, so a run teaches the full taxonomy.

## The 8 modes

1. **Campaign** — 960 scenes across 48 districts, 3 hearts, no clock pressure.
2. **Sundial Sprint** — 90 seconds, scene after scene; every find buys 4s.
3. **Eclipse** — panels go dark; shadows glow against the gloom.
4. **Noon Glare** — white-hot wash; honest shadows shrink, betrayals still lie.
5. **Long Shadows** — sun on the horizon, shadows stretch 1.8×, 2 hearts. Hard.
6. **Mirror Hour** — the right picture is mirrored; compare shapes, not positions.
7. **Zen** — no timer, no hearts. Just you and the wrong sun.
8. **Daily Sun** — one seeded scene per day, same for every player.

## Districts

From Sunda Kelapa, Pasar Beringharjo, Kampung Naga and Raja Ampat to Venice
Canals, Marrakech Medina, Kyoto Gion, Reykjavik Old Town and Queenstown
Lakeside — harbors, markets, villages, cities, deserts, snow towns, jungles
and steppes, each filling with its own prop mix (boats and cranes at harbors,
stalls and spice sacks at markets, pines and sledges in the snow).

## Systems

Score + combo chains, timer bar, 3 hearts, sundial-needle hints,
freeze-the-sun shade, magnifier loupe, pause, full keyboard play,
procedural WebAudio (find plucks climb the pentatonic scale with your
combo), localStorage progress/stamps, atlas district select, cover and
end screens. Canvas 1280×720, two 590×470 panels.

## Run it

```sh
node serve.ts          # then open http://127.0.0.1:8080/game/
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # build the dossier
```

## License

MIT — see [LICENSE](LICENSE).
