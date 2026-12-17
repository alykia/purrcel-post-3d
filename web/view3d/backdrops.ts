/**
 * The scenery behind and around the board in the worlds that have their own: the bedroom (3), the moon
 * base (4), the haunted hall (5) and the robot factory (6); World 7's castle is in kingdom.ts. Each backdrop was composed
 * around the buttons, the title and the shelf of a phone; a side piece repeats on wider screens.
 */
import * as THREE from 'three';
import { WorldId } from '../../scripts/DATA_Worlds';
import { findPart, model, namedRoot } from './assets';
import { Courtyard, fitPage, FLOOR, Live } from './kingdom';

/** A piece around the paw button: page pixels from its middle, and how far down the free strip (0–1). */
type Low = [name: string, px: number, down: number, turn: number, size?: number];
/** A piece beside the board, in metres from its edge and (0 = top, 1 = bottom) along it; left is negative. */
type Beside = [name: string, off: number, along: number, turn: number];

interface Scenery {
    /** The .glb, and what its roots are called: `<set>_back`, `_wall` or `_side`, `_mini`. */
    file: string;
    back: string;
    side: string;
    mini: string;
    /** Where the side pieces take over, in metres from the middle. */
    half: number;
    low: Low[];
    beside: Beside[];
    /** What moves and shines in a piece; `k` sizes the glows. */
    move: (o: THREE.Object3D, k: number) => Live;
}

const SCENERY: Partial<Record<WorldId, Scenery>> = {
    bedtime: {
        file: 'bedtime-room',
        back: 'room_back',
        side: 'room_wall',
        mini: 'room_mini',
        half: 5.5,
        low: [
            ['room_rug', 0, 0.62, 0, 1.15],
            ['room_slippers', 92, 0.62, -0.25],
            ['room_blanket', -165, 0.97, 0.12],
            ['room_blanket', 190, 1, -0.1],
        ],
        beside: [
            ['room_cushion', -1.75, 0.4, 0.35],
            ['room_plush', 1.85, 0.62, -0.5],
            ['prop_toybox', -2.2, 0.9, 0.5],
            ['room_lamp', 2.1, 0.9, -0.35],
            ['prop_stars', -3.4, 0.2, 0.3],
            ['prop_bookcase', 3.3, 0.18, -0.35],
        ],
        move: (o, k) => all(glow(o, 'moon', '#b9c4ff', 2.3 * k, 0.6, 0.7), glow(o, 'lamp', '#ffb04a', 2.6 * k, 0.75, 1.5), twinkle(o)),
    },
    space: {
        file: 'space-base',
        back: 'space_back',
        side: 'space_side',
        mini: 'space_mini',
        half: 5.5,
        low: [
            ['space_rover', 100, 0.55, -0.35],
            ['space_mound', -165, 1, 0.1],
            ['space_mound', 195, 1.02, -0.15],
        ],
        beside: [
            ['space_flag', -1.7, 0.4, 0.3],
            ['space_crystals', 1.7, 0.6, -0.3],
            ['prop_satellite', -2.3, 0.9, 0.5],
            ['space_crater', 2.5, 0.9, 0],
            ['prop_alienplant', 3.2, 0.25, -0.3],
            ['space_crater', -3.6, 0.2, 1],
        ],
        move: (o, k) =>
            all(
                glow(o, 'planet', '#ff9d8a', 2.2 * k, 0.28, 0.6),
                glow(o, 'beacon', '#5ff0ff', 1.3 * k, 0.8, 2.6, 0.45),
                twinkle(o),
                each(o, ['planet'], (p, t) => p.rotation.set(0, 0, Math.sin(t * 0.5) * 0.1)),
                each(o, ['dish'], (p, t) => (p.rotation.y = Math.sin(t * 0.45) * 0.9)),
                each(o, ['flag'], (p, t) => (p.rotation.y = Math.sin(t * 2.2) * 0.22)),
            ),
    },
    gothic: {
        file: 'gothic-hall',
        back: 'hall_back',
        side: 'hall_side',
        mini: 'hall_mini',
        half: 5.5,
        low: [
            ['hall_carpet', 0, 0.62, 0, 1.15],
            ['hall_pumpkins', 100, 0.6, -0.2],
            ['hall_web', -165, 1, 0.1],
            ['hall_web', 195, 1.02, -0.15],
        ],
        beside: [
            ['hall_ghost', -1.6, 0.4, 0.4],
            ['hall_books', 1.7, 0.45, -0.3],
            ['hall_cauldron', -2.2, 0.9, 0.3],
            ['prop_pumpkin', 2.2, 0.9, -0.4],
            ['prop_organ', 3.4, 0.2, -0.35],
            ['prop_candelabra', -3.4, 0.2, 0.3],
        ],
        move: (o, k) =>
            all(
                glow(o, 'flame_1', '#ff7a1e', 2.2 * k, 0.4, 5.3, 0.2, 0.2 * k),
                ...[1, 2, 3].map((i) => glow(o, `candle_${i}`, '#ffb347', 0.95 * k, 0.55, 4 + i * 1.3, 0.15, 0.08 * k)),
                glow(o, 'pumpkin_light', '#ff9a2e', 1.1 * k, 0.4, 3.7, 0.3),
                glow(o, 'glass', '#b07bff', 3.4 * k, 0.16, 0.6, 0.3),
                each(o, ['flame_1', 'flame_2', 'flame_3'], (p, t, i) => flicker(p, t * 7 + i * 2.4, 0.16)),
                each(o, ['candle_1', 'candle_2', 'candle_3'], (p, t, i) => flicker(p, t * 5 + i * 1.7, 0.1)),
                each(o, ['bubble_1', 'bubble_2', 'bubble_3'], (p, t, i) => p.scale.setScalar(0.35 + 0.75 * Math.abs(Math.sin(t * (1.1 + i * 0.3) + i * 1.3)))),
            ),
    },
    robots: {
        file: 'robots-factory',
        back: 'factory_back',
        side: 'factory_side',
        mini: 'factory_mini',
        half: 6,
        low: [
            ['factory_plate', 0, 0.62, 0, 1.15],
            ['factory_robot', 96, 0.6, -0.3],
            ['factory_pipes', -170, 1, 0.1],
            ['factory_pipes', 195, 1.02, Math.PI - 0.1],
        ],
        beside: [
            ['factory_cogs', -1.7, 0.4, 0.4],
            ['factory_toolbox', 1.7, 0.42, -0.4],
            ['prop_battery', -2.2, 0.9, 0.5],
            ['prop_robotarm', 2.3, 0.9, -0.5],
            ['prop_console', 3.3, 0.2, -0.4],
            ['prop_conveyor', -3.5, 0.15, 0.4],
        ],
        move: (o, k) =>
            all(
                glow(o, 'mouth', '#ff7a1e', 1.3 * k, 0.32, 3.1, 0.3),
                glow(o, 'beacon', '#ff9a2e', 1.2 * k, 0.7, 3.4, 0.5),
                each(o, ['key'], (p, t) => (p.rotation.z = t * 1.6)),
                gears(o),
                belt(o),
            ),
    },
};

/** Part of the ground itself: sunk a little, so that no edge shows. */
const MELTS = new Set(['space_crater', 'space_mound', 'space_flag']);

const all =
    (...lives: (Live | null)[]): Live =>
    (time) =>
        lives.forEach((l) => l?.(time));

function each(o: THREE.Object3D, names: string[], f: (p: THREE.Object3D, time: number, i: number) => void): Live | null {
    const parts = names.map((n) => findPart(o, n)).filter((p) => !!p);
    return parts.length ? (time) => parts.forEach((p, i) => f(p, time, i)) : null;
}

/** The factory's gears, meshed: 11, 9 and 8 teeth on the wall, 9 and 7 on the toy. */
function gears(o: THREE.Object3D): Live | null {
    const teeth = findPart(o, 'gear_3') ? [11, 9, 8] : [9, 7];
    return each(
        o,
        teeth.map((_, i) => `gear_${i + 1}`),
        (p, t, i) => (p.rotation.z = (i ? -teeth[0] / teeth[i] : 1) * t * 0.55),
    );
}

/** What rides on the conveyor belt goes into one hatch and comes back out of the other. */
function belt(o: THREE.Object3D): Live | null {
    const END = 1.9;
    const GAP = 0.95;
    return each(o, ['item_1', 'item_2', 'item_3', 'item_4'], (p, t, i) => (p.position.x = ((t * 0.32 + (i + 0.5) * GAP) % (END * 2)) - END));
}

/** A flame standing on its wick: taller and thinner, then shorter and rounder. */
function flicker(p: THREE.Object3D, t: number, by: number): void {
    const u = (Math.sin(t) + Math.sin(t * 1.73 + 1) * 0.6) / 1.6;
    p.scale.set(1 - u * by * 0.5, 1 + u * by, 1 - u * by * 0.5);
    p.rotation.z = Math.sin(t * 0.61) * by * 0.6;
}

const twinkle = (o: THREE.Object3D): Live | null =>
    each(
        o,
        [1, 2, 3, 4, 5, 6].map((i) => `star_${i}`),
        (s, t, i) => s.scale.setScalar(1 + 0.28 * Math.sin(t * (1.5 + i * 0.23) + i * 1.9)),
    );

let glowTex: THREE.Texture | null = null;
/** A soft round glow that fades to nothing. */
function glowTexture(): THREE.Texture {
    if (glowTex) return glowTex;
    const cv = document.createElement('canvas');
    cv.width = cv.height = 128;
    const ctx = cv.getContext('2d')!;
    const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    for (const [at, a] of [
        [0, 0.75],
        [0.25, 0.42],
        [0.55, 0.14],
        [1, 0],
    ])
        g.addColorStop(at, `rgba(255,255,255,${a})`);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
    glowTex = new THREE.CanvasTexture(cv);
    return glowTex;
}

/** A halo round something that shines (`up` from its origin), breathing at `pace` by `swing` of its strength. */
function glow(o: THREE.Object3D, name: string, color: string, size: number, power: number, pace: number, swing = 0.1, up = 0): Live | null {
    const of = findPart(o, name);
    if (!of) return null;
    const mat = new THREE.SpriteMaterial({ map: glowTexture(), color, transparent: true, opacity: power, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending });
    const s = new THREE.Sprite(mat);
    s.scale.setScalar(size);
    s.position.y = up;
    s.renderOrder = 4;
    of.add(s);
    return (time) => void (mat.opacity = power * (1 - swing + swing * Math.sin(time * pace)));
}

function piece(file: string, name: string): THREE.Object3D | null {
    const g = model(file);
    const o = (g ? namedRoot(g, name) : null)?.clone(true) ?? null;
    o?.traverse((n) => {
        // the furnace's fire: deep orange under the game's light, or its bars look like teeth
        const m = (n as THREE.Mesh).material as THREE.MeshStandardMaterial | undefined;
        if (m?.name !== 'glow_fire') return;
        m.color.set('#ff5a14');
        m.emissive.set('#ff4a00');
        m.emissiveIntensity = 0.55;
    });
    return o;
}

/** The .glb a world's scenery comes in, if it has its own. */
export const sceneryFile = (world: WorldId): string | null => (world === 'medieval' ? 'medieval-castle' : (SCENERY[world]?.file ?? null));

/** The same idea as a toy, for the world's island on the level list. */
export function toyScenery(world: WorldId): { o: THREE.Object3D; live: Live } | null {
    const s = SCENERY[world];
    const o = s && piece(s.file, s.mini);
    return o ? { o, live: s.move(o, 0.55) } : null;
}

/** Everything around the board; `add` puts each piece in the scene. Null if the world has none (or not yet). */
export function dressScenery(world: WorldId, c: Courtyard, fromKit: (n: string) => THREE.Object3D | null, add: (o: THREE.Object3D) => void): Live | null {
    const set = SCENERY[world];
    const back = set && piece(set.file, set.back);
    if (!back) return null;
    const { W, D } = c;
    const s = fitPage(back, c);
    const z = -D / 2 - 0.8; // the visitors pass between it and the board
    back.position.set(0, FLOOR, z);
    const lives = [set.move(back, 1)];
    add(back);
    for (let x = set.half + 1; (x - 1) * s < c.view / 2; x += 2) {
        for (const side of [-1, 1]) {
            const more = piece(set.file, set.side);
            if (!more) break;
            fitPage(more, c);
            more.position.set(side * x * s, FLOOR, z);
            add(more);
        }
    }

    const put = (name: string, x: number, at: number, turn: number, size: number): void => {
        const o = piece(set.file, name) ?? fromKit(name);
        if (!o) return;
        o.position.set(x, MELTS.has(name) ? FLOOR - 0.035 : FLOOR, at);
        o.rotation.y = turn;
        o.scale.setScalar(size);
        lives.push(set.move(o, 1));
        add(o);
    };
    for (const [name, px, down, turn, size = 1] of set.low) {
        const p = c.ground(c.vw / 2 + px, c.low + (c.vh - c.low) * down);
        put(name, p.x, p.z, turn, s * size);
    }
    for (const [name, off, along, turn] of set.beside) put(name, Math.sign(off) * (W / 2) + off, (along - 0.5) * D, turn, 1);
    return all(...lives);
}
