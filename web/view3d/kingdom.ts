/**
 * The Kingdom of Meowlot's surroundings: the castle that rises behind the board (composed around the
 * buttons, the title and the shelf, so it keeps the same place on every phone), and its courtyard.
 * Models in medieval-castle.glb.
 */
import * as THREE from 'three';
import { model, namedRoot } from './assets';

export interface Courtyard {
    /** Board size (m). */
    W: number;
    D: number;
    /** Camera elevation (radians), page width in metres. */
    elev: number;
    view: number;
    /** Page px -> a spot on the ground around the board. */
    ground: (px: number, py: number) => { x: number; z: number };
    /** Page size, and the top of the row of buttons under the tray (px). */
    vw: number;
    vh: number;
    low: number;
}

/** What moves in a world's surroundings, at a given time. */
export type Live = (time: number) => void;

/** The backdrops were composed for this camera, on a page this many metres wide. */
const ELEV = (56 * Math.PI) / 180;
const PAGE = 8;
/** The ground around the board. */
export const FLOOR = -0.3;

/** Scales a backdrop: the same size on the page whatever the tiles' size, as tall whatever the camera's tilt. */
export function fitPage(o: THREE.Object3D, c: Courtyard): number {
    const s = Math.min(c.view, c.W + 1.5) / PAGE;
    o.scale.set(s, (s * Math.cos(ELEV)) / Math.cos(c.elev), (s * Math.sin(ELEV)) / Math.sin(c.elev));
    return s;
}

/** A piece of the castle file, its pennants ready to wave. */
export function castlePiece(name: string): THREE.Object3D | null {
    const g = model('medieval-castle');
    return (g ? namedRoot(g, name) : null)?.clone(true) ?? null;
}

/** The pennants in the wind. */
export function waveFlags(castle: THREE.Object3D, time: number): void {
    for (const o of castle.children) {
        const tag = (o.userData as { part?: string }).part ?? o.name;
        if (tag.startsWith('flag')) o.rotation.y = Math.sin(time * 2.3 + o.position.x * 1.7) * 0.28 + Math.sin(time * 5.1 + o.position.x) * 0.08;
    }
}

/** Everything around the board; `add` puts each piece in the scene. Null until the model is there. */
export function dressKingdom(c: Courtyard, fromKit: (n: string) => THREE.Object3D | null, add: (o: THREE.Object3D) => void): Live | null {
    const castle = castlePiece('castle');
    if (!castle) return null;
    const { W, D } = c;
    const s = fitPage(castle, c);
    castle.position.set(0, FLOOR, -D / 2 - 0.5);
    add(castle);

    const put = (name: string, x: number, z: number, turn = 0, size = s): void => {
        const o = castlePiece(name) ?? fromKit(name);
        if (!o) return;
        o.position.set(x, FLOOR, z);
        o.rotation.y = turn;
        o.scale.setScalar(size);
        add(o);
    };
    // under the tray, beside the paw
    const cart = c.ground(c.vw / 2 + 90, c.low + (c.vh - c.low) * 0.55);
    put('scn_cart', cart.x, cart.z, 0.35);
    // paving here and there
    for (const [px, py, turn] of [
        [c.vw / 2 - 150, c.low + 20, 0.1],
        [c.vw / 2 + 60, c.low + 36, -0.15],
        [c.vw / 2 - 60, c.vh - 12, 0.2],
        [c.vw / 2 + 175, c.vh - 8, 0.05],
    ]) {
        const p = c.ground(px, py);
        put('scn_cobbles', p.x, p.z, turn);
    }
    // down both sides: bushes peek in on a phone, the rest is for wider screens
    const side = W / 2;
    put('scn_bush', -side - 0.72, -D * 0.12, 0.3, 0.8);
    put('scn_bush', side + 0.74, D * 0.2, -0.4, 0.85);
    put('scn_dummy', -side - 1.75, -D / 2 + 1.1, 0.35, 1);
    put('scn_well', side + 1.8, -D / 2 + 1.3, -0.3, 1);
    put('prop_tent', -side - 2.1, D / 2 - 0.6, 0.5, 1);
    put('scn_barrels', side + 1.7, D / 2 - 0.5, -0.4, 1);
    put('prop_tree', -side - 3.4, 0.2, 0, 1);
    put('prop_tree', side + 3.5, D / 2 - 1.6, 0.8, 1);
    put('prop_shields', side + 3.3, -D / 2 + 0.9, -0.35, 1);
    return (time) => waveFlags(castle, time);
}
