/**
 * Fur: the fluffy coat (a rendering effect, no extra model).
 *
 * "Shell" fur: each furry part of the cat is drawn again in many layers, every layer pushed a little
 * further out along the surface, and each layer only keeps the dots where a hair passes through it.
 * Stacked up they read as real strands. Hairs lean into pointed locks, hang down and back, are long on
 * the chest ruff, cheeks and tail, and short round the face, paws and belly so those stay clear.
 * One instanced draw per part. Purely visual.
 */
import * as THREE from 'three';

/** What grows on each part (picked in the shader). */
const PART = { body: 0, ear: 1, tail: 2, paw: 3 } as const;
export type FurPart = keyof typeof PART;
/** Layers per part: short fur needs far fewer (phones draw every one of them). */
const LAYERS: Record<FurPart, number> = { body: 20, ear: 8, tail: 18, paw: 6 };

export interface FurColors {
    base: THREE.Color;
    stripe: THREE.Color;
    cream: THREE.Color;
    pink: THREE.Color;
}

const VERT_HEAD = /* glsl */ `
attribute vec2 aFur; // layer height 0-1, part
uniform vec3 uFit;   // medium cat size / this cat's size
uniform float uUnit; // this cat's scale
uniform float uGrow;
uniform float uTrim;
uniform float uCape;
uniform float uPuff;
uniform float uTime;
uniform vec3 uSway;
varying vec3 vFurP;
varying vec3 vFurN;
varying float vFurH;
varying float vFurLen;
varying float vRuff;
float bump( vec3 p, vec3 c, vec3 r ) { vec3 d = ( p - c ) / r; return exp( - dot( d, d ) ); }
`;

const VERT_BODY = /* glsl */ `
vec3 transformed = vec3( position );
{
    vec3 q = position * uFit;
    vec3 n = normalize( normal );
    float len;
    vec3 comb;
    vRuff = 0.0;
    if ( aFur.y < 0.5 ) {
        vec3 m = vec3( abs( q.x ), q.yz );
        len = 0.078;
        // cheeks and chest ruff: the longest fur
        len += 0.042 * bump( m, vec3( 0.27, 0.25, 0.10 ), vec3( 0.09, 0.09, 0.12 ) );
        float ruff = bump( m, vec3( 0.0, 0.14, 0.26 ), vec3( 0.15, 0.1, 0.14 ) );
        len += 0.035 * ruff;
        vRuff = smoothstep( 0.3, 0.6, ruff );
        // a tuft on the crown
        len += 0.03 * bump( m, vec3( 0.0, 0.5, 0.02 ), vec3( 0.06, 0.06, 0.07 ) );
        // keep the face, the paws and the ground line clear
        float face = smoothstep( 0.86, 1.95, length( ( m - vec3( 0.0, 0.31, 0.27 ) ) / vec3( 0.16, 0.085, 0.17 ) ) );
        len *= face;
        // short velvet between and around the ears, so they stand clear of the coat
        len *= mix( 1.0, 0.38, bump( m, vec3( 0.13, 0.44, 0.06 ), vec3( 0.12, 0.1, 0.12 ) ) );
        len *= mix( 0.12, 1.0, smoothstep( 0.6, 1.5, length( ( m - vec3( 0.15, 0.165, 0.237 ) ) / 0.075 ) ) );
        len *= mix( 0.3, 1.0, smoothstep( 0.015, 0.13, q.y ) );
        // hangs down and back; the crown sweeps back, the cheeks sweep out
        float top = smoothstep( 0.34, 0.5, q.y );
        comb = mix( vec3( 0.0, -0.75, -0.25 ), vec3( 0.0, 0.1, -0.8 ), top );
        comb += vec3( sign( q.x ) * 0.35, 0.0, 0.0 ) * bump( m, vec3( 0.27, 0.25, 0.10 ), vec3( 0.1 ) );
        len *= uTrim;
        // icons exaggerate: a pompom, its fur standing straight out
        len *= 1.0 + 1.15 * uPuff;
        comb *= 1.0 - 0.6 * uPuff;
        len *= 1.0 - 0.6 * uPuff * bump( m, vec3( 0.13, 0.46, 0.06 ), vec3( 0.13, 0.11, 0.14 ) );
        // a cape presses the fur flat on the back and sides
        len *= 1.0 - 0.8 * uCape * smoothstep( 0.25, 0.15, q.z ) * smoothstep( 0.47, 0.38, q.y );
    } else if ( aFur.y < 1.5 ) {
        len = 0.026;
        comb = vec3( 0.0, 0.5, -0.4 );
    } else if ( aFur.y < 2.5 ) {
        len = 0.1;
        comb = vec3( 0.0, 0.3, -0.5 );
    } else {
        len = 0.02;
        comb = vec3( 0.0, -0.3, 0.3 );
    }
    float h = aFur.x;
    float l = len * uUnit * uGrow;
    vec3 lean = comb * h + uSway * h * h;
    lean.x += sin( uTime * 1.7 + q.y * 14.0 + q.z * 9.0 ) * 0.07 * h * h;
    transformed += normalize( n + lean * 0.85 ) * l * h;
    vFurP = position / uUnit;
    vFurN = n;
    vFurH = h;
    vFurLen = len * uGrow;
}
`;

const FRAG_HEAD = /* glsl */ `
uniform vec3 uBase;
uniform vec3 uStripe;
uniform vec3 uCream;
uniform vec3 uPink;
uniform float uPuff;
varying vec3 vFurP;
varying vec3 vFurN;
varying float vFurH;
varying float vFurLen;
varying float vRuff;
vec3 furHash( vec3 p ) {
    p = fract( p * vec3( 0.1031, 0.1030, 0.0973 ) );
    p += dot( p, p.yxz + 33.33 );
    return fract( ( p.xxy + p.yxx ) * p.zyx );
}
`;

const FRAG_BODY = /* glsl */ `
vec4 mk = texture2D( map, vMapUv );
if ( vFurLen < 0.006 || mk.b > 0.5 ) discard;
{
    float LOCK = 0.1 * ( 1.0 + 0.45 * uPuff );
    float HAIR = 0.021 * ( 1.0 + 0.5 * uPuff );
    // nearest lock: hairs gather toward its middle, so every lock ends in a soft point
    vec3 cp = vFurP / LOCK;
    vec3 ci = floor( cp - 0.5 );
    vec3 best = vec3( 0.0 );
    float bd = 9.0;
    vec3 bid = vec3( 0.0 );
    for ( int i = 0; i < 8; i ++ ) {
        vec3 c = ci + vec3( float( i & 1 ), float( ( i >> 1 ) & 1 ), float( ( i >> 2 ) & 1 ) );
        vec3 d = c + 0.5 + ( furHash( c + 71.0 ) - 0.5 ) * 0.7 - cp;
        d -= vFurN * dot( d, vFurN );
        float dd = dot( d, d );
        if ( dd < bd ) { bd = dd; best = d; bid = c; }
    }
    float tip = furHash( bid + 13.0 ).x;
    float gather = 0.62 * vFurH;
    float spread = sqrt( bd ) / ( 1.0 - gather );
    if ( spread > 0.98 - 0.25 * vFurH * tip ) discard;
    vec3 root = vFurP - best * LOCK * gather / ( 1.0 - gather );
    // one hair per cell, random height, thinner toward its tip
    vec3 hp = root / HAIR;
    vec3 hi = floor( hp );
    vec3 hr = furHash( hi );
    float tall = ( 0.6 + 0.4 * hr.x ) * ( 1.0 - 0.3 * min( 1.0, spread ) );
    float k = vFurH / tall;
    if ( k > 1.0 ) discard;
    float edge = 0.3 + 0.6 * ( 1.0 - k * k ) - length( hp - hi - 0.5 - ( hr - 0.5 ) * 0.4 );
    // soft edges: the hair's coverage becomes multisample coverage
    float soft = clamp( edge / max( fwidth( edge ), 0.0001 ) + 0.5, 0.0, 1.0 );
    if ( soft < 0.15 ) discard;
    diffuseColor.a = soft;
    vec3 fc = mix( uBase, uStripe, mk.r );
    fc = mix( fc, uCream, max( mk.g, vRuff ) );
    // darker between the locks, lighter tips, a little hair-to-hair variation
    float shade = mix( 0.7, 1.1, smoothstep( 0.0, 0.8, vFurH ) ) * ( 0.93 + 0.14 * hr.y ) * ( 1.06 - 0.16 * min( 1.0, spread ) );
    // short fur (round the face) matches the smooth body, so the face never looks like a mask
    shade = mix( 1.0, shade, smoothstep( 0.01, 0.055, vFurLen ) );
    fc = fc * shade + ( 0.012 + 0.09 * fc ) * vFurH * vFurH * smoothstep( 0.01, 0.055, vFurLen );
    diffuseColor.rgb *= fc;
}
`;

/** Medium cat's body half-size: lengths in the shader are written for it. */
const MEDIUM = new THREE.Vector3(0.31, 0.5, 0.279);

const geoCache = new Map<string, THREE.InstancedBufferGeometry>();

function shellGeometry(src: THREE.BufferGeometry, part: FurPart): THREE.InstancedBufferGeometry {
    const key = `${src.uuid}|${part}`;
    let g = geoCache.get(key);
    if (g) return g;
    g = new THREE.InstancedBufferGeometry();
    g.index = src.index;
    for (const n of ['position', 'normal', 'uv']) if (src.attributes[n]) g.setAttribute(n, src.attributes[n]);
    const n = LAYERS[part];
    const a = new Float32Array(n * 2);
    for (let i = 0; i < n; i++) {
        a[i * 2] = (i + 1) / n;
        a[i * 2 + 1] = PART[part];
    }
    g.setAttribute('aFur', new THREE.InstancedBufferAttribute(a, 2));
    g.instanceCount = n;
    src.computeBoundingSphere();
    g.boundingSphere = src.boundingSphere!.clone();
    g.boundingSphere.radius += 0.16;
    geoCache.set(key, g);
    return g;
}

/** One cat's coat for one size: fur meshes that live on the cat's own parts. */
export class FurCoat {
    private meshes: THREE.Mesh[] = [];
    private mat: THREE.MeshStandardMaterial;
    private u = {
        uFit: { value: new THREE.Vector3(1, 1, 1) },
        uUnit: { value: 1 },
        uGrow: { value: 1 },
        uTrim: { value: 1 },
        uCape: { value: 0 },
        uPuff: { value: 0 },
        uTime: { value: 0 },
        uSway: { value: new THREE.Vector3() },
        uBase: { value: new THREE.Color() },
        uStripe: { value: new THREE.Color() },
        uCream: { value: new THREE.Color() },
        uPink: { value: new THREE.Color() },
    };

    constructor(parts: { mesh: THREE.Mesh; part: FurPart }[], unit: number, mask: THREE.Texture) {
        this.mat = new THREE.MeshStandardMaterial({ map: mask, roughness: 0.82, alphaToCoverage: true });
        // colour overwrites, alpha only ever adds up: no see-through rims on the canvas
        Object.assign(this.mat, { blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.ZeroFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneFactor });
        this.mat.onBeforeCompile = (sh) => {
            Object.assign(sh.uniforms, this.u);
            sh.vertexShader = sh.vertexShader.replace('#include <common>', `#include <common>\n${VERT_HEAD}`).replace('#include <begin_vertex>', VERT_BODY);
            sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>\n${FRAG_HEAD}`).replace('#include <map_fragment>', FRAG_BODY);
        };
        this.mat.customProgramCacheKey = () => 'mochi-fluff';
        this.u.uUnit.value = unit;
        for (const { mesh, part } of parts) {
            if (part === 'body') {
                mesh.geometry.computeBoundingBox();
                const b = mesh.geometry.boundingBox!;
                this.u.uFit.value.set(MEDIUM.x / b.max.x, MEDIUM.y / b.max.y, MEDIUM.z / b.max.z);
            }
            const m = new THREE.Mesh(shellGeometry(mesh.geometry, part), this.mat);
            m.userData.gear = true; // not recoloured with the smooth fur
            m.castShadow = false;
            mesh.add(m);
            this.meshes.push(m);
        }
    }

    set visible(v: boolean) {
        for (const m of this.meshes) m.visible = v;
    }

    look(c: FurColors, like: THREE.MeshStandardMaterial, trim: number, cape: boolean, puff = 0): void {
        this.u.uBase.value.copy(c.base);
        this.u.uStripe.value.copy(c.stripe);
        this.u.uCream.value.copy(c.cream);
        this.u.uPink.value.copy(c.pink);
        this.u.uTrim.value = trim;
        this.u.uCape.value = cape ? 1 : 0;
        this.u.uPuff.value = puff;
        this.mat.metalness = like.metalness * 0.5;
        this.mat.emissive.copy(like.emissive);
        this.mat.emissiveIntensity = like.emissiveIntensity;
    }

    update(time: number, grow: number, sway: THREE.Vector3): void {
        this.u.uTime.value = time;
        this.u.uGrow.value = grow;
        this.u.uSway.value.copy(sway);
    }

    dispose(): void {
        this.mat.dispose();
    }
}
