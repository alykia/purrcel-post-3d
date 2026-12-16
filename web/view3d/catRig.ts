/**
 * CatRig: one 3D mochi cat (Astra's mochi-cat.glb), posed every frame from the playback.
 *
 * The model has three size variants with the same parts (body, face, ears, tail, front paws,
 * back feet) and attachment empties (att_head, att_face, att_neck, att_back, att_body).
 *   - Fur colour comes from a mask (R stripes, G cream belly, B pink ears / pads) mixed with the
 *     cat's palette in the shader, so one material per colour / form serves every cat.
 *   - Expressions swap the face texture to another cell of the 4x4 face atlas.
 *   - Forms: robot (brushed metal, glowing eyes). The spooky ones come from spooky-cats.glb: a ghost
 *     is a floating sheet dyed in the coat colour, a skeleton is all bones with a scarf in the coat
 *     colour (both have their own body, with the same part names), a vampire is the ordinary cat
 *     with slicked-back hair, big fangs and a bow tie. Each has its own face atlas.
 *     Gear (antennas, wings, cloak, armour, crown) hangs off the attachment empties.
 *   - Fluffy cats grow a real coat of fur over the same body (fur.ts).
 * Animation is all code: breathing, blinking, ear twitches, tail wag, waddle, belly slides,
 * squash on landing, limbs out in the air. Nothing here affects the simulation.
 */
import * as THREE from 'three';
import { CatAttrs, CatColor, CatForm, CAT_PALETTES, Gear } from '../../scripts/DATA_Cats';
import { Mood } from '../../scripts/SIM_Run';
import { findPart, model, namedRoot } from './assets';
import { FurCoat, FurColors, FurPart } from './fur';
import { gearMesh } from './gear';

export interface CatPose {
    key: string;
    X: number;
    Y: number;
    Z: number;
    /** Target heading (rotation about Y, 0 = facing the camera); null = turn to the camera. */
    heading: number | null;
    attrs: CatAttrs;
    bob: number;
    walk: number;
    mood: Mood | null;
    squash: number;
    rot: number;
    alpha: number;
    seed: number;
    scale: number;
    belly: number;
    air: boolean;
    breathe: boolean;
    /** Sitting in a destination (head and ears show). */
    inBox?: boolean;
    /** Leaning back to look up at the camera (radians). */
    tilt?: number;
    /** Curled up asleep (bedtime beds). */
    sleepy?: boolean;
}

/** Face atlas cells (Astra's order). */
const CELL = { content: 0, blink: 1, surprised: 2, offended: 3, confused: 4, dizzy: 5, grumpy: 6, sad: 7, happy: 8, sleepy: 9 };
const MOOD_CELL: Record<Mood, number> = {
    surprised: CELL.surprised,
    offended: CELL.offended,
    confused: CELL.confused,
    happy: CELL.happy,
    dazed: CELL.dizzy,
    grumpy: CELL.grumpy,
    dizzy: CELL.dizzy,
    sad: CELL.sad,
};

type Size = CatAttrs['size'];
const SIZES: Size[] = ['small', 'medium', 'large'];
/** Gear scale per size (gear is modelled for the medium cat). */
export const GEAR_SCALE: Record<Size, number> = { small: 0.74, medium: 1, large: 1.3 };

// ---------------------------------------------------------------- materials

const furCache = new Map<string, THREE.MeshStandardMaterial>();
let maskTex: THREE.Texture | null = null;
let atlasTex: THREE.Texture | null = null;
/** Face atlases of the spooky cats (same cells as the ordinary one). */
const spookyFaces: Partial<Record<CatForm, THREE.Texture>> = {};

function linear(hex: string): THREE.Color {
    return new THREE.Color(hex);
}

/** Fur material for a colour and form (shared by every cat that looks like that). */
function furMaterial(color: CatColor, form: CatForm | undefined): THREE.MeshStandardMaterial {
    const key = `${color}|${form ?? ''}|${maskTex ? 1 : 0}|${form === 'vampire' && model('spooky-cats') ? 1 : 0}`;
    let m = furCache.get(key);
    if (m) return m;
    const pal = CAT_PALETTES[color];
    let base = pal.fur;
    let stripe = pal.stripe ?? pal.furShade;
    let cream = pal.muzzle;
    let pink = pal.earInner;
    let rough = 0.66;
    let metal = 0;
    let emissive = '#000000';
    let emissiveI = 0;
    if (color === 'white') {
        // The sun is warm, which turns white fur beige: a cool base and a little glow keep it white.
        base = '#f8fbff';
        stripe = '#dfe3ee';
        emissive = '#eef3ff';
        emissiveI = 0.24;
    }
    if (form === 'robot') {
        const c = new THREE.Color(pal.fur).lerp(new THREE.Color('#d5dde8'), 0.22);
        base = `#${c.getHexString()}`;
        stripe = '#7d8aa0';
        cream = '#eef2f7';
        pink = '#7ee6ff';
        rough = 0.32;
        metal = 0.35;
        // Brushed metal pulls light colours towards grey, so white and grey get their own.
        if (color === 'white') {
            base = '#fbfdff';
            stripe = '#a7b4c9';
            cream = '#ffffff';
            metal = 0.12;
        } else if (color === 'grey') {
            base = '#969cab';
            stripe = '#4d5568';
            cream = '#b9c0cd';
            metal = 0.22;
        }
    } else if (form === 'ghost') {
        // dark coats stay darker, or every ghost would look like a white cat
        const pale = color === 'black' ? 0.1 : color === 'grey' ? 0.3 : 0.7;
        const c = new THREE.Color(pal.fur).lerp(new THREE.Color('#f3f0ff'), pale);
        base = `#${c.getHexString()}`;
        stripe = base;
        cream = pale < 0.7 ? base : '#ffffff';
        pink = '#e8dcff';
        emissive = '#cfc4ff';
        emissiveI = pale < 0.2 ? 0.05 : pale < 0.7 ? 0.12 : 0.45;
        rough = 0.4;
    } else if (form === 'skeleton') {
        base = '#3b3442';
        stripe = '#fff6e6';
        cream = '#fff6e6';
        pink = '#6a5a72';
        rough = 0.55;
        emissiveI = 0;
    } else if (form === 'vampire' && !model('spooky-cats')) {
        const c = new THREE.Color(pal.fur).lerp(new THREE.Color('#e9e2f0'), 0.18);
        base = `#${c.getHexString()}`;
    }
    m = new THREE.MeshStandardMaterial({ roughness: rough, metalness: metal, emissive: new THREE.Color(emissive), emissiveIntensity: emissiveI });
    const c: FurColors = { base: linear(base), stripe: linear(stripe), cream: linear(cream), pink: linear(pink) };
    m.userData.colors = c;
    if (maskTex) {
        m.map = maskTex;
        const u = { uBase: { value: c.base }, uStripe: { value: c.stripe }, uCream: { value: c.cream }, uPink: { value: c.pink } };
        m.onBeforeCompile = (sh) => {
            Object.assign(sh.uniforms, u);
            sh.fragmentShader = sh.fragmentShader
                .replace('#include <common>', '#include <common>\nuniform vec3 uBase;\nuniform vec3 uStripe;\nuniform vec3 uCream;\nuniform vec3 uPink;')
                .replace(
                    '#include <map_fragment>',
                    `vec4 mk = texture2D( map, vMapUv );
                    vec3 fc = mix( uBase, uStripe, mk.r );
                    fc = mix( fc, uCream, mk.g );
                    fc = mix( fc, uPink, mk.b );
                    diffuseColor.rgb *= fc;`,
                );
        };
        m.customProgramCacheKey = () => 'mochi-fur';
    } else {
        m.color = linear(base);
    }
    furCache.set(key, m);
    return m;
}

/** The ghost's sheet and the skeleton's scarf, dyed in the cat's colour (shared). */
const coatCache = new Map<string, THREE.MeshStandardMaterial>();
function coatMaterial(color: CatColor, form: CatForm): THREE.MeshStandardMaterial {
    const key = `${color}|${form}`;
    let m = coatCache.get(key);
    if (!m) {
        m = new THREE.MeshStandardMaterial({ color: color === 'white' ? '#f8fbff' : CAT_PALETTES[color].fur, roughness: 0.6 });
        m.name = 'tint_coat';
        if (color === 'white') {
            // as for white fur: the warm sun would turn it beige
            m.emissive.set('#eef3ff');
            m.emissiveIntensity = form === 'ghost' ? 0.3 : 0.24;
        }
        coatCache.set(key, m);
    }
    return m;
}

/** Which body a cat has: ghosts and skeletons bring their own. */
function bodyOf(form: CatForm | undefined): 'cat' | 'ghost' | 'bones' {
    if (!model('spooky-cats')) return 'cat';
    return form === 'ghost' ? 'ghost' : form === 'skeleton' ? 'bones' : 'cat';
}

/** Each cat gets its own face material (its own atlas cell); the atlas image is shared. */
function faceMaterial(atlas: THREE.Texture | null): THREE.MeshStandardMaterial {
    const map = atlas ? atlas.clone() : null;
    if (map) {
        map.repeat.set(1, 1);
        map.needsUpdate = true;
    }
    const m = new THREE.MeshStandardMaterial({ map, transparent: true, roughness: 0.5, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
    const u = { uTint: { value: new THREE.Color('#ffbe44') }, uTintAmt: { value: 0 } };
    (m.userData as { u: typeof u }).u = u;
    m.onBeforeCompile = (sh) => {
        Object.assign(sh.uniforms, u);
        sh.fragmentShader = sh.fragmentShader
            .replace('#include <common>', '#include <common>\nuniform vec3 uTint;\nuniform float uTintAmt;')
            .replace(
                '#include <map_fragment>',
                `#ifdef USE_MAP
                vec4 tc = texture2D( map, vMapUv );
                diffuseColor.rgb = mix( tc.rgb, uTint, uTintAmt * step( 0.01, tc.a ) * step( dot( tc.rgb, vec3( 0.333 ) ), 0.45 ) );
                diffuseColor.a *= tc.a;
                #endif`,
            );
    };
    m.customProgramCacheKey = () => 'mochi-face';
    return m;
}

/** Grab the shared textures from the loaded model (once). */
function adoptTextures(): void {
    adoptSpooky();
    if (maskTex && atlasTex) return;
    const g = model('mochi-cat');
    if (!g) return;
    g.scene.traverse((o) => {
        const mesh = o as THREE.Mesh;
        if (!mesh.isMesh) return;
        const mat = mesh.material as THREE.MeshStandardMaterial;
        if (mat.name === 'fur' && mat.aoMap && !maskTex) {
            maskTex = mat.aoMap;
            maskTex.colorSpace = THREE.NoColorSpace;
            maskTex.channel = 0;
        }
        if (mat.name === 'face' && mat.map && !atlasTex) atlasTex = mat.map;
    });
    furCache.clear();
}

function adoptSpooky(): void {
    if (spookyFaces.ghost) return;
    const g = model('spooky-cats');
    g?.scene.traverse((o) => {
        const mat = (o as THREE.Mesh).isMesh ? ((o as THREE.Mesh).material as THREE.MeshStandardMaterial) : null;
        if (!mat?.map) return;
        if (mat.name === 'face_ghost') spookyFaces.ghost = mat.map;
        else if (mat.name === 'face_bones') spookyFaces.skeleton = mat.map;
    });
    const own = g?.userData.face as THREE.MeshStandardMaterial | null | undefined;
    if (own?.map) spookyFaces.vampire = own.map;
}

// ---------------------------------------------------------------- rig

interface Variant {
    root: THREE.Object3D;
    body: THREE.Object3D | null;
    face: THREE.Mesh | null;
    earL: THREE.Object3D | null;
    earR: THREE.Object3D | null;
    tail: THREE.Object3D | null;
    pawL: THREE.Object3D | null;
    pawR: THREE.Object3D | null;
    footL: THREE.Object3D | null;
    footR: THREE.Object3D | null;
    att: Record<string, THREE.Object3D | null>;
    rest: Map<THREE.Object3D, { p: THREE.Vector3; r: THREE.Euler }>;
    coat: FurCoat | null;
}

export class CatRig {
    /** Positioned in the world (moves with the cat). */
    readonly root = new THREE.Group();
    /** Heading and tilt. */
    private turn = new THREE.Group();
    /** Squash, breathe, bob. */
    private inner = new THREE.Group();
    private variants = new Map<string, Variant>();
    private cur: Variant | null = null;
    private curBody = '';
    private faceMat: THREE.MeshStandardMaterial;
    /** One face material per atlas, made when first needed. */
    private faces = new Map<string, THREE.MeshStandardMaterial>();
    private floats = false;
    private attrsKey = '';
    private gearObjs: THREE.Object3D[] = [];
    private heading = 0;
    private blinkAt = 1 + Math.random() * 3;
    private twitchAt = 2 + Math.random() * 4;
    private twitchSide = 1;
    private fluffy = false;
    /** Fur length: 0 = smooth, 1 = full coat (springs out when the cat turns fluffy). */
    private grow = 1;
    private growV = 0;
    private sway = new THREE.Vector3();
    private lastPos = new THREE.Vector3(NaN, 0, 0);
    seen = 0;
    /** Extra-wild fur, so fluffy reads at icon size (0 = as on the board). Set before the first pose. */
    puff = 0;

    constructor() {
        this.root.add(this.turn);
        this.turn.add(this.inner);
        adoptTextures();
        this.faceMat = this.faceFor(undefined);
    }

    private faceFor(form: CatForm | undefined): THREE.MeshStandardMaterial {
        adoptTextures();
        const own = form && spookyFaces[form];
        const key = own ? form : '';
        let m = this.faces.get(key);
        if (!m) {
            m = faceMaterial(own || atlasTex);
            this.faces.set(key, m);
        }
        return m;
    }

    private build(size: Size, kind: 'cat' | 'ghost' | 'bones'): Variant {
        const key = `${kind}_${size}`;
        let v = this.variants.get(key);
        if (v) return v;
        const g = model(kind === 'cat' ? 'mochi-cat' : 'spooky-cats');
        const src = g ? namedRoot(g, key) : null;
        const root = src ? src.clone(true) : standInCat(size);
        root.position.set(0, 0, 0);
        const p = (n: string) => findPart(root, n);
        v = {
            root,
            body: p('body'),
            face: p('face') as THREE.Mesh | null,
            earL: p('ear_L'),
            earR: p('ear_R'),
            tail: p('tail'),
            pawL: p('paw_FL'),
            pawR: p('paw_FR'),
            footL: p('foot_BL'),
            footR: p('foot_BR'),
            att: { head: p('att_head'), face: p('att_face'), neck: p('att_neck'), back: p('att_back'), body: p('att_body') },
            rest: new Map(),
            coat: null,
        };
        for (const o of [v.earL, v.earR, v.tail, v.pawL, v.pawR, v.footL, v.footR, v.body]) if (o) v.rest.set(o, { p: o.position.clone(), r: o.rotation.clone() });
        root.traverse((o) => {
            const m = o as THREE.Mesh;
            if (m.isMesh) {
                m.castShadow = true;
                m.receiveShadow = false;
            }
        });
        this.variants.set(key, v);
        return v;
    }

    /** Apply colour, size, form and gear (cheap when nothing changed). */
    setAttrs(a: CatAttrs): void {
        const key = `${a.color}|${a.size}|${a.form ?? ''}|${(a.gear ?? []).join('+')}|${a.fluffy ? 1 : 0}|${model('spooky-cats') ? 1 : 0}`;
        if (key === this.attrsKey) return;
        const first = this.attrsKey === '';
        this.attrsKey = key;
        const kind = bodyOf(a.form);
        const spooky = !!model('spooky-cats');
        if (this.curBody !== `${kind}_${a.size}`) {
            if (this.cur) this.inner.remove(this.cur.root);
            this.cur = this.build(a.size, kind);
            this.curBody = `${kind}_${a.size}`;
            this.inner.add(this.cur.root);
        }
        this.floats = kind === 'ghost';
        const v = this.cur!;
        this.faceMat = this.faceFor(a.form);
        if (v.face) v.face.material = this.faceMat;
        const fur = furMaterial(a.color, a.form);
        v.root.traverse((o) => {
            const m = o as THREE.Mesh;
            if (m.isMesh && m !== v.face && !(m.userData as { gear?: boolean }).gear) {
                const mat = m.material as THREE.Material;
                if (mat.name === 'tint_coat') m.material = coatMaterial(a.color, a.form!);
                else if (mat.name === 'fur' || (m.userData as { fur?: boolean }).fur || furCacheHas(mat)) m.material = fur;
            }
        });
        // face tint: gold eyes on dark fur, cyan on robots, rosy on vampires
        const u = (this.faceMat.userData as { u: { uTint: { value: THREE.Color }; uTintAmt: { value: number } } }).u;
        const dark = a.color === 'black' || a.form === 'skeleton';
        // (the spooky cats' own atlases are drawn in their colours)
        u.uTintAmt.value = spooky && a.form && spookyFaces[a.form] ? 0 : a.form === 'robot' || a.form === 'vampire' || a.form === 'ghost' || dark ? 1 : 0;
        u.uTint.value.set(a.form === 'robot' ? '#6ff2ff' : a.form === 'vampire' ? '#ff4d6d' : a.form === 'ghost' ? '#7a6cff' : '#ffbe44');
        this.faceMat.emissive.set(a.form === 'robot' ? '#3fd8ff' : '#000000');
        this.faceMat.emissiveIntensity = a.form === 'robot' ? 0.9 : 0;
        // gear + form extras
        for (const o of this.gearObjs) o.parent?.remove(o);
        this.gearObjs = [];
        const s = GEAR_SCALE[a.size];
        const put = (g: Gear | 'helmet' | 'fangs' | 'robotBits' | 'ghostTail', slot: string) => {
            const at = v.att[slot] ?? v.root;
            const obj = gearMesh(g, a);
            obj.scale.multiplyScalar(s);
            at.add(obj);
            this.gearObjs.push(obj);
            return obj;
        };
        for (const g of a.gear ?? []) {
            const slot = g === 'antenna' || g === 'crown' ? 'head' : g === 'wings' ? 'back' : g === 'cloak' ? 'neck' : 'body';
            put(g, slot);
            if (g === 'armour') put('helmet', 'head');
        }
        if (a.form === 'vampire' && spooky) {
            // hair, fangs and bow tie are modelled around each size of cat; a cloak has its own brooch
            const src = namedRoot(model('spooky-cats')!, `vampire_${a.size}`);
            if (src) {
                const o = src.clone(true);
                o.position.set(0, 0, 0);
                o.traverse((n) => {
                    n.userData.gear = true;
                    if ((n as THREE.Mesh).isMesh) n.castShadow = true;
                });
                const tie = findPart(o, 'bowtie');
                if (tie && a.gear?.includes('cloak')) tie.visible = false;
                v.root.add(o);
                this.gearObjs.push(o);
            }
        } else if (a.form === 'vampire') put('fangs', 'face');
        if (a.form === 'robot') put('robotBits', 'head');
        if (a.form === 'ghost' && !spooky) put('ghostTail', 'neck');
        // the fluffy coat: grown on this cat's own parts, sprouting when it has just turned fluffy
        if (a.fluffy && !this.fluffy && !first) {
            this.grow = 0.1;
            this.growV = 0;
        }
        this.fluffy = !!a.fluffy && kind === 'cat'; // (a sheet and bones grow no fur)
        if (this.fluffy && !v.coat && maskTex) v.coat = growCoat(v, s);
        if (v.coat) {
            v.coat.visible = this.fluffy;
            // armour sits close to the body: shorter fur under it
            if (this.fluffy) v.coat.look(fur.userData.colors as FurColors, fur, (a.gear ?? []).includes('armour') ? 0.4 : 1, (a.gear ?? []).includes('cloak'), this.puff);
        }
    }

    /** Put the front paws on their own render layer, so they can be drawn over something. */
    pawLayer(n: number): void {
        for (const p of [this.cur?.pawL, this.cur?.pawR]) p?.traverse((o) => o.layers.set(n));
    }

    /** Put something on this cat that was modelled around it (the courier's hat and bag). */
    wear(o: THREE.Object3D): void {
        o.traverse((n) => ((n.userData as { gear?: boolean }).gear = true));
        this.cur?.root.add(o);
    }

    /** Pose for this frame. */
    update(p: CatPose, time: number, dt: number): void {
        this.setAttrs(p.attrs);
        const v = this.cur!;
        this.root.position.set(p.X, p.Y, p.Z);
        // heading: turn smoothly toward the direction of travel (or the camera)
        const target = p.heading ?? 0;
        let d = target - this.heading;
        while (d > Math.PI) d -= Math.PI * 2;
        while (d < -Math.PI) d += Math.PI * 2;
        this.heading += d * Math.min(1, dt * 14);
        this.turn.rotation.set(0, this.heading, 0);
        // squash / breathe / bob / scale (never a stretch: volume roughly kept)
        const br = p.breathe ? Math.sin(time * 2.4 + p.seed) * 0.022 : 0;
        const sq = p.squash + p.belly * 0.12;
        const sc = p.scale * Math.max(0.001, p.alpha < 1 ? p.alpha : 1);
        this.inner.scale.set(sc * (1 + sq * 0.8 - br * 0.5), sc * (1 - sq + br), sc * (1 + sq * 0.8 - br * 0.5));
        this.inner.position.set(0, p.bob * 0.055, 0);
        if (v.coat && this.fluffy) this.ruffle(v.coat, p, time, dt);
        // tilt: belly slides pitch forward, flights roll / tumble
        const bellyPitch = p.belly * 0.2;
        this.inner.rotation.set(bellyPitch - (p.tilt ?? 0) + (p.belly > 0 ? Math.abs(p.rot) * 0.6 : 0), 0, p.belly > 0 ? 0 : -p.rot * 0.9);
        if (p.inBox) this.inner.position.y -= 0.06;
        if (this.floats) {
            // a ghost hovers, bobbing and swaying, and leans into its flight instead of waddling
            const calm = p.inBox ? 0.3 : 1;
            this.inner.position.y += (0.1 + Math.sin(time * 2.6 + p.seed) * 0.025) * calm * p.scale;
            this.inner.rotation.z += Math.sin(time * 1.9 + p.seed * 2) * 0.05 * calm;
            if (p.walk !== 0 && !p.air) this.inner.rotation.x += 0.12;
        }
        // limbs
        const rest = (o: THREE.Object3D | null) => {
            if (!o) return;
            const r = v.rest.get(o);
            if (r) {
                o.position.copy(r.p);
                o.rotation.copy(r.r);
            }
        };
        for (const o of [v.earL, v.earR, v.tail, v.pawL, v.pawR, v.footL, v.footR]) rest(o);
        const step = Math.sin(p.walk);
        const moving = Math.abs(p.bob) > 0.001 || p.walk !== 0;
        if (p.air) {
            // limbs out, starfish style
            if (v.pawL) v.pawL.rotation.set(-1.1, 0, 0.5);
            if (v.pawR) v.pawR.rotation.set(-1.1, 0, -0.5);
            if (v.footL) v.footL.rotation.set(0.9, 0, 0.4);
            if (v.footR) v.footR.rotation.set(0.9, 0, -0.4);
        } else if (p.belly > 0.05) {
            // belly slide: front paws reach forward, back feet trail
            const b = p.belly;
            if (v.pawL) v.pawL.rotation.set(-1.3 * b, 0, 0.2 * b);
            if (v.pawR) v.pawR.rotation.set(-1.3 * b, 0, -0.2 * b);
            if (v.footL) v.footL.rotation.set(1.1 * b, 0, 0);
            if (v.footR) v.footR.rotation.set(1.1 * b, 0, 0);
        } else if (moving) {
            if (v.footL) v.footL.rotation.x = step * 0.6;
            if (v.footR) v.footR.rotation.x = -step * 0.6;
            if (v.pawL) v.pawL.rotation.x = -step * 0.45;
            if (v.pawR) v.pawR.rotation.x = step * 0.45;
            if (!this.floats) this.inner.rotation.z += step * 0.06;
        } else if (p.sleepy) {
            if (v.pawL) v.pawL.rotation.set(-0.3, 0, 0.3);
            if (v.pawR) v.pawR.rotation.set(-0.3, 0, -0.3);
        }
        // tail: lazy sway, fast happy wag, puffed straight up when surprised
        if (v.tail) {
            const happy = p.mood === 'happy';
            const sp = happy ? 9 : moving ? 6 : 2.2;
            const amp = happy ? 0.55 : p.air || p.mood === 'surprised' ? 0.15 : 0.32;
            v.tail.rotation.y += Math.sin(time * sp + p.seed * 3) * amp;
            if (p.mood === 'surprised' || p.air) v.tail.rotation.x -= 0.5;
            if (p.mood === 'sad' || p.mood === 'grumpy') v.tail.rotation.x += 0.35;
        }
        // ears: occasional twitch, perked when surprised, flat when grumpy / sad / sleepy
        if (time > this.twitchAt) {
            this.twitchAt = time + 2 + Math.random() * 5;
            this.twitchSide = Math.random() < 0.5 ? 1 : -1;
        }
        const flat = p.mood === 'grumpy' || p.mood === 'sad' || p.mood === 'offended' || p.sleepy ? 0.45 : 0;
        const perk = p.mood === 'surprised' ? -0.25 : 0;
        const wig = Math.max(0, Math.sin(time * 18)) * (Math.sin(time * 0.9 + p.seed) > 0.96 ? 0.35 : 0);
        if (v.earL) v.earL.rotation.z += flat + perk + (this.twitchSide > 0 ? wig : 0);
        if (v.earR) v.earR.rotation.z -= flat + perk + (this.twitchSide < 0 ? wig : 0);
        // face: mood, else blinking (asleep = sleepy face)
        let cell = p.mood ? MOOD_CELL[p.mood] : CELL.content;
        if (p.sleepy) cell = CELL.sleepy;
        else if (!p.mood) {
            if (time > this.blinkAt + 0.13) this.blinkAt = time + 2.2 + Math.random() * 3.5;
            if (time > this.blinkAt) cell = CELL.blink;
        }
        const map = this.faceMat.map;
        if (map) {
            map.offset.set((cell % 4) / 4, Math.floor(cell / 4) / 4);
        }
        // wings flap in the air, gently otherwise
        for (const o of this.gearObjs) {
            const wing = (o.userData as { flap?: THREE.Object3D[] }).flap;
            if (wing) {
                const f = Math.sin(time * (p.air ? 26 : 5) + p.seed) * (p.air ? 0.7 : 0.18);
                wing[0].rotation.y = 0.25 + f;
                wing[1].rotation.y = -0.25 - f;
            }
        }
    }

    /** Fur moves a beat behind the cat, and springs out when it has just grown. */
    private ruffle(coat: FurCoat, p: CatPose, time: number, dt: number): void {
        const h = Math.min(0.033, dt);
        this.growV += ((1 - this.grow) * 190 - this.growV * 13) * h;
        this.grow = Math.max(0.05, this.grow + this.growV * h);
        const want = new THREE.Vector3();
        if (dt > 0 && !Number.isNaN(this.lastPos.x)) want.set(this.lastPos.x - p.X, this.lastPos.y - p.Y, this.lastPos.z - p.Z).divideScalar(dt);
        this.lastPos.set(p.X, p.Y, p.Z);
        want.applyAxisAngle(UP, -this.heading).multiplyScalar(0.32).clampLength(0, 1.1);
        this.sway.lerp(want, Math.min(1, dt * 9));
        coat.update(time + p.seed, this.grow, this.sway);
    }

    dispose(): void {
        for (const v of this.variants.values()) v.coat?.dispose();
        for (const m of this.faces.values()) {
            m.map?.dispose();
            m.dispose();
        }
    }
}

const UP = new THREE.Vector3(0, 1, 0);

function growCoat(v: Variant, unit: number): FurCoat {
    const parts: { mesh: THREE.Mesh; part: FurPart }[] = [];
    const add = (o: THREE.Object3D | null, part: FurPart) => {
        if (o && (o as THREE.Mesh).isMesh) parts.push({ mesh: o as THREE.Mesh, part });
    };
    add(v.body, 'body');
    add(v.earL, 'ear');
    add(v.earR, 'ear');
    add(v.tail, 'tail');
    for (const o of [v.pawL, v.pawR, v.footL, v.footR]) add(o, 'paw');
    return new FurCoat(parts, unit, maskTex!);
}

function furCacheHas(mat: THREE.Material): boolean {
    for (const m of furCache.values()) if (m === mat) return true;
    return false;
}

/** Fallback cat (only if the model is missing): a squishy blob with ears. */
function standInCat(size: Size): THREE.Object3D {
    const s = size === 'small' ? 0.72 : size === 'large' ? 1.32 : 1;
    const root = new THREE.Group();
    const fur = new THREE.MeshStandardMaterial({ color: '#f8a54f', roughness: 0.6 });
    fur.name = 'fur';
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.3, 24, 16), fur);
    body.scale.set(1.05 * s, 0.82 * s, 0.95 * s);
    body.position.y = 0.25 * s;
    body.userData.part = 'body';
    root.add(body);
    const ear = (x: number, name: string) => {
        const e = new THREE.Mesh(new THREE.ConeGeometry(0.08 * s, 0.13 * s, 12), fur);
        e.position.set(x * s, 0.47 * s, 0.03 * s);
        e.userData.part = name;
        root.add(e);
    };
    ear(0.14, 'ear_L');
    ear(-0.14, 'ear_R');
    const face = new THREE.Mesh(new THREE.PlaneGeometry(0.3 * s, 0.3 * s), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0 }));
    face.position.set(0, 0.3 * s, 0.27 * s);
    face.userData.part = 'face';
    root.add(face);
    for (const [n, x, y, z] of [
        ['att_head', 0, 0.5, 0],
        ['att_face', 0, 0.32, 0.27],
        ['att_neck', 0, 0.21, -0.28],
        ['att_back', 0, 0.34, -0.26],
        ['att_body', 0, 0.24, 0],
    ] as [string, number, number, number][]) {
        const o = new THREE.Object3D();
        o.position.set(x * s, y * s, z * s);
        o.userData.part = n;
        root.add(o);
    }
    void SIZES;
    return root;
}
