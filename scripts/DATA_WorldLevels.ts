/**
 * DATA_WorldLevels
 * ----------------
 * The adventure's 180 levels, world by world (15 + 20 + 25 + 30 + 40 + 50). Levels are numbered
 * 1-180 across the whole adventure (World 2 starts at 16, World 3 at 36, ...).
 *
 * Each world opens with its lessons (DATA_Lessons.ts): every machine alone, then two of it, then
 * together with the ones before. The very first level of most machines is hand-made here; the
 * other lessons and everything after them are generated (tools/build-worlds.ts froze them into
 * DATA_WorldGen.ts with fixed seeds), using only machines that have been taught. Lesson names and
 * hints live in DATA_Lessons.ts. Difficulty rises world by world; each world starts gentler than
 * the last one ended, then climbs to a finale.
 *
 * The original 50-level campaign (DATA_Campaign.ts) stays as a regression set (npm test).
 *
 * Edit a hand-made level here, then run `npx tsx tools/worlds.ts` to validate every level.
 */
import { CatAttrs, CatColor } from './DATA_Cats';
import { HAND_LEVELS as OLD } from './DATA_Campaign';
import { cat, D, L, LevelDef, R, U, W } from './DATA_Levels';
import { LESSON_BY_ID } from './DATA_Lessons';
import { WORLD_GEN } from './DATA_WorldGen';
import { WorldId, WORLDS } from './DATA_Worlds';

/** First level number of each world. */
export const WORLD_SIZE: Record<WorldId, number> = { workshop: 15, bedtime: 20, space: 25, gothic: 30, robots: 40, medieval: 50 };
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
    reuse(3, 3),
    reuse(2, 7),
    {
        id: 8,
        name: '',
        hint: '',
        difficulty: 'easy',
        layout: [
            '. . ~ ~ . .', //
            '. . ~ ~ . .',
            '~ ~ ~ ~ ~ ~',
            '~ ~ ~ ~ ~ ~',
            '. . . . . .',
            '. . . . . #',
            '. . . . A .',
        ],
        doors: [{ side: 'left', at: 1, cats: [cat('orange', 'medium')] }],
        boxes: [{ id: 'A', wants: [W('orange', 'medium')] }],
        tray: [{ type: 'launcher', count: 2, dir: R }],
        solution: [
            { type: 'launcher', x: 1, y: 1, dir: R },
            { type: 'launcher', x: 4, y: 1, dir: D },
        ],
    },
    {
        id: 11,
        name: '',
        hint: '',
        difficulty: 'easy',
        layout: [
            '. ~ ~ . .', //
            '. ~ ~ . .',
            '. ~ ~ . .',
            '. ~ ~ . #',
            '. . . . .',
            'A . # . .',
        ],
        doors: [{ side: 'right', at: 1, cats: [cat('white', 'medium'), cat('grey', 'medium'), cat('black', 'medium')] }],
        boxes: [{ id: 'A', wants: [W('orange', 'medium', 3)] }],
        tray: [
            { type: 'redirector', count: 1, dir: D },
            { type: 'launcher', count: 1, dir: L },
            { type: 'paint', count: 1 },
        ],
        solution: [
            { type: 'launcher', x: 3, y: 1, dir: L },
            { type: 'redirector', x: 0, y: 1, dir: D },
            { type: 'paint', x: 0, y: 3, dir: R, color: 'orange' },
        ],
    },
    {
        id: 12,
        name: '',
        hint: '',
        difficulty: 'easy',
        layout: [
            '. . . # .', //
            '. . . . .',
            '# . . . .',
            '. . . . .',
            '. . . # .',
            '. . . . .',
            '. . A . .',
        ],
        doors: [
            { side: 'left', at: 1, cats: [cat('white', 'medium')] },
            { side: 'right', at: 3, cats: [cat('grey', 'medium')] },
        ],
        boxes: [{ id: 'A', wants: [W('orange', 'medium', 2)] }],
        tray: [
            { type: 'redirector', count: 2, dir: D },
            { type: 'paint', count: 1 },
        ],
        solution: [
            { type: 'redirector', x: 2, y: 1, dir: D },
            { type: 'redirector', x: 2, y: 3, dir: D },
            { type: 'paint', x: 2, y: 4, dir: R, color: 'orange' },
        ],
    },
    {
        id: 13,
        name: '',
        hint: '',
        difficulty: 'easy',
        layout: [
            '. . . ~ ~ .', //
            '. . . ~ ~ A',
            '. . # ~ ~ #',
            '~ ~ ~ . . .',
            '~ ~ ~ . . #',
            '. . . . . .',
            '. . . . . .',
        ],
        doors: [{ side: 'left', at: 5, cats: [cat('orange', 'medium')] }],
        boxes: [{ id: 'A', wants: [W('black', 'medium')] }],
        tray: [
            { type: 'redirector', count: 1, dir: R },
            { type: 'launcher', count: 2, dir: R },
            { type: 'paint', count: 1 },
        ],
        solution: [
            { type: 'launcher', x: 1, y: 5, dir: U },
            { type: 'paint', x: 1, y: 2, dir: R, color: 'black' },
            { type: 'redirector', x: 1, y: 1, dir: R },
            { type: 'launcher', x: 2, y: 1, dir: R },
        ],
    },
    {
        id: 14,
        name: '',
        hint: '',
        difficulty: 'easy',
        layout: [
            '. . ~ ~ . .', //
            '. . ~ ~ . .',
            '. . ~ ~ . .',
            '. . ~ ~ . A',
            'B . ~ ~ . .',
            '. . ~ ~ . .',
            '. . . . . .',
        ],
        doors: [
            { side: 'left', at: 1, cats: [cat('white', 'medium')] },
            { side: 'right', at: 4, cats: [cat('orange', 'medium')] },
        ],
        boxes: [
            { id: 'A', wants: [W('grey', 'medium')] },
            { id: 'B', wants: [W('orange', 'medium')] },
        ],
        tray: [
            { type: 'redirector', count: 1, dir: D },
            { type: 'launcher', count: 2, dir: R },
            { type: 'paint', count: 1 },
        ],
        solution: [
            { type: 'launcher', x: 1, y: 1, dir: R },
            { type: 'paint', x: 4, y: 1, dir: R, color: 'grey' },
            { type: 'redirector', x: 5, y: 1, dir: D },
            { type: 'launcher', x: 4, y: 4, dir: L },
        ],
    },
    {
        id: 15,
        name: '',
        hint: '',
        difficulty: 'easy',
        layout: [
            '. . . . . .', //
            '. . . . . .',
            '. . . . # .',
            '~ ~ ~ ~ ~ ~',
            '~ ~ ~ ~ ~ ~',
            '. . . . . #',
            '. . . . . A',
        ],
        doors: [
            { side: 'left', at: 2, cats: [cat('white', 'medium')] },
            { side: 'right', at: 1, cats: [cat('white', 'medium')] },
        ],
        boxes: [{ id: 'A', wants: [W('orange', 'medium'), W('black', 'medium')] }],
        tray: [
            { type: 'redirector', count: 2, dir: D },
            { type: 'launcher', count: 1, dir: D },
            { type: 'paint', count: 2 },
        ],
        solution: [
            { type: 'paint', x: 1, y: 2, dir: R, color: 'orange' },
            { type: 'launcher', x: 2, y: 2, dir: D },
            { type: 'paint', x: 3, y: 1, dir: R, color: 'black' },
            { type: 'redirector', x: 2, y: 1, dir: D },
            { type: 'redirector', x: 2, y: 6, dir: R },
        ],
    },

    // ------------------------------------------------------------ World 2: Past Your Bedtime
    reuse(11, 16),
    reuse(4, 18),
    reuse(10, 22),
    {
        id: 23,
        name: '',
        hint: '',
        difficulty: 'easy',
        layout: [
            '. . . . . .', //
            '. . . . . .',
            '# # # # # #',
            '. . . . . .',
            '. . . . . .',
            'A . . . . B',
        ],
        doors: [{ side: 'top', at: 1, cats: [cat('orange', 'medium')] }, { side: 'top', at: 4, cats: [cat('grey', 'medium')] }],
        boxes: [
            { id: 'A', wants: [W('orange', 'medium')] },
            { id: 'B', wants: [W('grey', 'medium')] },
        ],
        tray: [
            { type: 'teleporter', count: 2, pair: 0 },
            { type: 'teleporter', count: 2, pair: 1 },
        ],
        solution: [
            { type: 'teleporter', x: 1, y: 1, dir: R, pair: 0 },
            { type: 'teleporter', x: 0, y: 3, dir: R, pair: 0 },
            { type: 'teleporter', x: 4, y: 1, dir: R, pair: 1 },
            { type: 'teleporter', x: 5, y: 3, dir: R, pair: 1 },
        ],
    },

    // ------------------------------------------------------------ World 3: Space Cadets
    {
        id: 36,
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
    reuse(9, 38, {
        doors: [{ side: 'left', at: 2, cats: [cat('green', 'small')] }],
        boxes: [{ id: 'A', wants: [W('green', 'small')] }],
    }),
    reuse(6, 42, {
        doors: [{ side: 'top', at: 2, cats: [cat('purple', 'medium')] }],
        boxes: [
            { id: 'A', wants: [W('purple', 'medium')] },
            { id: 'B', wants: [W('purple', 'medium')] },
        ],
    }),
    {
        id: 39,
        name: '',
        hint: '',
        difficulty: 'easy',
        layout: [
            '. . ~ ~ . .', //
            '. . ~ ~ ~ .',
            '# . ~ ~ ~ ~',
            '. . . # ~ ~',
            '. . . . ~ ~',
            '. . . . . .',
            '. . . . . A',
        ],
        doors: [{ side: 'left', at: 1, cats: [cat('purple', 'medium')] }],
        boxes: [{ id: 'A', wants: [W('purple', 'medium')] }],
        tray: [{ type: 'fan', count: 2, dir: R }],
        solution: [
            { type: 'fan', x: 1, y: 1, dir: R },
            { type: 'fan', x: 5, y: 1, dir: D },
        ],
    },
    {
        id: 40,
        name: '',
        hint: '',
        difficulty: 'easy',
        layout: [
            '. . . A .', //
            '~ ~ ~ ~ ~',
            '~ ~ ~ ~ ~',
            '. . . . .',
            '. # . . .',
            '. . . . .',
        ],
        doors: [{ side: 'bottom', at: 3, cats: [cat('blue', 'medium')] }],
        boxes: [{ id: 'A', wants: [{ ...W('blue', 'medium'), gear: ['antenna'] }] }],
        tray: [
            { type: 'antenna', count: 1 },
            { type: 'fan', count: 1, dir: U },
        ],
        solution: [
            { type: 'antenna', x: 3, y: 4, dir: R },
            { type: 'fan', x: 3, y: 3, dir: U },
        ],
    },
    {
        id: 46,
        name: '',
        hint: '',
        difficulty: 'easy',
        layout: [
            '. . . . .', //
            '. . . . .',
            '# # # # #',
            '. . . . .',
            '. . . # A',
        ],
        doors: [{ side: 'left', at: 1, cats: [cat('pink', 'medium')] }],
        boxes: [{ id: 'A', wants: [W('pink', 'medium')] }],
        tray: [
            { type: 'redirector', count: 1, dir: D },
            { type: 'teleporter', count: 2, pair: 0 },
        ],
        solution: [
            { type: 'teleporter', x: 2, y: 1, dir: R, pair: 0 },
            { type: 'teleporter', x: 1, y: 3, dir: R, pair: 0 },
            { type: 'redirector', x: 4, y: 3, dir: D },
        ],
    },

    // ------------------------------------------------------------ World 4: Castle Vampurr
    {
        id: 61,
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
        id: 63,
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
        id: 67,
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
    {
        id: 64,
        name: '',
        hint: '',
        difficulty: 'easy',
        layout: [
            '. . . B .', //
            '. . . . .',
            '~ ~ ~ ~ ~',
            '. . . . .',
            '. . . . .',
            '. A . . .',
        ],
        doors: [{ side: 'top', at: 1, cats: [cat('black', 'medium')] }, { side: 'bottom', at: 3, cats: [cat('red', 'medium')] }],
        boxes: [
            { id: 'A', wants: [{ ...W('black', 'medium'), gear: ['wings'] }] },
            { id: 'B', wants: [{ ...W('red', 'medium'), gear: ['wings'] }] },
        ],
        tray: [{ type: 'wings', count: 2 }],
        solution: [
            { type: 'wings', x: 1, y: 1, dir: R },
            { type: 'wings', x: 3, y: 4, dir: R },
        ],
    },
    {
        id: 65,
        name: '',
        hint: '',
        difficulty: 'easy',
        layout: [
            '. . . ~ . .', //
            '. # . ~ . .',
            '. . . ~ . A',
            '. . . ~ . .',
            '. . . ~ # .',
        ],
        doors: [{ side: 'left', at: 2, cats: [cat('grey', 'medium')] }],
        boxes: [{ id: 'A', wants: [{ ...W('grey', 'medium'), form: 'ghost', gear: ['wings'] }] }],
        tray: [
            { type: 'converter', count: 1 },
            { type: 'wings', count: 1 },
        ],
        solution: [
            { type: 'converter', x: 1, y: 2, dir: R, form: 'ghost' },
            { type: 'wings', x: 2, y: 2, dir: R },
        ],
    },
    {
        id: 66,
        name: '',
        hint: '',
        difficulty: 'easy',
        layout: [
            '. . . . . .', //
            '. . . . # .',
            '# . . . . .',
            '~ ~ ~ ~ ~ ~',
            '. . # . . .',
            'A . . . . .',
        ],
        doors: [{ side: 'right', at: 2, cats: [cat('white', 'medium')] }],
        boxes: [{ id: 'A', wants: [{ ...W('white', 'medium'), form: 'vampire', gear: ['wings'] }] }],
        tray: [
            { type: 'redirector', count: 2, dir: D },
            { type: 'converter', count: 1 },
            { type: 'wings', count: 1 },
        ],
        solution: [
            { type: 'converter', x: 4, y: 2, dir: R, form: 'vampire' },
            { type: 'wings', x: 3, y: 2, dir: R },
            { type: 'redirector', x: 1, y: 2, dir: D },
            { type: 'redirector', x: 1, y: 5, dir: L },
        ],
    },

    // ------------------------------------------------------------ World 5: Robo Factory
    {
        id: 91,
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
        id: 93,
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
        id: 95,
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
    reuse(7, 97),
    {
        id: 94,
        name: '',
        hint: '',
        difficulty: 'easy',
        layout: [
            '. . ~ . . .', //
            '. . ~ ~ . .',
            '. . ~ ~ . A',
            '~ ~ ~ ~ ~ ~',
            '~ ~ ~ . . .',
            '. . . . # .',
            '. . . . . .',
        ],
        doors: [{ side: 'bottom', at: 1, cats: [robotCat('orange', 'medium')] }],
        boxes: [{ id: 'A', wants: [{ ...W('orange', 'medium'), form: 'robot' }] }],
        tray: [{ type: 'magnet', count: 2, dir: U }],
        solution: [
            { type: 'magnet', x: 1, y: 5, dir: U },
            { type: 'magnet', x: 1, y: 2, dir: R },
        ],
    },
    {
        id: 101,
        name: '',
        hint: '',
        difficulty: 'easy',
        layout: [
            '. . ~ . . .', //
            '. . ~ . # .',
            '. . ~ . . A',
            '. . ~ . . #',
            '. . ~ . . .',
        ],
        doors: [{ side: 'bottom', at: 1, cats: [cat('blue', 'medium')] }],
        boxes: [{ id: 'A', wants: [W('blue', 'medium')] }],
        tray: [
            { type: 'redirector', count: 1, dir: R },
            { type: 'teleporter', count: 2, pair: 0 },
        ],
        solution: [
            { type: 'teleporter', x: 1, y: 2, dir: R, pair: 0 },
            { type: 'teleporter', x: 3, y: 3, dir: R, pair: 0 },
            { type: 'redirector', x: 3, y: 2, dir: R },
        ],
    },

    // ------------------------------------------------------------ World 6: Kingdom of Meowlot
    {
        id: 131,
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
        id: 133,
        name: 'Coronation Day',
        hint: '',
        difficulty: 'easy',
        layout: [
            '. . A . .', //
            '. . . . .',
            '# . . . .',
            '. . . . #',
            '. . . . .',
        ],
        doors: [{ side: 'bottom', at: 2, cats: [cat('white', 'medium')] }],
        boxes: [{ id: 'A', wants: [{ ...W('white', 'medium'), gear: ['crown'] }] }],
        tray: [{ type: 'crown', count: 1 }],
        solution: [{ type: 'crown', x: 2, y: 2, dir: R }],
    },
    {
        id: 138,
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
    {
        id: 139,
        name: '',
        hint: '',
        difficulty: 'easy',
        layout: [
            '. . ~ ~ . .', //
            '. . ~ ~ . .',
            '. . ~ ~ . .',
            '# . ~ ~ # .',
            '. . ~ ~ . .',
            '. . ~ ~ . A',
        ],
        doors: [{ side: 'left', at: 1, cats: [cat('grey', 'medium')] }],
        boxes: [{ id: 'A', wants: [W('grey', 'medium')] }],
        tray: [
            { type: 'redirector', count: 1, dir: D },
            { type: 'fan', count: 1, dir: R },
        ],
        solution: [
            { type: 'fan', x: 1, y: 1, dir: R },
            { type: 'redirector', x: 5, y: 1, dir: D },
        ],
    },
];

/** Every adventure level in order, with its world's palette. */
export const WORLD_LEVELS: LevelDef[] = (() => {
    const all = [...WORLD_HAND, ...WORLD_GEN].sort((a, b) => a.id - b.id);
    for (const lv of all) {
        const w = worldOfLevel(lv.id);
        lv.palette = [...w.palette];
        const lesson = LESSON_BY_ID.get(lv.id);
        if (lesson) {
            lv.name = lesson.name;
            lv.hint = lesson.hint;
        }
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
