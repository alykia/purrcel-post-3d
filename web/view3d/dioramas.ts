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
import { COMING_SOON, WorldDef, WorldId, WORLDS } from '../../scripts/DATA_Worlds';
import { model, namedRoot } from './assets';
import { CatRig } from './catRig';
import { MachineObj } from './machines';
import { softMat } from './palette';
import { shade, shadowed, standInCrate, standInDest, standInProp, tint } from './scene';
import { BOX_TAG_COLORS } from '../machineArt';
import { toyScenery } from './backdrops';
import { castlePiece, Live, waveFlags } from './kingdom';
import { sharedPiece } from './uiArt';

type Behaviour = 'idle' | 'walk' | 'box' | 'hop' | 'thrown';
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
    garden: [
        { a: { color: 'orange', size: 'medium', fluffy: true }, beh: 'hop' },
        { a: { color: 'grey', size: 'medium' }, beh: 'walk' },
        { a: { color: 'white', size: 'medium', fluffy: true }, beh: 'box' },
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

const SIGNATURE: Record<WorldId, ComponentType> = { workshop: 'copycat', garden: 'fluff', bedtime: 'teleporter', space: 'antenna', gothic: 'converter', robots: 'robot', medieval: 'crown' };

/**
 * The title screen's show: a cat climbs on the Paw Launcher, gets bopped across the island, and
 * comes straight back for another go. Where the launcher stands, where the cat lands (in island
 * radii), and when things happen (s).
 */
const THROW = { from: [0.08, 0.5], to: [-0.44, 0.68], windup: 0.9, bop: 1.3, land: 2, back: 3, loop: 4.4 };

/** The cloud over a locked island. */
function cloudCover(R: number): THREE.Group {
    const g = new THREE.Group();
    for (let i = 0; i < 9; i++) {
        const a = (i / 9) * Math.PI * 2;
        const p = new THREE.Mesh(new THREE.SphereGeometry(R * (0.42 + (i % 3) * 0.08), 18, 14), softMat('#ffffff', 0.9));
        p.position.set(Math.cos(a) * R * 0.55, 0.45 + (i % 2) * 0.2, Math.sin(a) * R * 0.5);
        p.userData.home = p.position.clone();
        g.add(p);
    }
    const mid = new THREE.Mesh(new THREE.SphereGeometry(R * 0.6, 20, 16), softMat('#f4f1ff', 0.9));
    mid.position.y = 0.75;
    mid.userData.home = mid.position.clone();
    g.add(mid);
    return g;
}

/** A bare island. */
function islandBase(R: number, frame: string, tile: string, ground: string): THREE.Object3D[] {
    const base = new THREE.Mesh(new THREE.CylinderGeometry(R, R * 0.92, 0.42, 48), softMat(frame, 0.55));
    base.position.y = -0.21;
    const top = new THREE.Mesh(new THREE.CylinderGeometry(R * 0.93, R * 0.93, 0.06, 48), softMat(tile, 0.6));
    const rim = new THREE.Mesh(new THREE.TorusGeometry(R * 0.96, 0.07, 12, 48), softMat(shade(frame, 0.08), 0.45));
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.02;
    const under = new THREE.Mesh(new THREE.ConeGeometry(R * 0.85, R * 0.7, 32), softMat(shade(ground, -0.08), 0.85));
    under.rotation.x = Math.PI;
    under.position.y = -0.42 - R * 0.35;
    return [base, top, rim, under];
}

/** A world that isn't made yet: no hint of its theme, just an island under a cloud. */
function soonIsland(R: number): THREE.Group {
    const g = new THREE.Group();
    g.add(...islandBase(R, '#b9b0dc', '#e4def6', '#b9b0dc'));
    shadowed(g);
    g.add(cloudCover(R));
    return g;
}

export class Diorama {
    readonly root = new THREE.Group();
    private cats: DCat[] = [];
    private machine: MachineObj | null = null;
    /** Title screen only. */
    private launcher: MachineObj | null = null;
    /** What moves in the toy version of the world's scenery. */
    private live: Live | null = null;
    private cloud: THREE.Group;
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
        this.root.add(...islandBase(R, T.frame, world.id === 'garden' ? T.tileAlt : T.tile, T.ground));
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
        const castle = world.id === 'medieval' ? castlePiece('castle_mini') : null;
        const toy = castle ? { o: castle, live: (time: number) => waveFlags(castle, time) } : toyScenery(world.id);
        if (toy) {
            toy.o.position.set(-R * (world.id === 'gothic' ? 0.2 : 0.02), 0.03, -R * 0.58); // clear of the coffin's lid
            toy.o.scale.setScalar((R / 1.75) * 0.95);
            this.root.add(toy.o);
            this.live = toy.live;
        }
        const n = toy ? 0 : Math.max(1, Math.min(BACK.length, props.length));
        for (let i = 0; i < n; i++) {
            const prop = props.length ? props[(world.number + i) % props.length].clone(true) : standInProp(world, world.number);
            prop.position.set(BACK[i][0] * R, 0.03, BACK[i][1] * R);
            prop.scale.setScalar(props.length ? BACK[i][2] * (R / 1.75) * 1.15 : 0.9);
            this.root.add(prop);
        }
        this.machine = new MachineObj(SIGNATURE[world.id], world);
        this.machine.root.position.set(-R * 0.52, 0.03, R * 0.12);
        this.root.add(this.machine.root);
        if (extraGuests.some((g) => g.beh === 'thrown')) {
            this.launcher = new MachineObj('launcher', world);
            this.launcher.root.position.set(R * THROW.from[0] + 0.12, 0.03, R * THROW.from[1] - 0.04);
            this.launcher.root.rotation.y = 0.5; // towards where the cat lands, and the player
            this.root.add(this.launcher.root);
        }
        shadowed(this.root);
        // cats
        const list = [...GUESTS[world.id], ...extraGuests];
        // spots on the island floor, clear of the machine, box, crate and prop
        const SPOTS: [number, number][] = this.launcher
            ? [
                  [0.02, 0],
                  [0.63, 0.42],
                  [-0.12, 0.62],
                  [-0.16, -0.38],
              ]
            : [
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
            this.cats.push({ rig, attrs: g.a, beh: g.beh, x: sx * R, z: sz * R, r: R * (this.launcher ? 0.18 : 0.28), phase: i * 2.1, seat: 0 });
        });
        this.cloud = cloudCover(R); // locked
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
        this.live?.(time);
        const pk = time - this.pokeAt;
        const show = time % THROW.loop;
        if (this.launcher) {
            const { windup, bop } = THROW;
            const busy = show > windup && show < bop ? { kind: 'windup' as const, u: (show - windup) / (bop - windup) } : show >= bop && show < bop + 0.35 ? { kind: 'bop' as const, u: (show - bop) / 0.35 } : null;
            this.launcher.update({ type: 'launcher', dir: 2, busy, pair: 0 }, time, dt, this.world.theme.accent);
        }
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
            let air = false;
            let rot = 0;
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
            } else if (c.beh === 'thrown') {
                const { from, to, bop, land, back, loop } = THROW;
                const u = show < bop ? 0 : show < land ? (show - bop) / (land - bop) : show < back ? 1 : 1 - (show - back) / (loop - back);
                X = (from[0] + (to[0] - from[0]) * u) * R;
                Z = (from[1] + (to[1] - from[1]) * u) * R;
                air = show >= bop && show < land;
                if (air) {
                    Y += Math.sin(u * Math.PI) * 0.85;
                    rot = -Math.sin(u * Math.PI) * 0.45;
                    mood = 'surprised';
                } else if (show >= back) {
                    heading = 1.2;
                    walk = time * Math.PI * 4;
                    bob = Math.abs(Math.sin(time * Math.PI * 2));
                } else if (show >= land) {
                    squash = 0.2 * Math.exp(-(show - land) * 5);
                    mood = 'happy';
                }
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
                { key: '', X, Y, Z, heading, attrs: c.attrs, bob, walk, mood, squash, rot, alpha: 1, seed: c.phase, scale: 1, belly: 0, air, breathe: true, inBox, sleepy: inBox && this.world.dest === 'bed' },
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

export type StageMode = 'menu' | 'map' | 'world' | 'arrive' | 'credits';

/** Map: dots between two islands, and page px kept free above and below the islands. */
const DOTS = 7;
const MAP_TOP = 26;
const MAP_BOTTOM = 124;
const MAP_R = 1.3;
/** Map: islands on one page; the rest is above it, a scroll away. */
const MAP_PAGE = 6;

/** A tagged extra: a cat that travels (the courier on the map, the first visitor to a new world). */
interface Traveller {
    rig: CatRig;
    attrs: CatAttrs;
    from: THREE.Vector3;
    to: THREE.Vector3;
    /** 0..1 along the way (over 1 = there). */
    u: number;
    secs: number;
    hops: number;
    dressed: boolean;
}

/** A round glow with soft rays (white; tinted by its material). */
function glowTexture(): THREE.Texture {
    const cv = document.createElement('canvas');
    cv.width = cv.height = 256;
    const ctx = cv.getContext('2d')!;
    const g = ctx.createRadialGradient(128, 128, 50, 128, 128, 126);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.35, 'rgba(255,255,255,0.75)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 256);
    ctx.globalCompositeOperation = 'destination-out';
    ctx.translate(128, 128);
    for (let i = 0; i < 14; i++) {
        ctx.rotate((Math.PI * 2) / 14);
        ctx.fillStyle = 'rgba(0,0,0,0.28)';
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(140, -14);
        ctx.lineTo(140, 14);
        ctx.fill();
    }
    const t = new THREE.CanvasTexture(cv);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
}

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
    /** Map: the islands still to come, above the last world. */
    private soon: THREE.Group[] = [];
    /** Map: how many px of it are above the page, and how far it is scrolled towards them. */
    private above = 0;
    private mapScroll = 0;
    private skyFor = '';
    /** Island positions (map mode) in world space, the ones to come last. */
    islands: THREE.Vector3[] = [];
    private traveller: Traveller | null = null;
    private chosen = 0;
    /** Level list: the part of the page left free for the island (px). */
    private room: [number, number] = [60, 320];
    /** New world: its clouds part, and a glow comes up behind it. */
    private curtains: { o: THREE.Object3D; x0: number; x1: number }[] = [];
    private glow: THREE.Mesh | null = null;
    private startedAt = -1;
    /** Credits: cats under balloons, riding between the lines (page px, before scrolling). */
    private riders: { o: THREE.Group; rig: CatRig; attrs: CatAttrs; x: number; y: number }[] = [];
    private scroll = 0;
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
        this.soon = [];
        this.above = 0;
        this.mapScroll = 0;
        this.skyFor = '';
        this.sparkles = null;
        this.pathDots = null;
        this.drifters = [];
        this.traveller?.rig.dispose();
        this.traveller = null;
        for (const r of this.riders) r.rig.dispose();
        this.riders = [];
        this.curtains = [];
        this.glow = null;
        this.startedAt = -1;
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
            { a: { color: 'green', size: 'small', gear: ['antenna'] }, beh: 'thrown' },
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

    /** The whole journey, World 1 at the bottom, worlds to come on top. One page shows MAP_PAGE islands. */
    showMap(locked: (w: WorldDef) => boolean, chosen: number): void {
        this.mode = 'map';
        this.clear();
        this.chosen = chosen;
        WORLDS.forEach((w) => {
            const d = new Diorama(w, MAP_R);
            d.setLocked(locked(w));
            this.dioramas.push(d);
            this.group.add(d.root);
            this.islands.push(new THREE.Vector3());
        });
        for (let i = 0; i < COMING_SOON; i++) {
            const o = soonIsland(MAP_R);
            this.soon.push(o);
            this.group.add(o);
            this.islands.push(new THREE.Vector3());
        }
        const closed = (w?: WorldDef) => !w || locked(w);
        this.addDots((this.islands.length - 1) * DOTS, (j) => (closed(WORLDS[Math.floor(j / DOTS) + 1]) ? '#d9cbbd' : '#ffc94a'));
        for (let i = 0; i < 7 + COMING_SOON; i++) this.drift(cloudPuff(0.5 + ((i * 37) % 10) / 14), ((i * 53) % 40) / 10 - 2, -1.8, 6.4 - i * 2.1, 0.05 + (i % 4) * 0.02, 8);
        this.lights();
        this.addSparkles('#fff3a8', 6, 14, 90);
        this.traveller = this.travel({ color: 'white', size: 'medium' }, 0.7, 2);
        this.layout(this.vw, this.vh);
        const at = this.beside(chosen);
        this.traveller.from.copy(at);
        this.traveller.to.copy(at);
    }

    /** Map: the courier hops over to island i. */
    choose(i: number): void {
        const t = this.traveller;
        if (this.mode !== 'map' || !t || i === this.chosen) return;
        t.from.copy(t.rig.root.position).setY(0);
        t.hops = Math.max(1, Math.min(4, Math.abs(i - this.chosen)));
        t.secs = 0.35 + t.hops * 0.22;
        t.u = 0;
        this.chosen = i;
        this.placeMap();
        t.to.copy(this.beside(i));
    }

    /** A world is finished: the next one comes out of the clouds above it. */
    showArrival(from: WorldDef, to: WorldDef | null): void {
        this.mode = 'arrive';
        this.clear();
        const T = (to ?? from).theme;
        this.scene.background = gradientTexture([
            [0, T.sky],
            [0.55, T.bg],
            [1, from.theme.bg],
        ]);
        this.lights();
        this.addSparkles(T.motes, 6, 10, 90);
        const glow = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 6.4), new THREE.MeshBasicMaterial({ map: glowTexture(), color: T.accent, transparent: true, opacity: 0, depthWrite: false, toneMapped: false }));
        glow.rotation.x = -Math.PI / 2;
        glow.position.y = -1.6;
        glow.renderOrder = -5;
        this.glow = glow;
        this.group.add(glow);
        for (const w of to ? [to, from] : [from]) {
            const d = new Diorama(w, MAP_R);
            this.dioramas.push(d);
            this.group.add(d.root);
            this.islands.push(new THREE.Vector3());
        }
        if (to) {
            this.addDots(DOTS, () => '#ffc94a');
            for (const side of [-1, 1]) {
                for (let i = 0; i < 3; i++) {
                    const c = cloudPuff(1.5 + (i % 2) * 0.35);
                    c.position.set(0, 1.2 + (i % 2) * 0.3, 0);
                    c.userData.dz = (i - 1) * 0.95 + 0.7;
                    this.group.add(c);
                    this.curtains.push({ o: c, x0: side * (0.35 + (i % 2) * 0.3), x1: side * (2.05 + (i % 2) * 0.5) });
                }
            }
            this.traveller = this.travel({ color: 'orange', size: 'medium' }, 1.7, 4);
            this.traveller.u = -0.9; // wait for the clouds to part
        }
        this.layout(this.vw, this.vh);
    }

    /** The credits' sky, with a few cats sailing up between the lines. */
    showCredits(): void {
        this.mode = 'credits';
        this.clear();
        this.scene.background = gradientTexture([
            [0, '#ffc9bd'],
            [0.6, '#ffd2bb'],
            [1, '#ffdfb9'],
        ]);
        this.lights();
        for (let i = 0; i < 7; i++) this.drift(cloudPuff(0.9 + (i % 3) * 0.35), i % 2 ? -1.9 : 2, -2, -5.4 + i * 1.8, 0.04 + (i % 3) * 0.02, 8);
        const RIDERS: CatAttrs[] = [
            { color: 'orange', size: 'small' },
            { color: 'green', size: 'small', gear: ['antenna'] },
            { color: 'black', size: 'small', gear: ['crown'] },
            { color: 'white', size: 'small', fluffy: true },
        ];
        const kit = model('workshop-kit');
        RIDERS.forEach((attrs, i) => {
            const o = new THREE.Group();
            const crate = (kit ? namedRoot(kit, 'crate')?.clone(true) : null) ?? standInCrate(WORLDS[0], 1);
            crate.scale.setScalar(0.8);
            o.add(crate);
            const rig = new CatRig();
            o.add(rig.root);
            const b = sharedPiece('balloons');
            if (b) {
                b.position.set(0, 0.95, -0.3);
                b.rotation.y = i * 2.1;
                o.add(b);
            }
            shadowed(o);
            this.group.add(o);
            this.riders.push({ o, rig, attrs, x: 0, y: -999 });
        });
        this.layout(this.vw, this.vh);
    }

    /** Credits: where each rider goes on the page (px, before scrolling). */
    placeRiders(at: { x: number; y: number }[]): void {
        this.riders.forEach((r, i) => Object.assign(r, at[i] ?? { x: 0, y: -999 }));
    }

    private lights(): void {
        this.hemi.color.set('#fff6ea');
        this.hemi.groundColor.set('#a088b8');
        this.sun.color.set('#fff2dc');
        this.sun.intensity = 2.2;
    }

    private travel(attrs: CatAttrs, secs: number, hops: number): Traveller {
        const rig = new CatRig();
        this.group.add(rig.root);
        return { rig, attrs, from: new THREE.Vector3(), to: new THREE.Vector3(), u: 2, secs, hops, dressed: false };
    }

    private addDots(n: number, color: (j: number) => string): void {
        const dots = new THREE.InstancedMesh(new THREE.SphereGeometry(0.1, 12, 10), new THREE.MeshStandardMaterial({ roughness: 0.5 }), n);
        const col = new THREE.Color();
        for (let j = 0; j < n; j++) dots.setColorAt(j, col.set(color(j)));
        dots.frustumCulled = false;
        this.pathDots = dots;
        this.group.add(dots);
    }

    /** Dots of path number `seg`, bending from a to b, only where no island covers them. */
    private bendDots(seg: number, a: THREE.Vector3, b: THREE.Vector3, bow: number, u0: number, u1: number): void {
        const m4 = new THREE.Matrix4();
        const c = new THREE.Vector3((a.x + b.x) / 2 + bow, 0, (a.z + b.z) / 2);
        for (let k = 0; k < DOTS; k++) {
            const u = u0 + ((u1 - u0) * k) / (DOTS - 1);
            const v = 1 - u;
            m4.makeTranslation(v * v * a.x + 2 * v * u * c.x + u * u * b.x, -0.15, v * v * a.z + 2 * v * u * c.z + u * u * b.z);
            this.pathDots!.setMatrixAt(seg * DOTS + k, m4);
        }
        this.pathDots!.instanceMatrix.needsUpdate = true;
    }

    /** Page px -> a point on the floor (screens whose camera looks at the origin). */
    private floorAt(px: number, py: number): THREE.Vector3 {
        return new THREE.Vector3((px - this.vw / 2) / this.k, 0, (py - this.vh / 2) / (this.k * Math.sin(this.elev)));
    }

    /** Map: islands in two columns, zigzagging up the page; as big as the page allows. */
    private placeMap(): void {
        const w = Math.min(this.vw, 480);
        const H = this.vh - MAP_TOP - MAP_BOTTOM;
        const d = Math.min(w * 0.41, H * 0.25);
        this.k = d / (2 * MAP_R);
        const step = (H - d * 1.12) / (MAP_PAGE - 1);
        this.above = Math.max(0, this.islands.length - MAP_PAGE) * step;
        this.mapScroll = Math.min(this.mapScroll, this.above);
        this.paintMapSky();
        [...this.dioramas.map((o) => o.root), ...this.soon].forEach((root, i) => {
            const side = i % 2 ? 1 : -1;
            const p = this.floorAt(this.vw / 2 + side * w * 0.22, this.vh - MAP_BOTTOM - d * 0.56 - i * step);
            this.islands[i].copy(p);
            root.position.copy(p);
            root.scale.setScalar(i === this.chosen ? 1.12 : 0.97);
        });
        for (let i = 0; i < this.islands.length - 1; i++) this.bendDots(i, this.islands[i], this.islands[i + 1], i % 2 ? -0.35 : 0.35, 0.34, 0.68);
    }

    /** Map: each world's colour behind it, then a soft evening sky; it scrolls with the islands. */
    private paintMapSky(): void {
        const all = this.vh + this.above;
        const key = `${this.vh}|${Math.round(this.above)}`;
        if (key !== this.skyFor) {
            this.skyFor = key;
            (this.scene.background as THREE.Texture | null)?.dispose?.();
            const at = (page: number) => (this.above + page * this.vh) / all;
            const sky = gradientTexture([...(this.above ? ([[0, '#ffd9d2'], [at(0) * 0.5, '#e3cdf0']] as [number, string][]) : []), ...WORLDS.map((w, i) => [at(0.94 - i * 0.175), w.theme.bg] as [number, string]).reverse()]);
            sky.repeat.set(1, this.vh / all);
            this.scene.background = sky;
        }
        (this.scene.background as THREE.Texture).offset.y = this.mapScroll / all;
    }

    /** Map: how far it can scroll up (px), and scrolling it there. */
    get mapAbove(): number {
        return this.above;
    }
    scrollMap(px: number): void {
        if (this.mode !== 'map' || Math.abs(px - this.mapScroll) < 0.1) return;
        this.mapScroll = Math.max(0, Math.min(this.above, px));
        this.layout(this.vw, this.vh);
    }

    /** Map: where the courier stands for island i (on the path, just off its inner edge). */
    private beside(i: number): THREE.Vector3 {
        const p = this.islands[i].clone();
        p.x += (i % 2 ? -1 : 1) * MAP_R * 1.34;
        p.z += 0.5;
        return p;
    }

    private placeArrival(): void {
        const w = Math.min(this.vw, 480);
        this.k = Math.min(w / 3.5, this.vh / 8.3);
        const two = this.dioramas.length > 1;
        const at = two ? [this.floorAt(this.vw / 2, this.vh * 0.385), this.floorAt(this.vw / 2, this.vh * 0.745)] : [this.floorAt(this.vw / 2, this.vh * 0.5)];
        at.forEach((p, i) => {
            this.islands[i].copy(p);
            this.dioramas[i].root.position.copy(p);
            this.dioramas[i].root.scale.setScalar(i ? 0.82 : 1.06);
        });
        if (this.glow) this.glow.position.set(at[0].x, -1.6, at[0].z - 1.6 / Math.tan(this.elev));
        for (const c of this.curtains) c.o.position.z = at[0].z + c.o.userData.dz;
        if (!two) return;
        this.bendDots(0, at[1], at[0], -1.1, 0.3, 0.66);
        const t = this.traveller!;
        t.from.copy(at[1]).add(new THREE.Vector3(-0.5, 0, -0.9));
        t.to.copy(at[0]).lerp(at[1], 0.5).add(new THREE.Vector3(-0.62, 0, -0.05));
    }

    /** Tap on the menu diorama. */
    poke(): void {
        this.dioramas[0]?.poke();
    }

    reveal(i: number): void {
        this.dioramas[i]?.reveal();
        if (this.pathDots && i > 0) {
            const col = new THREE.Color('#ffc94a');
            for (let j = (i - 1) * DOTS; j < i * DOTS; j++) this.pathDots.setColorAt(j, col);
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
        const focus = new THREE.Vector3();
        let fy = vh / 2;
        if (this.mode === 'menu') {
            this.k = Math.min(vw / 3.95, vh / 8.9);
            fy = vh * 0.5;
        } else if (this.mode === 'world') {
            const [top, bottom] = this.room;
            this.k = Math.min(Math.min(vw, 480) / 4.1, (bottom - top) / 4.3);
            fy = top + (bottom - top) * 0.55;
        } else if (this.mode === 'map') {
            this.placeMap();
            fy += this.mapScroll;
        }
        else if (this.mode === 'arrive') this.placeArrival();
        else this.k = Math.min(vw, 480) / 4;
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
        // light and shadows follow what is on screen
        this.sun.position.set(-6, 12, this.center.z + 8);
        this.sun.target.position.copy(this.center);
        this.sun.target.updateMatrixWorld();
        const sc = this.sun.shadow.camera;
        const reach = Math.min(16, Math.max(6, vh / k / Math.sin(e) / 2 + 2));
        if (sc.top !== reach) {
            sc.left = sc.bottom = -reach;
            sc.right = sc.top = reach;
            sc.updateProjectionMatrix();
        }
        if (this.mode === 'map' && this.traveller && this.traveller.u > 1) {
            const at = this.beside(this.chosen);
            this.traveller.from.copy(at);
            this.traveller.to.copy(at);
        }
    }

    /** Level list: the island sits between these two page heights (px). */
    setRoom(top: number, bottom: number): void {
        this.room = [top, bottom];
        if (this.mode === 'world') this.layout(this.vw, this.vh);
    }

    /** Credits: how far the lines have rolled (px). */
    setScroll(s: number): void {
        this.scroll = s;
    }

    /** Where island i sits on the page, and how wide it is (px). */
    islandAt(i: number): { x: number; y: number; d: number } {
        const root = this.dioramas[i]?.root ?? this.soon[i - this.dioramas.length];
        return { ...this.toScreen(this.islands[i]), d: root.scale.x * MAP_R * 2 * this.k };
    }

    /** Page px of a world point (for DOM labels over islands). */
    toScreen(p: THREE.Vector3): { x: number; y: number } {
        const v = p.clone().project(this.camera);
        return { x: ((v.x + 1) / 2) * this.vw, y: ((1 - v.y) / 2) * this.vh };
    }

    /** The travelling cat: hops from island to island, then looks at the player. */
    private moveTraveller(time: number, dt: number): void {
        const t = this.traveller;
        if (!t) return;
        t.u += dt / t.secs;
        const u = Math.min(1, Math.max(0, t.u));
        const p = t.from.clone().lerp(t.to, u);
        const going = u > 0 && u < 1;
        const h = (u * t.hops) % 1;
        // there: now and then a little hop of joy
        const idle = (time * 0.55) % 2;
        const up = going ? Math.sin(h * Math.PI) * 0.55 : u >= 1 && idle < 0.35 ? Math.sin((idle / 0.35) * Math.PI) * 0.22 : 0;
        const dx = t.to.x - t.from.x;
        const dz = t.to.z - t.from.z;
        t.rig.update(
            { key: '', X: p.x, Y: up, Z: p.z, heading: going ? Math.max(-2, Math.min(2, Math.atan2(dx, dz))) : 0.2 * Math.sin(time * 0.6), attrs: t.attrs, bob: 0, walk: going ? u * 20 : 0, mood: going || (u >= 1 && idle < 0.5) ? 'happy' : null, squash: going && h < 0.12 ? 0.14 : 0, rot: 0, alpha: 1, seed: 1, scale: this.mode === 'map' ? 1.05 : 1.15, belly: 0, air: false, breathe: true },
            time,
            dt,
        );
        if (!t.dressed && this.mode === 'map') {
            t.dressed = true;
            for (const name of ['courier_hat', 'courier_bag']) {
                const o = sharedPiece(name);
                if (o) {
                    shadowed(o);
                    t.rig.wear(o);
                }
            }
        }
    }

    private playArrival(time: number): void {
        if (this.startedAt < 0) this.startedAt = time;
        const t = time - this.startedAt;
        const u = Math.min(1, Math.max(0, (t - 0.35) / 1.3));
        const k = 1 - Math.pow(1 - u, 3);
        for (const c of this.curtains) c.o.position.x = c.x0 + (c.x1 - c.x0) * k + Math.sin(time * 0.6 + c.x1) * 0.05;
        if (this.glow) {
            (this.glow.material as THREE.MeshBasicMaterial).opacity = (0.55 + 0.12 * Math.sin(time * 2)) * k;
            this.glow.rotation.z = time * 0.08;
        }
    }

    render(time: number, dt: number): void {
        for (const d of this.dioramas) if (d.root.visible) d.update(time, dt);
        for (const f of this.drifters) {
            const half = f.span / 2;
            f.o.position.set(((((f.x + time * f.speed + half) % f.span) + f.span) % f.span) - half, f.y + Math.sin(time * 0.8 + f.z * 2) * 0.08, f.z);
            if (f.spin) f.o.rotation.set(Math.sin(time * 0.9 + f.x) * 0.25, time * f.spin, Math.cos(time * 0.7 + f.x) * 0.2);
        }
        this.moveTraveller(time, dt);
        if (this.mode === 'arrive') this.playArrival(time);
        for (const [i, r] of this.riders.entries()) {
            r.o.visible = r.y > -900;
            if (!r.o.visible) continue;
            const p = this.floorAt(r.x, r.y - this.scroll);
            r.o.position.set(p.x + Math.sin(time * 0.9 + i) * 0.08, Math.sin(time * 1.3 + i * 2) * 0.05, p.z);
            // leaning back, so they are seen from the front
            r.o.rotation.set(-0.6, Math.sin(time * 0.6 + i) * 0.22, Math.sin(time * 1.1 + i * 1.7) * 0.1);
            r.rig.update({ key: '', X: 0, Y: 0.52, Z: 0.02, heading: 0, attrs: r.attrs, bob: 0, walk: 0, mood: Math.sin(time * 0.7 + i * 2) > 0.3 ? 'happy' : null, squash: 0, rot: 0, alpha: 1, seed: i, scale: 0.95, belly: 0, air: false, breathe: true }, time, dt);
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
