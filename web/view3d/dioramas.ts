/**
 * Menu scenes in 3D: little world dioramas (an island per world, with its destination, an
 * obstacle, a prop, its signature machine and a few of its cats) used by the main menu, the
 * world map and each world's level screen. Cats here idle, hop, wander and nap; locked islands
 * sit under a cloud that puffs away when the world opens.
 */
import * as THREE from 'three';
import { CatAttrs } from '../../scripts/DATA_Cats';
import { Mood } from '../../scripts/SIM_Run';
import { ComponentType } from '../../scripts/DATA_Components';
import { WorldDef, WorldId, WORLDS } from '../../scripts/DATA_Worlds';
import { model, namedRoot } from './assets';
import { CatRig } from './catRig';
import { MachineObj } from './machines';
import { softMat } from './palette';
import { shade, shadowed, standInCrate, standInDest, standInProp, tint } from './scene';
import { BOX_TAG_COLORS } from '../machineArt';

type Behaviour = 'idle' | 'walk' | 'box' | 'hop';
interface DCat {
    rig: CatRig;
    attrs: CatAttrs;
    beh: Behaviour;
    x: number;
    z: number;
    r: number;
    phase: number;
    seat: number;
}

const GUESTS: Record<WorldId, { a: CatAttrs; beh: Behaviour }[]> = {
    workshop: [
        { a: { color: 'orange', size: 'medium' }, beh: 'walk' },
        { a: { color: 'white', size: 'small' }, beh: 'box' },
        { a: { color: 'black', size: 'large' }, beh: 'idle' },
    ],
    bedtime: [
        { a: { color: 'orange', size: 'medium' }, beh: 'idle' },
        { a: { color: 'grey', size: 'medium' }, beh: 'box' },
        { a: { color: 'white', size: 'small', fluffy: true }, beh: 'walk' },
    ],
    space: [
        { a: { color: 'pink', size: 'small', gear: ['antenna'] }, beh: 'walk' },
        { a: { color: 'green', size: 'medium', gear: ['antenna'] }, beh: 'hop' },
        { a: { color: 'purple', size: 'small', gear: ['antenna'] }, beh: 'box' },
    ],
    gothic: [
        { a: { color: 'white', size: 'small', form: 'skeleton' }, beh: 'walk' },
        { a: { color: 'black', size: 'medium', form: 'vampire', gear: ['wings', 'cloak'] }, beh: 'hop' },
        { a: { color: 'white', size: 'small', form: 'ghost' }, beh: 'box' },
    ],
    robots: [
        { a: { color: 'orange', size: 'small' }, beh: 'hop' },
        { a: { color: 'blue', size: 'medium', form: 'robot' }, beh: 'walk' },
        { a: { color: 'grey', size: 'small', form: 'robot' }, beh: 'box' },
    ],
    medieval: [
        { a: { color: 'black', size: 'small', gear: ['crown'] }, beh: 'hop' },
        { a: { color: 'orange', size: 'medium', gear: ['armour'] }, beh: 'walk' },
        { a: { color: 'white', size: 'medium', gear: ['crown'] }, beh: 'box' },
    ],
};

const SIGNATURE: Record<WorldId, ComponentType> = { workshop: 'launcher', bedtime: 'teleporter', space: 'antenna', gothic: 'converter', robots: 'robot', medieval: 'crown' };

export class Diorama {
    readonly root = new THREE.Group();
    private cats: DCat[] = [];
    private machine: MachineObj | null = null;
    private cloud = new THREE.Group();
    private cloudT = -1;
    private dest: THREE.Object3D;
    locked = false;
    /** Time of the last tap on the diorama (cats jump). */
    private pokeAt = -10;
    private clock = 0;

    poke(): void {
        this.pokeAt = this.clock;
    }

    constructor(
        readonly world: WorldDef,
        readonly R: number,
        extraGuests: { a: CatAttrs; beh: Behaviour }[] = [],
    ) {
        const T = world.theme;
        const fromKit = (name: string): THREE.Object3D | null => {
            for (const g of [model(`${world.id}-kit`), world.id === 'workshop' ? model('workshop-kit') : null]) {
                const o = g ? namedRoot(g, name) : null;
                if (o) return o.clone(true);
            }
            return null;
        };
        // island
        const base = new THREE.Mesh(new THREE.CylinderGeometry(R, R * 0.92, 0.42, 48), softMat(T.frame, 0.55));
        base.position.y = -0.21;
        const top = new THREE.Mesh(new THREE.CylinderGeometry(R * 0.93, R * 0.93, 0.06, 48), softMat(T.tile, 0.6));
        top.position.y = 0.0;
        const rim = new THREE.Mesh(new THREE.TorusGeometry(R * 0.96, 0.07, 12, 48), softMat(shade(T.frame, 0.08), 0.45));
        rim.rotation.x = Math.PI / 2;
        rim.position.y = 0.02;
        const under = new THREE.Mesh(new THREE.ConeGeometry(R * 0.85, R * 0.7, 32), softMat(shade(T.ground, -0.08), 0.85));
        under.rotation.x = Math.PI;
        under.position.y = -0.42 - R * 0.35;
        this.root.add(base, top, rim, under);
        // destination, obstacle, prop, machine
        const tag = BOX_TAG_COLORS[(world.number + 1) % BOX_TAG_COLORS.length];
        this.dest = fromKit(`dest_${world.dest}`) ?? standInDest(world.dest, tag);
        tint(this.dest, 'tint_accent', tag);
        this.dest.position.set(R * 0.42, 0.03, -R * 0.12);
        this.root.add(this.dest);
        const crate = fromKit('crate') ?? standInCrate(world, world.number);
        crate.position.set(-R * 0.55, 0.03, -R * 0.3);
        crate.scale.setScalar(0.85);
        this.root.add(crate);
        const props = (model(`${world.id}-kit`) ?? (world.id === 'workshop' ? model('workshop-kit') : null))?.scene.children.filter((o) => o.name.startsWith('prop_')) ?? [];
        // two props along the back edge
        const BACK: [number, number, number][] = [
            [-0.05, -0.7, 0.55],
            [0.5, -0.62, 0.42],
        ];
        const n = Math.max(1, Math.min(BACK.length, props.length));
        for (let i = 0; i < n; i++) {
            const prop = props.length ? props[(world.number + i) % props.length].clone(true) : standInProp(world, world.number);
            prop.position.set(BACK[i][0] * R, 0.03, BACK[i][1] * R);
            prop.scale.setScalar(props.length ? BACK[i][2] * (R / 1.75) * 1.15 : 0.9);
            this.root.add(prop);
        }
        this.machine = new MachineObj(SIGNATURE[world.id], world);
        this.machine.root.position.set(-R * 0.52, 0.03, R * 0.12);
        this.root.add(this.machine.root);
        shadowed(this.root);
        // cats
        const list = [...GUESTS[world.id], ...extraGuests];
        // spots on the island floor, clear of the machine, box, crate and prop
        const SPOTS: [number, number][] = [
            [0.12, 0.12],
            [0.52, 0.42],
            [-0.12, 0.62],
            [0.6, 0.05],
            [-0.6, 0.3],
        ];
        let spot = 0;
        list.forEach((g, i) => {
            const rig = new CatRig();
            this.root.add(rig.root);
            const [sx, sz] = g.beh === 'box' ? [0, 0] : SPOTS[spot++ % SPOTS.length];
            this.cats.push({ rig, attrs: g.a, beh: g.beh, x: sx * R, z: sz * R, r: R * 0.28, phase: i * 2.1, seat: 0 });
        });
        // cloud cover (locked)
        for (let i = 0; i < 9; i++) {
            const a = (i / 9) * Math.PI * 2;
            const p = new THREE.Mesh(new THREE.SphereGeometry(R * (0.42 + (i % 3) * 0.08), 18, 14), softMat('#ffffff', 0.9));
            p.position.set(Math.cos(a) * R * 0.55, 0.45 + (i % 2) * 0.2, Math.sin(a) * R * 0.5);
            p.userData.home = p.position.clone();
            this.cloud.add(p);
        }
        const mid = new THREE.Mesh(new THREE.SphereGeometry(R * 0.6, 20, 16), softMat('#f4f1ff', 0.9));
        mid.position.y = 0.75;
        mid.userData.home = mid.position.clone();
        this.cloud.add(mid);
        this.root.add(this.cloud);
        this.cloud.visible = false;
    }

    setLocked(locked: boolean): void {
        this.locked = locked;
        this.cloud.visible = locked;
        this.cloudT = -1;
        for (const c of this.cats) c.rig.root.visible = !locked;
    }

    /** Puff the cloud away (world just unlocked). */
    reveal(): void {
        this.locked = false;
        this.cloud.visible = true;
        this.cloudT = 0;
        for (const c of this.cats) c.rig.root.visible = true;
    }

    update(time: number, dt: number): void {
        const R = this.R;
        this.clock = time;
        const pk = time - this.pokeAt;
        if (this.machine) this.machine.update({ type: this.machine.type, dir: 0, busy: Math.sin(time * 0.8 + this.world.number) > 0.85 ? { kind: busyFor(this.machine.type), u: (Math.sin(time * 0.8 + this.world.number) - 0.85) / 0.15 } : null, color: 'orange', form: 'vampire', pair: 0 }, time, dt, this.world.theme.accent);
        if (this.cloudT >= 0) {
            this.cloudT += dt;
            const u = Math.min(1, this.cloudT / 1.3);
            this.cloud.children.forEach((p, i) => {
                const h = p.userData.home as THREE.Vector3;
                const a = (i / this.cloud.children.length) * Math.PI * 2;
                p.position.set(h.x + Math.cos(a) * u * R * 1.4, h.y + u * 1.5, h.z + Math.sin(a) * u * R * 1.2);
                p.scale.setScalar(Math.max(0.001, 1 - u));
            });
            if (u >= 1) {
                this.cloud.visible = false;
                this.cloudT = -1;
                this.cloud.children.forEach((p) => {
                    p.position.copy(p.userData.home as THREE.Vector3);
                    p.scale.setScalar(1);
                });
            }
        } else if (this.locked) {
            this.cloud.children.forEach((p, i) => {
                const h = p.userData.home as THREE.Vector3;
                p.position.y = h.y + Math.sin(time * 1.2 + i) * 0.04;
            });
        }
        for (const c of this.cats) {
            if (!c.rig.root.visible) continue;
            let X = c.x;
            let Z = c.z;
            let Y = 0.03;
            let heading: number | null = 0.3;
            let walk = 0;
            let bob = 0;
            let mood: Mood | null = null;
            let squash = 0;
            let inBox = false;
            if (c.beh === 'walk') {
                // a little loop around its spot
                const a = time * 0.55 + c.phase;
                X = c.x + Math.cos(a) * c.r;
                Z = c.z + Math.sin(a) * c.r * 0.45;
                heading = Math.atan2(-Math.sin(a), Math.cos(a) * 0.45);
                walk = time * Math.PI * 4;
                bob = Math.abs(Math.sin(time * Math.PI * 2));
            } else if (c.beh === 'hop') {
                const k = (time * 0.9 + c.phase) % 2.4;
                Y += k < 0.5 ? Math.sin((k / 0.5) * Math.PI) * 0.35 : 0;
                squash = k > 0.5 && k < 0.62 ? 0.15 : 0;
                mood = k < 0.5 ? 'happy' : null;
            } else if (c.beh === 'box') {
                X = this.dest.position.x;
                Z = this.dest.position.z - 0.04;
                Y = 0.08 + (this.world.dest === 'cushion' ? 0.16 : this.world.dest === 'ufo' ? 0.2 : this.world.dest === 'charger' ? 0.09 : 0);
                heading = 0;
                inBox = true;
                mood = 'happy';
            } else {
                heading = 0.4 * Math.sin(time * 0.3 + c.phase);
                const k = (time * 0.5 + c.phase) % 6;
                if (k < 0.4) {
                    Y += Math.sin((k / 0.4) * Math.PI) * 0.18;
                    mood = 'surprised';
                }
            }
            if (pk < 0.7) {
                // tapped: everyone jumps, eyes wide (staggered a little per cat)
                const k = Math.max(0, pk - c.phase * 0.03) / 0.55;
                if (k < 1) {
                    Y += Math.sin(k * Math.PI) * 0.45;
                    mood = 'surprised';
                    squash = k < 0.1 ? 0.2 : 0;
                } else squash = 0.12;
            }
            c.rig.update(
                { key: '', X, Y, Z, heading, attrs: c.attrs, bob, walk, mood, squash, rot: 0, alpha: 1, seed: c.phase, scale: 1, belly: 0, air: false, breathe: true, inBox, sleepy: inBox && this.world.dest === 'bed' },
                time,
                dt,
            );
        }
    }
}

function busyFor(t: ComponentType): 'bop' | 'warp' | 'gear' | 'form' {
    if (t === 'launcher') return 'bop';
    if (t === 'teleporter') return 'warp';
    if (t === 'converter' || t === 'robot') return 'form';
    return 'gear';
}

function gradientTexture(stops: [number, string][]): THREE.Texture {
    const cv = document.createElement('canvas');
    cv.width = 4;
    cv.height = 256;
    const ctx = cv.getContext('2d')!;
    const g = ctx.createLinearGradient(0, 0, 0, 256);
    for (const [o, c] of stops) g.addColorStop(o, c);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 4, 256);
    const t = new THREE.CanvasTexture(cv);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
}

export type StageMode = 'menu' | 'map' | 'world';

/** Map: distance between islands (world units), and page px kept free above and below them. */
const MAP_DZ = 3.9;
const MAP_TOP = 250;
const MAP_BOTTOM = 190;

/** A soft low cloud (four merged puffs). */
function cloudPuff(s: number): THREE.Group {
    const g = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 1, emissive: '#fff4ff', emissiveIntensity: 0.25, transparent: true, opacity: 0.92 });
    for (const [x, y, z, r] of [[-0.42, 0, 0, 0.3], [0, 0.08, 0, 0.42], [0.42, 0, 0.04, 0.32], [0.1, -0.04, 0.22, 0.3]]) {
        const m = new THREE.Mesh(new THREE.SphereGeometry(r, 18, 14), mat);
        m.position.set(x, y, z);
        m.scale.y = 0.72;
        g.add(m);
    }
    g.scale.setScalar(s);
    return g;
}

/**
 * MenuStage: renders the menu scenes with the shared renderer (the game's 3D canvas).
 */
export class MenuStage {
    private scene = new THREE.Scene();
    private camera = new THREE.OrthographicCamera(-1, 1, 1, -1, -100, 200);
    private group = new THREE.Group();
    private dioramas: Diorama[] = [];
    private sparkles: THREE.Points | null = null;
    private pathDots: THREE.InstancedMesh | null = null;
    mode: StageMode = 'menu';
    private world: WorldDef = WORLDS[0];
    private vw = 1;
    private vh = 1;
    private k = 60;
    private elev = 50 * (Math.PI / 180);
    private center = new THREE.Vector3();
    /** Island positions (map mode) in world space. */
    islands: THREE.Vector3[] = [];
    /** Map mode: how far the page is scrolled, and the full height of the map in page px. */
    private scroll = 0;
    mapHeight = 0;
    private drifters: { o: THREE.Object3D; x: number; y: number; z: number; speed: number; span: number; spin: number }[] = [];

    constructor(private renderer: THREE.WebGLRenderer) {
        const hemi = new THREE.HemisphereLight('#fff6ea', '#c9a07a', 1.8);
        const sun = new THREE.DirectionalLight('#fff2dc', 2.2);
        sun.position.set(-6, 12, 8);
        sun.castShadow = true;
        sun.shadow.mapSize.set(1024, 1024);
        const sc = sun.shadow.camera;
        sc.left = -9;
        sc.right = 9;
        sc.top = 9;
        sc.bottom = -9;
        sc.far = 40;
        sun.shadow.bias = -0.0008;
        sun.shadow.normalBias = 0.02;
        this.scene.add(hemi, sun, this.group);
        this.hemi = hemi;
        this.sun = sun;
    }
    private hemi: THREE.HemisphereLight;
    private sun: THREE.DirectionalLight;

    private clear(): void {
        // every screen starts from the real window size, whichever one is opened first
        this.vw = window.innerWidth;
        this.vh = window.innerHeight;
        for (const d of this.dioramas) this.group.remove(d.root);
        this.dioramas = [];
        this.group.clear();
        this.islands = [];
        this.sparkles = null;
        this.pathDots = null;
        this.drifters = [];
    }

    /** Something that floats slowly across the scene and comes back round. */
    private drift(o: THREE.Object3D, x: number, y: number, z: number, speed: number, span: number, spin = 0): void {
        this.group.add(o);
        this.drifters.push({ o, x, y, z, speed, span, spin });
    }

    showMenu(): void {
        this.mode = 'menu';
        this.clear();
        const w = WORLDS[0];
        const d = new Diorama(w, 1.75, [
            { a: { color: 'green', size: 'small', gear: ['antenna'] }, beh: 'hop' },
            { a: { color: 'grey', size: 'small', form: 'robot' }, beh: 'idle' },
        ]);
        this.dioramas.push(d);
        this.group.add(d.root);
        this.scene.background = gradientTexture([
            [0, '#ffd9c2'],
            [0.55, '#fbe8cf'],
            [1, '#f2c79c'],
        ]);
        this.hemi.color.set('#fff6ea');
        this.hemi.groundColor.set('#c9a07a');
        this.sun.color.set('#fff2dc');
        this.addSparkles('#fff3c4', 6, 8);
        // clouds behind and below the island, and a few parcels on their way
        this.drift(cloudPuff(0.9), -1.4, -1.6, -3.4, 0.1, 7);
        this.drift(cloudPuff(1.3), 1.5, -1.8, -2.6, 0.07, 7.6);
        this.drift(cloudPuff(1.1), -0.4, -1.6, 2.9, 0.09, 7.2);
        this.drift(cloudPuff(0.8), 1.9, -1.4, 2.1, 0.12, 7);
        const kit = model('workshop-kit');
        const parcel = kit ? namedRoot(kit, 'crate') : null;
        if (parcel) {
            for (const [x, y, z, sp] of [[-1.6, 0.4, -2.3, 0.2], [1.5, 0.2, -2.0, 0.15], [0.2, 0.2, 2.5, 0.18]]) {
                const p = parcel.clone(true);
                p.scale.setScalar(0.42);
                this.drift(p, x, y, z, sp, 7, 0.7);
            }
        }
        this.layout(this.vw, this.vh);
    }

    showWorld(w: WorldDef): void {
        this.mode = 'world';
        this.world = w;
        this.clear();
        const d = new Diorama(w, 1.75);
        this.dioramas.push(d);
        this.group.add(d.root);
        const T = w.theme;
        this.scene.background = gradientTexture([
            [0, T.sky],
            [0.6, T.bg],
            [1, T.ground],
        ]);
        this.hemi.color.set(T.hemiSky);
        this.hemi.groundColor.set(T.hemiGround);
        this.sun.color.set(T.sun);
        this.sun.intensity = T.sunPower;
        this.addSparkles(T.motes, 6, 6);
        this.layout(this.vw, this.vh);
    }

    showMap(locked: (w: WorldDef) => boolean): void {
        this.mode = 'map';
        this.clear();
        WORLDS.forEach((w, i) => {
            const d = new Diorama(w, 1.3);
            const x = i % 2 === 0 ? -0.32 : 0.32;
            const z = (2.5 - i) * MAP_DZ;
            d.root.position.set(x, 0, z);
            d.setLocked(locked(w));
            this.dioramas.push(d);
            this.group.add(d.root);
            this.islands.push(new THREE.Vector3(x, 0, z));
        });
        // dotted path between islands
        const pts: THREE.Vector3[] = [];
        for (let i = 0; i < this.islands.length - 1; i++) {
            const a = this.islands[i];
            const b = this.islands[i + 1];
            const c = new THREE.Vector3((a.x + b.x) / 2 + (i % 2 ? -1.5 : 1.5), 0, (a.z + b.z) / 2);
            for (let k = 2; k < 13; k++) {
                const u = k / 14;
                const v = 1 - u;
                pts.push(new THREE.Vector3(v * v * a.x + 2 * v * u * c.x + u * u * b.x, -0.15, v * v * a.z + 2 * v * u * c.z + u * u * b.z));
            }
        }
        const dots = new THREE.InstancedMesh(new THREE.SphereGeometry(0.07, 10, 8), new THREE.MeshStandardMaterial({ roughness: 0.5 }), pts.length);
        const m4 = new THREE.Matrix4();
        const col = new THREE.Color();
        pts.forEach((p, j) => {
            m4.makeTranslation(p.x, p.y, p.z);
            dots.setMatrixAt(j, m4);
            const seg = Math.floor(j / 11);
            dots.setColorAt(j, col.set(locked(WORLDS[seg + 1]) ? '#d9cbbd' : '#ffc94a'));
        });
        this.pathDots = dots;
        this.group.add(dots);
        // the backdrop scrolls with the map: each world's own sky, melting into the next one
        const L = WORLDS.length * MAP_DZ + 16;
        const sky = new THREE.Mesh(
            new THREE.PlaneGeometry(60, L),
            new THREE.MeshBasicMaterial({ map: gradientTexture([[0, WORLDS[5].theme.sky], ...WORLDS.map((w, i) => [0.5 + ((2.5 - i) * MAP_DZ) / L, w.theme.bg] as [number, string]).reverse(), [1, WORLDS[0].theme.sky]]), toneMapped: false, depthWrite: false }),
        );
        sky.rotation.x = -Math.PI / 2;
        sky.position.y = -8;
        // seen at an angle, a plane 8 below sits lower on the page: shift it back under its islands
        sky.position.z = -8 / Math.tan(this.elev);
        sky.renderOrder = -10;
        this.group.add(sky);
        this.scene.background = new THREE.Color(WORLDS[0].theme.bg);
        for (let i = 0; i < 13; i++) this.drift(cloudPuff(0.6 + ((i * 37) % 10) / 12), ((i * 53) % 40) / 10 - 2, -1.5 - (i % 3) * 0.3, 3 * MAP_DZ - i * ((6 * MAP_DZ) / 12), 0.06 + (i % 4) * 0.025, 6.4);
        this.hemi.color.set('#fff6ea');
        this.hemi.groundColor.set('#a088b8');
        this.sun.color.set('#fff2dc');
        this.sun.intensity = 2.2;
        this.addSparkles('#fff3a8', 5, 6 * MAP_DZ * 0.65, 160);
        this.layout(this.vw, this.vh);
    }

    /** Tap on the menu diorama. */
    poke(): void {
        this.dioramas[0]?.poke();
    }

    reveal(i: number): void {
        this.dioramas[i]?.reveal();
        if (this.pathDots && i > 0) {
            const col = new THREE.Color('#ffc94a');
            for (let j = (i - 1) * 11; j < i * 11; j++) this.pathDots.setColorAt(j, col);
            this.pathDots.instanceColor!.needsUpdate = true;
        }
    }

    private addSparkles(color: string, w: number, d: number, N = 60): void {
        const pos = new Float32Array(N * 3);
        for (let i = 0; i < N; i++) {
            pos[i * 3] = (Math.random() - 0.5) * w * 1.6;
            pos[i * 3 + 1] = 0.6 + Math.random() * 3;
            pos[i * 3 + 2] = (Math.random() - 0.5) * d * 1.6;
        }
        const g = new THREE.BufferGeometry();
        g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
        this.sparkles = new THREE.Points(g, new THREE.PointsMaterial({ color, size: 0.07, transparent: true, opacity: 0.8, depthWrite: false }));
        this.group.add(this.sparkles);
    }

    layout(vw: number, vh: number): void {
        this.vw = vw;
        this.vh = vh;
        const e = this.elev;
        let focus = new THREE.Vector3();
        let fy = vh / 2;
        if (this.mode === 'menu') {
            this.k = Math.min(vw / 3.95, vh / 8.9);
            fy = vh * 0.475;
        } else if (this.mode === 'world') {
            this.k = Math.min(vw / 4.6, vh / 10.5);
            fy = vh * 0.25;
        } else {
            // a tall map to swipe through: big islands, World 1 at the bottom
            this.k = Math.min(Math.min(vw, 480) / 3.55, vh / 6.2);
            const step = MAP_DZ * this.k * Math.sin(e);
            this.mapHeight = MAP_TOP + (WORLDS.length - 1) * step + MAP_BOTTOM;
            focus = new THREE.Vector3(0, 0, 2.5 * MAP_DZ);
            fy = this.mapHeight - MAP_BOTTOM - this.scroll;
        }
        const k = this.k;
        // camera centre on the floor so that `focus` lands at (vw/2, fy)
        this.center.set(focus.x, 0, focus.z - (fy - vh / 2) / (k * Math.sin(e)));
        const cam = this.camera;
        cam.left = -vw / 2 / k;
        cam.right = vw / 2 / k;
        cam.top = vh / 2 / k;
        cam.bottom = -vh / 2 / k;
        const fwd = new THREE.Vector3(0, -Math.sin(e), -Math.cos(e));
        cam.position.copy(this.center).addScaledVector(fwd, -40);
        cam.lookAt(this.center);
        cam.updateProjectionMatrix();
        cam.updateMatrixWorld();
        // light and shadows follow what is on screen; islands far off it are skipped
        this.sun.position.set(-6, 12, this.center.z + 8);
        this.sun.target.position.copy(this.center);
        this.sun.target.updateMatrixWorld();
        if (this.mode === 'map') this.dioramas.forEach((d) => (d.root.visible = Math.abs(d.root.position.z - this.center.z) < vh / 2 / k / Math.sin(e) + 3));
    }

    /** Map mode: the page scrolled (px from the top of the map). */
    setScroll(s: number): void {
        if (Math.abs(s - this.scroll) < 0.25) return;
        this.scroll = s;
        if (this.mode === 'map') this.layout(this.vw, this.vh);
    }

    /** Where island i sits on the map page (px, before scrolling). */
    islandAt(i: number): { x: number; y: number } {
        const p = this.toScreen(this.islands[i]);
        return { x: p.x, y: p.y + this.scroll };
    }

    /** Page px of a world point (for DOM labels over islands). */
    toScreen(p: THREE.Vector3): { x: number; y: number } {
        const v = p.clone().project(this.camera);
        return { x: ((v.x + 1) / 2) * this.vw, y: ((1 - v.y) / 2) * this.vh };
    }

    render(time: number, dt: number): void {
        for (const d of this.dioramas) if (d.root.visible) d.update(time, dt);
        for (const f of this.drifters) {
            const half = f.span / 2;
            f.o.position.set(((((f.x + time * f.speed + half) % f.span) + f.span) % f.span) - half, f.y + Math.sin(time * 0.8 + f.z * 2) * 0.08, f.z);
            if (f.spin) f.o.rotation.set(Math.sin(time * 0.9 + f.x) * 0.25, time * f.spin, Math.cos(time * 0.7 + f.x) * 0.2);
        }
        if (this.mode === 'menu' || this.mode === 'world') {
            const d = this.dioramas[0];
            if (d) d.root.rotation.y = Math.sin(time * 0.25) * 0.18;
        }
        if (this.sparkles) {
            this.sparkles.position.y = Math.sin(time * 0.5) * 0.1;
            (this.sparkles.material as THREE.PointsMaterial).opacity = 0.55 + 0.25 * Math.sin(time * 1.7);
        }
        const r = this.renderer;
        r.shadowMap.needsUpdate = true;
        this.camera.layers.enableAll();
        r.clear(true, true, true);
        r.render(this.scene, this.camera);
    }
}
