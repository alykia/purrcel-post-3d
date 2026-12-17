/**
 * DATA_Worlds
 * -----------
 * The adventure's worlds. Each world is data: its name and theme, the cat colours its Paint
 * Booths offer, the machines its levels may use, what the universal machines are called and look
 * like there (a Paw Launcher is a Catapult in the medieval world), its destination, its lighting
 * and colours, and its levels (DATA_WorldLevels.ts).
 *
 * Unlocking: World 1 is open; finishing every level of a world opens the next one.
 * Adding a world = add an entry here, its levels, and its 3D kit (web/view3d/kits.ts).
 */
import { CatColor } from './DATA_Cats';
import { ComponentType } from './DATA_Components';

export type WorldId = 'workshop' | 'garden' | 'bedtime' | 'space' | 'gothic' | 'robots' | 'medieval';
export type DestKind = 'box' | 'basket' | 'bed' | 'ufo' | 'coffin' | 'charger' | 'cushion';

export interface WorldTheme {
    /** Page and HUD accents. */
    bg: string;
    bg2: string;
    panel: string;
    panelEdge: string;
    ink: string;
    accent: string;
    /** 3D: sky / backdrop colour, ambient and sun light colours and strengths. */
    sky: string;
    ground: string;
    tile: string;
    tileAlt: string;
    frame: string;
    hemiSky: string;
    hemiGround: string;
    sun: string;
    sunPower: number;
    /** Floating sparkles in the backdrop (stars at night, dust motes in the workshop...). */
    motes: string;
}

export interface WorldDef {
    id: WorldId;
    number: number;
    name: string;
    /** One line for the world map. */
    tagline: string;
    /** Paint Booth colours (and the colours cats come in). */
    palette: CatColor[];
    /** Machines this world's levels may use. */
    pool: ComponentType[];
    /** Machines this world teaches, in order (see DATA_Lessons.ts). */
    introduces: ComponentType[];
    /** Universal machines shown under a themed name here. */
    names: Partial<Record<ComponentType, string>>;
    dest: DestKind;
    destName: string;
    /** Obstacle names for hints ("crate", "pillow"...). */
    crateName: string;
    puddleName: string;
    theme: WorldTheme;
    /** Short line for the world-complete celebration. */
    outro: string;
}

export const WORLDS: WorldDef[] = [
    {
        id: 'workshop',
        number: 1,
        name: 'The Cat Workshop',
        tagline: 'Where every cat parcel begins.',
        palette: ['white', 'orange', 'black', 'grey'],
        pool: ['redirector', 'copycat', 'launcher'],
        introduces: ['redirector', 'copycat', 'launcher'],
        names: {},
        dest: 'box',
        destName: 'box',
        crateName: 'cardboard box',
        puddleName: 'puddle',
        outro: 'The workshop is purring. Who wants some fresh air?',
        theme: {
            bg: '#fbe8cf',
            bg2: '#f3cfa2',
            panel: '#fff6ea',
            panelEdge: '#f0c58e',
            ink: '#6b3d1f',
            accent: '#ff8fae',
            sky: '#f6dcb8',
            ground: '#e7b98a',
            tile: '#fff4e4',
            tileAlt: '#fbe9d2',
            frame: '#e09a55',
            hemiSky: '#fff3e0',
            hemiGround: '#d9a070',
            sun: '#fff1d6',
            sunPower: 2.4,
            motes: '#fff3c4',
        },
    },
    {
        id: 'garden',
        number: 2,
        name: 'The Great Meow-tdoors',
        tagline: 'Fresh air, flowers and very fluffy cats.',
        palette: ['white', 'orange', 'black', 'grey'],
        pool: ['redirector', 'copycat', 'launcher', 'paint', 'fluff'],
        introduces: ['paint', 'fluff'],
        names: {},
        dest: 'basket',
        destName: 'picnic basket',
        crateName: 'tree stump',
        puddleName: 'pond',
        outro: 'What a day! Somebody is getting sleepy...',
        theme: {
            bg: '#cfeeb4',
            bg2: '#9fd98a',
            panel: '#fbfff0',
            panelEdge: '#b5dc8e',
            ink: '#3f5a26',
            accent: '#ff8fae',
            sky: '#bfe8f7',
            ground: '#a3d65c',
            tile: '#f4f3a6',
            tileAlt: '#d6ec84',
            frame: '#6db457',
            hemiSky: '#f2fbff',
            hemiGround: '#a9c97a',
            sun: '#fff3d0',
            sunPower: 2.5,
            motes: '#ffffff',
        },
    },
    {
        id: 'bedtime',
        number: 3,
        name: 'Past Your Bedtime',
        tagline: 'Sleepy cats, dreamy portals.',
        palette: ['white', 'grey', 'orange', 'black'],
        pool: ['redirector', 'copycat', 'launcher', 'paint', 'fluff', 'chonk', 'teleporter'],
        introduces: ['chonk', 'teleporter'],
        names: { teleporter: 'Dream Portal' },
        dest: 'bed',
        destName: 'bed',
        crateName: 'pillow',
        puddleName: 'spilled milk',
        outro: 'Everyone is tucked in. Next stop: the stars!',
        theme: {
            bg: '#2f2f6e',
            bg2: '#4b3f8f',
            panel: '#f1ecff',
            panelEdge: '#b9a8ff',
            ink: '#3a2f7a',
            accent: '#ffd36b',
            sky: '#26265c',
            ground: '#7a6cb8',
            tile: '#d9b3e6',
            tileAlt: '#a6a6f5',
            frame: '#5b4fb0',
            hemiSky: '#c9c4ff',
            hemiGround: '#40306e',
            sun: '#ffe9d6',
            sunPower: 2.2,
            motes: '#fff3a8',
        },
    },
    {
        id: 'space',
        number: 4,
        name: 'Space Cadets',
        tagline: 'Houston, we have a cat.',
        palette: ['green', 'purple', 'pink', 'blue'],
        pool: ['redirector', 'paint', 'chonk', 'teleporter', 'antenna', 'fan', 'copycat'],
        introduces: ['antenna', 'fan'],
        names: { fan: 'Anti-Gravity Beam', teleporter: 'Star Gate' },
        dest: 'ufo',
        destName: 'UFO',
        crateName: 'moon rock',
        puddleName: 'goo pool',
        outro: 'Mission accomplished. Something spooky this way comes...',
        theme: {
            bg: '#3a2a6e',
            bg2: '#5a3a9a',
            panel: '#f2ecff',
            panelEdge: '#9ee7ff',
            ink: '#3a2470',
            accent: '#7ef0ff',
            sky: '#2a1f5e',
            ground: '#bdc1e4',
            tile: '#d9d4f7',
            tileAlt: '#bcc6f2',
            frame: '#8a7ad0',
            hemiSky: '#d6ccff',
            hemiGround: '#4a3a8a',
            sun: '#f0f4ff',
            sunPower: 2.1,
            motes: '#bff6ff',
        },
    },
    {
        id: 'gothic',
        number: 5,
        name: 'Castle Vampurr',
        tagline: 'Cosy, spooky, a little dramatic.',
        palette: ['black', 'grey', 'red', 'white'],
        pool: ['redirector', 'launcher', 'paint', 'chonk', 'copycat', 'converter', 'wings', 'cloak'],
        introduces: ['converter', 'wings', 'cloak'],
        names: {},
        dest: 'coffin',
        destName: 'coffin',
        crateName: 'tombstone',
        puddleName: 'moat',
        outro: 'Not enough vampurr? Never. Onwards to the robot factory!',
        theme: {
            bg: '#4a2340',
            bg2: '#6e2f52',
            panel: '#fbeef4',
            panelEdge: '#e0a3bc',
            ink: '#5a1f3e',
            accent: '#ffcf6b',
            sky: '#3a1d36',
            ground: '#6b4a72',
            tile: '#e6c3c8',
            tileAlt: '#b99ac9',
            frame: '#8a2e4e',
            hemiSky: '#ffd9ec',
            hemiGround: '#4a2a44',
            sun: '#ffe9d6',
            sunPower: 1.9,
            motes: '#ffd88a',
        },
    },
    {
        id: 'robots',
        number: 6,
        name: 'Robo Factory',
        tagline: 'Your kitty needs a reboot.',
        palette: ['grey', 'blue', 'orange', 'white'],
        pool: ['redirector', 'paint', 'chonk', 'smol', 'copycat', 'robot', 'magnet', 'teleporter'],
        introduces: ['robot', 'magnet', 'smol'],
        names: { teleporter: 'Warp Pad' },
        dest: 'charger',
        destName: 'charging station',
        crateName: 'metal crate',
        puddleName: 'oil slick',
        outro: 'Fully charged! The kingdom awaits, Sir Meow.',
        theme: {
            bg: '#cfe2f3',
            bg2: '#a9c6e2',
            panel: '#f5f9ff',
            panelEdge: '#9fbfe0',
            ink: '#2c3e5c',
            accent: '#ff9a3c',
            sky: '#bcd5ec',
            ground: '#9fb6cf',
            tile: '#e2eaf4',
            tileAlt: '#c3d6ea',
            frame: '#8ea4bf',
            hemiSky: '#f0f6ff',
            hemiGround: '#7f93ad',
            sun: '#ffffff',
            sunPower: 2.4,
            motes: '#ffd29a',
        },
    },
    {
        id: 'medieval',
        number: 7,
        name: 'Kingdom of Meowlot',
        tagline: 'Arise, Sir Meow.',
        palette: ['orange', 'white', 'grey', 'black'],
        pool: ['redirector', 'launcher', 'paint', 'chonk', 'smol', 'copycat', 'armour', 'crown', 'fan', 'teleporter'],
        introduces: ['armour', 'crown'],
        names: { launcher: 'Catapult', fan: 'Royal Bellows', teleporter: 'Magic Mirror' },
        dest: 'cushion',
        destName: 'royal cushion',
        crateName: 'stone block',
        puddleName: 'moat',
        outro: 'Long live the cats! You finished the adventure.',
        theme: {
            bg: '#cfe6f7',
            bg2: '#f4e2b8',
            panel: '#fffaf0',
            panelEdge: '#e8c77a',
            ink: '#3d3570',
            accent: '#ffcf4a',
            sky: '#bfe0f5',
            ground: '#c9b48e',
            tile: '#f7eedd',
            tileAlt: '#efe3cc',
            frame: '#b07a45',
            hemiSky: '#fff8e6',
            hemiGround: '#a08060',
            sun: '#fff4dc',
            sunPower: 2.5,
            motes: '#fff0b0',
        },
    },
];

/** How many levels each world has. Levels are numbered across the whole adventure, world after world. */
export const WORLD_SIZE: Record<WorldId, number> = { workshop: 15, garden: 15, bedtime: 20, space: 25, gothic: 30, robots: 40, medieval: 50 };
/** First level number of each world. */
export const WORLD_START = (() => {
    const out = {} as Record<WorldId, number>;
    let n = 1;
    for (const w of WORLDS) {
        out[w.id] = n;
        n += WORLD_SIZE[w.id];
    }
    return out;
})();
/** Adventure number of a world's nth level, so adding a world never means renumbering data. */
export const levelIn = (w: WorldId, n: number): number => WORLD_START[w] + n - 1;

/**
 * Worlds still to be made: the map shows this many clouded islands with a "Coming soon" sign above
 * the last world. When a world is ready, add it to WORLDS and lower this by one.
 */
export const COMING_SOON = 3;

export function worldById(id: WorldId): WorldDef {
    return WORLDS.find((w) => w.id === id)!;
}

/** The name a machine goes by in a world. */
export function machineName(world: WorldDef | null, type: ComponentType, fallback: string): string {
    return world?.names[type] ?? fallback;
}
