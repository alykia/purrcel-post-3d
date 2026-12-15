/**
 * DATA_Components
 * ---------------
 * The machines a player can place, and the timing of everything that happens on the board.
 * Behaviour lives in SIM_Run; this file only says what each machine is and how it is set up.
 *
 * Rule of thumb shown to players: machines with ARROWS send cats where the arrows point,
 * no matter where the cat came from. Machines without arrows keep the cat's direction.
 */
import { CatColor, CatForm, Gear } from './DATA_Cats';
import { Dir } from './SIM_Types';

export type ComponentType =
    | 'redirector'
    | 'launcher'
    | 'paint'
    | 'chonk'
    | 'copycat'
    | 'smol'
    | 'fan'
    | 'teleporter'
    | 'fluff'
    // themed machines (worlds 3-6)
    | 'antenna'
    | 'wings'
    | 'cloak'
    | 'armour'
    | 'crown'
    | 'converter'
    | 'robot'
    | 'magnet';

export interface ComponentDef {
    type: ComponentType;
    name: string;
    /** One short line for the tray / tooltip. */
    blurb: string;
    /** Number of distinct orientations (4 = any direction, 2 = horizontal / vertical, 0 = none). */
    rotations: 0 | 2 | 4;
    /** Has a colour setting (paint machine). */
    colorable: boolean;
    /** Has a form setting (Supernatural Converter). */
    formable?: boolean;
    /** Puts this gear on the cat. */
    gear?: Gear;
    /** Turns the cat into this form. */
    sets?: CatForm;
    /** Tray card accent colour. */
    accent: string;
}

export const COMPONENTS: Record<ComponentType, ComponentDef> = {
    redirector: {
        type: 'redirector',
        name: 'Slide',
        blurb: 'Cats slide out where the arrow points.',
        rotations: 4,
        colorable: false,
        accent: '#7fd6c2',
    },
    launcher: {
        type: 'launcher',
        name: 'Paw Launcher',
        blurb: 'BOP! Flies the cat 3 tiles over anything.',
        rotations: 4,
        colorable: false,
        accent: '#ff9db0',
    },
    paint: {
        type: 'paint',
        name: 'Paint Booth',
        blurb: 'Changes fur colour. Tap it to pick a colour.',
        rotations: 0,
        colorable: true,
        accent: '#ffcf6b',
    },
    chonk: {
        type: 'chonk',
        name: 'Chonk Machine',
        blurb: 'Makes the cat one size bigger.',
        rotations: 0,
        colorable: false,
        accent: '#b9a4ff',
    },
    copycat: {
        type: 'copycat',
        name: 'Copycat',
        blurb: 'One cat in, two identical cats out (along the arrows).',
        rotations: 2,
        colorable: false,
        accent: '#8ec5ff',
    },
    smol: {
        type: 'smol',
        name: 'Smol Machine',
        blurb: 'Makes the cat one size smaller.',
        rotations: 0,
        colorable: false,
        accent: '#9fe3a8',
    },
    fan: {
        type: 'fan',
        name: 'Fan',
        blurb: 'Blows the cat up to 4 tiles over puddles, until it reaches something.',
        rotations: 4,
        colorable: false,
        accent: '#a9defa',
    },
    teleporter: {
        type: 'teleporter',
        name: 'Teleporter',
        blurb: 'In one portal, out of its twin. Same direction.',
        rotations: 0,
        colorable: false,
        accent: '#cfa6ff',
    },
    fluff: {
        type: 'fluff',
        name: 'Fluffifier',
        blurb: 'Maximum floof: makes the cat fluffy.',
        rotations: 0,
        colorable: false,
        accent: '#ffc2df',
    },
    antenna: {
        type: 'antenna',
        name: 'Antenna Machine',
        blurb: 'Gives the cat little alien antennas.',
        rotations: 0,
        colorable: false,
        gear: 'antenna',
        accent: '#b7f08a',
    },
    wings: {
        type: 'wings',
        name: 'Bat Wing Machine',
        blurb: 'Bat wings! Winged cats flutter over water.',
        rotations: 0,
        colorable: false,
        gear: 'wings',
        accent: '#d48ab0',
    },
    cloak: {
        type: 'cloak',
        name: 'Cloak Machine',
        blurb: 'Drapes a dramatic little cloak on the cat.',
        rotations: 0,
        colorable: false,
        gear: 'cloak',
        accent: '#e2667a',
    },
    armour: {
        type: 'armour',
        name: 'Armour Forge',
        blurb: 'Fits the cat with shiny armour.',
        rotations: 0,
        colorable: false,
        gear: 'armour',
        accent: '#c9d2e0',
    },
    crown: {
        type: 'crown',
        name: 'Crown Machine',
        blurb: 'Crowns the cat. All hail.',
        rotations: 0,
        colorable: false,
        gear: 'crown',
        accent: '#ffd45e',
    },
    converter: {
        type: 'converter',
        name: 'Supernatural Converter',
        blurb: 'Vampire, ghost or skeleton. Tap it to pick one.',
        rotations: 0,
        colorable: false,
        formable: true,
        accent: '#a77de8',
    },
    robot: {
        type: 'robot',
        name: 'Robot Converter',
        blurb: 'Rebuilds the cat as a robot cat.',
        rotations: 0,
        colorable: false,
        sets: 'robot',
        accent: '#9fc6e8',
    },
    magnet: {
        type: 'magnet',
        name: 'Magnetic Launcher',
        blurb: 'Flings ROBOT cats 3 tiles. Other cats just walk past.',
        rotations: 4,
        colorable: false,
        accent: '#ff7a6b',
    },
};

/** Machines that change how a cat looks (rather than where it goes). */
export function isTransformer(t: ComponentType): boolean {
    const d = COMPONENTS[t];
    return t === 'paint' || t === 'chonk' || t === 'smol' || t === 'fluff' || !!d.gear || !!d.sets || !!d.formable;
}

/** Machines with a player-picked setting (colour or form). */
export function isConfigurable(t: ComponentType): boolean {
    return COMPONENTS[t].colorable || !!COMPONENTS[t].formable;
}

/** Order machines are introduced in the campaign (and listed in trays). */
export const COMPONENT_ORDER: ComponentType[] = ['redirector', 'launcher', 'paint', 'chonk', 'copycat', 'smol', 'fan', 'teleporter', 'fluff', 'antenna', 'wings', 'cloak', 'converter', 'robot', 'magnet', 'armour', 'crown'];

/** A machine on the board. `dir` is ignored by machines without arrows. */
export interface Placement {
    type: ComponentType;
    x: number;
    y: number;
    dir: Dir;
    color?: CatColor;
    /** Supernatural Converter setting (unset = it does nothing). */
    form?: CatForm;
    /** Part of the level: cannot be moved, rotated or removed. */
    fixed?: boolean;
    /** Teleporters: which pair this portal belongs to (0, 1, ...). */
    pair?: number;
}

/** Tiles a launched cat flies (it lands exactly this many tiles away). */
export const LAUNCH_DISTANCE = 3;

/** Tiles a Fan blows a cat at most (it stops early at a machine, box or crate). */
export const FAN_RANGE = 4;

/** Max cats in one run; a Copycat past this jams and lets the cat through uncopied. */
export const MAX_CATS = 16;

/** A cat still walking after this many ticks is going in circles. */
export const MAX_TICKS = 70;

/**
 * Timing in ticks (1 tick = one tile of walking). The view turns ticks into seconds
 * (TICK_SECONDS in web/game.ts) and the speed button scales that.
 */
export const TIMING = {
    walk: 1,
    launchWindup: 0.5,
    flight: 1.35,
    paint: 0.75,
    chonk: 0.9,
    copy: 1.0,
    smol: 0.9,
    fluff: 0.9,
    gear: 0.9,
    form: 1.0,
    fanSpin: 0.4,
    /** Ticks per tile while floating on a Fan's wind. */
    floatTile: 0.55,
    warpIn: 0.45,
    warpOut: 0.35,
    boxHop: 0.55,
    bump: 0.7,
    splash: 0.8,
    /** Ticks between cats queued at the same door. */
    doorGap: 2.5,
};

/** The copycat's two exits for its orientation (0 = left / right, 1 = up / down). */
export function copyExits(dir: Dir): [Dir, Dir] {
    return dir % 2 === 0 ? [0, 2] : [1, 3];
}
