# Purrcel Post 3D: a cat parcel adventure

A casual 3D puzzle adventure about a ridiculous cat parcel service. Drop a few machines anywhere on
the floor, press the **paw** and watch squishy mochi cats go through your contraption. Every cat
must reach the right delivery spot with the right **colour**, **size**, **floof**, **form** and
**gear** (antennas, wings, cloaks, armour, crowns).

Seven themed worlds, 195 levels in all:

| World | Levels | New in this world | Delivery spot |
|---|---|---|---|
| 1 The Cat Workshop | 1-15 (15) | Slide, Copycat, Paw Launcher | boxes |
| 2 The Great Meow-tdoors | 16-30 (15) | Paint Booth, Fluffifier | picnic baskets |
| 3 Past Your Bedtime | 31-50 (20) | Chonk Machine, Dream Portal | beds |
| 4 Space | 51-75 (25) | Antenna Machine, Anti-Gravity Beam, space colours | UFOs |
| 5 Gothic | 76-105 (30) | Supernatural Converter, Bat Wings, Cloak | coffins |
| 6 Robot Factory | 106-145 (40) | Robot Converter, Magnetic Launcher, Smol Machine | charging stations |
| 7 Medieval Kingdom | 146-195 (50) | Armour Forge, Crown Machine | royal cushions |

S / M / L only show on levels with a Chonk or Smol Machine; on all the others every cat is medium.

Finishing every level of a world opens the next one. Vite + TypeScript + three.js: the board is drawn
in 3D with a fixed camera, but the rules are a deterministic 2D grid simulation, so the same machines
in the same places always give the same result. The original 2D prototype is tag `v1-prototype`.

## Play online

https://alykia.github.io/purrcel-post-3d/ (works on phones; progress is saved in your browser).

To publish a new version there: `npm.cmd run deploy` (builds and pushes to the `gh-pages` branch).

## Music

Drop looping tracks into `public/music/` and they play automatically, crossfading between
screens: `menu.mp3`, `map.mp3`, `workshop.mp3`, `garden.mp3`, `bedtime.mp3`, `space.mp3`,
`gothic.mp3`, `robots.mp3`, `medieval.mp3`. Missing files are simply silent. Volume is in Settings.

All in so far, made with Suno: one song per world, which carries on through its level list and its
levels, and `menu.mp3` for the title screen and, for now, the world map too. To give the map its
own, add `map.mp3` and remove `map` from `SHARED` in `web/music.ts`.

## Run it

- **PC:** double-click `Play.cmd` (it installs dependencies the first time and opens
  http://localhost:5175).
- **Phone:** double-click `Phone.cmd`, then open the address it prints on a phone on the same Wi-Fi.
- Or run `npm.cmd install`, then `npm.cmd run dev`.
- `?all` in the URL unlocks every level. `?dev` shows the developer panel (below).
- `npm.cmd run build`, then `node tools/single-file.mjs dist/purrcel-post.html` makes a single
  self-contained HTML file of the game.

## How to play

1. The card at the top shows the cats that come **IN** and what each box (**A**, **B**, ...) wants.
   Cats start at a door on the edge of the board or on a coloured cushion inside it (the arrow
   shows which way they set off). With several start spots, each cat on the card sits on its
   spot's colour. Not sure which cat a box wants? Tap the box, or its bubble, to see it up close.
2. Drag machines from the tray anywhere on the floor (not on crates, puddles, boxes or the doorway).
   The machine floats above your finger; a red ghost means "can't go there", and why.
3. Tap a placed machine to rotate, flip, recolour or remove it, or drag it somewhere else.
   Dotted trails show where the cats will go. Undo and Reset are under the board.
4. Press the **paw**. If something goes wrong, press it again: your machines stay where they are.
5. Stuck? The bulb gives hints, and its number says how many this level has left. Try first: each
   hint needs a new run that failed (at least one machine down, and the cats doing something they
   had not done before). Hints go from what went wrong, to which machine could help, to where one
   goes. Asking again without a new try only repeats the last hint. They never finish a level.
   On the first level (the Slide) and World 1 level 3 (the Copycat) the helper cat shows what to do, one
   step at a time (again: Settings, How to play).

Keyboard: Space = play / stop, R = rotate, F = flip, C = colour, Delete = remove, Ctrl+Z = undo.

## Rules (all deterministic)

- A cat walks one tile per tick and reacts to the tile it arrives on. Cats never block each other.
- **Crate** ahead: bonk (stuck). **Puddle**: splash (wet = failed). Walking off the board: lost.
- Machines with **arrows** send the cat where the arrows point; machines without keep its direction.

| Machine | Does |
| --- | --- |
| **Slide** | The cat belly-slides out along the arrow. |
| **Paw Launcher** | BOPs the cat 3 tiles along the arrow, over crates and puddles. |
| **Paint Booth** | Sets the fur colour (white / orange / black). |
| **Chonk Machine** | One size up (small → medium → large). |
| **Smol Machine** | One size down (large → medium → small). |
| **Copycat** | The cat and an identical copy leave along its two arrows. |
| **Fan** | Blows the cat up to 4 tiles along the arrow, over puddles; stops before a crate. |
| **Teleporter** | Same-coloured portals are a pair: the cat pops out of the twin, same direction. |
| **Fluffifier** | Makes the cat fluffy. |
| **Box** | The cat hops in. It counts only if the box still wants a cat exactly like it. |

A level is solved when every box got exactly what it asked for and no cat went into the wrong box.

## Levels and generation

- `scripts/DATA_Lessons.ts`: how the adventure teaches, level by level. Every machine comes alone,
  then two of it, then mixed with known ones for two levels, before the next machine appears. (The
  Copycat meets one Slide first, then comes twice: that order is easier.) A level
  that doesn't use the newest machine belongs before that machine arrives (except free play). Each
  entry lists exactly the machines in that level, with its name and opening line (the other levels'
  opening lines are worked out from the level by `scripts/GEN_Openings.ts`). `scripts/GEN_Teaching.ts`
  checks the finished levels against those rules.
- `scripts/DATA_WorldLevels.ts`: the adventure. World sizes (`WORLD_SIZE`) and the hand-made lessons.
  `scripts/DATA_WorldGen.ts`: the other lessons and levels, made by `tools/build-worlds.ts` and
  frozen, so they never change. They only use machines that have been taught.
- Every world starts gentler than the last one ended and climbs to a finale; every fifth level is a
  breather or a many-cats spectacle, every tenth a mini-boss.
- `scripts/DATA_Campaign.ts`, `scripts/DATA_CampaignGen.ts`: the 2D prototype's 50 levels, kept as a
  regression set for `npm.cmd test`. The adventure reuses a few of its first levels.
- `scripts/DATA_Levels.ts`: the level format (layout text, start spots and their cats, box orders,
  tray, fixed machines, hint, difficulty, hidden reference solution). A start spot is an edge door
  (`door(side, at, cats)`) or a cushion inside the board (`pad(x, y, dir, cats)`); all cats set
  off at tick 0 unless a spot says `start`.
- `scripts/GEN_Generator.ts`: the solution-first generator. It builds a working contraption from the
  door, puts boxes where the cats end up, derives the orders from what arrives, adds obstacles,
  then hands the player the machines. Medium and challenging levels sometimes start on a
  cushion or add a second start spot with its own cat (never on easy, except a few "lots of cats"
  levels). Templates: directional, obstacle, transform, duplicate,
  branching, specialize, airborne, teleport, mixed, chaos, and combo (a transform, a copy and a
  launch/fan/teleport in one contraption; only used when asked for). Tiers: easy, medium,
  challenging. A level can also be asked for a piece range and a difficulty score band; medium
  and challenging candidates are rejected if a bounded search finds a solution 2+ pieces shorter
  than the reference (a "shortcut"), or if their score falls outside the band.
- `scripts/GEN_Difficulty.ts`: the difficulty score. One place (`DIFFICULTY`) holds the weights
  (pieces, makeovers, copies, portals, aimed pieces, start spots, boxes, shared machines, spares,
  crates and puddles near the route), the shortcut rule, the search budgets and the campaign
  curve (score band and piece range per block of levels). The search behind it
  (`scripts/GEN_Search.ts`) is bounded: it can find shortcuts, but a level it finds none for is
  not proven to have none, and no level's minimum is claimed as proven.
- `scripts/GEN_Validate.ts`: every level (campaign or generated) is run through the real simulation:
  legal placements, the reference solution wins with no strays, an empty board fails, every
  reference machine is needed, the tray is enough.

## Tools

- `npm.cmd test`: all three level checks: the original 2D campaign (a regression set), then the two below.
- `npx tsx tools/worlds.ts`: validates the 195 adventure levels with the real simulation, and the
  teaching order.
- `npx tsx tools/route-check.ts`: every launcher, magnet and beam, on every tile, in every direction: the
  dotted preview must end exactly where the cat lands.
- `npx tsx tools/build-worlds.ts`: regenerates `DATA_WorldGen.ts` (about 3 minutes, fixed seeds; names come
  from `tools/world-names.ts`). Only on purpose: after a plan or generator change it replaces those levels.
- `npx tsx tools/levels.ts --solve [--level N]`: brute-forces levels and counts their solutions.
- `npx tsx tools/gen.ts --n 300 [--tier medium] [--template teleport] [--seed 1] [--show]`: generator
  bench (success rate, rejects, timing, determinism, variety).
- `npx tsx tools/difficulty.ts`: scores the 50 prototype levels against the curve and writes
  `docs/difficulty-report.md` (score, band, pieces, makeovers, cats, boxes, shortcuts, validation).
- In the game, `?dev`: jump to any level, place and run the reference solution, generate by seed /
  tier / template, batch-validate 50 generated puzzles.

## Code map

- `scripts/` (no DOM, shared by the game and the tools): `DATA_*` data (`DATA_Worlds.ts` worlds
  and themes, `DATA_WorldLevels.ts` the adventure), `SIM_Board.ts` layout parsing and placement
  rules, `SIM_Run.ts` the simulation, `GEN_*` generation and validation.
- `web/game.ts` level flow, input, HUD, the hint button. `web/hints.ts` the hint rules:
  how many a level has (1 or 2 machines: 1 or 2 hints, 3 to 5: 3, more: 4) and what each one says. It
  looks for a way to finish the player's own build before using the reference solution, then talks
  about the first cat that goes wrong and the one change that helps it. `tools/hint-check.ts` (part of
  `npm.cmd test`; `show=1` prints them) tries them on about 1,000 stuck boards. Used hints are
  saved, and come back only when the level is solved. `web/tour.ts` the guided levels: the first one and
  those of the trickier machines (which, and what is said: `GUIDES` in `scripts/DATA_Messages.ts`). `web/screens.ts` main menu, world map, level grids,
  pause, settings, credits, a new world's arrival. The map's "Coming soon" islands: `COMING_SOON` in
  `scripts/DATA_Worlds.ts` (add a finished world to `WORLDS`, then lower it by one). `web/wishes.ts` the goal bubbles (a tiny Fluffifier beside the letter means a fluffy cat): their shape, and
  where they go (above their spot, tail in its middle; below or to the side only to keep something in sight). `web/progress.ts` saves (and migration from the 2D prototype).
- `web/view3d/`: `scene.ts` the 3D board, `catRig.ts` the mochi cat (moods, poses, accessories),
  `fur.ts` the fluffy coat,
  `machines.ts` machines, `gear.ts` accessories, `dioramas.ts` menu and map islands,
  `closeUp.ts` the winning cats up close (`web/petting.ts` lets the player pet them),
  `orderView.ts` the cats a box wants, up close, with their names,
  `kingdom.ts` World 7's castle behind the board and its courtyard (`medieval-castle.glb`),
  `visitors.ts` each world's little life around the board (wind-up mouse, butterflies, sheep, rocket,
  bats, drone, baby dragon; models in `visitors.glb`),
  `thumbs.ts` 3D icons for the shelf, goal cats (fluffy ones extra furry) and tray, `uiArt.ts` the toolbox, shelf, level-grid
  frame and pause pillow drawn from the `*-ui` models, `assets.ts` model loading.
- `web/render.ts` playback timing and the 2D overlay (route dots, labels). `web/route.ts` where those dots go. `web/fx.ts`
  particles. `web/audio.ts` the sounds (recordings cut by `tools/sounds/`, with
  synth stand-ins), `web/meows.ts` real
  meows by cat size and mood (CC0 recordings, sources listed there). `web/music.ts` optional music files.
- `public/models/`: the mochi cat, one kit per world, one toolbox-and-shelf set per
  world (`<world>-ui.glb`) and `moments.glb` (pause, map and credits pieces), built by Astra in Blender (sources and
  briefs are kept locally, not in this repo). A world without its kit falls back to the Workshop kit and code shapes.
