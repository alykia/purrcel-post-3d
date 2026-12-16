/**
 * 3D assets: loads the GLB models Astra built in Blender (public/models/*.glb), caches them and
 * hands out clones. Everything that is not loaded (yet) falls back to a code-built stand-in, so
 * the game always renders; when a model arrives the view rebuilds with it.
 */
import * as THREE from 'three';
import { GLTF, GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

const loader = new GLTFLoader();
const cache = new Map<string, Promise<GLTF | null>>();
const done = new Map<string, GLTF | null>();
const listeners: (() => void)[] = [];

/** Base URL for models (relative, so the built game works from any folder). */
const BASE = `${import.meta.env.BASE_URL ?? './'}models/`;

export function loadModel(name: string): Promise<GLTF | null> {
    let p = cache.get(name);
    if (!p) {
        p = new Promise<GLTF | null>((resolve) => {
            loader.load(
                `${BASE}${name}.glb`,
                async (g) => {
                    // a face that no mesh in the file wears (the vampire's: it goes on the ordinary cat)
                    const spare = g.scene.children.map((o) => (o.userData as { faceMaterial?: number }).faceMaterial).find((i) => i !== undefined);
                    if (spare !== undefined) g.userData.face = await g.parser.getDependency('material', spare).catch(() => null);
                    done.set(name, g);
                    resolve(g);
                    for (const f of listeners) f();
                },
                undefined,
                () => {
                    done.set(name, null);
                    resolve(null);
                },
            );
        });
        cache.set(name, p);
    }
    return p;
}

/** A model if it has finished loading (null while loading or if missing). */
export function model(name: string): GLTF | null {
    return done.get(name) ?? null;
}

export function isSettled(name: string): boolean {
    return done.has(name);
}

/** Called whenever a model finishes loading. */
export function onModelLoaded(f: () => void): void {
    listeners.push(f);
}

/** Find a node by the `part` tag Astra put in its extras (or its name), under root. */
export function findPart(root: THREE.Object3D, part: string): THREE.Object3D | null {
    let hit: THREE.Object3D | null = null;
    root.traverse((o) => {
        if (hit) return;
        const tag = (o.userData as { part?: string }).part;
        if (tag === part || o.name === part) hit = o;
    });
    return hit;
}

/** Direct child objects of a scene root, by part tag or name. */
export function namedRoot(g: GLTF, name: string): THREE.Object3D | null {
    for (const o of g.scene.children) {
        const tag = (o.userData as { part?: string }).part;
        if (tag === name || o.name === name) return o;
    }
    return findPart(g.scene, name);
}

/** Deep clone with shared geometry and (unless asked) shared materials. */
export function cloneShared(o: THREE.Object3D): THREE.Object3D {
    const c = o.clone(true);
    c.traverse((n) => {
        n.matrixAutoUpdate = true;
    });
    return c;
}

export function shadowAll(o: THREE.Object3D, cast = true, receive = false): void {
    o.traverse((n) => {
        if ((n as THREE.Mesh).isMesh) {
            n.castShadow = cast;
            n.receiveShadow = receive;
        }
    });
}
