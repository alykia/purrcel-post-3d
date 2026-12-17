/**
 * View3D: the 3D diorama behind the HUD. One full-screen WebGL canvas, an orthographic camera
 * fixed above the board, soft toy lighting with shadows, the world's themed board (tiles, frame,
 * obstacles, doors, destinations, props) and every machine and cat, posed from the playback.
 *
 * Screen mapping is affine and matches BoardView's 2D geometry exactly (tile (x, y) lands on
 * BoardView.cellCenter), so input, DOM overlays and the 2D effects layer line up with the 3D.
 *   world X = tiles across * tileW,  world Z = tiles down * tileD,  Y = up.
 *   screen x = k * X,  screen y = k * (Z sin e - Y cos e).
 *
 * Draw order: pass 1 = backdrop, board, machines (and placement markers); then the depth buffer
 * is cleared and pass 2 draws cats, crates and destinations on top. So a machine never hides a
 * cat, while cats still sit inside their boxes and shadows still fall on everything.
 */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { Board } from '../../scripts/SIM_Board';
import { DestKind, WorldDef } from '../../scripts/DATA_Worlds';
import { Dir, DX, DY } from '../../scripts/SIM_Types';
import { ComponentType } from '../../scripts/DATA_Components';
import { model, namedRoot, onModelLoaded } from './assets';
import { Visitors } from './visitors';
import { dressScenery, sceneryFile } from './backdrops';
import { dressKingdom, Live } from './kingdom';
import { CloseUp, CloseUpSpec } from './closeUp';
import { OrderRow, OrderSpec, OrderView } from './orderView';
import { CatPose, CatRig } from './catRig';
import { MachineObj, MachineState } from './machines';
import { sharedPiece } from './uiArt';
import { PAD_HEX, softMat } from './palette';
import { BOX_TAG_COLORS } from '../machineArt';

export interface Mapping {
    /** Top-left of tile (0,0) in page CSS px, tile size in CSS px. */
    ox: number;
    oy: number;
    Sx: number;
    Sy: number;
    /** Page y of the free strip under the toolbox. */
    low?: number;
}

export interface Machine3D extends MachineState {
    id: string;
    x: number;
    y: number;
}

export interface Cat3D extends Omit<CatPose, 'X' | 'Y' | 'Z' | 'heading'> {
    /** Page px of the cat's feet, and its lift (px up). */
    px: number;
    py: number;
    lift: number;
    facing: 1 | -1;
    /** Delivered: sits in this destination. */
    box?: string;
}

export interface Marker3D {
    x: number;
    y: number;
    kind: 'select' | 'ok' | 'bad' | 'hint' | 'keep' | 'start';
}

export interface Frame3D {
    time: number;
    dt: number;
    /** Grid visibility 0..1.8. */
    grid: number;
    machines: Machine3D[];
    cats: Cat3D[];
    markers: Marker3D[];
    /** Destination bounce 0..1 by box id, and whether it got the right cats. */
    boxBump: Map<string, number>;
    boxDone: Set<string>;
    playing: boolean;
    shake: number;
    /** Failed run: the frame turns red and its corners become alarm lamps. */
    alarm?: boolean;
}

const DEG = Math.PI / 180;
const PASS_BOARD = 1;
const PASS_TOP = 2;

function onPass(o: THREE.Object3D, pass: number): THREE.Object3D {
    o.traverse((n) => {
        n.layers.set(0);
        n.layers.enable(pass);
    });
    return o;
}

export class View3D {
    readonly renderer: THREE.WebGLRenderer;
    readonly scene = new THREE.Scene();
    readonly camera = new THREE.OrthographicCamera(-1, 1, 1, -1, -100, 200);
    private hemi = new THREE.HemisphereLight('#ffffff', '#888888', 1.2);
    private sun = new THREE.DirectionalLight('#ffffff', 2.2);
    private fill = new THREE.DirectionalLight('#ffffff', 0.5);
    private static3d = new THREE.Group();
    private dyn = new THREE.Group();
    private world: WorldDef | null = null;
    private board: Board | null = null;
    private map: Mapping = { ox: 0, oy: 0, Sx: 60, Sy: 60 };
    private vw = 1;
    private vh = 1;
    /** Camera elevation, tile width / depth in metres, px per metre. */
    private elev = 56 * DEG;
    private tileW = 1;
    private tileD = 1.2;
    private k = 60;
    private machines = new Map<string, MachineObj>();
    private cats = new Map<string, CatRig>();
    private catPrev = new Map<string, { X: number; Z: number; h: number }>();
    private markers: THREE.Mesh[] = [];
    private dests = new Map<string, { obj: THREE.Object3D; kind: DestKind; parts: Record<string, THREE.Object3D | null>; X: number; Z: number }>();
    private puddles: THREE.Mesh[] = [];
    private gridMesh: THREE.Mesh | null = null;
    /** The frame's parts, with their own and their alarm-red materials. */
    private rails: { mesh: THREE.Mesh; calm: THREE.MeshStandardMaterial; red: THREE.MeshStandardMaterial }[] = [];
    private frontRails: THREE.Object3D[] = [];
    private caps: THREE.Object3D[] = [];
    private lamps: { root: THREE.Object3D; glass: THREE.MeshStandardMaterial[]; halo: THREE.Sprite }[] = [];
    /** 0 calm .. 1 full alarm. */
    private alarm = 0;
    private alarmAt = 0;
    private motes: THREE.Points | null = null;
    private visitors: Visitors | null = null;
    private dirty = true;
    private ready = false;
    private shake = 0;

    private slow = 0;
    private frames = 0;

    /** Weak phone: after a run of slow frames, draw the 3D scene at a lower resolution (never below 1). */
    watchSpeed(ms: number): void {
        if (ms > 120) return; // a pause or a background tab, not a slow phone
        this.frames++;
        if (ms > 26) this.slow++;
        if (this.frames < 120) return;
        const r = this.renderer.getPixelRatio();
        if (this.slow > 72 && r > 1) this.renderer.setPixelRatio(Math.max(1, r - 0.35));
        this.frames = this.slow = 0;
    }

    constructor(readonly canvas: HTMLCanvasElement) {
        this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
        this.renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
        this.renderer.outputColorSpace = THREE.SRGBColorSpace;
        this.renderer.toneMapping = THREE.NeutralToneMapping;
        this.renderer.toneMappingExposure = 1.0;
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFShadowMap;
        this.renderer.shadowMap.autoUpdate = false;
        this.renderer.autoClear = false;
        this.renderer.setClearColor(0x000000, 0);
        this.sun.castShadow = true;
        this.sun.shadow.mapSize.set(2048, 2048);
        this.sun.shadow.bias = -0.0006;
        this.sun.shadow.normalBias = 0.02;
        this.sun.shadow.radius = 4;
        for (const l of [this.hemi, this.sun, this.fill]) l.layers.enableAll();
        this.scene.add(this.hemi, this.sun, this.sun.target, this.fill, this.static3d, this.dyn);
        onModelLoaded(() => {
            this.dirty = true;
            for (const m of this.machines.values()) m.dispose();
            this.machines.clear();
            for (const c of this.cats.values()) c.dispose();
            this.cats.clear();
            this.dyn.clear();
        });
    }

    setWorld(w: WorldDef): void {
        if (this.world?.id === w.id) return;
        this.world = w;
        const t = w.theme;
        this.hemi.color.set(t.hemiSky);
        this.hemi.groundColor.set(t.hemiGround);
        this.hemi.intensity = 1.9;
        this.sun.color.set(t.sun);
        this.sun.intensity = t.sunPower;
        this.fill.color.set(t.hemiSky);
        this.dirty = true;
        for (const m of this.machines.values()) {
            this.dyn.remove(m.root);
            m.dispose();
        }
        this.machines.clear();
    }

    setBoard(b: Board): void {
        this.board = b;
        this.dirty = true;
        this.introPending = true;
    }

    /** Level intro: the board springs in, then its pieces pop onto the tiles one by one. */
    private introPending = false;
    /** What moves around the board in the worlds with scenery of their own. */
    private backdrop: Live | null = null;
    private introAt = -1;
    private pops: { o: THREE.Object3D; s: THREE.Vector3; delay: number }[] = [];
    /** Reduced effects: no intro. */
    reducedMotion = false;

    /** Page size and where the board sits on the page (BoardView geometry in page px). */
    layout(vw: number, vh: number, map: Mapping): void {
        this.vw = vw;
        this.vh = vh;
        this.map = map;
        this.renderer.setSize(vw, vh, false);
        this.canvas.style.width = `${vw}px`;
        this.canvas.style.height = `${vh}px`;
        const { Sx, Sy } = map;
        // Steeper camera for taller tiles, so tiles stay roughly 1 m deep (48..62 degrees).
        this.elev = Math.min(62 * DEG, Math.max(48 * DEG, Math.asin(Math.min(1, Sy / Sx))));
        this.k = Sx;
        this.tileW = 1;
        this.tileD = Sy / (Sx * Math.sin(this.elev));
        const e = this.elev;
        const k = this.k;
        const cam = this.camera;
        cam.left = -vw / 2 / k;
        cam.right = vw / 2 / k;
        cam.top = vh / 2 / k;
        cam.bottom = -vh / 2 / k;
        // the world point that lands on the screen centre (on the floor)
        const c = this.pageToWorld(vw / 2, vh / 2);
        const fwd = new THREE.Vector3(0, -Math.sin(e), -Math.cos(e));
        cam.position.set(c.x, 0, c.z).addScaledVector(fwd, -40);
        cam.up.set(0, 1, 0);
        cam.lookAt(c.x, 0, c.z);
        cam.updateProjectionMatrix();
        cam.updateMatrixWorld();
        this.dirty = true;
    }

    /** Page px (on the floor) -> world. */
    pageToWorld(px: number, py: number): { x: number; z: number } {
        const b = this.board;
        const w = b?.w ?? 5;
        const h = b?.h ?? 5;
        return { x: ((px - this.map.ox) / this.map.Sx - w / 2) * this.tileW, z: ((py - this.map.oy) / this.map.Sy - h / 2) * this.tileD };
    }

    /** Tile coordinates (may be fractional) -> world (tile centre for integers). */
    tileToWorld(x: number, y: number): { x: number; z: number } {
        const b = this.board!;
        return { x: (x + 0.5 - b.w / 2) * this.tileW, z: (y + 0.5 - b.h / 2) * this.tileD };
    }

    // ------------------------------------------------------------------ static board

    private rebuild(): void {
        this.dirty = false;
        const b = this.board;
        const w = this.world;
        if (!b || !w) return;
        for (const c of [...this.static3d.children]) this.static3d.remove(c);
        this.dests.clear();
        this.puddles = [];
        this.rails = [];
        this.frontRails = [];
        this.caps = [];
        this.lamps = [];
        this.alarm = 0;
        const T = w.theme;
        const W = b.w * this.tileW;
        const D = b.h * this.tileD;
        const kit = model(`${w.id}-kit`) ?? model('workshop-kit');
        const fromKit = (name: string): THREE.Object3D | null => {
            for (const g of [model(`${w.id}-kit`), model('workshop-kit')]) {
                const o = g ? namedRoot(g, name) : null;
                if (o) return o.clone(true);
            }
            return null;
        };
        void kit;

        // table / ground slab far below, the board frame, the floor tiles
        const ground = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), new THREE.MeshStandardMaterial({ color: T.ground, roughness: 0.95 }));
        ground.rotation.x = -Math.PI / 2;
        ground.position.y = -0.32;
        ground.receiveShadow = true;
        this.static3d.add(onPass(ground, PASS_BOARD));

        const frame = new THREE.Mesh(new RoundedBoxGeometry(W + 0.5, 0.36, D + 0.5, 4, 0.16), softMat(T.frame, 0.55));
        frame.position.y = -0.2;
        frame.receiveShadow = true;
        frame.castShadow = true;
        this.static3d.add(onPass(frame, PASS_BOARD));
        const inset = new THREE.Mesh(new RoundedBoxGeometry(W + 0.14, 0.2, D + 0.14, 3, 0.07), softMat(shade(T.frame, -0.12), 0.6));
        inset.position.y = -0.07;
        inset.receiveShadow = true;
        this.static3d.add(onPass(inset, PASS_BOARD));

        // kit tiles and rails when the world kit has them
        const kitTile = fromKit('tile');
        const kitEdge = fromKit('frame_edge');
        const kitCorner = fromKit('frame_corner');
        if (kitEdge && kitCorner) {
            frame.visible = false;
            inset.visible = false;
            const doorAt = new Set(b.doors.filter((d) => !d.isPad).map((d) => `${d.x},${d.y},${d.dir}`));
            const rail = (x: number, z: number, rot: number, len: number) => {
                const o = kitEdge.clone(true);
                o.position.set(x, 0, z);
                o.rotation.y = rot;
                o.scale.x = len;
                shadowed(o);
                this.alarmable(o);
                this.frontRails.push(o);
                this.static3d.add(onPass(o, PASS_BOARD));
            };
            for (let x = 0; x < b.w; x++) {
                const c = this.tileToWorld(x, 0);
                if (!doorAt.has(`${x},0,3`)) rail(c.x, -D / 2, Math.PI, this.tileW);
                if (!doorAt.has(`${x},${b.h - 1},1`)) rail(c.x, D / 2, 0, this.tileW);
            }
            for (let y = 0; y < b.h; y++) {
                const c = this.tileToWorld(0, y);
                if (!doorAt.has(`0,${y},0`)) rail(-W / 2, c.z, -Math.PI / 2, this.tileD);
                if (!doorAt.has(`${b.w - 1},${y},2`)) rail(W / 2, c.z, Math.PI / 2, this.tileD);
            }
            for (const [x, z] of [
                [-W / 2 - 0.125, -D / 2 - 0.125],
                [W / 2 + 0.125, -D / 2 - 0.125],
                [-W / 2 - 0.125, D / 2 + 0.125],
                [W / 2 + 0.125, D / 2 + 0.125],
            ]) {
                const o = kitCorner.clone(true);
                o.position.set(x, 0, z);
                shadowed(o);
                this.static3d.add(onPass(o, PASS_BOARD));
                this.caps.push(o);
                this.addLamp(x, z);
            }
            const under = new THREE.Mesh(new RoundedBoxGeometry(W + 0.6, 0.12, D + 0.6, 3, 0.05), softMat(shade(T.frame, -0.05), 0.7));
            under.position.y = -0.14;
            under.receiveShadow = true;
            this.alarmable(under);
            this.static3d.add(onPass(under, PASS_BOARD));
        }
        if (kitTile) {
            for (let y = 0; y < b.h; y++) {
                for (let x = 0; x < b.w; x++) {
                    const p = this.tileToWorld(x, y);
                    const o = kitTile.clone(true);
                    const colour = (x + y) % 2 ? T.tileAlt : T.tile;
                    tint(o, 'grass_lawn', colour); // the garden's two greens
                    tint(o, 'fabric_lavender', colour); // the bedroom's patchwork quilt
                    tint(o, 'moon_floor', colour);
                    tint(o, 'castle_floor', colour);
                    tint(o, 'metal_floor', colour);
                    o.position.set(p.x, 0, p.z);
                    o.scale.set(this.tileW, 1, this.tileD);
                    o.traverse((n) => {
                        if ((n as THREE.Mesh).isMesh) n.receiveShadow = true;
                    });
                    this.static3d.add(onPass(o, PASS_BOARD));
                }
            }
        }
        const tileGeo = new RoundedBoxGeometry(this.tileW * 0.97, 0.1, this.tileD * 0.97, 2, 0.035);
        const tiles = new THREE.InstancedMesh(tileGeo, new THREE.MeshStandardMaterial({ roughness: 0.5, color: '#ffffff' }), b.w * b.h);
        const m4 = new THREE.Matrix4();
        const col = new THREE.Color();
        let n = 0;
        for (let y = 0; y < b.h; y++) {
            for (let x = 0; x < b.w; x++) {
                const p = this.tileToWorld(x, y);
                m4.makeTranslation(p.x, -0.05, p.z);
                tiles.setMatrixAt(n, m4);
                tiles.setColorAt(n, col.set((x + y) % 2 ? T.tileAlt : T.tile));
                n++;
            }
        }
        tiles.receiveShadow = true;
        if (!kitTile) this.static3d.add(onPass(tiles, PASS_BOARD));

        // chalk grid (fades while playing)
        this.gridMesh = new THREE.Mesh(new THREE.PlaneGeometry(W, D), new THREE.MeshBasicMaterial({ map: gridTexture(b.w, b.h, T.ink), transparent: true, depthWrite: false, opacity: 0.5 }));
        this.gridMesh.rotation.x = -Math.PI / 2;
        this.gridMesh.position.y = 0.003;
        this.gridMesh.renderOrder = 1;
        this.static3d.add(onPass(this.gridMesh, PASS_BOARD));
        const firstPiece = this.static3d.children.length;

        // obstacles (the Workshop has a few kinds of cardboard boxes)
        const crates = w.id === 'workshop' ? ['crate', 'crate_2', 'crate_3'] : ['crate'];
        for (let y = 0; y < b.h; y++) {
            for (let x = 0; x < b.w; x++) {
                const t = b.tiles[y][x];
                const p = this.tileToWorld(x, y);
                if (t === 'crate') {
                    const o = fromKit(crates[(x + y * 2 + 2) % crates.length]) ?? fromKit('crate') ?? standInCrate(w, x * 7 + y * 3);
                    o.position.set(p.x, 0, p.z);
                    shadowed(o);
                    this.static3d.add(onPass(o, PASS_TOP));
                } else if (t === 'puddle') {
                    const o = fromKit('puddle') ?? standInPuddle(w, this.tileD);
                    o.position.set(p.x, 0, p.z);
                    if (w.id === 'garden') o.rotation.y = ((x * 3 + y * 5 + ((x * y) % 3)) % 4) * (Math.PI / 2); // no two lily pads alike
                    this.static3d.add(onPass(o, PASS_BOARD));
                    o.traverse((m) => {
                        if ((m as THREE.Mesh).isMesh && m.userData.ripple) this.puddles.push(m as THREE.Mesh);
                    });
                }
            }
        }

        // doors and start cushions
        b.doors.forEach((d, di) => {
            if (d.isPad) {
                const p = this.tileToWorld(d.ox, d.oy);
                const o = fromKit('start_pad') ?? standInPad(PAD_HEX[di % PAD_HEX.length]);
                tint(o, 'tint_accent', PAD_HEX[di % PAD_HEX.length]);
                o.position.set(p.x, 0, p.z);
                o.rotation.y = (-d.dir * Math.PI) / 2;
                shadowed(o);
                this.static3d.add(onPass(o, PASS_BOARD));
            } else {
                const p = this.tileToWorld(d.x - DX[d.dir] * 0.5, d.y - DY[d.dir] * 0.5);
                const o = fromKit('entrance') ?? standInDoor(w);
                o.position.set(p.x - DX[d.dir] * 0.12, 0, p.z - DY[d.dir] * 0.12 * this.tileD);
                o.rotation.y = (-d.dir * Math.PI) / 2;
                shadowed(o);
                this.static3d.add(onPass(o, PASS_BOARD));
            }
        });

        // destinations
        for (const box of b.boxes) {
            const p = this.tileToWorld(box.x, box.y);
            const tag = BOX_TAG_COLORS[box.index % BOX_TAG_COLORS.length];
            const o = fromKit(`dest_${w.dest}`) ?? standInDest(w.dest, tag);
            tint(o, 'tint_accent', tag);
            o.position.set(p.x, 0, p.z);
            shadowed(o);
            this.static3d.add(onPass(o, PASS_TOP));
            const parts: Record<string, THREE.Object3D | null> = {};
            for (const nm of ['flap_front', 'flap_back', 'lid', 'dome', 'glow', 'beam', 'zzz']) parts[nm] = o.getObjectByName(nm) ?? null;
            this.dests.set(box.id, { obj: o, kind: w.dest, parts, X: p.x, Z: p.z });
        }
        // everything from the obstacles to the destinations pops in on a fresh level
        this.pops = this.static3d.children.slice(firstPiece).map((o) => ({ o, s: o.scale.clone(), delay: 0.25 + (o.position.z * 0.06 + o.position.x * 0.03 + 0.5) * 0.3 }));
        if (this.introPending && !this.reducedMotion) this.introAt = -2;
        this.introPending = false;

        // themed props around the board
        const propNames: string[] = [];
        for (const g of [model(`${w.id}-kit`)]) for (const o of g?.scene.children ?? []) if (o.name.startsWith('prop_')) propNames.push(o.name);
        if (!propNames.length && w.id === 'workshop') for (const o of model('workshop-kit')?.scene.children ?? []) if (o.name.startsWith('prop_')) propNames.push(o.name);
        const lowPx = this.map.low ?? this.vh - 90;
        this.backdrop = null;
        if (sceneryFile(w.id)) {
            const dress: typeof dressKingdom = w.id === 'medieval' ? dressKingdom : (...a) => dressScenery(w.id, ...a);
            const sink = 0.3 / Math.tan(this.elev); // (the ground lies lower than the floor)
            this.backdrop = dress(
                {
                    W,
                    D,
                    elev: this.elev,
                    view: this.vw / this.k,
                    ground: (px, py) => {
                        const p = this.pageToWorld(px, py);
                        return { x: p.x, z: p.z - sink };
                    },
                    vw: this.vw,
                    vh: this.vh,
                    low: lowPx,
                },
                fromKit,
                (o) => {
                    shadowed(o);
                    this.static3d.add(onPass(o, PASS_BOARD));
                },
            );
        }
        if (!this.backdrop) dressWorld(this.static3d, w, W, D, fromKit, propNames);

        // little life around the edges
        const low = this.pageToWorld(this.vw / 2, lowPx).z;
        this.visitors = new Visitors(
            w.id,
            {
                W,
                D,
                elev: this.elev,
                side: (this.vw / this.k - W) / 2 - 0.25,
                low: Math.max(low, D / 2 + 1),
            },
            tint,
        );
        this.static3d.add(onPass(this.visitors.root, w.id === 'garden' ? PASS_TOP : PASS_BOARD));

        // floating motes / stars
        const N = 70;
        const pos = new Float32Array(N * 3);
        for (let i = 0; i < N; i++) {
            pos[i * 3] = (Math.random() - 0.5) * (W + 8);
            pos[i * 3 + 1] = 0.5 + Math.random() * 3.5;
            pos[i * 3 + 2] = (Math.random() - 0.5) * (D + 10);
        }
        const pg = new THREE.BufferGeometry();
        pg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
        this.motes = new THREE.Points(pg, new THREE.PointsMaterial({ color: T.motes, size: 0.08, transparent: true, opacity: 0.7, depthWrite: false }));
        this.static3d.add(onPass(this.motes, PASS_BOARD));

        // light + shadow camera fitted to the board
        const R = Math.max(W, D) * 0.75 + 2;
        this.sun.position.set(-R * 0.55, R * 1.4, R * 0.8);
        this.sun.target.position.set(0, 0, 0);
        const sc = this.sun.shadow.camera;
        sc.left = -R;
        sc.right = R;
        sc.top = R;
        sc.bottom = -R;
        sc.near = 0.1;
        sc.far = R * 4;
        sc.updateProjectionMatrix();
        this.fill.position.set(R, R * 0.6, R);
        this.ready = true;
    }

    // ------------------------------------------------------------------ red alert

    /** Remember a frame part so it can turn red (and back). */
    private alarmable(o: THREE.Object3D): void {
        o.traverse((n) => {
            const mesh = n as THREE.Mesh;
            if (!mesh.isMesh || Array.isArray(mesh.material)) return;
            const calm = mesh.material as THREE.MeshStandardMaterial;
            this.rails.push({ mesh, calm, red: calm.clone() });
        });
    }

    private addLamp(x: number, z: number): void {
        const root = sharedPiece('alarm_lamp') ?? standInLamp();
        const glass: THREE.MeshStandardMaterial[] = [];
        root.traverse((n) => {
            const m = n as THREE.Mesh;
            if (!m.isMesh || (m.material as THREE.Material).name !== 'lamp_glass') return;
            const g = (m.material as THREE.MeshStandardMaterial).clone();
            g.color.set('#d3202c');
            g.emissive.set('#ff1420');
            m.material = g;
            glass.push(g);
        });
        root.position.set(x, 0, z);
        root.visible = false;
        shadowed(root);
        const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: haloTexture(), color: '#ff4a3d', transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending }));
        halo.position.y = 0.4;
        halo.scale.setScalar(1.15);
        root.add(halo);
        this.static3d.add(onPass(root, PASS_BOARD));
        this.lamps.push({ root, glass, halo });
    }

    private playAlarm(on: boolean, time: number, dt: number): void {
        if (on && this.alarm === 0) this.alarmAt = time;
        const was = this.alarm;
        this.alarm = on ? Math.min(1, this.alarm + dt * 5) : Math.max(0, this.alarm - dt * 6);
        if (this.alarm === 0 && was === 0) return;
        const a = this.alarm;
        // two quick flashes to catch the eye, then a slow glow
        const t = time - this.alarmAt;
        const beat = this.reducedMotion ? 0.6 : t < 1 ? 0.5 + 0.5 * Math.cos(t * Math.PI * 4) : 0.55 + 0.3 * Math.sin((t - 1) * 3.2);
        const RED = new THREE.Color('#e5404a');
        for (const r of this.rails) {
            r.red.color.copy(r.calm.color).lerp(RED, a);
            r.red.emissive.set('#ff2030');
            r.red.emissiveIntensity = a * (0.08 + 0.16 * beat);
            r.mesh.material = a > 0 ? r.red : r.calm;
        }
        // the front and back rails swell a little: one of them carries the message
        for (const o of this.frontRails) if (Math.abs(o.rotation.y) < 0.01 || Math.abs(Math.abs(o.rotation.y) - Math.PI) < 0.01) o.scale.z = 1 + a * 0.35;
        for (const c of this.caps) c.visible = a < 0.35;
        for (const l of this.lamps) {
            l.root.visible = a >= 0.35;
            l.root.scale.setScalar(this.reducedMotion ? 1 : easeOutBack(Math.min(1, Math.max(0.01, (a - 0.35) / 0.65))));
            for (const g of l.glass) g.emissiveIntensity = 0.1 + beat * 0.55;
            (l.halo.material as THREE.SpriteMaterial).opacity = a * (0.12 + 0.3 * beat);
        }
    }

    // ------------------------------------------------------------------ frame

    private playIntro(time: number): void {
        if (this.introAt === -1) return;
        if (this.introAt === -2) this.introAt = time;
        const u = time - this.introAt;
        // board: drops in from slightly above with a soft overshoot
        const bu = Math.min(1, u / 0.45);
        this.static3d.position.y = (1 - easeOutBack(bu)) * 0.6;
        let busy = bu < 1;
        for (const p of this.pops) {
            const k = (u - p.delay) / 0.35;
            const s = k <= 0 ? 0.001 : k >= 1 ? 1 : easeOutBack(k);
            if (k < 1) busy = true;
            p.o.scale.set(p.s.x * s, p.s.y * s, p.s.z * s);
        }
        if (!busy) {
            this.introAt = -1;
            this.static3d.position.y = 0;
        }
    }

    render(f: Frame3D): void {
        if (this.dirty) this.rebuild();
        if (!this.ready || !this.board) return;
        const { time, dt } = f;
        // grid
        if (this.gridMesh) (this.gridMesh.material as THREE.MeshBasicMaterial).opacity = Math.min(1, f.grid * 0.42);
        this.visitors?.update(time, this.reducedMotion ? dt * 0.5 : dt);
        if (this.backdrop && !this.reducedMotion) this.backdrop(time);
        // motes drift
        if (this.motes) {
            this.motes.rotation.y = Math.sin(time * 0.05) * 0.05;
            this.motes.position.y = Math.sin(time * 0.4) * 0.08;
        }
        for (const p of this.puddles) p.scale.setScalar(1 + Math.sin(time * 2 + p.id) * 0.03);

        // machines
        const seenM = new Set<string>();
        for (const m of f.machines) {
            const id = `${m.id}|${m.type}|${m.ghost ? 'g' : ''}`;
            seenM.add(id);
            let o = this.machines.get(id);
            if (!o) {
                o = new MachineObj(m.type, this.world!);
                onPass(o.root, PASS_BOARD);
                this.machines.set(id, o);
                this.dyn.add(o.root);
            }
            const p = this.tileToWorld(m.x, m.y);
            const zs = Math.min(1.15, Math.max(0.8, this.tileD));
            const mid = o.centring(m.dir, this.elev, zs);
            o.root.position.set(p.x + mid.x, 0, p.z + mid.z);
            if (m.y === this.board.h - 1) {
                // bottom row: never over the frame's front rail, and nearer to the camera (which
                // does not move it on screen) so the rail does not hide its foot
                const over = mid.half - (this.tileD * Math.sin(this.elev)) / 2;
                if (over > 0) o.root.position.z -= over / Math.sin(this.elev);
                o.root.position.y += 0.4 * Math.sin(this.elev);
                o.root.position.z += 0.4 * Math.cos(this.elev);
            }
            o.root.scale.set(1, 1, zs);
            o.update(m, time, dt, this.world!.theme.accent);
            onPass(o.root, PASS_BOARD);
        }
        for (const [id, o] of this.machines) {
            if (!seenM.has(id)) {
                this.dyn.remove(o.root);
                o.dispose();
                this.machines.delete(id);
            }
        }

        // markers (selection / placement rings on the floor)
        while (this.markers.length < f.markers.length) {
            const ring = new THREE.Mesh(new THREE.RingGeometry(0.36, 0.46, 40), new THREE.MeshBasicMaterial({ color: '#ffb020', transparent: true, opacity: 0.9, depthWrite: false, side: THREE.DoubleSide }));
            ring.rotation.x = -Math.PI / 2;
            const disc = new THREE.Mesh(new THREE.CircleGeometry(0.36, 40), new THREE.MeshBasicMaterial({ color: '#ffb020', transparent: true, opacity: 0.2, depthWrite: false }));
            disc.position.z = 0.001;
            ring.add(disc);
            ring.renderOrder = 2;
            onPass(ring, PASS_BOARD);
            this.dyn.add(ring);
            this.markers.push(ring);
        }
        this.markers.forEach((r, i) => {
            const mk = f.markers[i];
            r.visible = !!mk;
            if (!mk) return;
            const p = this.tileToWorld(mk.x, mk.y);
            r.position.set(p.x, 0.012, p.z);
            const c = mk.kind === 'ok' ? '#3fcf6a' : mk.kind === 'bad' ? '#ff4d5a' : mk.kind === 'hint' ? '#ffd23f' : mk.kind === 'keep' ? '#d9934a' : '#ffb020';
            if (mk.kind === 'start') {
                // a ripple spreading from under the waiting cat
                const ph = this.reducedMotion ? 0.35 : (time * 0.8) % 1;
                const grow = 0.75 + ph * 0.75;
                r.scale.set(grow, grow * this.tileD, grow);
                const rm = r.material as THREE.MeshBasicMaterial;
                rm.color.set('#ff4d63');
                rm.opacity = 0.95 * (1 - ph * ph);
                const dm = (r.children[0] as THREE.Mesh).material as THREE.MeshBasicMaterial;
                dm.color.set('#ffffff');
                dm.opacity = 0.45 * (1 - ph);
                return;
            }
            const pulse = 1 + Math.sin(time * 6) * 0.05;
            r.scale.set(pulse, pulse * this.tileD, pulse);
            (r.material as THREE.MeshBasicMaterial).color.set(c);
            (r.material as THREE.MeshBasicMaterial).opacity = mk.kind === 'keep' ? 0.45 : 0.9;
            const disc = r.children[0] as THREE.Mesh;
            (disc.material as THREE.MeshBasicMaterial).color.set(c);
            (disc.material as THREE.MeshBasicMaterial).opacity = mk.kind === 'keep' ? 0.08 : 0.22;
        });

        // destinations
        for (const [id, d] of this.dests) {
            const bump = f.boxBump.get(id) ?? 0;
            const s = 1 + Math.sin(bump * Math.PI * 3) * bump * 0.12;
            d.obj.scale.set(1 + (s - 1) * 0.6, s, 1 + (s - 1) * 0.6);
            if (d.parts.flap_front) d.parts.flap_front.rotation.x = -0.4 * bump;
            if (d.parts.glow) {
                const on = f.boxDone.has(id);
                d.parts.glow.scale.setScalar(on ? 1 + Math.sin(time * 4) * 0.08 : 0.8);
                const gm = (d.parts.glow as THREE.Mesh).material as THREE.MeshStandardMaterial | undefined;
                if (gm?.emissive) gm.emissiveIntensity = on ? 1.4 : 0.3;
            }
            if (d.kind === 'ufo') d.obj.position.y = 0.06 + Math.sin(time * 2 + d.X) * 0.04;
        }

        // cats
        const e = this.elev;
        const seenC = new Set<string>();
        for (const c of f.cats) {
            seenC.add(c.key);
            let rig = this.cats.get(c.key);
            if (!rig) {
                rig = new CatRig();
                onPass(rig.root, PASS_TOP);
                this.cats.set(c.key, rig);
                this.dyn.add(rig.root);
            }
            const g = this.pageToWorld(c.px, c.py);
            let X = g.x;
            let Z = g.z;
            let Y = c.lift / (this.k * Math.cos(e));
            const dest = c.box ? this.dests.get(c.box) : null;
            if (dest) {
                // sit in the middle of the destination (side by side when several)
                X = dest.X + (g.x - dest.X);
                Z = dest.Z - 0.04;
                Y += destSeat(dest.kind) + (dest.kind === 'ufo' ? dest.obj.position.y : 0);
            }
            // heading from motion (never fully away from the camera)
            const prev = this.catPrev.get(c.key);
            let h = prev?.h ?? (c.facing > 0 ? 0.5 : -0.5);
            if (prev) {
                const vx = X - prev.X;
                const vz = Z - prev.Z;
                if (Math.hypot(vx, vz) > 0.004 && !c.box) {
                    h = Math.atan2(vx, vz);
                    const lim = 0.7 * Math.PI;
                    if (h > lim) h = lim;
                    if (h < -lim) h = -lim;
                }
            }
            const still = !prev || (Math.hypot(X - prev.X, Z - prev.Z) < 0.002 && !f.playing);
            if (still || c.box) h = c.facing > 0 ? 0.35 : -0.35;
            if (c.box) h = 0;
            // after a failed run the cat sits up and looks at the player, so its dizzy face shows
            const sitsUp = !!f.alarm && !c.box && !!prev && Math.hypot(X - prev.X, Z - prev.Z) < 0.004;
            if (sitsUp) h = 0;
            this.catPrev.set(c.key, { X, Z, h });
            rig.update(
                {
                    ...c,
                    X,
                    Y,
                    Z,
                    heading: h,
                    inBox: !!c.box,
                    tilt: sitsUp ? this.alarm * 0.16 : 0,
                    sleepy: !!c.box && dest?.kind === 'bed' && c.mood === 'happy',
                },
                time,
                dt,
            );
            rig.root.visible = c.alpha > 0.02;
            onPass(rig.root, PASS_TOP);
        }
        for (const [k, r] of this.cats) {
            if (!seenC.has(k)) {
                this.dyn.remove(r.root);
                r.dispose();
                this.cats.delete(k);
                this.catPrev.delete(k);
            }
        }

        // camera shake (screen space, purely visual)
        this.shake = Math.max(f.shake, this.shake * Math.exp(-dt * 10));
        const cam = this.camera;
        const sx = (Math.random() - 0.5) * this.shake * 0.02;
        const sy = (Math.random() - 0.5) * this.shake * 0.02;
        cam.left = -this.vw / 2 / this.k + sx;
        cam.right = this.vw / 2 / this.k + sx;
        cam.top = this.vh / 2 / this.k + sy;
        cam.bottom = -this.vh / 2 / this.k + sy;
        cam.updateProjectionMatrix();

        this.playIntro(time);
        this.playAlarm(!!f.alarm, time, dt);
        // draw: board + machines, then cats / crates / destinations on top
        const r = this.renderer;
        r.shadowMap.needsUpdate = true;
        r.clear(true, true, true);
        cam.layers.set(PASS_BOARD);
        r.render(this.scene, cam);
        r.clearDepth();
        cam.layers.set(PASS_TOP);
        r.render(this.scene, cam);
        if (this.closeUp) {
            r.clearDepth();
            this.closeUp.render(r, this.vw, this.vh, time, dt);
        }
        if (this.order) {
            r.clearDepth();
            this.order.render(r, this.vw, this.vh, time, dt);
            if (this.order.done) this.dropOrder();
        }
    }

    /** A goal's cats shown large over the board (null = put them away). */
    private order: OrderView | null = null;
    showOrder(spec: OrderSpec | null): void {
        if (!spec) return this.order?.close();
        this.dropOrder();
        this.order = new OrderView(spec, this.reducedMotion);
    }
    moveOrder(rows: OrderRow[]): void {
        this.order?.moveTo(rows);
    }
    private dropOrder(): void {
        this.order?.dispose();
        this.order = null;
    }

    /** The win moment over the board (null = none). */
    closeUp: CloseUp | null = null;
    showCloseUp(spec: CloseUpSpec | null): void {
        this.closeUp?.dispose();
        this.closeUp = spec ? new CloseUp(spec, this.reducedMotion) : null;
    }
    moveCloseUp(to: CloseUpSpec['to']): void {
        this.closeUp?.moveTo(to);
    }
}

// ---------------------------------------------------------------- helpers

export function shade(hex: string, amt: number): string {
    const c = new THREE.Color(hex);
    const hsl = { h: 0, s: 0, l: 0 };
    c.getHSL(hsl);
    c.setHSL(hsl.h, hsl.s, Math.max(0, Math.min(1, hsl.l + amt)));
    return `#${c.getHexString()}`;
}

export function shadowed(o: THREE.Object3D): void {
    o.traverse((n) => {
        if ((n as THREE.Mesh).isMesh) {
            n.castShadow = true;
            n.receiveShadow = true;
        }
    });
}

export function tint(o: THREE.Object3D, name: string, color: string): void {
    o.traverse((n) => {
        const m = n as THREE.Mesh;
        if (!m.isMesh) return;
        const mat = m.material as THREE.MeshStandardMaterial;
        if (mat.name === name) {
            const c = mat.clone();
            c.color.set(color);
            m.material = c;
        }
    });
}

/** Height of the seat inside each destination (where a delivered cat sits). */
export function destSeat(kind: DestKind): number {
    switch (kind) {
        case 'box':
            return 0.02;
        case 'basket':
            return 0.05;
        case 'bed':
            return 0.06;
        case 'ufo':
            return 0.2;
        case 'coffin':
            return 0.05;
        case 'charger':
            return 0.09;
        case 'cushion':
            return 0.16;
    }
}

let halo: THREE.Texture | null = null;

/** A soft round glow. */
function haloTexture(): THREE.Texture {
    if (halo) return halo;
    const cv = document.createElement('canvas');
    cv.width = cv.height = 64;
    const ctx = cv.getContext('2d')!;
    const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, 'rgba(255,255,255,0.9)');
    g.addColorStop(0.35, 'rgba(255,255,255,0.35)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 64, 64);
    halo = new THREE.CanvasTexture(cv);
    return halo;
}

/** Until the real lamp has loaded: a plain red knob. */
function standInLamp(): THREE.Object3D {
    const g = new THREE.Group();
    const m = softMat('#e5484d', 0.35).clone();
    m.name = 'lamp_glass';
    const s = new THREE.Mesh(new THREE.SphereGeometry(0.22, 20, 14), m);
    s.position.y = 0.2;
    g.add(s);
    return g;
}

function gridTexture(w: number, h: number, ink: string): THREE.Texture {
    const px = 64;
    const cv = document.createElement('canvas');
    cv.width = w * px;
    cv.height = h * px;
    const ctx = cv.getContext('2d')!;
    ctx.strokeStyle = ink;
    ctx.globalAlpha = 0.5;
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 7]);
    for (let x = 1; x < w; x++) {
        ctx.beginPath();
        ctx.moveTo(x * px, 6);
        ctx.lineTo(x * px, h * px - 6);
        ctx.stroke();
    }
    for (let y = 1; y < h; y++) {
        ctx.beginPath();
        ctx.moveTo(6, y * px);
        ctx.lineTo(w * px - 6, y * px);
        ctx.stroke();
    }
    ctx.setLineDash([]);
    ctx.globalAlpha = 0.7;
    ctx.lineWidth = 3;
    for (let y = 1; y < h; y++) {
        for (let x = 1; x < w; x++) {
            ctx.beginPath();
            ctx.moveTo(x * px - 6, y * px);
            ctx.lineTo(x * px + 6, y * px);
            ctx.moveTo(x * px, y * px - 6);
            ctx.lineTo(x * px, y * px + 6);
            ctx.stroke();
        }
    }
    const t = new THREE.CanvasTexture(cv);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
}

// ---------------------------------------------------------------- stand-in dressing

export function standInCrate(w: WorldDef, seed: number): THREE.Object3D {
    const g = new THREE.Group();
    switch (w.id) {
        case 'bedtime': {
            const p = new THREE.Mesh(new RoundedBoxGeometry(0.84, 0.36, 0.76, 5, 0.17), softMat(seed % 2 ? '#c9b8ff' : '#ffc6de', 0.85));
            p.position.y = 0.2;
            p.rotation.y = (seed % 5) * 0.1 - 0.2;
            const btn = new THREE.Mesh(new THREE.SphereGeometry(0.04, 10, 8), softMat('#fff3a8', 0.5));
            btn.position.set(0, 0.39, 0);
            g.add(p, btn);
            break;
        }
        case 'space': {
            const r = new THREE.Mesh(new THREE.IcosahedronGeometry(0.4, 1), softMat('#8d7bd0', 0.8));
            r.scale.set(1, 0.75, 0.95);
            r.position.y = 0.28;
            r.rotation.set(seed, seed * 2, 0);
            const crater = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 8), softMat('#6f5fb4', 0.9));
            crater.position.set(0.12, 0.52, 0.12);
            crater.scale.y = 0.4;
            g.add(r, crater);
            break;
        }
        case 'gothic': {
            const s = new THREE.Mesh(new RoundedBoxGeometry(0.86, 0.6, 0.8, 3, 0.06), softMat('#8a8098', 0.85));
            s.position.y = 0.3;
            const moss = new THREE.Mesh(new RoundedBoxGeometry(0.88, 0.06, 0.82, 2, 0.03), softMat('#6e5a82', 0.9));
            moss.position.y = 0.6;
            g.add(s, moss);
            break;
        }
        case 'robots': {
            const c = new THREE.Mesh(new RoundedBoxGeometry(0.8, 0.62, 0.76, 3, 0.08), softMat('#a9b8cc', 0.35, 0.55));
            c.position.y = 0.31;
            const stripe = new THREE.Mesh(new RoundedBoxGeometry(0.82, 0.1, 0.78, 2, 0.04), softMat('#ff9a3c', 0.4));
            stripe.position.y = 0.42;
            g.add(c, stripe);
            break;
        }
        case 'medieval': {
            const h = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.4, 0.55, 24), softMat('#f0cd6a', 0.9));
            h.rotation.z = Math.PI / 2;
            h.position.y = 0.38;
            const band = new THREE.Mesh(new THREE.TorusGeometry(0.39, 0.025, 8, 24), softMat('#b07a45', 0.6));
            band.rotation.y = Math.PI / 2;
            band.position.y = 0.38;
            g.add(h, band);
            break;
        }
        default: {
            const c = new THREE.Mesh(new RoundedBoxGeometry(0.82, 0.62, 0.78, 3, 0.06), softMat('#e3a86a', 0.7));
            c.position.y = 0.31;
            const tape = new THREE.Mesh(new RoundedBoxGeometry(0.16, 0.64, 0.8, 2, 0.02), softMat('#c98a4c', 0.6));
            tape.position.y = 0.31;
            g.add(c, tape);
        }
    }
    return g;
}

export function standInPuddle(w: WorldDef, d: number): THREE.Object3D {
    const color = { workshop: '#7cc8ff', garden: '#5fc3ee', bedtime: '#9c8cff', space: '#6ff0c8', gothic: '#6a2d6e', robots: '#4a4a5c', medieval: '#6fb6e8' }[w.id];
    const g = new THREE.Group();
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.44, 0.04, 36), new THREE.MeshStandardMaterial({ color, roughness: 0.08, metalness: 0.1, transparent: true, opacity: 0.88 }));
    p.scale.z = Math.min(1.1, d);
    p.position.y = 0.02;
    p.userData.ripple = true;
    p.receiveShadow = true;
    const shine = new THREE.Mesh(new THREE.CircleGeometry(0.08, 16), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.6 }));
    shine.rotation.x = -Math.PI / 2;
    shine.position.set(-0.15, 0.045, -0.1);
    g.add(p, shine);
    return g;
}

export function standInPad(color: string): THREE.Object3D {
    const g = new THREE.Group();
    const c = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.42, 0.1, 32), softMat(color, 0.8));
    (c.material as THREE.MeshStandardMaterial).name = 'tint_accent';
    c.position.y = 0.05;
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.04, 10, 32), softMat('#ffffff', 0.7));
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.09;
    g.add(c, rim);
    return g;
}

export function standInDoor(w: WorldDef): THREE.Object3D {
    const g = new THREE.Group();
    const col = w.theme.frame;
    const arch = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.08, 12, 24, Math.PI), softMat(shade(col, 0.08), 0.5));
    arch.rotation.y = Math.PI / 2;
    arch.position.set(-0.05, 0.0, 0);
    const mat = new THREE.Mesh(new RoundedBoxGeometry(0.36, 0.03, 0.6, 2, 0.015), softMat(w.theme.accent, 0.7));
    mat.position.set(0.12, 0.015, 0);
    const dark = new THREE.Mesh(new THREE.CircleGeometry(0.28, 24, 0, Math.PI), new THREE.MeshBasicMaterial({ color: shade(col, -0.35) }));
    dark.rotation.y = Math.PI / 2;
    dark.position.set(-0.08, 0, 0);
    g.add(arch, mat, dark);
    return g;
}

export function standInDest(kind: DestKind, tag: string): THREE.Object3D {
    const g = new THREE.Group();
    const tagMat = new THREE.MeshStandardMaterial({ color: tag, roughness: 0.45 });
    tagMat.name = 'tint_accent';
    switch (kind) {
        case 'box': {
            const card = softMat('#e8b47a', 0.75);
            const inner = softMat('#c98d55', 0.85);
            const floor = new THREE.Mesh(new RoundedBoxGeometry(0.78, 0.04, 0.7, 2, 0.02), inner);
            floor.position.y = 0.02;
            g.add(floor);
            const wall = (w: number, d: number, x: number, z: number, name?: string) => {
                const m = new THREE.Mesh(new RoundedBoxGeometry(w, 0.3, d, 2, 0.02), card);
                m.position.set(x, 0.15, z);
                if (name) m.name = name;
                g.add(m);
                return m;
            };
            wall(0.8, 0.05, 0, -0.34);
            wall(0.05, 0.7, -0.38, 0);
            wall(0.05, 0.7, 0.38, 0);
            const front = new THREE.Group();
            front.name = 'flap_front';
            const fw = new THREE.Mesh(new RoundedBoxGeometry(0.8, 0.22, 0.05, 2, 0.02), card);
            fw.position.y = 0.11;
            front.add(fw);
            front.position.set(0, 0, 0.34);
            g.add(front);
            const flap = new THREE.Mesh(new RoundedBoxGeometry(0.78, 0.02, 0.2, 2, 0.01), card);
            flap.position.set(0, 0.3, -0.42);
            flap.rotation.x = -0.6;
            g.add(flap);
            const label = new THREE.Mesh(new RoundedBoxGeometry(0.3, 0.12, 0.02, 2, 0.01), tagMat);
            label.position.set(0, 0.12, 0.37);
            front.add(label);
            break;
        }
        case 'basket': {
            const base = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.34, 0.26, 32, 1, true), softMat('#d9a45a', 0.8).clone());
            (base.material as THREE.MeshStandardMaterial).side = THREE.DoubleSide;
            base.position.y = 0.13;
            const floor = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.03, 32), softMat('#b9823f', 0.85));
            floor.position.y = 0.02;
            const rim = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.04, 10, 36), tagMat);
            rim.rotation.x = Math.PI / 2;
            rim.position.y = 0.27;
            g.add(base, floor, rim);
            break;
        }
        case 'bed': {
            const base = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.42, 0.1, 32), tagMat);
            base.position.y = 0.05;
            const rim = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.1, 14, 36), softMat('#f4ecff', 0.85));
            rim.rotation.x = Math.PI / 2;
            rim.position.y = 0.14;
            const blanket = new THREE.Mesh(new RoundedBoxGeometry(0.5, 0.06, 0.28, 3, 0.03), softMat('#ffd36b', 0.8));
            blanket.position.set(0, 0.13, 0.22);
            g.add(base, rim, blanket);
            const moon = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.025, 8, 16, Math.PI * 1.3), softMat('#fff3a8', 0.4, 0, '#ffe066'));
            moon.position.set(0.32, 0.36, -0.3);
            moon.name = 'zzz';
            g.add(moon);
            break;
        }
        case 'ufo': {
            const disc = new THREE.Mesh(new THREE.SphereGeometry(0.42, 32, 12), softMat('#c9d3e8', 0.25, 0.5));
            disc.scale.y = 0.28;
            disc.position.y = 0.14;
            const ring = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.035, 10, 36), tagMat);
            ring.rotation.x = Math.PI / 2;
            ring.position.y = 0.14;
            const dome = new THREE.Mesh(new THREE.SphereGeometry(0.26, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: '#bff6ff', transparent: true, opacity: 0.32, roughness: 0.05, depthWrite: false }));
            dome.position.y = 0.2;
            dome.name = 'dome';
            dome.renderOrder = 5;
            g.add(disc, ring, dome);
            for (let i = 0; i < 6; i++) {
                const a = (i / 6) * Math.PI * 2;
                const l = new THREE.Mesh(new THREE.SphereGeometry(0.03, 8, 6), softMat(i % 2 ? '#ffd36b' : '#7ef0ff', 0.3, 0, i % 2 ? '#ffd36b' : '#7ef0ff'));
                l.position.set(Math.cos(a) * 0.36, 0.1, Math.sin(a) * 0.36);
                g.add(l);
            }
            break;
        }
        case 'coffin': {
            const shape = new THREE.Shape();
            shape.moveTo(-0.18, -0.36);
            shape.lineTo(0.18, -0.36);
            shape.lineTo(0.3, 0.12);
            shape.lineTo(0.16, 0.36);
            shape.lineTo(-0.16, 0.36);
            shape.lineTo(-0.3, 0.12);
            shape.closePath();
            const body = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: 0.16, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 2 }), softMat('#5a2a3e', 0.55));
            body.rotation.x = -Math.PI / 2;
            body.position.y = 0.0;
            const lining = new THREE.Mesh(new THREE.ShapeGeometry(shape), softMat('#e8455f', 0.8));
            lining.rotation.x = -Math.PI / 2;
            lining.position.y = 0.06;
            lining.scale.setScalar(0.86);
            const lid = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: 0.04, bevelEnabled: false }), softMat('#6e3550', 0.5));
            lid.position.set(0, 0.36, -0.38);
            lid.rotation.x = -0.25;
            lid.name = 'lid';
            const cross = new THREE.Mesh(new RoundedBoxGeometry(0.04, 0.2, 0.02, 1, 0.01), tagMat);
            cross.position.set(0, 0.42, -0.33);
            cross.rotation.x = -0.25;
            g.add(body, lining, lid, cross);
            break;
        }
        case 'charger': {
            const base = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.42, 0.1, 32), softMat('#b9c6d8', 0.3, 0.5));
            base.position.y = 0.05;
            const glow = new THREE.Mesh(new THREE.TorusGeometry(0.33, 0.03, 10, 36), new THREE.MeshStandardMaterial({ color: tag, emissive: tag, emissiveIntensity: 0.3, roughness: 0.3 }));
            glow.rotation.x = Math.PI / 2;
            glow.position.y = 0.105;
            glow.name = 'glow';
            const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 0.5, 12), softMat('#8ea4bf', 0.3, 0.6));
            pole.position.set(0, 0.3, -0.34);
            const bat = new THREE.Mesh(new RoundedBoxGeometry(0.14, 0.2, 0.06, 2, 0.02), tagMat);
            bat.position.set(0, 0.56, -0.34);
            g.add(base, glow, pole, bat);
            break;
        }
        case 'cushion': {
            const c = new THREE.Mesh(new RoundedBoxGeometry(0.76, 0.18, 0.68, 5, 0.09), tagMat);
            c.position.y = 0.1;
            const piping = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.02, 8, 4), softMat('#ffcf4a', 0.35, 0.4));
            piping.rotation.set(Math.PI / 2, 0, Math.PI / 4);
            piping.scale.set(1, 0.9, 1);
            piping.position.y = 0.18;
            g.add(c, piping);
            for (const [x, z] of [
                [-0.36, -0.32],
                [0.36, -0.32],
                [-0.36, 0.32],
                [0.36, 0.32],
            ]) {
                const t = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.09, 8), softMat('#ffcf4a', 0.4, 0.4));
                t.position.set(x, 0.08, z);
                t.rotation.x = Math.PI;
                g.add(t);
            }
            break;
        }
    }
    return g;
}

/** Themed scenery around the board (stand-ins until the world kit's props arrive). */
function dressWorld(root: THREE.Group, w: WorldDef, W: number, D: number, fromKit: (n: string) => THREE.Object3D | null, kitProps: string[]): void {
    // behind the board (wall props face the camera), then down both sides
    const spots: [number, number, number, number][] = [
        [-W / 2 + 0.8, -D / 2 - 1.1, 0, 0],
        [W / 2 - 0.9, -D / 2 - 1.2, 1, 0],
        [-W / 2 - 1.3, -D / 2 + 0.6, 2, 0.4],
        [W / 2 + 1.3, -D / 2 + 1.2, 3, -0.5],
        [-W / 2 - 1.2, D / 2 - 0.3, 4, 0.8],
        [W / 2 + 1.2, D / 2 - 0.6, 5, -0.3],
        [0, -D / 2 - 2.6, 6, 0],
    ];
    const big = kitProps.filter((n) => /tree|flowerbed|pegboard|shelf|workbench|wall|window|bookcase|console|banner/.test(n));
    big.sort((a, b) => Number(b.includes('tree')) - Number(a.includes('tree'))); // the tree gets the roomy corner
    const small = kitProps.filter((n) => !big.includes(n));
    for (const [x, z, i, rot] of spots) {
        if (i === 6 && w.id === 'garden') continue; // one chunky tree is enough, and the title sits there
        const name = i < 2 || i === 6 ? (big[i % Math.max(1, big.length)] ?? small[i % Math.max(1, small.length)]) : (small[i % Math.max(1, small.length)] ?? big[i % Math.max(1, big.length)]);
        const o = (name ? fromKit(name) : null) ?? standInProp(w, i);
        o.position.set(x, -0.3, z);
        o.rotation.y = rot;
        shadowed(o);
        root.add(onPass(o, PASS_BOARD));
    }
}

export function standInProp(w: WorldDef, i: number): THREE.Object3D {
    const g = new THREE.Group();
    const T = w.theme;
    const pick = <T>(a: T[]) => a[i % a.length];
    switch (w.id) {
        case 'bedtime': {
            if (i % 2 === 0) {
                const s = new THREE.Mesh(new THREE.OctahedronGeometry(0.22, 0), softMat('#fff3a8', 0.4, 0, '#ffe066'));
                s.position.y = 0.6 + (i % 3) * 0.3;
                s.scale.set(1, 1, 0.4);
                const st = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, s.position.y, 6), softMat('#ffffff', 0.5));
                st.position.y = s.position.y / 2;
                g.add(s, st);
            } else {
                for (let k = 0; k < 3; k++) {
                    const c = new THREE.Mesh(new THREE.SphereGeometry(0.28 - k * 0.05, 16, 12), softMat('#e9e2ff', 0.9));
                    c.position.set(k * 0.3 - 0.3, 0.2, k % 2 ? 0.1 : -0.05);
                    c.scale.y = 0.75;
                    g.add(c);
                }
            }
            break;
        }
        case 'space': {
            const p = new THREE.Mesh(new THREE.SphereGeometry(0.32, 24, 16), softMat(pick(['#ff9cc2', '#86d873', '#74b4f2', '#a77de8']), 0.5));
            p.position.y = 0.45;
            const ring = new THREE.Mesh(new THREE.TorusGeometry(0.48, 0.035, 8, 40), softMat('#ffd36b', 0.4));
            ring.rotation.x = Math.PI / 2.4;
            ring.position.y = 0.45;
            g.add(p, ring);
            break;
        }
        case 'gothic': {
            const c = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.08, 0.4, 14), softMat('#fff1d6', 0.6));
            c.position.y = 0.2;
            const fl = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 8), softMat('#ffcf6b', 0.4, 0, '#ffb340'));
            fl.scale.y = 1.6;
            fl.position.y = 0.47;
            const holder = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.18, 0.06, 16), softMat('#8a6b4a', 0.4, 0.5));
            g.add(c, fl, holder);
            break;
        }
        case 'robots': {
            const b = new THREE.Mesh(new RoundedBoxGeometry(0.5, 0.6, 0.4, 3, 0.08), softMat('#b9c6d8', 0.3, 0.5));
            b.position.y = 0.3;
            const light = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 8), softMat(pick(['#ff9a3c', '#7ee6ff', '#86d873']), 0.3, 0, pick(['#ff9a3c', '#7ee6ff', '#86d873'])));
            light.position.set(0, 0.5, 0.21);
            g.add(b, light);
            break;
        }
        case 'medieval': {
            const t = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.25, 0.7, 16), softMat('#d9cdb8', 0.85));
            t.position.y = 0.35;
            const roof = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.38, 16), softMat(pick(['#e8584f', '#74b4f2', '#ffcf4a']), 0.5));
            roof.position.y = 0.89;
            const flag = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.1), new THREE.MeshStandardMaterial({ color: T.accent, side: THREE.DoubleSide }));
            flag.position.set(0.08, 1.12, 0);
            g.add(t, roof, flag);
            break;
        }
        default: {
            if (i % 3 === 0) {
                const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.12, 0.22, 16), softMat('#e07a5f', 0.6));
                pot.position.y = 0.11;
                const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.22, 14, 10), softMat('#7cc47a', 0.7));
                leaf.position.y = 0.4;
                leaf.scale.set(1, 1.2, 1);
                g.add(pot, leaf);
            } else {
                for (let k = 0; k < 2 + (i % 2); k++) {
                    const p = new THREE.Mesh(new RoundedBoxGeometry(0.42 - k * 0.07, 0.24, 0.36 - k * 0.05, 2, 0.03), softMat(k % 2 ? '#f0c08a' : '#e3a86a', 0.75));
                    p.position.set(k * 0.04, 0.12 + k * 0.24, k * 0.02);
                    p.rotation.y = k * 0.3;
                    g.add(p);
                }
            }
        }
    }
    return g;
}

export type { ComponentType, Dir };

function easeOutBack(t: number): number {
    const c1 = 1.70158;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
}
