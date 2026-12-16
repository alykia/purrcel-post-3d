/**
 * CloseUp: the win moment. One delivery spot grows out of the board to fill the screen, with its
 * cats inside, happy (or fast asleep in a bed), while the board behind goes dim. The cats can be
 * petted (petting.ts): they stop hopping, lean into the hand and tremble with purring.
 * Drawn as an extra pass over the board by View3D.
 */
import * as THREE from 'three';
import { CatAttrs } from '../../scripts/DATA_Cats';
import { WorldDef } from '../../scripts/DATA_Worlds';
import { model, namedRoot } from './assets';
import { CatRig, GEAR_SCALE } from './catRig';
import { destSeat, shadowed, standInDest, tint } from './scene';

export interface CloseUpSpec {
    world: WorldDef;
    cats: CatAttrs[];
    /** The spot's own colour (its A / B / C tag). */
    tag: string;
    /** Where the spot is on the page now, and its tile width (px). */
    from: { x: number; y: number; px: number };
    /** Where it should end up: its centre and width (px). */
    to: { x: number; y: number; px: number };
}

interface Seated {
    rig: CatRig;
    a: CatAttrs;
    x: number;
    z: number;
    s: number;
    seed: number;
    /** Petting: when it was last stroked, how much it is into it (0..1), where the hand is (-1..1 across it), and when it last jumped for joy. */
    strokedAt: number;
    love: number;
    hand: number;
    joyAt: number;
    /** Its middle on the page and how far it reaches (px), as last drawn. */
    at: { x: number; y: number; r: number };
}

const ELEV = 46 * (Math.PI / 180);
/** Extra height, so faces clear the front of the spot at this lower camera. */
const LIFT: Partial<Record<WorldDef['dest'], number>> = { box: 0.24, basket: 0.2, coffin: 0.16, bed: 0.07, ufo: 0.05 };
/** Cats in one spot: where each sits (x, z) and how big, by how many there are. */
const SEATS: Record<number, [number, number, number][]> = {
    1: [[0, 0, 1]],
    2: [[-0.2, 0, 0.74], [0.2, 0.02, 0.74]],
    3: [[-0.14, -0.14, 0.64], [0.2, -0.02, 0.64], [-0.16, 0.14, 0.64]],
    4: [[-0.18, -0.13, 0.56], [0.17, -0.13, 0.56], [-0.18, 0.14, 0.56], [0.17, 0.14, 0.56]],
};

export class CloseUp {
    private scene = new THREE.Scene();
    private cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 100);
    private veil: THREE.Mesh;
    private veilScene = new THREE.Scene();
    private veilCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    private root = new THREE.Group();
    private rigs: Seated[] = [];
    private sun: THREE.DirectionalLight;
    private t = 0;

    constructor(private spec: CloseUpSpec, private still: boolean) {
        const w = spec.world;
        const T = w.theme;
        const night = new THREE.Color(T.frame).multiplyScalar(0.3);
        this.veil = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.MeshBasicMaterial({ color: night, transparent: true, opacity: 0, depthTest: false, depthWrite: false, toneMapped: false }));
        this.veilScene.add(this.veil);
        const hemi = new THREE.HemisphereLight(T.hemiSky, T.hemiGround, 2);
        this.sun = new THREE.DirectionalLight(T.sun, T.sunPower);
        this.sun.position.set(-2.2, 4.4, 3.2);
        this.sun.castShadow = true;
        this.sun.shadow.mapSize.set(1024, 1024);
        this.sun.shadow.bias = -0.0006;
        this.sun.shadow.normalBias = 0.015;
        this.sun.shadow.radius = 4;
        const c = this.sun.shadow.camera;
        c.left = c.bottom = -1.4;
        c.right = c.top = 1.4;
        c.far = 14;
        const floor = new THREE.Mesh(new THREE.PlaneGeometry(6, 6), new THREE.ShadowMaterial({ opacity: 0.3 }));
        floor.rotation.x = -Math.PI / 2;
        floor.receiveShadow = true;
        this.scene.add(hemi, this.sun, this.root);
        const kit = model(`${w.id}-kit`) ?? (w.id === 'workshop' ? model('workshop-kit') : null);
        const own = kit ? namedRoot(kit, `dest_${w.dest}`) : null;
        const dest = own ? own.clone(true) : standInDest(w.dest, spec.tag);
        tint(dest, 'tint_accent', spec.tag);
        shadowed(dest);
        this.root.add(dest, floor);
        const list = spec.cats.slice(0, 4);
        // big cats at the back, small ones in front
        const order = { large: 0, medium: 1, small: 2 };
        list.sort((a, b) => order[a.size] - order[b.size]);
        const seats = SEATS[Math.max(1, list.length)];
        list.forEach((a, i) => {
            const [x, z, s] = seats[i];
            const rig = new CatRig();
            this.root.add(rig.root);
            this.rigs.push({ rig, a, x, z, s, seed: i * 1.7 + 0.4, strokedAt: -9, love: 0, hand: 0, joyAt: -9, at: { x: -999, y: -999, r: 0 } });
        });
        this.cam.position.set(0, Math.sin(ELEV) * 20, Math.cos(ELEV) * 20);
        this.cam.lookAt(0, 0, 0);
    }

    /** The page changed size, or the space for the cats did. */
    moveTo(to: CloseUpSpec['to']): void {
        this.spec.to = to;
    }

    /** The cats, in the order they sit. */
    get cats(): CatAttrs[] {
        return this.rigs.map((r) => r.a);
    }

    /** The cat at this point of the page: the nearest one the hand is really on. */
    catAt(x: number, y: number): number | null {
        let best: number | null = null;
        let near = 1;
        this.rigs.forEach((c, i) => {
            const d = Math.hypot(x - c.at.x, y - c.at.y) / c.at.r;
            if (d < near) [near, best] = [d, i];
        });
        return best;
    }

    /** A hand at x strokes cat i. */
    stroke(i: number, x: number): void {
        const c = this.rigs[i];
        if (!c) return;
        c.strokedAt = this.t;
        c.hand = Math.max(-1, Math.min(1, (x - c.at.x) / (c.at.r * 0.7)));
    }

    /** Cat i can't keep it in. */
    joy(i: number): void {
        if (this.rigs[i]) this.rigs[i].joyAt = this.t;
    }

    dispose(): void {
        for (const r of this.rigs) r.rig.dispose();
        this.sun.dispose();
    }

    render(r: THREE.WebGLRenderer, vw: number, vh: number, time: number, dt: number): void {
        this.t += dt;
        const u = this.still ? 1 : Math.min(1, this.t / 0.6);
        // a soft spring: a little past its place, then back
        const k = u >= 1 ? 1 : 1 - Math.pow(2, -9 * u) * Math.cos(u * 8.2);
        const { from, to } = this.spec;
        const px = from.px + (to.px - from.px) * k;
        const x = from.x + (to.x - from.x) * Math.min(1, k);
        const y = from.y + (to.y - from.y) * Math.min(1, k);
        // one world unit = px on the page; the spot's middle (a bit above the floor) lands on (x, y)
        const cam = this.cam;
        const mid = 0.16 * Math.cos(ELEV);
        cam.left = -x / px;
        cam.right = (vw - x) / px;
        cam.top = y / px + mid;
        cam.bottom = -(vh - y) / px + mid;
        cam.updateProjectionMatrix();
        const bed = this.spec.world.dest === 'bed';
        for (const c of this.rigs) {
            c.love += ((this.t - c.strokedAt < 0.3 ? 1 : 0) - c.love) * Math.min(1, dt * 7);
            const love = c.love;
            const j = (this.t - c.joyAt) / 0.5;
            const jump = j < 1 && !bed && !this.still ? Math.sin(j * Math.PI) * 0.16 : 0;
            const hop = bed || this.still ? 0 : Math.max(0, Math.sin(time * 5 + c.seed * 2)) * 0.05 * (1 - love) + jump;
            // purring shakes the whole cat, a little
            const purr = this.still ? 0 : Math.sin(time * 70) * 0.004 * love;
            const Y = destSeat(this.spec.world.dest) + (LIFT[this.spec.world.dest] ?? 0) + hop;
            const size = GEAR_SCALE[c.a.size] * c.s;
            c.at.x = x + c.x * px;
            c.at.y = y - ((Y + 0.27 * size) * Math.cos(ELEV) - (c.z - 0.04) * Math.sin(ELEV) - mid) * px;
            c.at.r = Math.max(30, 0.46 * size * px);
            c.rig.update(
                {
                    key: '', X: c.x + purr, Y, Z: c.z - 0.04, heading: (bed ? c.x * -0.5 : Math.sin(time * 1.4 + c.seed) * 0.18) * (1 - love) + c.hand * 0.4 * love,
                    attrs: c.a, bob: 0, walk: 0, mood: 'happy', squash: love * (0.07 + 0.035 * Math.sin(time * 7 + c.seed)), rot: c.hand * 0.2 * love, alpha: 1, seed: c.seed, scale: c.s, belly: 0, air: false, breathe: true, inBox: true, sleepy: bed,
                },
                time,
                dt,
            );
        }
        (this.veil.material as THREE.MeshBasicMaterial).opacity = 0.66 * Math.min(1, u * 1.6);
        r.render(this.veilScene, this.veilCam);
        r.clearDepth();
        r.shadowMap.needsUpdate = true;
        r.render(this.scene, cam);
    }
}
