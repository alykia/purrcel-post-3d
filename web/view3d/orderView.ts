/**
 * OrderView: what one delivery spot is waiting for, shown properly. Every cat of the order stands
 * full size in front of the dimmed board, turning a little from side to side, one row per kind.
 * Drawn as an extra pass over the board by View3D; the words are in the page (#order).
 */
import * as THREE from 'three';
import { CatAttrs } from '../../scripts/DATA_Cats';
import { WorldDef } from '../../scripts/DATA_Worlds';
import { CatRig, GEAR_SCALE } from './catRig';
import { softMat } from './palette';

/** One kind of cat: how many, and the space they have on the page (px). */
export interface OrderRow {
    cat: CatAttrs;
    count: number;
    x: number;
    y: number;
    w: number;
    h: number;
}

export interface OrderSpec {
    world: WorldDef;
    /** The spot's own colour (its A / B / C tag): the cats stand on it. */
    tag: string;
    rows: OrderRow[];
}

const ELEV = 20 * (Math.PI / 180);
/** Seconds to open and to close. */
const OPEN = 0.5;
const CLOSE = 0.16;

/** Room one cat needs, in world units: wide enough for its wings as it turns. */
function room(a: CatAttrs): { w: number; h: number } {
    const s = GEAR_SCALE[a.size];
    const g = a.gear ?? [];
    const wide = g.includes('wings') ? 1.2 : g.includes('cloak') ? 1 : 0.88;
    const tall = g.includes('crown') || g.includes('antenna') || a.form === 'robot' ? 1.06 : a.form ? 0.98 : 0.88;
    return { w: wide * s * (a.fluffy ? 1.2 : 1), h: tall * s * (a.fluffy ? 1.12 : 1) };
}

export class OrderView {
    private scene = new THREE.Scene();
    private cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 100);
    private veil: THREE.Mesh;
    private veilScene = new THREE.Scene();
    private veilCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    private sun: THREE.DirectionalLight;
    private cats: { rig: CatRig; stand: THREE.Mesh; a: CatAttrs; row: number; nth: number; seed: number }[] = [];
    private disc = new THREE.CylinderGeometry(0.4, 0.43, 0.07, 48);
    private t = 0;
    private closing = -1;

    constructor(private spec: OrderSpec, private still: boolean) {
        const T = spec.world.theme;
        const night = new THREE.Color(T.frame).multiplyScalar(0.1);
        this.veil = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.MeshBasicMaterial({ color: night, transparent: true, opacity: 0, depthTest: false, depthWrite: false, toneMapped: false }));
        this.veilScene.add(this.veil);
        // the same light as the icons, so colours can be compared
        const hemi = new THREE.HemisphereLight('#fff7ee', '#d9b38c', 2.1);
        this.sun = new THREE.DirectionalLight('#fff2dc', 2);
        this.sun.castShadow = true;
        this.sun.shadow.mapSize.set(1024, 1024);
        this.sun.shadow.bias = -0.0006;
        this.sun.shadow.normalBias = 0.015;
        this.sun.shadow.radius = 4;
        this.scene.add(hemi, this.sun, this.sun.target);
        const tint = softMat(spec.tag, 0.5);
        spec.rows.forEach((r, row) => {
            for (let nth = 0; nth < r.count; nth++) {
                const rig = new CatRig();
                const stand = new THREE.Mesh(this.disc, tint);
                stand.receiveShadow = true;
                this.scene.add(rig.root, stand);
                this.cats.push({ rig, stand, a: r.cat, row, nth, seed: this.cats.length * 1.7 + 0.4 });
            }
        });
        this.cam.position.set(0, Math.sin(ELEV) * 20, Math.cos(ELEV) * 20);
        this.cam.lookAt(0, 0, 0);
    }

    /** The page changed size. */
    moveTo(rows: OrderRow[]): void {
        this.spec.rows = rows;
    }

    close(): void {
        if (this.closing < 0) this.closing = 0;
    }

    get done(): boolean {
        return this.closing >= (this.still ? 0 : CLOSE);
    }

    dispose(): void {
        for (const c of this.cats) c.rig.dispose();
        this.disc.dispose();
        this.sun.dispose();
    }

    render(r: THREE.WebGLRenderer, vw: number, vh: number, time: number, dt: number): void {
        this.t += dt;
        if (this.closing >= 0) this.closing += dt;
        const out = this.closing < 0 ? 1 : Math.max(0, 1 - this.closing / CLOSE);
        const { rows } = this.spec;
        // px per world unit: one scale for everybody, so a small cat looks small next to a big one
        let px = Infinity;
        for (const q of rows) {
            const need = room(q.cat);
            px = Math.min(px, q.w / (need.w * q.count), q.h / need.h);
        }
        px = Math.min(px, vw * 0.8);
        const cam = this.cam;
        cam.left = -vw / 2 / px;
        cam.right = vw / 2 / px;
        cam.top = vh / 2 / px;
        cam.bottom = -vh / 2 / px;
        cam.updateProjectionMatrix();
        // rows are spread over the plane that faces the camera; each cat still stands upright
        const upY = Math.cos(ELEV);
        const upZ = -Math.sin(ELEV);
        let span = 1;
        for (const c of this.cats) {
            const q = rows[c.row];
            const need = room(c.a);
            const u = this.still ? 1 : Math.max(0, Math.min(1, (this.t - (c.row * 0.07 + c.nth * 0.05)) / OPEN));
            const k = (u >= 1 ? 1 : 1 - Math.pow(2, -9 * u) * Math.cos(u * 8.2)) * out;
            const X = (q.x + q.w / 2 - vw / 2) / px + (c.nth - (q.count - 1) / 2) * need.w;
            // the stand sits at the bottom of the row
            const V = (vh / 2 - (q.y + q.h)) / px + 0.2 * GEAR_SCALE[c.a.size];
            const Y = V * upY;
            const Z = V * upZ;
            span = Math.max(span, Math.abs(X) + 1, Math.abs(V) + 1);
            const s = GEAR_SCALE[c.a.size];
            c.stand.position.set(X, Y - 0.035, Z);
            c.stand.scale.set(s * Math.max(0.001, k), 1, s * Math.max(0.001, k));
            const hop = this.still ? 0 : Math.max(0, Math.sin(time * 3.2 + c.seed * 2)) * 0.02;
            c.rig.update(
                {
                    key: '', X, Y: Y + hop, Z, heading: this.still ? 0.3 : Math.sin(this.t * 1.1 + c.nth * 0.5 + 0.35) * 0.75,
                    attrs: c.a, bob: 0, walk: 0, mood: null, squash: 0, rot: 0, alpha: 1, seed: c.seed, scale: Math.max(0.001, k), belly: 0, air: false, breathe: !this.still,
                },
                time,
                dt,
            );
        }
        this.sun.position.set(-3, 6, 5).multiplyScalar(1.5);
        const sc = this.sun.shadow.camera;
        if (sc.top !== span) {
            sc.left = sc.bottom = -span;
            sc.right = sc.top = span;
            sc.near = 0.5;
            sc.far = 24;
            sc.updateProjectionMatrix();
        }
        (this.veil.material as THREE.MeshBasicMaterial).opacity = 0.78 * Math.min(1, this.still ? 1 : this.t / 0.2) * out;
        r.render(this.veilScene, this.veilCam);
        r.clearDepth();
        r.shadowMap.needsUpdate = true;
        r.render(this.scene, cam);
    }
}
