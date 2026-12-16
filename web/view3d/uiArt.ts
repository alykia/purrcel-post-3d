/**
 * UiArt: the toy pieces of the level screen that sit behind the buttons (the machine toolbox, the
 * shelf the incoming cats wait on) drawn as pictures from 3D pieces, so they match the board and
 * fit any phone width and any number of compartments.
 *
 * Pieces come from `<world>-ui.glb` (Astra); a world without one yet borrows its own board rails
 * and corner caps, with plain panels in between.
 *
 * Same camera tilt as the board:  screen x = K * X,  screen y = K * (Z sin e - Y cos e).
 */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { WorldDef, WorldId } from '../../scripts/DATA_Worlds';
import { loadModel, model, namedRoot } from './assets';
import { softMat } from './palette';
import { shadowed } from './scene';
import type { Thumbs } from './thumbs';

/** Worlds whose own level-screen pieces are finished. */
const UI_READY: WorldId[] = ['workshop', 'garden', 'bedtime', 'space', 'gothic', 'robots', 'medieval'];

/** CSS px per metre in these pictures. */
const K = 62;
const E = (56 * Math.PI) / 180;
const SIN = Math.sin(E);
const COS = Math.cos(E);

/** Room above the toolbox's inside for its back rail and caps, and below it for its front (CSS px). */
export const BOX_TOP = 26;
export const BOX_FOOT = 36;
/** From the shelf's bottom edge up to where the cats sit (CSS px). */
export const SHELF_SEAT = 17;
const SHELF_H = 42;

export function loadUi(w: WorldDef): void {
    void loadModel('workshop-ui'); // the alarm lamp and the pointing paw are shared by every world
    void loadModel('moments'); // the pause pillow and its cat, the world badges, the courier's kit
    if (UI_READY.includes(w.id)) void loadModel(`${w.id}-ui`);
}

/** A piece shared by every world (null until its model is in). */
export function sharedPiece(name: string): THREE.Object3D | null {
    for (const file of ['workshop-ui', 'moments']) {
        const o = model(file)?.scene.children.find((c) => c.name === name);
        if (o) return o.clone(true);
    }
    return null;
}

/** A world's badge: with the shared pieces, or (for worlds added later) with its own. */
export function badgeOf(id: WorldId): THREE.Object3D | null {
    const ui = model(`${id}-ui`);
    return sharedPiece(`badge_${id}`) ?? (ui ? (namedRoot(ui, `badge_${id}`)?.clone(true) ?? null) : null);
}

/** Give a piece's named materials new colours (on its own copies). */
function dye(o: THREE.Object3D, colors: Record<string, string>): void {
    o.traverse((n) => {
        const m = n as THREE.Mesh;
        if (!m.isMesh) return;
        const c = colors[(m.material as THREE.Material).name];
        if (c) {
            const mat = (m.material as THREE.MeshStandardMaterial).clone();
            mat.color.set(c);
            m.material = mat;
        }
    });
}

/** A darker version of a colour (k = 1 keeps it). */
function deeper(hex: string, k: number): string {
    return `#${new THREE.Color(hex).multiplyScalar(k).getHexString()}`;
}

class Pieces {
    private ui;
    private kit;
    constructor(private w: WorldDef) {
        this.ui = UI_READY.includes(w.id) ? model(`${w.id}-ui`) : null;
        this.kit = model(`${w.id}-kit`) ?? model('workshop-kit');
    }

    get(name: string): THREE.Object3D {
        const own = this.ui ? namedRoot(this.ui, name) : null;
        if (own) return own.clone(true);
        const frame = this.w.theme.frame;
        const kitName = name === 'tb_edge' ? 'frame_edge' : name === 'tb_corner' ? 'frame_corner' : '';
        const borrowed = kitName && this.kit ? namedRoot(this.kit, kitName) : null;
        if (borrowed) {
            const g = new THREE.Group();
            const o = borrowed.clone(true);
            if (name === 'tb_edge') o.scale.set(1, 1, 0.7);
            else o.scale.setScalar(0.9);
            g.add(o);
            return g;
        }
        const slab = (sx: number, sy: number, sz: number, x: number, y: number, z: number, col: string) => {
            const g = new THREE.Group();
            const m = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), softMat(col, 0.65));
            m.position.set(x, y, z);
            g.add(m);
            return g;
        };
        switch (name) {
            case 'tb_edge':
                return slab(1, 0.3, 0.17, 0, 0.11, 0.085, frame);
            case 'tb_floor':
                return slab(1, 0.1, 1, 0, -0.05, 0, deeper(frame, 0.78));
            case 'tb_divider':
                return slab(0.08, 0.2, 1, 0, 0.1, 0, frame);
            case 'tb_lip':
                return slab(1, 0.45, 0.06, 0, -0.225, -0.03, deeper(frame, 0.88));
            case 'shelf_mid':
                return slab(1, 0.2, 0.62, 0, -0.1, 0, frame);
            case 'shelf_end': {
                const g = new THREE.Group();
                const m = new THREE.Mesh(new RoundedBoxGeometry(0.5, 0.2, 0.62, 4, 0.09), softMat(frame, 0.65));
                m.position.set(0, -0.1, 0);
                g.add(m);
                return g;
            }
        }
        return new THREE.Group();
    }
}

function stage(w: WorldDef, span: number): THREE.Scene {
    const s = new THREE.Scene();
    const t = w.theme;
    const hemi = new THREE.HemisphereLight(t.hemiSky, t.hemiGround, 1.9);
    const sun = new THREE.DirectionalLight(t.sun, t.sunPower);
    sun.position.set(-span * 0.5, span * 1.3, span * 0.75);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    sun.shadow.bias = -0.0006;
    sun.shadow.normalBias = 0.02;
    const c = sun.shadow.camera;
    c.left = c.bottom = -span;
    c.right = c.top = span;
    c.far = span * 5;
    const fill = new THREE.DirectionalLight(t.hemiSky, 0.5);
    fill.position.set(span, span * 0.6, span);
    s.add(hemi, sun, sun.target, fill);
    return s;
}

/** Orthographic camera showing cssW x cssH px, with world (0, 0, 0) at (cssW / 2, originY). */
function camera(cssW: number, cssH: number, originY: number): THREE.OrthographicCamera {
    const cam = new THREE.OrthographicCamera(-cssW / 2 / K, cssW / 2 / K, originY / K, -(cssH - originY) / K, 0.1, 100);
    cam.position.set(0, SIN * 40, COS * 40);
    cam.lookAt(0, 0, 0);
    cam.updateProjectionMatrix();
    return cam;
}

function put(dst: HTMLCanvasElement, shot: HTMLCanvasElement, w: number, h: number): void {
    dst.width = shot.width;
    dst.height = shot.height;
    dst.style.width = `${w}px`;
    dst.style.height = `${h}px`;
    dst.getContext('2d')!.drawImage(shot, 0, 0);
}

/** The toolbox: one open box, `n` compartments of height trayH (CSS px). */
export function paintToolbox(dst: HTMLCanvasElement, thumbs: Thumbs, w: WorldDef, width: number, trayH: number, n: number, badge = false): void {
    const p = new Pieces(w);
    const half = width / 2 / K - 0.28; // the corner caps stick out past the rails
    const W = half * 2;
    const D = trayH / K / SIN;
    const s = stage(w, Math.max(W, D));
    const add = (name: string, x: number, z: number, o: { sx?: number; sz?: number; rot?: number } = {}) => {
        const g = new THREE.Group();
        g.add(p.get(name));
        g.scale.set(o.sx ?? 1, 1, o.sz ?? 1);
        g.rotation.y = o.rot ?? 0;
        g.position.set(x, 0, z);
        shadowed(g);
        s.add(g);
    };
    const cell = W / n;
    // a tall box repeats the floor instead of stretching its planks and seams
    const rows = Math.max(1, Math.round(D / 1.25));
    const deep = (D + 0.04) / rows;
    for (let i = 0; i < n; i++) for (let j = 0; j < rows; j++) add('tb_floor', -half + cell * (i + 0.5), -0.02 + deep * (j + 0.5), { sx: cell, sz: deep });
    for (let i = 1; i < n; i++) add('tb_divider', -half + cell * i, D / 2, { sz: D });
    add('tb_edge', 0, 0, { sx: W, rot: Math.PI }); // back
    add('tb_edge', 0, D, { sx: W }); // front
    add('tb_edge', -half, D / 2, { sx: D, rot: -Math.PI / 2 });
    add('tb_edge', half, D / 2, { sx: D, rot: Math.PI / 2 });
    add('tb_lip', 0, D + 0.15, { sx: W + 0.3 });
    const r = 0.085;
    for (const x of [-half - r, half + r]) for (const z of [-r, D + r]) add('tb_corner', x, z);
    const crest = badge ? badgeOf(w.id) : null;
    if (crest) {
        // the world's badge on the back rail, leaning back to face the player
        crest.rotation.x = -0.9;
        crest.position.set(0, 0.42, 0.09);
        crest.scale.setScalar(0.95);
        shadowed(crest);
        s.add(crest);
    }
    const h = BOX_TOP + trayH + BOX_FOOT;
    put(dst, thumbs.picture(s, camera(width, h, BOX_TOP), width, h), width, h);
}

/** The shelf the incoming cats sit on, `width` CSS px wide. */
export function paintShelf(dst: HTMLCanvasElement, thumbs: Thumbs, w: WorldDef, width: number): void {
    const p = new Pieces(w);
    const W = width / K - 0.5;
    const s = stage(w, Math.max(2, W));
    const mid = new THREE.Group();
    mid.add(p.get('shelf_mid'));
    mid.scale.x = W;
    const right = new THREE.Group();
    right.add(p.get('shelf_end'));
    right.position.x = W / 2;
    const left = right.clone(true);
    left.position.x = -W / 2;
    left.rotation.y = Math.PI; // the end piece is the same front and back
    for (const g of [mid, right, left]) {
        shadowed(g);
        s.add(g);
    }
    put(dst, thumbs.picture(s, camera(width, SHELF_H, SHELF_H / 2 - 3), width, SHELF_H), width, SHELF_H);
}

/** The helper cat's pointing paw (points left). Null until the model is in. */
export function paintPaw(dst: HTMLCanvasElement, thumbs: Thumbs, w: WorldDef): boolean {
    const paw = sharedPiece('peek_paw');
    if (!paw) return false;
    const s = stage(w, 2);
    paw.traverse((o) => {
        const m = o as THREE.Mesh;
        if (m.isMesh && (m.material as THREE.Material).name === 'tint_cat') m.material = softMat('#fff6ea', 0.7);
    });
    paw.position.x = 0.28;
    s.add(paw);
    put(dst, thumbs.picture(s, camera(46, 24, 12), 46, 24), 46, 24);
    return true;
}

/** Orthographic camera looking straight at the front of something upright, `k` px per metre. */
function frontCamera(cssW: number, cssH: number, k: number, originX: number, originY: number): THREE.OrthographicCamera {
    const cam = new THREE.OrthographicCamera(-originX / k, (cssW - originX) / k, originY / k, -(cssH - originY) / k, 0.1, 60);
    cam.position.set(0, 0, 30);
    cam.updateProjectionMatrix();
    return cam;
}

/** Lights for something seen from the front. */
function frontStage(w: WorldDef, span: number): THREE.Scene {
    const s = stage(w, span);
    const sun = s.children.find((o) => (o as THREE.DirectionalLight).castShadow)!;
    sun.position.set(-span * 0.6, span * 1.1, span * 1.5);
    return s;
}

/** Pillow colours: the world's own, light enough for the buttons and dark enough for white words. */
const PILLOW: Record<WorldId, [cloth: string, piping: string, stitch: string]> = {
    workshop: ['#e58a3c', '#f6b36b', '#ffe3bd'],
    garden: ['#5fa84a', '#a8d977', '#f4ffd9'],
    bedtime: ['#7f57d0', '#a987ee', '#d9c8ff'],
    space: ['#6a55cf', '#67d7f0', '#c9f4ff'],
    gothic: ['#9c2448', '#d8577c', '#ffc6d6'],
    robots: ['#5f86b4', '#a9c8e6', '#eaf4ff'],
    medieval: ['#3f63b8', '#f0c04a', '#ffe9a8'],
};

/** How far the pillow's rim reaches past the card (CSS px). */
const PILLOW_OUT = 18;

/** The pause card: a stitched pillow with the world's badge in each corner. */
export function paintPillow(dst: HTMLCanvasElement, thumbs: Thumbs, w: WorldDef, width: number, height: number): void {
    const W = width + PILLOW_OUT * 2;
    const H = height + PILLOW_OUT * 2;
    const [cloth, piping, stitch] = PILLOW[w.id];
    const s = frontStage(w, 4);
    const own = sharedPiece('pause_pillow');
    if (own) {
        dye(own, { tint_pillow: cloth, tint_piping: piping, tint_stitch: stitch });
        own.scale.set(W / K / 5.06, H / K / 5.06, 1);
        s.add(own);
    } else {
        const m = new THREE.Mesh(new RoundedBoxGeometry((W - 12) / K, (H - 12) / K, 0.4, 5, 0.19), softMat(cloth, 0.8));
        s.add(m);
    }
    const inset = 43 / K;
    for (const x of [-1, 1]) {
        for (const y of [-1, 1]) {
            const b = badgeOf(w.id);
            if (!b) continue;
            b.position.set(x * (W / 2 / K - inset), y * (H / 2 / K - inset), 0.42);
            b.scale.setScalar(0.72);
            b.rotation.z = x * y * 0.16;
            shadowed(b);
            s.add(b);
        }
    }
    put(dst, thumbs.picture(s, frontCamera(W, H, K, W / 2, H / 2), W, H), W, H);
}

/** The cat asleep on the pillow's top edge, in three layers so it can breathe and sway its tail. */
export function paintNapCat(dst: { tail: HTMLCanvasElement; body: HTMLCanvasElement; head: HTMLCanvasElement }, thumbs: Thumbs, w: WorldDef, width: number): boolean {
    const cat = sharedPiece('nap_cat');
    if (!cat) return false;
    const k = width / 3.3;
    const h = k * 2.5;
    for (const [name, cv] of Object.entries(dst)) {
        const s = frontStage(w, 3);
        const part = sharedPiece('nap_cat')!;
        for (const c of [...part.children]) if ((c.name === 'tail' || c.name === 'body' ? c.name : 'head') !== name) part.remove(c);
        s.add(part);
        put(cv, thumbs.picture(s, frontCamera(width, h, k, width / 2, k * 1.4), width, h), width, h);
        const pivot = part.children.find((c) => c.name === name)?.position ?? new THREE.Vector3();
        cv.style.transformOrigin = `${width / 2 + pivot.x * k}px ${k * 1.4 - pivot.y * k}px`;
    }
    return true;
}
