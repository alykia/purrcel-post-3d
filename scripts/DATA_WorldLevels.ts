/**
 * DATA_WorldLevels
 * ----------------
 * The adventure's 170 levels, world by world (10 + 15 + 25 + 30 + 40 + 50). Levels are numbered
 * 1-170 across the whole adventure (World 2 starts at 11, World 3 at 26, ...).
 *
 * Each world opens with short hand-made levels that introduce its own machines one at a time
 * (one new rule per level, a one-line hint), then mixes them with the universal machines in
 * generated levels (tools/build-worlds.ts froze them into DATA_WorldGen.ts with fixed seeds).
 * World 1 reuses the prototype's best-loved teaching levels. Difficulty rises world by world;
 * each world starts a little gentler than the last one ended, then climbs to a finale.
 *
 * The original 50-level campaign (DATA_Campaign.ts) stays as a regression set (npm test).
 *
 * Edit a hand-made level here, then run `npx tsx tools/worlds.ts` to validate every level.
 */
import { CatAttrs, CatColor } from './DATA_Cats';
import { HAND_LEVELS as OLD } from './DATA_Campaign';
import { cat, D, L, LevelDef, R, U, W } from './DATA_Levels';
import { WORLD_GEN } from './DATA_WorldGen';
import { WorldId, WORLDS } from './DATA_Worlds';

/** First level number of each world. */
export const WORLD_SIZE: Record<WorldId, number> = { workshop: 10, bedtime: 15, space: 25, gothic: 30, robots: 40, medieval: 50 };
export const WORLD_START = (() => {
    const out = {} as Record<WorldId, number>;
    let n = 1;
    for (const w of WORLDS) {
        out[w.id] = n;
        n += WORLD_SIZE[w.id];
    }
    return out;
})();
/** Levels in the whole adventure. */
export const CAMPAIGN_SIZE = WORLDS.reduce((n, w) => n + WORLD_SIZE[w.id], 0);

const robotCat = (color: CatColor, size: CatAttrs['size']): CatAttrs => ({ color, size, form: 'robot' });

/** A prototype level, renumbered for the adventure (and optionally retouched). */
function reuse(oldId: number, id: number, patch: Partial<LevelDef> = {}): LevelDef {
    const src = OLD.find((l) => l.id === oldId);
    if (!src) throw new Error(`no prototype level ${oldId}`);
    return { ...JSON.parse(JSON.stringify(src)), id, ...patch };
}

/** Hand-made and reused levels, by number. Missing numbers come from DATA_WorldGen.ts. */
export const WORLD_HAND: LevelDef[] = [
    // ------------------------------------------------------------ World 1: The Cat Workshop
    reuse(1, 1),
    reuse(2, 2),
    reuse(3, 3),
    reuse(4, 4),
    reuse(5, 5),
    reuse(6, 6),
    reuse(7, 7),
    reuse(8, 8, { hint: 'Two boxes, two different orders.' }),
    reuse(26, 9, { hint: 'Copy, then steer.' }),
    reuse(38, 10, { hint: 'The workshop finale: everything you have learned.' }),

    // ------------------------------------------------------------ World 2: Past Your Bedtime
    reuse(10, 11, { name: 'Dream Delivery', hint: 'Time for bed, troublemaker. Hop through the Dream Portal.' }),
    reuse(11, 13, { name: 'Maximum Floof', hint: 'Maximum floof!' }),
    reuse(12, 15, { name: 'Pillow Fight Parade', hint: 'Everyone gets the floof treatment.' }),

    // ------------------------------------------------------------ World 3: Space Cadets
    {
        id: 26,
        name: 'Houston, We Have a Cat',
        hint: 'Houston, we have a cat. Give it antennas!',
        difficulty: 'easy',
        layout: [
            '. . . . .', //
            '# . . . .',
            '. . . . #',
            '. . . . .',
            '. . A . .',
        ],
        doors: [{ side: 'top', at: 2, cats: [cat('pink', 'medium')] }],
        boxes: [{ id: 'A', wants: [{ ...W('pink', 'medium'), gear: ['antenna'] }] }],
        tray: [{ type: 'antenna', count: 1 }],
        solution: [{ type: 'antenna', x: 2, y: 2, dir: R }],
    },
    reuse(9, 27, {
        name: 'Zero-G Delivery',
        hint: 'Prepare for takeoff: the beam floats cats over goo.',
        doors: [{ side: 'left', at: 2, cats: [cat('green', 'small')] }],
        boxes: [{ id: 'A', wants: [W('green', 'small')] }],
    }),

    // ------------------------------------------------------------ World 4: Castle Vampurr
    {
        id: 51,
        name: 'Not Enough Vampurr',
        hint: 'Not enough vampurr. Tap the Converter and pick one!',
        difficulty: 'easy',
        layout: [
            '. . . . .', //
            '. . . # .',
            '. . . . A',
            '# . . . .',
            '. . . . .',
        ],
        doors: [{ side: 'left', at: 2, cats: [cat('black', 'medium')] }],
        boxes: [{ id: 'A', wants: [{ ...W('black', 'medium'), form: 'vampire' }] }],
        tray: [{ type: 'converter', count: 1 }],
        solution: [{ type: 'converter', x: 2, y: 2, dir: R, form: 'vampire' }],
    },
    {
        id: 52,
        name: 'Flap Happy',
        hint: 'Cats hate water. Bats do not mind it at all.',
        difficulty: 'easy',
        layout: [
            '. . . . .', //
            '. # . . .',
            '~ ~ ~ ~ ~',
            '. . . . .',
            '. . A . .',
        ],
        doors: [{ side: 'top', at: 2, cats: [cat('black', 'medium')] }],
        boxes: [{ id: 'A', wants: [{ ...W('black', 'medium'), gear: ['wings'] }] }],
        tray: [{ type: 'wings', count: 1 }],
        solution: [{ type: 'wings', x: 2, y: 1, dir: R }],
    },
    {
        id: 54,
        name: 'Dramatic Entrance',
        hint: 'Every vampire needs a cloak. Swish!',
        difficulty: 'easy',
        layout: [
            '. . . . .', //
            '. . . . .',
            '. # . . .',
            '. . . . #',
            '. . . A .',
        ],
        doors: [{ side: 'left', at: 1, cats: [{ color: 'black', size: 'medium', form: 'vampire' }] }],
        boxes: [{ id: 'A', wants: [{ ...W('black', 'medium'), form: 'vampire', gear: ['cloak'] }] }],
        tray: [
            { type: 'redirector', count: 1, dir: D },
            { type: 'cloak', count: 1 },
        ],
        solution: [
            { type: 'cloak', x: 1, y: 1, dir: R },
            { type: 'redirector', x: 3, y: 1, dir: D },
        ],
    },

    // ------------------------------------------------------------ World 5: Robo Factory
    {
        id: 81,
        name: 'Have You Tried Rebooting?',
        hint: 'Your kitty needs a reboot.',
        difficulty: 'easy',
        layout: [
            '. . . # .', //
            '. . . . .',
            'A . . . .',
            '. . . . .',
            '. # . . .',
        ],
        doors: [{ side: 'right', at: 2, cats: [cat('grey', 'medium')] }],
        boxes: [{ id: 'A', wants: [{ ...W('grey', 'medium'), form: 'robot' }] }],
        tray: [{ type: 'robot', count: 1 }],
        solution: [{ type: 'robot', x: 2, y: 2, dir: R }],
    },
    {
        id: 82,
        name: 'Magnetic Purrsonality',
        hint: 'Magnets love robot cats. Fling it over the oil!',
        difficulty: 'easy',
        layout: [
            '. . ~ ~ . .', //
            '. . ~ ~ . A',
            '. . ~ ~ . .',
            '# . ~ ~ . .',
            '. . ~ ~ # .',
        ],
        doors: [{ side: 'left', at: 1, cats: [robotCat('blue', 'medium')] }],
        boxes: [{ id: 'A', wants: [{ ...W('blue', 'medium'), form: 'robot' }] }],
        tray: [{ type: 'magnet', count: 1, dir: R }],
        solution: [{ type: 'magnet', x: 1, y: 1, dir: R }],
    },
    {
        id: 83,
        name: 'Assembly Line',
        hint: 'Ordinary cats are not magnetic. Yet.',
        difficulty: 'easy',
        layout: [
            '. . . . . .', //
            '. # . ~ ~ .',
            '. . . ~ ~ A',
            '. . . ~ ~ .',
            '# . . . . #',
        ],
        doors: [{ side: 'left', at: 2, cats: [cat('orange', 'medium')] }],
        boxes: [{ id: 'A', wants: [{ ...W('orange', 'medium'), form: 'robot' }] }],
        tray: [
            { type: 'robot', count: 1 },
            { type: 'magnet', count: 1, dir: R },
        ],
        solution: [
            { type: 'robot', x: 1, y: 2, dir: R },
            { type: 'magnet', x: 2, y: 2, dir: R },
        ],
    },

    // ------------------------------------------------------------ World 6: Kingdom of Meowlot
    {
        id: 121,
        name: 'Arise, Sir Meow',
        hint: 'Arise, Sir Meow. Suit up at the Armour Forge.',
        difficulty: 'easy',
        layout: [
            '. . . . .', //
            '. . . # .',
            '. . . . .',
            '. # . . .',
            'A . . . .',
        ],
        doors: [{ side: 'right', at: 0, cats: [cat('orange', 'medium')] }],
        boxes: [{ id: 'A', wants: [{ ...W('orange', 'medium'), gear: ['armour'] }] }],
        tray: [
            { type: 'redirector', count: 1, dir: D },
            { type: 'armour', count: 1 },
        ],
        solution: [
            { type: 'armour', x: 2, y: 0, dir: R },
            { type: 'redirector', x: 0, y: 0, dir: D },
        ],
    },
    {
        id: 122,
        name: 'Royal Airmail',
        hint: 'Crown it, then catapult it over the moat.',
        difficulty: 'easy',
        layout: [
            '. . . . . .', //
            '. . # ~ ~ .',
            '. . . ~ ~ .',
            '. . . ~ ~ A',
            '. . . . . .',
        ],
        doors: [{ side: 'left', at: 3, cats: [cat('white', 'medium')] }],
        boxes: [{ id: 'A', wants: [{ ...W('white', 'medium'), gear: ['crown'] }] }],
        tray: [
            { type: 'crown', count: 1 },
            { type: 'launcher', count: 1, dir: R },
        ],
        solution: [
            { type: 'crown', x: 1, y: 3, dir: R },
            { type: 'launcher', x: 2, y: 3, dir: R },
        ],
    },
];

/** Every adventure level in order, with its world's palette. */
export const WORLD_LEVELS: LevelDef[] = (() => {
    const all = [...WORLD_HAND, ...WORLD_GEN].sort((a, b) => a.id - b.id);
    for (const lv of all) {
        const w = worldOfLevel(lv.id);
        lv.palette = [...w.palette];
        lv.world = w.id;
    }
    return all;
})();

export function worldOfLevel(n: number): (typeof WORLDS)[number] {
    let best = WORLDS[0];
    for (const w of WORLDS) if (n >= WORLD_START[w.id]) best = w;
    return best;
}

export function levelsOfWorld(id: WorldId): LevelDef[] {
    return WORLD_LEVELS.filter((l) => l.id >= WORLD_START[id] && l.id < WORLD_START[id] + WORLD_SIZE[id]);
}

// keep the helpers referenced (some are only used by some worlds' levels)
void L;
void U;
