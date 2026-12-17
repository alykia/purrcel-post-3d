/**
 * Visitors: each world has its own little life around the board. Never on it, nor on its frame:
 * only cats and machines move there, so nobody takes a visitor for part of the puzzle.
 * A wind-up mouse in the workshop, butterflies in the garden, sheep to count at bedtime, a rocket
 * in space, bats in the castle, a delivery drone at the robots' and a baby dragon in the kingdom.
 * They go round on the ground outside: behind the board (past the cats' shelf), down the side and
 * back along the strip by the paw button. Where the sides are too narrow (phones) they simply leave
 * the screen and come back on the other strip.
 * Astra's models: `visitors.glb` (and `butterfly` in the garden kit).
 */
import * as THREE from 'three';
import { WorldId } from '../../scripts/DATA_Worlds';
import { loadModel, model, namedRoot } from './assets';

/** What a visitor needs to know about the board. */
export interface Ground {
    /** Board size (world units). */
    W: number;
    D: number;
    /** Room between the frame and the side of the screen. */
    side: number;
    /** The free line under the toolbox, as a z on the board's level. */
    low: number;
    /** Camera angle: flyers move down the screen by as much as their height moves them up. */
    elev: number;
}

type Move = (time: number, dt: number) => void;

/** The ground around the board. */
const FLOOR = -0.3;
/** How far behind the tiles they pass, on the board's level: walkers just clear of the frame, flyers a bit higher. */
const BEHIND = 0.46;
const HIGHER = 0.3;
/** Sides narrower than this are not worth walking along. */
const SIDE_ROOM = 0.95;
const PUFFS = 7;
const PUFF = new THREE.SphereGeometry(0.075, 10, 8);
const PUFF_LOOK = new THREE.MeshStandardMaterial({ color: '#f3ecff', roughness: 1, emissive: '#b9a8ff', emissiveIntensity: 0.25 });

const rnd = (a: number, b: number) => a + Math.random() * (b - a);

/** The way around, clockwise from behind the board's top left corner. */
class Track {
    private readonly w: number;
    private readonly d: number;
    /** Length of a side: short when nobody can see it. */
    private readonly v: number;
    readonly length: number;
    constructor(private g: Ground) {
        const seen = g.side >= SIDE_ROOM;
        this.w = g.W + 0.5 + (seen ? 0.95 : g.side * 2 + 1);
        this.d = g.low + g.D / 2 + BEHIND;
        this.v = seen ? this.d : 1.4;
        this.length = 2 * (this.w + this.v);
    }

    /** The next place after `s` with a clear view: either side of the shelf, and beside the paw button. */
    nextStop(s: number): number {
        const { w, v, length } = this;
        const lap = Math.floor(s / length) * length;
        const stops = [(w - this.g.W * 0.72) / 2, (w + this.g.W * 0.78) / 2, w + v + (w - this.g.W * 0.5) / 2];
        return [...stops.map((q) => lap + q), lap + length + stops[0]].find((q) => q > s + 0.3)!;
    }

    at(s: number): { x: number; z: number; heading: number } {
        const { w, d, v } = this;
        const top = -this.g.D / 2 - BEHIND;
        let u = ((s % this.length) + this.length) % this.length;
        if (u < w) return { x: -w / 2 + u, z: top, heading: 0 };
        u -= w;
        if (u < v) return { x: w / 2, z: top + (u / v) * d, heading: -Math.PI / 2 };
        u -= v;
        if (u < w) return { x: w / 2 - u, z: top + d, heading: Math.PI };
        return { x: -w / 2, z: top + d - ((u - w) / v) * d, heading: Math.PI / 2 };
    }
}

/** A moving part by the name Astra gave it (three.js renames the second `tail` in a file). */
function part(o: THREE.Object3D, name: string): THREE.Object3D | null {
    let hit: THREE.Object3D | null = null;
    o.traverse((n) => {
        if (n.name === name || (n.userData as { name?: string }).name === name) hit ??= n;
    });
    return hit;
}

const turn = (now: number, to: number, k: number) => now + Math.atan2(Math.sin(to - now), Math.cos(to - now)) * Math.min(1, k);

export class Visitors {
    readonly root = new THREE.Group();
    private moves: Move[] = [];

    constructor(
        world: WorldId,
        private g: Ground,
        tint: (o: THREE.Object3D, name: string, color: string) => void,
    ) {
        if (world !== 'garden') void loadModel('visitors');
        const track = new Track(g);
        switch (world) {
            case 'workshop':
                this.mouse(track);
                break;
            case 'garden':
                this.butterflies(tint);
                break;
            case 'bedtime':
                this.sheep(track);
                break;
            case 'space':
                this.rocket(track);
                break;
            case 'gothic':
                this.bats();
                break;
            case 'robots':
                this.drone(track);
                break;
            case 'medieval':
                this.dragon(track);
                break;
        }
    }

    update(time: number, dt: number): void {
        for (const m of this.moves) m(time, dt);
    }

    private add(name: string, kit = 'visitors', scale = 1): THREE.Object3D | null {
        const m = model(kit);
        const o = (m ? namedRoot(m, name) : null)?.clone(true) ?? null;
        if (!o) return null;
        o.scale.setScalar(scale);
        o.rotation.order = 'YZX'; // turn, then nose up or down, then lean
        o.traverse((n) => {
            if ((n as THREE.Mesh).isMesh) n.castShadow = true;
        });
        this.root.add(o);
        return o;
    }

    /** Up in the air (or down on the floor), but seen over this spot of the board's level. */
    private place(o: THREE.Object3D, x: number, y: number, z: number): void {
        o.position.set(x, y, z + y / Math.tan(this.g.elev));
    }

    private fly(o: THREE.Object3D, x: number, y: number, z: number): void {
        this.place(o, x, y, z - HIGHER);
    }

    // ---------------------------------------------------------------- on foot

    /** Dashes along, stops to look around, sometimes changes its mind. */
    private mouse(track: Track): void {
        const o = this.add('v_mouse', 'visitors', 1.35);
        if (!o) return;
        const key = part(o, 'key');
        const tail = part(o, 'tail');
        let s = rnd(0.5, 2);
        let way = 1;
        let speed = 0;
        let running = true;
        let left = rnd(0.8, 2);
        let heading = 0;
        this.moves.push((time, dt) => {
            left -= dt;
            if (left < 0) {
                running = !running;
                left = running ? rnd(1.2, 3) : rnd(0.9, 2.2);
                if (running && Math.random() < 0.2) way = -way;
            }
            speed += ((running ? 1.7 : 0) - speed) * Math.min(1, dt * 7);
            s += way * speed * dt;
            const p = track.at(s);
            const going = speed / 1.7;
            const look = (1 - going) * Math.sin(time * 2.6) * 0.7;
            heading = turn(heading, p.heading + (way < 0 ? Math.PI : 0) + look, dt * 12);
            this.place(o, p.x, FLOOR + Math.abs(Math.sin(time * 22)) * 0.018 * going, p.z);
            o.rotation.set(Math.sin(time * 22) * 0.07 * going, heading, 0);
            if (key) key.rotation.y = (key.rotation.y + dt * (2 + 12 * going)) % (Math.PI * 2);
            if (tail) tail.rotation.y = Math.sin(time * (4 + 10 * going)) * 0.45;
        });
    }

    /** One, two, three sheep hop by. */
    private sheep(track: Track): void {
        const GAP = 0.74;
        const HOP = 0.62;
        let s = rnd(0, 1.5);
        const flock = [0, 1, 2].flatMap((i) => {
            const o = this.add('v_sheep', 'visitors', i === 1 ? 1.05 : 1.25);
            return o ? [{ o, i, heading: track.at(s + i * GAP).heading, front: part(o, 'legs_F'), back: part(o, 'legs_B') }] : [];
        });
        if (!flock.length) return;
        this.moves.push((time, dt) => {
            // a rest now and then, all together
            const awake = Math.min(1, Math.max(0, Math.sin(time * 0.45) * 4 + 3.2));
            s += 0.62 * awake * dt;
            for (const f of flock) {
                const p = track.at(s + f.i * GAP);
                const u = (time / HOP + f.i * 0.34) % 1;
                const hop = Math.sin(u * Math.PI) * awake;
                f.heading = turn(f.heading, p.heading, dt * 7);
                const up = hop * 0.15;
                this.place(f.o, p.x, FLOOR, p.z);
                f.o.position.y += up;
                f.o.rotation.set(0, f.heading, Math.cos(u * Math.PI) * 0.2 * awake);
                if (f.front) f.front.rotation.z = hop * 0.7;
                if (f.back) f.back.rotation.z = -hop * 0.7;
            }
        });
    }

    // ---------------------------------------------------------------- in the air

    private flap(o: THREE.Object3D, angle: number): void {
        const l = part(o, 'wing_L');
        const r = part(o, 'wing_R');
        if (l) l.rotation.x = angle;
        if (r) r.rotation.x = -angle;
    }

    /** Each wanders around its own spot on the hedge. */
    private butterflies(tint: (o: THREE.Object3D, name: string, color: string) => void): void {
        const { W, D } = this.g;
        const spots: [number, number, string][] = [
            [-W / 2 + 0.2, -D / 2 - 0.5, '#ffd23f'],
            [W / 2 - 0.5, -D / 2 - 0.8, '#ff9cc2'],
            [W / 2 + 0.35, -D * 0.12, '#ffffff'],
            [-W / 2 - 0.4, D * 0.2, '#ff9cc2'],
            [W * 0.2, D / 2 + 0.65, '#ffd23f'],
        ];
        spots.forEach(([x, z, color], i) => {
            const o = this.add('butterfly', 'garden-kit', 0.85);
            if (!o) return;
            tint(o, 'tint_wing', color);
            const seed = i * 2.4;
            this.moves.push((time) => {
                const t = time * 0.55 + seed * 3;
                const at = (u: number) => ({ x: x + Math.sin(u) * 0.34 + Math.sin(u * 0.43 + seed) * 0.2, z: z + Math.cos(u * 0.8) * 0.3 });
                const p = at(t);
                const q = at(t + 0.08);
                o.position.set(p.x, 0.62 + Math.sin(t * 2.3) * 0.14, p.z);
                o.rotation.y = -Math.atan2(q.z - p.z, q.x - p.x);
                // flap, flap, glide
                this.flap(o, Math.sin(time * 17 + seed) * (0.35 + 0.4 * Math.max(0, Math.sin(t * 1.7))) + 0.35);
            });
        });
    }

    /** Flutter about in wide, wobbly loops: two behind the board, one by the paw button. */
    private bats(): void {
        const { W, D, low } = this.g;
        const spots: [number, number, number, number][] = [
            [-W / 2 + 0.35, -D / 2 - 0.45, 0.75, 0.16],
            [W / 2 - 0.35, -D / 2 - 0.42, 0.7, 0.16],
            [W * 0.12, low, W * 0.55, 0.1],
        ];
        spots.forEach(([x, z, rx, rz], i) => {
            const o = this.add('v_bat', 'visitors', i === 1 ? 1 : 1.15);
            if (!o) return;
            const seed = i * 2.1;
            this.moves.push((time) => {
                const t = time * 0.75 + seed;
                const at = (u: number) => ({ x: x + Math.sin(u) * rx, z: z + Math.cos(u) * rz + Math.sin(u * 2.7) * 0.08 });
                const p = at(t);
                const q = at(t + 0.06);
                const beat = Math.sin(time * 15 + seed);
                this.fly(o, p.x, 0.6 + Math.sin(t * 3.1) * 0.12 - beat * 0.035, p.z);
                o.rotation.set(Math.sin(t * 1.9) * 0.2, -Math.atan2(q.z - p.z, q.x - p.x), 0);
                this.flap(o, beat * 0.65 + 0.12);
            });
        });
    }

    /** Round and round the board, cutting the corners. */
    private course(track: Track, s: number): { x: number; z: number; heading: number } {
        const cut = 0.45;
        const a = track.at(s - cut);
        const b = track.at(s);
        const c = track.at(s + cut);
        return { x: (a.x + b.x * 2 + c.x) / 4, z: (a.z + b.z * 2 + c.z) / 4, heading: Math.atan2(-(c.z - a.z), c.x - a.x) };
    }

    /** Loops the board, speeding up and slowing down, with puffs of smoke behind it. */
    private rocket(track: Track): void {
        const o = this.add('v_rocket', 'visitors', 1.3);
        if (!o) return;
        const flame = part(o, 'flame');
        const puffs = Array.from({ length: PUFFS }, () => {
            const m = new THREE.Mesh(PUFF, PUFF_LOOK);
            m.scale.setScalar(0.001);
            this.root.add(m);
            return { m, age: 9 };
        });
        let next = 0;
        let wait = 0;
        let s = rnd(0, 2);
        let heading = this.course(track, s).heading;
        this.moves.push((time, dt) => {
            const boost = Math.max(0, Math.sin(time * 0.7)) ** 2;
            s += (0.85 + boost * 1.5) * dt;
            const p = this.course(track, s);
            const was = heading;
            heading = turn(heading, p.heading, dt * 6);
            const lean = dt > 0 ? Math.atan2(Math.sin(heading - was), Math.cos(heading - was)) / dt : 0;
            this.fly(o, p.x, 0.62 + Math.sin(time * 1.6) * 0.07, p.z);
            o.rotation.set(Math.max(-0.7, Math.min(0.7, -lean * 0.28)), heading, Math.cos(time * 1.6) * 0.1);
            const burn = 0.75 + boost * 0.7 + Math.sin(time * 31) * 0.12 + Math.sin(time * 47) * 0.08;
            if (flame) flame.scale.set(burn, 0.9 + Math.sin(time * 39) * 0.1, 0.9 + Math.sin(time * 39) * 0.1);
            wait -= dt;
            if (wait < 0 && dt > 0) {
                wait = 0.2 - boost * 0.08;
                const f = puffs[next++ % PUFFS];
                f.age = 0;
                f.m.position.copy(o.position).add(new THREE.Vector3(-Math.cos(heading) * 0.5, 0, Math.sin(heading) * 0.5));
            }
            for (const f of puffs) {
                f.age += dt;
                const u = f.age / 0.95;
                f.m.scale.setScalar(u < 1 ? Math.max(0.001, Math.sin(Math.sqrt(u) * Math.PI)) * 1.05 : 0.001);
            }
        });
    }

    /** Flies on a bit, hovers, has a look at the player, flies on. */
    private drone(track: Track): void {
        const o = this.add('v_drone', 'visitors', 1.3);
        if (!o) return;
        const rotors = [1, 2, 3, 4].map((i) => part(o, `rotor_${i}`));
        let s = track.nextStop(0);
        let to = s;
        let speed = 0;
        let left = 0.5;
        let heading = -Math.PI / 2;
        this.moves.push((time, dt) => {
            left -= dt;
            if (left < 0 && to - s < 0.05) {
                to = track.nextStop(s);
                left = rnd(5, 7);
            }
            // ease out of and into every stop
            const want = Math.min(1.5, (to - s) * 1.6);
            speed += (want - speed) * Math.min(1, dt * 2.5);
            s += Math.max(0, speed) * dt;
            const p = this.course(track, s);
            const going = Math.min(1, speed / 1.1);
            heading = turn(heading, going > 0.25 ? p.heading : -Math.PI / 2 + Math.sin(time * 1.3) * 0.3, dt * 4);
            this.fly(o, p.x, 0.66 + Math.sin(time * 2.4) * 0.05, p.z);
            o.rotation.set(Math.sin(time * 1.9) * 0.06, heading, -0.28 * going);
            for (const [i, r] of rotors.entries()) if (r) r.rotation.y = time * 27 * (i % 2 ? 1 : -1);
        });
    }

    /** A wobbly first flight around the castle: flap, flap, glide. */
    private dragon(track: Track): void {
        const o = this.add('v_dragon', 'visitors', 1.35);
        if (!o) return;
        const tail = part(o, 'tail');
        let s = rnd(0, 2);
        let heading = this.course(track, s).heading;
        this.moves.push((time, dt) => {
            const glide = Math.min(1, Math.max(0, Math.sin(time * 0.9) * 3 - 1));
            s += (0.72 + glide * 0.4) * dt;
            const p = this.course(track, s);
            const weave = Math.sin(time * 1.7);
            heading = turn(heading, p.heading, dt * 5);
            const beat = Math.sin(time * 9);
            this.fly(o, p.x + Math.sin(heading) * weave * 0.07, 0.62 + Math.sin(time * 1.1) * 0.1 - beat * 0.04 * (1 - glide), p.z + Math.cos(heading) * weave * 0.07);
            o.rotation.set(weave * 0.16, heading + Math.cos(time * 1.7) * 0.14, 0.1 * (1 - glide) - 0.06);
            this.flap(o, beat * 0.6 * (1 - glide) + 0.12);
            if (tail) tail.rotation.y = Math.sin(time * 3.4) * 0.4;
        });
    }
}
