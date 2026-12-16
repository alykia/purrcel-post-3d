/**
 * Thumbnails: small renders of the real 3D cat and machines for the order card, the tray and the
 * drag ghost, so the UI icons match the board exactly (the mochi's round face, the kit machines).
 * One small offscreen WebGL renderer draws each icon once; results are cached as bitmaps and copied
 * into 2D canvases. Until the models load (or with no WebGL) callers fall back to the 2D drawings.
 */
import * as THREE from 'three';
import { CatAttrs, catKey } from '../../scripts/DATA_Cats';
import { Dir } from '../../scripts/SIM_Types';
import { ComponentType } from '../../scripts/DATA_Components';
import { CatForm, CatColor } from '../../scripts/DATA_Cats';
import { Mood } from '../../scripts/SIM_Run';
import { WorldDef } from '../../scripts/DATA_Worlds';
import { isSettled, model } from './assets';
import { CatRig, GEAR_SCALE } from './catRig';
import { MachineObj } from './machines';

const RES = 160;

/** Fluffy cat icons are framed this much wider, for their fur: draw them this much bigger. */
export const FLUFF_ROOM = 1.2;
/** Framing of a peeking goal cat, in units of a medium cat (0.62 wide). */
export const PEEK = { frame: 1.5, look: 0.32, ledge: 0.29, body: 0.62 };

export interface MachineThumb {
    type: ComponentType;
    dir: Dir;
    color?: CatColor;
    form?: CatForm;
    pair?: number;
}

export class Thumbs {
    private renderer: THREE.WebGLRenderer;
    private scene = new THREE.Scene();
    private camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 50);
    private cache = new Map<string, HTMLCanvasElement>();
    private rig: CatRig | null = null;
    private machines = new Map<string, MachineObj>();
    /** Bumped when models arrive (cached icons are stale). */
    private generation = 0;

    constructor() {
        const cv = document.createElement('canvas');
        cv.width = RES;
        cv.height = RES;
        this.renderer = new THREE.WebGLRenderer({ canvas: cv, alpha: true, antialias: true, preserveDrawingBuffer: true });
        this.renderer.setPixelRatio(1);
        this.renderer.setSize(RES, RES, false);
        this.renderer.outputColorSpace = THREE.SRGBColorSpace;
        this.renderer.toneMapping = THREE.NeutralToneMapping;
        this.renderer.setClearColor(0x000000, 0);
        const hemi = new THREE.HemisphereLight('#fff7ee', '#d9b38c', 2.1);
        const key = new THREE.DirectionalLight('#fff2dc', 2.0);
        key.position.set(-3, 6, 5);
        const rim = new THREE.DirectionalLight('#ffffff', 0.6);
        rim.position.set(4, 3, -4);
        for (const l of [hemi, key, rim]) l.layers.enableAll();
        this.scene.add(hemi, key, rim);
    }

    /** Models changed: drop cached icons. */
    invalidate(): void {
        this.cache.clear();
        this.machines.clear();
        this.generation++;
    }

    get ready(): boolean {
        return !!model('mochi-cat') || isSettled('mochi-cat');
    }

    private shoot(obj: THREE.Object3D, frame: number, lookY: number, elevDeg: number, yaw = 0): HTMLCanvasElement {
        this.scene.add(obj);
        const e = (elevDeg * Math.PI) / 180;
        const cam = this.camera;
        cam.left = -frame / 2;
        cam.right = frame / 2;
        cam.top = frame / 2;
        cam.bottom = -frame / 2;
        const target = new THREE.Vector3(0, lookY, 0);
        cam.position.set(Math.sin(yaw) * Math.cos(e) * 10, lookY + Math.sin(e) * 10, Math.cos(yaw) * Math.cos(e) * 10);
        cam.lookAt(target);
        cam.updateProjectionMatrix();
        this.renderer.render(this.scene, cam);
        this.scene.remove(obj);
        const out = document.createElement('canvas');
        out.width = RES;
        out.height = RES;
        out.getContext('2d')!.drawImage(this.renderer.domElement, 0, 0);
        return out;
    }

    /** Like shoot, framed on what the model really covers from this angle. */
    private shootFit(obj: THREE.Object3D, elevDeg: number, yaw: number): HTMLCanvasElement {
        const e = (elevDeg * Math.PI) / 180;
        const fwd = new THREE.Vector3(Math.sin(yaw) * Math.cos(e), Math.sin(e), Math.cos(yaw) * Math.cos(e));
        const right = new THREE.Vector3(Math.cos(yaw), 0, -Math.sin(yaw));
        const up = new THREE.Vector3().crossVectors(fwd, right);
        let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
        const p = new THREE.Vector3();
        obj.updateMatrixWorld(true);
        obj.traverseVisible((o) => {
            const pos = (o as THREE.Mesh).isMesh ? (o as THREE.Mesh).geometry.getAttribute('position') : null;
            if (!pos) return;
            for (let i = 0; i < pos.count; i += 2) {
                p.fromBufferAttribute(pos, i).applyMatrix4(o.matrixWorld);
                const x = p.dot(right), y = p.dot(up);
                x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
            }
        });
        if (x1 < x0) return this.shoot(obj, 1.02, 0.2, elevDeg, yaw);
        const frame = Math.max(0.8, (x1 - x0) * 1.06, (y1 - y0) * 1.06);
        const holder = new THREE.Group();
        const centre = right.clone().multiplyScalar((x0 + x1) / 2).addScaledVector(up, (y0 + y1) / 2);
        holder.add(obj);
        holder.position.copy(centre).negate();
        const c = this.shoot(holder, frame, 0, elevDeg, yaw);
        holder.remove(obj);
        return c;
    }

    /** Any small scene as a picture of w x h CSS px (the toolbox, the cats' shelf). */
    picture(scene: THREE.Scene, cam: THREE.Camera, w: number, h: number): HTMLCanvasElement {
        const r = this.renderer;
        const dpr = Math.min(3, window.devicePixelRatio || 1);
        const out = document.createElement('canvas');
        out.width = Math.round(w * dpr);
        out.height = Math.round(h * dpr);
        r.setSize(out.width, out.height, false);
        r.shadowMap.enabled = true;
        r.shadowMap.type = THREE.PCFShadowMap;
        r.render(scene, cam);
        out.getContext('2d')!.drawImage(r.domElement, 0, 0);
        r.setSize(RES, RES, false);
        // only the lights own anything here: the pieces share their geometry with the kits
        scene.traverse((o) => (o as THREE.DirectionalLight).isDirectionalLight && (o as THREE.DirectionalLight).dispose());
        return out;
    }

    private poseRig(attrs: CatAttrs, mood: Mood | null, heading: number): CatRig {
        if (!this.rig) {
            this.rig = new CatRig();
            this.rig.puff = 1;
        }
        // Settle the pose (heading easing, face cell) with a few updates.
        const pose = { key: 'thumb', X: 0, Y: 0, Z: 0, heading, attrs, bob: 0, walk: 0, mood, squash: 0, rot: 0, alpha: 1, seed: 1.3, scale: 1, belly: 0, air: false, breathe: false };
        for (let i = 0; i < 40; i++) this.rig.update(pose, 2 + i * 0.05, 0.05);
        return this.rig;
    }

    /**
     * A goal cat peeking over a ledge, facing us: the cat, and its front paws on their own to lay over
     * the ledge. Both pictures cover PEEK.frame cat-units; the ledge's top runs PEEK.ledge below the middle.
     */
    peek(attrs: CatAttrs): { cat: HTMLCanvasElement; paws: HTMLCanvasElement } | null {
        if (!model('mochi-cat')) return null;
        const key = `peek|${catKey(attrs)}|${this.generation}`;
        const hit = this.cache.get(key);
        const hitPaws = this.cache.get(`${key}|paws`);
        if (hit && hitPaws) return { cat: hit, paws: hitPaws };
        const rig = this.poseRig(attrs, 'happy', 0);
        const unit = GEAR_SCALE[attrs.size];
        const snap = (layer: number) => {
            this.camera.layers.set(layer);
            return this.shoot(rig.root, PEEK.frame * unit, PEEK.look * unit, 10);
        };
        rig.root.scale.set(0.94, 1.12, 1); // sitting up: a little taller and rounder
        rig.pawLayer(1);
        const cat = snap(0);
        const paws = snap(1);
        rig.pawLayer(0);
        rig.root.scale.set(1, 1, 1);
        this.camera.layers.set(0);
        this.cache.set(key, cat);
        this.cache.set(`${key}|paws`, paws);
        return { cat, paws };
    }

    /** A cat icon: three-quarter front view so the round face reads. */
    cat(attrs: CatAttrs, mood: Mood | null = null, heading = 0.35): HTMLCanvasElement | null {
        if (!model('mochi-cat')) return null;
        const key = `cat|${catKey(attrs)}|${mood ?? ''}|${heading}|${this.generation}`;
        const hit = this.cache.get(key);
        if (hit) return hit;
        const rig = this.poseRig(attrs, mood, heading);
        // Frame on the cat's size so small cats look small and big ones big, like the board.
        const box = new THREE.Box3().setFromObject(rig.root);
        const size = box.getSize(new THREE.Vector3());
        const big = Math.max(size.x, size.y, size.z);
        const frame = (big * 0.98 + 0.12) * (attrs.fluffy ? FLUFF_ROOM : 1);
        const c = this.shoot(rig.root, frame, box.min.y + size.y * 0.45 + frame * 0.04, 18);
        this.cache.set(key, c);
        return c;
    }

    /** A machine icon at the game's camera angle; `tiny`: seen more from the front, for a clear shape at letter size. */
    machine(m: MachineThumb, world: WorldDef, accent: string, tiny = false): HTMLCanvasElement | null {
        if (!isSettled('workshop-kit') && !model('workshop-kit')) return null;
        const key = `m|${world.id}|${m.type}|${m.dir}|${m.color ?? ''}|${m.form ?? ''}|${m.pair ?? ''}|${tiny}|${this.generation}`;
        const hit = this.cache.get(key);
        if (hit) return hit;
        let obj = this.machines.get(`${world.id}|${m.type}`);
        if (!obj) {
            obj = new MachineObj(m.type, world);
            this.machines.set(`${world.id}|${m.type}`, obj);
        }
        obj.update({ type: m.type, dir: m.dir, color: m.color, form: m.form, pair: m.pair ?? 0, busy: null }, 1.2, 0.016, accent);
        // a slight three-quarter angle shows the machine's shape (the Slide's steps and chute) better
        const c = tiny ? this.shootFit(obj.root, 22, 0.5) : this.shootFit(obj.root, 44, 0.42);
        this.cache.set(key, c);
        return c;
    }
}

/** Copy a cached icon into a visible canvas at `px` CSS pixels. */
export function blit(dst: HTMLCanvasElement, src: HTMLCanvasElement, px: number): void {
    const dpr = Math.min(3, window.devicePixelRatio || 1);
    dst.width = Math.round(px * dpr);
    dst.height = Math.round(px * dpr);
    dst.style.width = `${px}px`;
    dst.style.height = `${px}px`;
    const ctx = dst.getContext('2d')!;
    ctx.imageSmoothingQuality = 'high';
    ctx.clearRect(0, 0, dst.width, dst.height);
    ctx.drawImage(src, 0, 0, dst.width, dst.height);
}
