/**
 * 3D machines. Each machine type has a model (from the world's Astra kit, `m_<type>`, falling
 * back to the workshop kit, then to a code-built stand-in) with named moving parts the game
 * animates: the paw punches, the bucket tips, the balloon inflates, blades spin, swirls turn.
 *
 * Directional machines are modelled pointing +X and rotated by their direction. Parts whose
 * material is named tint_paint / tint_portal / tint_accent are recoloured per machine.
 * Machines are drawn UNDER cats (stencil-masked where a cat is), so a cat being slid, bopped,
 * painted, inflated or copied is always fully visible.
 */
import * as THREE from 'three';
import { CatColor, CatForm } from '../../scripts/DATA_Cats';
import { COMPONENTS, ComponentType } from '../../scripts/DATA_Components';
import { Dir } from '../../scripts/SIM_Types';
import { WorldDef } from '../../scripts/DATA_Worlds';
import { findPart, model, namedRoot } from './assets';
import { PAINT_HEX, PORTAL_HEX, softMat } from './palette';

export type BusyKind = 'slide' | 'windup' | 'bop' | 'paint' | 'chonk' | 'chonkmax' | 'copy' | 'smol' | 'smolmin' | 'fluff' | 'fan' | 'warp' | 'gear' | 'form' | 'magnet';

export interface MachineState {
    type: ComponentType;
    dir: Dir;
    color?: CatColor;
    form?: CatForm;
    pair?: number;
    fixed?: boolean;
    busy: { kind: BusyKind; u: number } | null;
    /** 0..1 translucent preview / hint ghost. */
    ghost?: number;
    /** Ghost tint: valid (green), invalid (red), hint (gold). */
    ghostTint?: 'ok' | 'bad' | 'hint';
    selected?: boolean;
}

/** Which kit a machine's model comes from in each world (themed variants first). */
function kitNames(world: WorldDef): string[] {
    return [`${world.id}-kit`, 'workshop-kit'];
}

const SKIN: Partial<Record<string, Partial<Record<ComponentType, string>>>> = {
    bedtime: { teleporter: 'm_portal_dream' },
    space: { fan: 'm_beam', teleporter: 'm_portal_star' },
    robots: { teleporter: 'm_portal_warp' },
    medieval: { launcher: 'm_catapult', fan: 'm_bellows', teleporter: 'm_portal_mirror' },
};

/** Turn around the vertical for a direction. */
function turnOf(type: ComponentType, dir: Dir): number {
    const n = COMPONENTS[type].rotations;
    return n === 4 ? (-dir * Math.PI) / 2 : n === 2 && dir % 2 !== 0 ? -Math.PI / 2 : 0;
}

export class MachineObj {
    readonly root = new THREE.Group();
    private body = new THREE.Group();
    private parts: Record<string, THREE.Object3D | null> = {};
    private rest = new Map<THREE.Object3D, { p: THREE.Vector3; r: THREE.Euler; s: THREE.Vector3 }>();
    private tints: { mat: THREE.MeshStandardMaterial; kind: string }[] = [];
    private ghostMats: THREE.Material[] = [];
    private spin = 0;
    private lastGhost = -1;
    private centred: { key: string; x: number; z: number; half: number } | null = null;
    key: string;

    constructor(
        readonly type: ComponentType,
        private world: WorldDef,
    ) {
        this.key = '';
        this.root.add(this.body);
        const src = this.findModel();
        const obj = src ? src.clone(true) : standIn(type, world);
        obj.position.set(0, 0, 0);
        obj.rotation.set(0, 0, 0);
        this.body.add(obj);
        for (const n of ['paw', 'bucket', 'splat', 'balloon', 'pump_handle', 'press', 'lamp', 'blades', 'ring', 'swirl', 'cloud', 'arm', 'beam', 'magnet', 'hammer', 'crown', 'liquid', 'arms', 'glow', 'wing_L', 'wing_R', 'bubble']) {
            const p = findPart(obj, n);
            this.parts[n] = p;
            if (p) this.rest.set(p, { p: p.position.clone(), r: p.rotation.clone(), s: p.scale.clone() });
        }
        // own copies of tinted materials
        obj.traverse((o) => {
            const m = o as THREE.Mesh;
            if (!m.isMesh) return;
            m.castShadow = true;
            m.receiveShadow = true;
            const mat = m.material as THREE.MeshStandardMaterial;
            if (mat.name?.startsWith('tint_')) {
                const c = mat.clone();
                m.material = c;
                this.tints.push({ mat: c, kind: mat.name });
            }
        });
    }

    private findModel(): THREE.Object3D | null {
        // the redesigned Slide (a toy playground slide, not an arrow) is used in every world
        if (this.type === 'redirector') {
            const sv = model('slide-v2');
            const o = sv ? namedRoot(sv, 'm_redirector') : null;
            if (o) return o;
        }
        const skin = SKIN[this.world.id]?.[this.type];
        for (const kit of kitNames(this.world)) {
            const g = model(kit);
            if (!g) continue;
            const o = (skin && namedRoot(g, skin)) || namedRoot(g, `m_${this.type}`);
            if (o) return o;
        }
        return null;
    }

    /**
     * How far to move the machine so that its picture, as the tilted camera sees it, is centred on
     * its square (a tall machine standing on the middle of a square would look too high).
     * e = camera elevation, zs = the root's depth scale. World units, measured on the resting pose.
     * half = half the height of that picture.
     */
    centring(dir: Dir, e: number, zs: number): { x: number; z: number; half: number } {
        const key = `${dir}|${e}|${zs}`;
        if (this.centred?.key === key) return this.centred;
        const rest = this.body.clone(true);
        rest.position.set(0, 0, 0);
        rest.scale.set(1, 1, 1);
        rest.rotation.y = turnOf(this.type, dir);
        // back to the resting pose (clone keeps the order of the parts)
        const from: THREE.Object3D[] = [];
        const to: THREE.Object3D[] = [];
        this.body.traverse((o) => from.push(o));
        rest.traverse((o) => to.push(o));
        from.forEach((o, i) => {
            const r = this.rest.get(o);
            if (!r) return;
            to[i].position.copy(r.p);
            to[i].rotation.copy(r.r);
            to[i].scale.copy(r.s);
        });
        rest.updateMatrixWorld(true);
        const v = new THREE.Vector3();
        let x0 = Infinity;
        let x1 = -Infinity;
        let y0 = Infinity;
        let y1 = -Infinity;
        rest.traverse((o) => {
            const m = o as THREE.Mesh;
            if (!m.isMesh || !m.visible) return;
            const p = m.geometry.attributes.position;
            for (let i = 0; i < p.count; i++) {
                v.fromBufferAttribute(p, i).applyMatrix4(m.matrixWorld);
                const y = v.z * zs * Math.sin(e) - v.y * Math.cos(e);
                x0 = Math.min(x0, v.x);
                x1 = Math.max(x1, v.x);
                y0 = Math.min(y0, y);
                y1 = Math.max(y1, y);
            }
        });
        const ok = x1 >= x0;
        this.centred = { key, x: ok ? -(x0 + x1) / 2 : 0, z: ok ? -(y0 + y1) / 2 / Math.sin(e) : 0, half: ok ? (y1 - y0) / 2 : 0 };
        return this.centred;
    }

    /** Pose for this frame. */
    update(s: MachineState, time: number, dt: number, accent: string): void {
        this.body.rotation.y = turnOf(s.type, s.dir);
        for (const t of this.tints) {
            if (t.kind === 'tint_paint') {
                const hex = s.type === 'converter' ? FORM_HEX[s.form ?? ''] : s.color ? PAINT_HEX[s.color] : '#d9d2cc';
                t.mat.color.set(hex);
                t.mat.emissive.set(s.type === 'converter' && s.form ? hex : '#000000');
                t.mat.emissiveIntensity = s.type === 'converter' && s.form ? 0.35 : 0;
            } else if (t.kind === 'tint_portal') t.mat.color.set(PORTAL_HEX[(s.pair ?? 0) % PORTAL_HEX.length]);
            else if (t.kind === 'tint_accent') t.mat.color.set(accent);
        }
        // reset parts
        for (const [o, r] of this.rest) {
            o.position.copy(r.p);
            o.rotation.copy(r.r);
            o.scale.copy(r.s);
        }
        const P = this.parts;
        const b = s.busy;
        const u = b?.u ?? 0;
        const bell = Math.sin(Math.min(1, u) * Math.PI);
        const idle = Math.sin(time * 2.2 + this.root.position.x * 1.3 + this.root.position.z);
        // whole-machine squish on activation, gentle breathing otherwise
        let sx = 1;
        let sy = 1;
        if (b && b.kind !== 'fan' && b.kind !== 'warp') {
            sy = 1 - 0.1 * bell;
            sx = 1 + 0.06 * bell;
        }
        this.body.scale.set(sx, sy, sx);
        // per-part animation
        if (P.paw) {
            const off = b?.kind === 'windup' ? -0.16 * Math.min(1, u * 1.6) : b?.kind === 'bop' ? -0.16 + 0.42 * Math.sin(Math.min(1, u * 2.2) * Math.PI * 0.5) * (u < 0.55 ? 1 : 1 - (u - 0.55) / 0.45) : 0.01 * idle;
            P.paw.position.x += off;
            if (b?.kind === 'windup') P.paw.rotation.z += Math.sin(time * 60) * 0.04;
        }
        if (P.arm) {
            // catapult arm / robot arm: swing
            const sw = b?.kind === 'windup' ? 0.35 * u : b?.kind === 'bop' ? 0.35 - 1.6 * Math.min(1, u * 2.5) + 1.25 * Math.max(0, u - 0.4) : b ? 0.4 * bell : 0.03 * idle;
            P.arm.rotation.z += sw;
        }
        if (P.magnet) {
            P.magnet.position.y += b?.kind === 'bop' || b?.kind === 'windup' ? 0.05 * bell : 0.015 * idle;
            P.magnet.rotation.y += b?.kind === 'magnet' ? 0.3 * bell : 0;
        }
        if (P.bucket) P.bucket.rotation.z += b?.kind === 'paint' ? -1.0 * bell : 0.05 * idle;
        if (P.splat) P.splat.scale.multiplyScalar(1 + (b?.kind === 'paint' ? 0.35 * bell : 0));
        if (P.balloon) {
            const inflate = b?.kind === 'chonk' ? 0.7 * bell : b?.kind === 'chonkmax' ? 0.25 * Math.abs(Math.sin(u * Math.PI * 4)) : 0.04 * (idle * 0.5 + 0.5);
            P.balloon.scale.multiplyScalar(1 + inflate);
        }
        if (P.pump_handle) P.pump_handle.position.y -= b?.kind === 'chonk' || b?.kind === 'chonkmax' ? 0.08 * Math.abs(Math.sin(u * Math.PI * 3)) : 0;
        if (P.press) P.press.position.y -= b?.kind === 'smol' || b?.kind === 'smolmin' ? 0.12 * bell : 0.01 * (idle * 0.5 + 0.5);
        if (P.lamp) {
            P.lamp.rotation.z += b?.kind === 'copy' ? Math.sin(u * Math.PI * 6) * 0.25 : 0.06 * idle;
            P.lamp.position.y += b?.kind === 'copy' ? 0.03 * bell : 0;
        }
        if (P.blades) {
            const fast = b?.kind === 'fan' ? 30 : 3;
            this.spin += dt * fast;
            P.blades.rotation.x += this.spin;
        }
        if (P.beam) {
            P.beam.scale.y *= 1 + (b?.kind === 'fan' ? 0.25 * bell : 0.05 * idle);
            const m = (P.beam as THREE.Mesh).material as THREE.MeshStandardMaterial | undefined;
            if (m && 'opacity' in m) m.opacity = 0.35 + (b?.kind === 'fan' ? 0.4 * bell : 0.08 * (idle + 1));
        }
        if (P.swirl) {
            this.spin += dt * (b?.kind === 'warp' ? 14 : 1.6);
            P.swirl.rotation.z += this.spin;
            P.swirl.scale.multiplyScalar(1 + (b?.kind === 'warp' ? 0.2 * bell : 0.03 * idle));
        }
        if (P.ring) P.ring.scale.multiplyScalar(1 + (b?.kind === 'warp' ? 0.08 * bell : 0));
        if (P.cloud) P.cloud.scale.multiplyScalar(1 + (b?.kind === 'fluff' ? 0.3 * bell : 0.03 * idle));
        if (P.hammer) P.hammer.rotation.z += b?.kind === 'gear' ? -1.1 * Math.abs(Math.sin(u * Math.PI * 3)) : 0;
        if (P.crown) {
            P.crown.position.y += b?.kind === 'gear' ? -0.18 * bell : 0.02 * idle;
            P.crown.rotation.y += time * 0.8;
        }
        if (P.liquid) P.liquid.position.y += b?.kind === 'form' ? 0.03 * bell : 0.008 * idle;
        if (P.bubble) {
            P.bubble.position.y += ((time * 0.5) % 1) * 0.15;
            P.bubble.scale.multiplyScalar(b?.kind === 'form' ? 1.4 : 1);
        }
        if (P.arms) P.arms.rotation.y += b?.kind === 'form' ? Math.sin(u * Math.PI * 4) * 0.6 : 0.05 * idle;
        if (P.glow) P.glow.scale.multiplyScalar(1 + (b ? 0.3 * bell : 0.05 * idle));
        if (P.wing_L && P.wing_R) {
            const f = b?.kind === 'gear' ? Math.sin(u * Math.PI * 8) * 0.6 : Math.sin(time * 3) * 0.12;
            P.wing_L.rotation.y += f;
            P.wing_R.rotation.y -= f;
        }
        // generic hop for machines without special parts (gear machines etc.)
        if (b && (b.kind === 'gear' || b.kind === 'form' || b.kind === 'slide')) this.body.position.y = 0.05 * bell;
        else this.body.position.y = 0;
        // ghost (preview / hint)
        const g = s.ghost ?? 0;
        if (g !== this.lastGhost) {
            this.applyGhost(g, s.ghostTint);
            this.lastGhost = g;
        }
    }

    private applyGhost(g: number, tint?: 'ok' | 'bad' | 'hint'): void {
        if (g <= 0) return;
        if (!this.ghostMats.length) {
            this.body.traverse((o) => {
                const m = o as THREE.Mesh;
                if (!m.isMesh) return;
                const c = (m.material as THREE.MeshStandardMaterial).clone();
                c.transparent = true;
                c.depthWrite = false;
                m.material = c;
                m.castShadow = false;
                this.ghostMats.push(c);
            });
        }
        for (const m of this.ghostMats) {
            const sm = m as THREE.MeshStandardMaterial;
            sm.opacity = g;
            if (tint) {
                sm.emissive.set(tint === 'ok' ? '#3fcf6a' : tint === 'bad' ? '#ff4d5a' : '#ffd23f');
                sm.emissiveIntensity = tint === 'bad' ? 0.6 : 0.35;
            }
        }
    }

    dispose(): void {
        for (const t of this.tints) t.mat.dispose();
        for (const m of this.ghostMats) m.dispose();
    }
}

const FORM_HEX: Record<string, string> = { '': '#cfc8d6', vampire: '#e8455f', ghost: '#cfc4ff', skeleton: '#fff6e6', robot: '#7ee6ff' };

// ---------------------------------------------------------------- stand-ins

/** Code-built stand-in machine (used until / unless the kit model exists). Points +X. */
export function standIn(type: ComponentType, world: WorldDef): THREE.Object3D {
    const g = new THREE.Group();
    const acc = COMPONENTS[type].accent;
    const A = softMat(acc);
    const cream = softMat('#fff4e4');
    const dark = softMat('#6b4a3a', 0.6);
    const add = (m: THREE.Object3D, name?: string) => {
        if (name) {
            m.name = name;
            m.userData.part = name;
        }
        g.add(m);
        return m;
    };
    const chevrons = (y: number, color = '#ffffff', dirs: number[] = [0]) => {
        for (const d of dirs) {
            for (let i = 0; i < 2; i++) {
                const c = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.022, 8, 12, Math.PI / 1.6), softMat(color, 0.4));
                c.rotation.set(-Math.PI / 2, 0, -Math.PI / 3.2);
                const r = (d * Math.PI) / 1;
                const off = 0.05 + i * 0.1;
                c.position.set(Math.cos(r) * off, y, Math.sin(r) * off);
                c.rotation.z += d === 1 ? Math.PI : 0;
                g.add(c);
            }
        }
    };
    const plate = (color: THREE.Material, h = 0.06, r = 0.4) => add(new THREE.Mesh(new THREE.CylinderGeometry(r, r * 1.04, h, 32), color));
    switch (type) {
        case 'redirector': {
            const s = new THREE.Shape();
            s.moveTo(0.42, 0);
            s.bezierCurveTo(0.2, 0.3, -0.38, 0.36, -0.38, 0);
            s.bezierCurveTo(-0.38, -0.36, 0.2, -0.3, 0.42, 0);
            const geo = new THREE.ExtrudeGeometry(s, { depth: 0.05, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.03, bevelSegments: 3, curveSegments: 16 });
            const m = add(new THREE.Mesh(geo, A));
            m.rotation.x = -Math.PI / 2;
            chevrons(0.085);
            break;
        }
        case 'launcher':
        case 'magnet': {
            const base = add(new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.24, 0.12, 24), type === 'magnet' ? softMat('#9fb2c8', 0.3, 0.6) : cream));
            base.position.set(-0.2, 0.06, 0);
            const spring = add(new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.02, 8, 20), softMat('#c7cbd4', 0.3, 0.7)));
            spring.rotation.y = Math.PI / 2;
            spring.position.set(-0.08, 0.2, 0);
            if (type === 'launcher') {
                const paw = new THREE.Group();
                const pad = new THREE.Mesh(new THREE.SphereGeometry(0.16, 20, 16), A);
                pad.scale.set(0.7, 1, 1);
                paw.add(pad);
                for (let i = 0; i < 4; i++) {
                    const bean = new THREE.Mesh(new THREE.SphereGeometry(0.035, 12, 10), softMat('#ff7aa2', 0.4));
                    const a = -0.7 + i * 0.47;
                    bean.position.set(0.1, Math.cos(a) * 0.1 + 0.03, Math.sin(a) * 0.12);
                    paw.add(bean);
                }
                paw.position.set(0.06, 0.2, 0);
                add(paw, 'paw');
            } else {
                const mag = new THREE.Group();
                const u = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.045, 12, 24, Math.PI), softMat('#ff5a4f', 0.35));
                u.rotation.set(0, 0, -Math.PI / 2);
                mag.add(u);
                for (const s of [-1, 1]) {
                    const tip = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.06, 14), softMat('#e8eef6', 0.3, 0.6));
                    tip.rotation.z = Math.PI / 2;
                    tip.position.set(0.03, s * 0.1, 0);
                    mag.add(tip);
                }
                mag.rotation.x = Math.PI / 2;
                mag.position.set(0.05, 0.22, 0);
                add(mag, 'paw');
            }
            chevrons(0.02, acc);
            break;
        }
        case 'paint': {
            for (const z of [-0.32, 0.32]) {
                const post = add(new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.04, 0.62, 12), softMat('#b69cff', 0.35)));
                post.position.set(-0.05, 0.31, z);
            }
            const beam = add(new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.72, 12), softMat('#ffd36b', 0.35)));
            beam.rotation.x = Math.PI / 2;
            beam.position.set(-0.05, 0.62, 0);
            const bucket = new THREE.Group();
            const pail = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.07, 0.12, 18), softMat('#c9ced6', 0.3, 0.5));
            pail.position.y = -0.1;
            const paint = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.02, 18), tintMat('tint_paint', '#d9d2cc'));
            paint.position.y = -0.045;
            bucket.add(pail, paint);
            bucket.position.set(-0.05, 0.6, 0);
            add(bucket, 'bucket');
            const splat = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.012, 20), tintMat('tint_paint', '#d9d2cc'));
            splat.scale.set(1, 1, 0.8);
            splat.position.y = 0.006;
            add(splat, 'splat');
            break;
        }
        case 'chonk':
        case 'smol': {
            const pump = add(new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.3, 14), softMat(type === 'chonk' ? '#a98bff' : '#7fd6c2', 0.35)));
            pump.position.set(-0.32, 0.15, -0.28);
            const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.18, 8), softMat('#ffd36b', 0.4));
            handle.rotation.x = Math.PI / 2;
            handle.position.set(-0.32, 0.34, -0.28);
            add(handle, 'pump_handle');
            if (type === 'chonk') {
                const bal = new THREE.Group();
                const sph = new THREE.Mesh(new THREE.SphereGeometry(0.15, 22, 16), softMat('#b18cff', 0.25));
                sph.position.y = 0.15;
                const plus = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.03, 0.03), softMat('#ffffff', 0.4));
                plus.position.set(0, 0.17, 0.14);
                const plus2 = plus.clone();
                plus2.rotation.z = Math.PI / 2;
                bal.add(sph, plus, plus2);
                bal.position.set(0.3, 0.02, -0.3);
                add(bal, 'balloon');
                const ring = add(new THREE.Mesh(new THREE.TorusGeometry(0.33, 0.035, 10, 32), softMat('#ff9ec2', 0.4)));
                ring.rotation.x = Math.PI / 2;
                ring.position.y = 0.04;
            } else {
                const press = new THREE.Group();
                const funnel = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.08, 0.16, 24, 1, true), softMat('#7fd6c2', 0.35));
                (funnel.material as THREE.MeshStandardMaterial).side = THREE.DoubleSide;
                const minus = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.03, 0.03), softMat('#ffffff', 0.4));
                minus.position.set(0, 0, 0.17);
                press.add(funnel, minus);
                press.position.set(0, 0.62, 0);
                add(press, 'press');
                for (const z of [-0.3, 0.3]) {
                    const post = add(new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.7, 10), softMat('#c5b5ff', 0.35)));
                    post.position.set(0, 0.35, z);
                }
                const bar = add(new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.64, 10), softMat('#c5b5ff', 0.35)));
                bar.rotation.x = Math.PI / 2;
                bar.position.y = 0.7;
            }
            break;
        }
        case 'copycat': {
            plate(cream, 0.05, 0.38).position.y = 0.025;
            chevrons(0.06, acc, [0, 1]);
            const arm = add(new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.03, 10, 24, Math.PI * 0.6), softMat('#8ec5ff', 0.35)));
            arm.rotation.set(0, Math.PI / 2, Math.PI * 0.2);
            arm.position.set(0, 0.02, -0.12);
            const lamp = new THREE.Group();
            const head = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.08, 0.14), softMat('#8ec5ff', 0.35));
            const glass = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.02, 0.1), softMat('#fff7b0', 0.2, 0, '#fff0a0'));
            glass.position.y = -0.045;
            lamp.add(head, glass);
            lamp.position.set(0, 0.6, -0.02);
            add(lamp, 'lamp');
            break;
        }
        case 'fan': {
            const stand = add(new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.05, 0.3, 10), softMat('#8ec5ff', 0.35)));
            stand.position.set(-0.32, 0.15, 0);
            const cage = add(new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.02, 10, 28), softMat('#cfe8ff', 0.3)));
            cage.rotation.y = Math.PI / 2;
            cage.position.set(-0.3, 0.32, 0);
            const blades = new THREE.Group();
            for (let i = 0; i < 4; i++) {
                const bl = new THREE.Mesh(new THREE.SphereGeometry(0.08, 12, 8), softMat('#ffffff', 0.4));
                bl.scale.set(0.15, 1, 0.45);
                const a = (i / 4) * Math.PI * 2;
                bl.position.set(0, Math.cos(a) * 0.08, Math.sin(a) * 0.08);
                bl.rotation.x = a;
                blades.add(bl);
            }
            blades.position.set(-0.3, 0.32, 0);
            add(blades, 'blades');
            chevrons(0.02, acc);
            if (world.id === 'space') {
                const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.2, 0.7, 20, 1, true), new THREE.MeshStandardMaterial({ color: '#9ef6ff', transparent: true, opacity: 0.4, emissive: '#7ef0ff', emissiveIntensity: 0.6, side: THREE.DoubleSide, depthWrite: false }));
                beam.rotation.z = Math.PI / 2;
                beam.position.set(0.05, 0.3, 0);
                add(beam, 'beam');
            }
            break;
        }
        case 'teleporter': {
            const ring = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.06, 14, 36), tintMat('tint_portal', '#a66bff'));
            ring.position.y = 0.38;
            add(ring, 'ring');
            const swirl = new THREE.Mesh(new THREE.CircleGeometry(0.25, 28), new THREE.MeshStandardMaterial({ color: '#d9c6ff', emissive: '#a66bff', emissiveIntensity: 0.5, transparent: true, opacity: 0.75, side: THREE.DoubleSide }));
            swirl.position.y = 0.38;
            add(swirl, 'swirl');
            plate(cream, 0.04, 0.3).position.y = 0.02;
            if (world.id === 'bedtime') {
                const moon = add(new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.05, 10, 20, Math.PI * 1.2), softMat('#ffd96b', 0.35, 0, '#ffcc44')));
                moon.position.set(0.02, 0.78, 0);
                moon.rotation.z = 0.5;
            }
            break;
        }
        case 'fluff': {
            const cloud = new THREE.Group();
            for (const [x, y, r] of [
                [0, 0, 0.12],
                [0.12, -0.02, 0.09],
                [-0.12, -0.02, 0.09],
                [0.05, 0.07, 0.08],
            ] as [number, number, number][]) {
                const p = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 12), softMat('#ffd1e6', 0.8));
                p.position.set(x, y, 0);
                cloud.add(p);
            }
            cloud.position.set(0, 0.62, -0.05);
            add(cloud, 'cloud');
            for (const z of [-0.3, 0.3]) {
                const post = add(new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.6, 10), softMat('#ffc2df', 0.4)));
                post.position.set(-0.05, 0.3, z);
            }
            break;
        }
        case 'antenna':
        case 'wings':
        case 'cloak':
        case 'armour':
        case 'crown':
        case 'converter':
        case 'robot': {
            // arch / station with an icon of what it does
            const archMat = softMat(acc, 0.35, type === 'robot' || type === 'armour' ? 0.4 : 0);
            const arch = add(new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.06, 12, 28, Math.PI), archMat));
            arch.position.set(0, 0.02, -0.08);
            arch.rotation.y = 0;
            plate(cream, 0.05, 0.36).position.y = 0.025;
            const icon = new THREE.Group();
            icon.position.set(0, 0.48, -0.08);
            if (type === 'antenna') {
                for (const s of [-1, 1]) {
                    const st = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.12, 8), softMat('#8a63cc'));
                    st.position.set(s * 0.05, 0, 0);
                    st.rotation.z = -s * 0.4;
                    const bl = new THREE.Mesh(new THREE.SphereGeometry(0.03, 12, 10), softMat('#fff3a0', 0.3, 0, '#ffe066'));
                    bl.position.set(s * 0.075, 0.06, 0);
                    icon.add(st, bl);
                }
            } else if (type === 'crown') {
                const band = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.06, 18), softMat('#ffcc33', 0.25, 0.75));
                icon.add(band);
                icon.name = 'crown';
                icon.userData.part = 'crown';
            } else if (type === 'converter') {
                const pot = new THREE.Mesh(new THREE.SphereGeometry(0.16, 20, 14, 0, Math.PI * 2, Math.PI * 0.35, Math.PI * 0.65), softMat('#3f2f52', 0.5));
                (pot.material as THREE.MeshStandardMaterial).side = THREE.DoubleSide;
                pot.position.set(0, -0.3, 0.08);
                const liquid = new THREE.Mesh(new THREE.CircleGeometry(0.14, 20), tintMat('tint_paint', '#cfc8d6'));
                liquid.rotation.x = -Math.PI / 2;
                liquid.position.set(0, -0.26, 0.08);
                liquid.name = 'liquid';
                liquid.userData.part = 'liquid';
                g.add(pot);
                g.add(liquid);
                pot.position.set(0, 0.17, -0.02);
                liquid.position.set(0, 0.22, -0.02);
            } else if (type === 'robot') {
                const gearM = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.03, 8, 8), softMat('#9fb2c8', 0.3, 0.7));
                icon.add(gearM);
                icon.name = 'arms';
                icon.userData.part = 'arms';
            } else if (type === 'wings') {
                for (const s of [-1, 1]) {
                    const w = new THREE.Mesh(new THREE.SphereGeometry(0.08, 12, 8), softMat('#5a2a4a', 0.45));
                    w.scale.set(1.3, 0.6, 0.15);
                    w.position.set(s * 0.09, 0, 0);
                    w.name = s < 0 ? 'wing_R' : 'wing_L';
                    w.userData.part = w.name;
                    icon.add(w);
                }
            } else if (type === 'cloak') {
                const c = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.18, 16, 1, true), softMat('#7a1f3d', 0.5));
                (c.material as THREE.MeshStandardMaterial).side = THREE.DoubleSide;
                icon.add(c);
            } else if (type === 'armour') {
                const h = new THREE.Mesh(new THREE.SphereGeometry(0.09, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), softMat('#d7dee8', 0.28, 0.65));
                icon.add(h);
                icon.name = 'hammer';
                icon.userData.part = 'hammer';
            }
            add(icon);
            break;
        }
    }
    g.traverse((o) => {
        if ((o as THREE.Mesh).isMesh) {
            o.castShadow = true;
            o.receiveShadow = true;
        }
    });
    return g;
}

function tintMat(name: string, color: string): THREE.MeshStandardMaterial {
    const m = new THREE.MeshStandardMaterial({ color, roughness: 0.3 });
    m.name = name;
    return m;
}
