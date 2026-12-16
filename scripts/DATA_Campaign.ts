/**
 * DATA_Campaign
 * -------------
 * The 50-level campaign. Hand-made levels are written here; levels marked "generated" in the
 * plan come from DATA_CampaignGen.ts, which tools/build-campaign.ts wrote once with the
 * generator and fixed seeds. Both are plain data and never change at run time, so a level is
 * identical every time it is played.
 *
 * Levels 1-12 introduce all nine machines quickly, one per level, each with a one-line hint.
 * 13-49 mix those machines (with easy "spectacle" breathers), 50 is the finale. Start spots are
 * introduced gently: 14 is the first cat on a cushion inside the board, 20 the first level with
 * two start spots, 32 and 44 build on them. Reference
 * solutions are hidden: they are only used for validation and the optional hints.
 *
 * Edit / duplicate a level: copy its object, change it, then run `npm.cmd test` (validates every
 * level with the real simulation) or `npx tsx tools/levels.ts --level N --solve`.
 */
import { CAMPAIGN_GEN } from './DATA_CampaignGen';
import { cat, D, door, L, LevelDef, pad, R, U, W } from './DATA_Levels';

/** Levels written by hand (intro, finale and a few favourites). */
export const HAND_LEVELS: LevelDef[] = [
    // ---------------------------------------------------------------- intro: one machine each
    {
        id: 1,
        name: 'Special Delivery',
        hint: 'Drag the Slide in front of kitty, then tap it to turn it to the box!',
        difficulty: 'easy',
        layout: [
            '. . . . .', //
            '. . . . .',
            '. . . . .',
            '. # . . .',
            '. . . A .',
        ],
        doors: [{ side: 'left', at: 1, cats: [cat('orange', 'medium')] }],
        boxes: [{ id: 'A', wants: [W('orange', 'medium')] }],
        tray: [{ type: 'redirector', count: 1 }],
        solution: [{ type: 'redirector', x: 3, y: 1, dir: D }],
    },
    {
        id: 2,
        name: 'Handle With Paws',
        hint: 'Special delivery. Extra force.',
        difficulty: 'easy',
        layout: [
            '. . ~ ~ . .', //
            '. . ~ ~ . A',
            '. . ~ ~ . .',
            '# . ~ ~ . .',
            '. . ~ ~ # .',
        ],
        doors: [{ side: 'left', at: 1, cats: [cat('white', 'medium')] }],
        boxes: [{ id: 'A', wants: [W('white', 'medium')] }],
        tray: [{ type: 'launcher', count: 1, dir: R }],
        solution: [{ type: 'launcher', x: 1, y: 1, dir: R }],
    },
    {
        id: 3,
        name: 'Orange Is the New Cat',
        hint: 'Pick a colour for your kitty!',
        difficulty: 'easy',
        layout: [
            '. . . . .', //
            '# . . . .',
            '. . . . #',
            '. . . . .',
            '. . A . .',
        ],
        doors: [{ side: 'top', at: 2, cats: [cat('white', 'medium')] }],
        boxes: [{ id: 'A', wants: [W('orange', 'medium')] }],
        tray: [{ type: 'paint', count: 1 }],
        solution: [{ type: 'paint', x: 2, y: 2, dir: R, color: 'orange' }],
    },
    {
        id: 4,
        name: 'A Little More Chonk',
        hint: 'This cat needs more chonk.',
        difficulty: 'easy',
        layout: [
            '. . # . .', //
            '. . . . .',
            '. . . . A',
            '. . . . .',
            '. # . . .',
        ],
        doors: [{ side: 'left', at: 2, cats: [cat('orange', 'medium')] }],
        boxes: [{ id: 'A', wants: [W('orange', 'large')] }],
        tray: [{ type: 'chonk', count: 1 }],
        solution: [{ type: 'chonk', x: 2, y: 2, dir: R }],
    },
    {
        id: 5,
        name: 'Orange XL',
        hint: 'Big AND orange. Tap the Paint Booth to change its colour.',
        difficulty: 'easy',
        layout: [
            '. . . . .', //
            '. . . # .',
            '. . . . .',
            '. . ~ . .',
            '. . . . A',
        ],
        doors: [{ side: 'top', at: 1, cats: [cat('white', 'medium')] }],
        boxes: [{ id: 'A', wants: [W('orange', 'large')] }],
        tray: [
            { type: 'redirector', count: 1, dir: R },
            { type: 'paint', count: 1 },
            { type: 'chonk', count: 1 },
        ],
        solution: [
            { type: 'paint', x: 1, y: 1, dir: R, color: 'orange' },
            { type: 'chonk', x: 1, y: 2, dir: R },
            { type: 'redirector', x: 1, y: 4, dir: R },
        ],
    },
    {
        id: 6,
        name: 'Double Trouble',
        hint: 'One cat? Make it two.',
        difficulty: 'easy',
        layout: [
            '. . . . .', //
            '. . . . .',
            '. # . # .',
            '. . . . .',
            'A . . . B',
        ],
        doors: [{ side: 'top', at: 2, cats: [cat('black', 'medium')] }],
        boxes: [
            { id: 'A', wants: [W('black', 'medium')] },
            { id: 'B', wants: [W('black', 'medium')] },
        ],
        tray: [{ type: 'copycat', count: 1, dir: R }],
        solution: [{ type: 'copycat', x: 2, y: 4, dir: R }],
    },
    {
        id: 7,
        name: 'Pocket-Sized',
        hint: 'Pocket-sized kitty!',
        difficulty: 'easy',
        layout: [
            '. . . . A', //
            '. . . . .',
            '. . # . .',
            '. . . . .',
            '~ . . . .',
        ],
        doors: [{ side: 'bottom', at: 1, cats: [cat('orange', 'medium')] }],
        boxes: [{ id: 'A', wants: [W('orange', 'small')] }],
        tray: [
            { type: 'redirector', count: 1, dir: R },
            { type: 'smol', count: 1 },
        ],
        solution: [
            { type: 'smol', x: 1, y: 2, dir: R },
            { type: 'redirector', x: 1, y: 0, dir: R },
        ],
    },
    {
        id: 8,
        name: 'Split Shipment',
        hint: 'Two boxes, two different orders.',
        difficulty: 'easy',
        layout: [
            '. . . . .', //
            '. # . # .',
            '. . . . .',
            'A . . . B',
            '. . # . .',
        ],
        doors: [{ side: 'top', at: 2, cats: [cat('white', 'medium')] }],
        boxes: [
            { id: 'A', wants: [W('white', 'medium')] },
            { id: 'B', wants: [W('black', 'medium')] },
        ],
        tray: [
            { type: 'copycat', count: 1, dir: R },
            { type: 'paint', count: 1 },
        ],
        solution: [
            { type: 'copycat', x: 2, y: 3, dir: R },
            { type: 'paint', x: 3, y: 3, dir: R, color: 'black' },
        ],
    },
    {
        id: 9,
        name: 'Air Meow',
        hint: 'Prepare for takeoff.',
        difficulty: 'easy',
        layout: [
            '. . . . # .', //
            '. . ~ ~ . .',
            '. . ~ ~ . A',
            '. . ~ ~ . .',
            '. # . . . .',
        ],
        doors: [{ side: 'left', at: 2, cats: [cat('black', 'small')] }],
        boxes: [{ id: 'A', wants: [W('black', 'small')] }],
        tray: [{ type: 'fan', count: 1, dir: R }],
        solution: [{ type: 'fan', x: 1, y: 2, dir: R }],
    },
    {
        id: 10,
        name: 'Portal Purrsonnel',
        hint: 'Questionably fast shipping.',
        difficulty: 'easy',
        layout: [
            '. . . . . .', //
            '. . . . . .',
            '. . . . . .',
            '# # # # # #',
            '. . . . . .',
            '. . . . A .',
        ],
        doors: [{ side: 'top', at: 1, cats: [cat('orange', 'medium')] }],
        boxes: [{ id: 'A', wants: [W('orange', 'medium')] }],
        tray: [{ type: 'teleporter', count: 2, pair: 0 }],
        solution: [
            { type: 'teleporter', x: 1, y: 2, dir: R, pair: 0 },
            { type: 'teleporter', x: 4, y: 4, dir: R, pair: 0 },
        ],
    },
    {
        id: 11,
        name: 'Maximum Floof',
        hint: 'Maximum floof!',
        difficulty: 'easy',
        layout: [
            '. . # . .', //
            '. . . . .',
            '. . . . A',
            '. . . . .',
            '. . . # .',
        ],
        doors: [{ side: 'left', at: 2, cats: [cat('white', 'small')] }],
        boxes: [{ id: 'A', wants: [W('white', 'small', 1, true)] }],
        tray: [{ type: 'fluff', count: 1 }],
        solution: [{ type: 'fluff', x: 2, y: 2, dir: R }],
    },
    {
        id: 12,
        name: 'Floof Parade',
        hint: 'Everyone gets the floof treatment.',
        difficulty: 'easy',
        layout: [
            '. . . . .', //
            '. # . # .',
            '. . . . .',
            '. . . . .',
            'A . . . B',
        ],
        doors: [{ side: 'top', at: 2, cats: [cat('white', 'small'), cat('orange', 'medium'), cat('black', 'large')] }],
        boxes: [
            { id: 'A', wants: [W('white', 'small', 1, true), W('orange', 'medium', 1, true), W('black', 'large', 1, true)] },
            { id: 'B', wants: [W('white', 'small', 1, true), W('orange', 'medium', 1, true), W('black', 'large', 1, true)] },
        ],
        tray: [
            { type: 'copycat', count: 1, dir: R },
            { type: 'fluff', count: 1 },
        ],
        solution: [
            { type: 'fluff', x: 2, y: 2, dir: R },
            { type: 'copycat', x: 2, y: 4, dir: R },
        ],
    },

    // ---------------------------------------------------------------- favourites from the prototype
    {
        id: 23,
        name: 'Big & Orange',
        hint: 'The launcher is bolted down. Work around it.',
        difficulty: 'medium',
        layout: [
            '. . . . . .', //
            '# . # . . #',
            '. . . . . .',
            '~ ~ ~ . ~ ~',
            '. # . ~ . .',
            '. . . ~ . #',
            'A . . . . .',
        ],
        doors: [{ side: 'left', at: 0, cats: [cat('white', 'medium')] }],
        boxes: [{ id: 'A', wants: [W('orange', 'large')] }],
        tray: [
            { type: 'redirector', count: 3, dir: D },
            { type: 'paint', count: 1 },
            { type: 'chonk', count: 1 },
        ],
        fixed: [{ type: 'launcher', x: 3, y: 3, dir: D, fixed: true }],
        solution: [
            { type: 'chonk', x: 1, y: 0, dir: R },
            { type: 'redirector', x: 3, y: 0, dir: D },
            { type: 'paint', x: 3, y: 1, dir: R, color: 'orange' },
            { type: 'redirector', x: 3, y: 6, dir: L },
        ],
    },
    {
        id: 26,
        name: 'Black Cat Express',
        hint: 'Two boxes, one cat. Watch out for crates!',
        difficulty: 'medium',
        layout: [
            '. . . . . A', //
            '# . . # . .',
            '. . . . . #',
            '. . # . . .',
            '. . . . ~ .',
            '. . . . . B',
        ],
        doors: [{ side: 'left', at: 2, cats: [cat('black', 'medium')] }],
        boxes: [
            { id: 'A', wants: [W('black', 'medium')] },
            { id: 'B', wants: [W('black', 'medium')] },
        ],
        tray: [
            { type: 'redirector', count: 3, dir: R },
            { type: 'copycat', count: 1, dir: D },
        ],
        solution: [
            { type: 'copycat', x: 1, y: 2, dir: D },
            { type: 'redirector', x: 1, y: 0, dir: R },
            { type: 'redirector', x: 1, y: 5, dir: R },
        ],
    },
    {
        id: 38,
        name: 'Grand Contraption',
        hint: 'One big orange, one plain white. Copy first!',
        difficulty: 'challenging',
        layout: [
            '. . . . . .', //
            '# . . . . #',
            '. . . . . .',
            '. . # # . .',
            '~ ~ ~ ~ ~ ~',
            '. . . . . .',
            'A . . . . B',
        ],
        doors: [{ side: 'top', at: 2, cats: [cat('white', 'medium')] }],
        boxes: [
            { id: 'A', wants: [W('orange', 'large')] },
            { id: 'B', wants: [W('white', 'medium')] },
        ],
        tray: [
            { type: 'redirector', count: 1, dir: D },
            { type: 'launcher', count: 2, dir: D },
            { type: 'copycat', count: 1, dir: R },
            { type: 'paint', count: 1 },
            { type: 'chonk', count: 1 },
        ],
        solution: [
            { type: 'copycat', x: 2, y: 2, dir: R },
            { type: 'chonk', x: 1, y: 2, dir: R },
            { type: 'launcher', x: 0, y: 2, dir: D },
            { type: 'paint', x: 0, y: 5, dir: R, color: 'orange' },
            { type: 'launcher', x: 5, y: 2, dir: D },
        ],
    },

    // ---------------------------------------------------------------- finale
    {
        id: 50,
        name: 'The Great Cat Parade',
        hint: 'Grand finale: two cats in, eight cats out, four orders!',
        difficulty: 'medium',
        layout: [
            '. . . . . . .', //
            '. . . . . . .',
            '. . . . . . .',
            '. . . # . . .',
            '. . . # . . .',
            '. . . ~ . . .',
            '. . . ~ . . .',
            'A . B . C . D',
        ],
        doors: [{ side: 'top', at: 3, cats: [cat('white', 'medium'), cat('white', 'medium')] }],
        boxes: [
            { id: 'A', wants: [W('orange', 'large', 2)] },
            { id: 'B', wants: [W('white', 'medium', 2, true)] },
            { id: 'C', wants: [W('black', 'small', 2)] },
            { id: 'D', wants: [W('white', 'medium', 2)] },
        ],
        tray: [
            { type: 'redirector', count: 2, dir: D },
            { type: 'paint', count: 2 },
            { type: 'chonk', count: 1 },
            { type: 'smol', count: 1 },
            { type: 'fluff', count: 1 },
        ],
        fixed: [
            { type: 'copycat', x: 3, y: 1, dir: R, fixed: true },
            { type: 'copycat', x: 1, y: 4, dir: R, fixed: true },
            { type: 'copycat', x: 5, y: 4, dir: R, fixed: true },
            { type: 'redirector', x: 0, y: 4, dir: D, fixed: true },
            { type: 'redirector', x: 2, y: 4, dir: D, fixed: true },
            { type: 'redirector', x: 4, y: 4, dir: D, fixed: true },
            { type: 'redirector', x: 6, y: 4, dir: D, fixed: true },
        ],
        solution: [
            { type: 'redirector', x: 1, y: 1, dir: D },
            { type: 'redirector', x: 5, y: 1, dir: D },
            { type: 'paint', x: 0, y: 5, dir: R, color: 'orange' },
            { type: 'chonk', x: 0, y: 6, dir: R },
            { type: 'fluff', x: 2, y: 5, dir: R },
            { type: 'smol', x: 4, y: 5, dir: R },
            { type: 'paint', x: 4, y: 6, dir: R, color: 'black' },
        ],
    },
    // ---------------------------------------------------------------- start spots, gently
    {
        id: 14,
        name: 'Catnap Express',
        hint: 'This kitty starts on a comfy cushion. Black and big, please!',
        difficulty: 'medium',
        layout: [
            '. . . . . .', //
            '. . . . . #',
            '. . . . . .',
            '. . # . . .',
            'A . . . . .',
            '. . . . . .',
        ],
        doors: [pad(1, 1, R, [cat('orange', 'medium')])],
        boxes: [{ id: 'A', wants: [W('black', 'large')] }],
        tray: [
            { type: 'redirector', count: 2 },
            { type: 'paint', count: 1 },
            { type: 'chonk', count: 1 },
        ],
        solution: [
            { type: 'paint', x: 3, y: 1, dir: R, color: 'black' },
            { type: 'redirector', x: 4, y: 1, dir: D },
            { type: 'chonk', x: 4, y: 2, dir: R },
            { type: 'redirector', x: 4, y: 4, dir: L },
        ],
    },
    {
        id: 20,
        name: 'Two-Way Traffic',
        hint: 'Two doors, two orders. Only one Paint Booth!',
        difficulty: 'medium',
        layout: [
            '. B . . .', //
            '. . . . .',
            '. . . . .',
            '. . . . .',
            '. . . A #',
        ],
        doors: [door('left', 1, [cat('white', 'medium')]), door('right', 3, [cat('black', 'medium')])],
        boxes: [
            { id: 'A', wants: [W('orange', 'small')] },
            { id: 'B', wants: [W('black', 'medium')] },
        ],
        tray: [
            { type: 'redirector', count: 2 },
            { type: 'paint', count: 1 },
            { type: 'smol', count: 1 },
        ],
        solution: [
            { type: 'paint', x: 2, y: 1, dir: R, color: 'orange' },
            { type: 'redirector', x: 3, y: 1, dir: D },
            { type: 'smol', x: 3, y: 2, dir: R },
            { type: 'redirector', x: 1, y: 3, dir: U },
        ],
    },
    {
        id: 32,
        name: 'Morning Shift',
        hint: 'Two fluffy orders, one Fluffifier. Time to share!',
        difficulty: 'challenging',
        layout: [
            '. . . . . .', //
            '. . . . . .',
            'B . . # . .',
            '. . . . . .',
            '. . . . . .',
            '. # A . . .',
        ],
        doors: [pad(0, 1, R, [cat('orange', 'small')]), pad(4, 4, L, [cat('white', 'large')])],
        boxes: [
            { id: 'A', wants: [W('orange', 'medium', 1, true)] },
            { id: 'B', wants: [W('white', 'medium', 1, true)] },
        ],
        tray: [
            { type: 'redirector', count: 2 },
            { type: 'chonk', count: 1 },
            { type: 'smol', count: 1 },
            { type: 'fluff', count: 1 },
        ],
        solution: [
            { type: 'redirector', x: 2, y: 1, dir: D },
            { type: 'chonk', x: 2, y: 2, dir: R },
            { type: 'fluff', x: 2, y: 4, dir: R },
            { type: 'smol', x: 1, y: 4, dir: R },
            { type: 'redirector', x: 0, y: 4, dir: U },
        ],
    },
    {
        id: 44,
        name: 'Catnap Café',
        hint: 'Six nappers, three orders. Spa day for everyone!',
        difficulty: 'challenging',
        layout: [
            '. . . . . . .', //
            '. . . . . . .',
            '. . . . . . #',
            '. . . . . . .',
            '# . . . . . C',
            '. A . B . . .',
        ],
        doors: [
            pad(1, 0, D, [cat('white', 'medium'), cat('white', 'medium')]),
            pad(3, 0, D, [cat('white', 'medium'), cat('white', 'medium')]),
            pad(5, 0, D, [cat('white', 'medium'), cat('white', 'medium')]),
        ],
        boxes: [
            { id: 'A', wants: [W('orange', 'large', 2)] },
            { id: 'B', wants: [W('black', 'small', 2)] },
            { id: 'C', wants: [W('black', 'medium', 2, true)] },
        ],
        tray: [
            { type: 'redirector', count: 1 },
            { type: 'paint', count: 3 },
            { type: 'chonk', count: 1 },
            { type: 'smol', count: 1 },
            { type: 'fluff', count: 1 },
        ],
        solution: [
            { type: 'paint', x: 1, y: 2, dir: R, color: 'orange' },
            { type: 'chonk', x: 1, y: 3, dir: R },
            { type: 'paint', x: 3, y: 2, dir: R, color: 'black' },
            { type: 'smol', x: 3, y: 3, dir: R },
            { type: 'paint', x: 5, y: 2, dir: R, color: 'black' },
            { type: 'fluff', x: 5, y: 3, dir: R },
            { type: 'redirector', x: 5, y: 4, dir: R },
        ],
    },
];

/** All 50 levels in order. */
export const CAMPAIGN: LevelDef[] = [...HAND_LEVELS, ...CAMPAIGN_GEN].sort((a, b) => a.id - b.id);

/** Machines introduced by the time a level starts (generated levels only use these). */
export function knownMachines(id: number): import('./DATA_Components').ComponentType[] {
    const intro: [number, import('./DATA_Components').ComponentType][] = [
        [1, 'redirector'],
        [2, 'launcher'],
        [3, 'paint'],
        [4, 'chonk'],
        [6, 'copycat'],
        [7, 'smol'],
        [9, 'fan'],
        [10, 'teleporter'],
        [11, 'fluff'],
    ];
    return intro.filter(([lv]) => lv <= id).map(([, c]) => c);
}

void U;
