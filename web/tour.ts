/**
 * The guided levels (the first one, and the Copycat's): the helper cat flies in, carries the machine
 * to its tile to show how dragging works, then points at the turn button and at the paw. While the
 * player places and turns the machine, everything else is greyed out.
 *
 * It never stands in the way: only the spot to tap takes taps, everything else keeps working, and
 * what it says next is worked out from the board (`Tour.next`), so playing ahead is fine.
 * The game (web/game.ts) says where things are (TourHost); this file flies and talks.
 */
import { Dir } from '../scripts/SIM_Types';
import { TOUR_SKIP, TourLines } from '../scripts/DATA_Messages';

export interface Area {
    x: number;
    y: number;
    w: number;
    h: number;
}

export type TourSpot = 'cat' | 'tray' | 'tile' | 'machine' | 'rotate' | 'paw';

export interface TourHost {
    /** Where something is on the page (null: not on screen now). */
    area(spot: TourSpot): Area | null;
    /** What its words should not cover: the delivery spots, the waiting cat and its arrow. */
    scenery(): Area[];
    /** The player's machine (the level has one), and whether it stands on the right tile. */
    machine(): { right: boolean; dir: Dir; selected: boolean } | null;
    /** Which way it must point. */
    goalDir: Dir;
    /** The player is dragging something. */
    dragging(): boolean;
    /** The board can be changed now (no run going on, no menu open). */
    editing(): boolean;
    /** The player tapped the waiting cat: let it answer. */
    hello(): void;
    /** The helper cat looking to its left, and its pointing paw (null without 3D). */
    picture(px: number): HTMLCanvasElement;
    paw(): HTMLCanvasElement | null;
    /** The machine as it lies in the toolbox. */
    piece(dst: HTMLCanvasElement, px: number): void;
    whoosh(): void;
    /** Reduced effects: no flying about. */
    calm(): boolean;
    /** Skipped or finished. */
    done(skipped: boolean): void;
}

type Step = 'cat' | 'drag' | 'move' | 'select' | 'rotate' | 'go';

/** What stays bright while the rest is greyed out. */
const LIT: Partial<Record<Step, TourSpot[]>> = {
    drag: ['tray', 'tile'],
    move: ['machine', 'tile'],
    select: ['machine'],
    rotate: ['machine', 'rotate'],
};

const CAT = 74;
const PIECE = 62;
const MARGIN = 8;
/** Seconds: one flight, one "drag it there" demo, and how long a tapped cat gets to answer. */
const FLIGHT = 0.75;
const DEMO = 2.6;
const ANSWER = 0.95;

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);
const overlap = (a: Area, b: Area) => Math.max(0, Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x)) * Math.max(0, Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y));
/** Places to try for the cat, around the spot. */
const AROUND = [[1, 0], [-1, 0], [1, 0.8], [-1, 0.8], [1, -0.8], [-1, -0.8], [0, 1], [0, -1], [1.7, 0], [-1.7, 0], [0, 1.8], [0, -1.8]];

export class Tour {
    private root = document.createElement('div');
    /** The grey over everything but the step's own things (under the machine being dragged). */
    private dim = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    private grey = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    private shape = '';
    private cat = document.createElement('div');
    private bubble = document.createElement('div');
    private words = document.createElement('span');
    private skip = document.createElement('button');
    private ring = document.createElement('button');
    private hand = document.createElement('div');
    private piece = document.createElement('canvas');
    private step: Step | null = null;
    /** The kitty still has to be greeted. */
    private greet: boolean;
    /** Flying from -> to, `t` seconds in. */
    private from = { x: 0, y: 0 };
    private to = { x: 0, y: 0 };
    private at: { x: number; y: number };
    private t = 99;
    private clock = 0;
    private wait = 0;
    private spark = 0;
    private over = false;

    constructor(private host: TourHost, private lines: TourLines) {
        this.greet = !!lines.cat;
        this.dim.id = 'tourDim';
        this.dim.append(this.grey);
        document.getElementById('app')!.append(this.dim);
        this.root.id = 'tour';
        this.cat.className = 'tourCat';
        this.bubble.className = 'tourSays';
        this.bubble.setAttribute('role', 'status');
        this.ring.className = 'tourRing';
        this.hand.className = 'tourHand';
        this.piece.className = 'tourPiece';
        this.skip.className = 'tourSkip';
        this.skip.textContent = TOUR_SKIP;
        this.skip.addEventListener('click', () => this.finish(true));
        this.ring.addEventListener('pointerdown', (e) => {
            e.preventDefault();
            this.tap();
        });
        this.bubble.append(this.words, this.skip);
        this.root.append(this.ring, this.piece, this.hand, this.cat, this.bubble);
        document.body.appendChild(this.root);
        this.repaint();
        // it comes flying in from outside the screen
        this.at = { x: innerWidth + CAT, y: innerHeight * 0.2 };
        this.to = { ...this.at };
    }

    /** The pictures (again when the 3D cat arrives late). */
    repaint(): void {
        this.cat.replaceChildren(this.host.picture(CAT));
        const paw = this.host.paw();
        this.hand.replaceChildren(...(paw ? [paw] : []));
        this.hand.classList.toggle('plain', !paw);
        this.host.piece(this.piece, PIECE);
    }

    /** Say it again (the bulb was pressed). */
    again(): void {
        this.bubble.style.animation = 'none';
        void this.bubble.offsetWidth;
        this.bubble.style.animation = '';
    }

    finish(skipped = false): void {
        if (this.over) return;
        this.remove();
        this.host.done(skipped);
    }

    /** Gone without being finished (the level was left): it starts again next time. */
    remove(): void {
        this.over = true;
        this.root.remove();
        this.dim.remove();
    }

    /** Everything is in place: time to press the paw. */
    get ready(): boolean {
        return this.step === 'go';
    }

    /** What the player needs to hear now. */
    private next(): Step {
        const m = this.host.machine();
        // grabbed the machine already: no need for hellos
        if (m || this.host.dragging()) this.greet = false;
        if (this.greet) return 'cat';
        if (!m) return 'drag';
        if (!m.right) return 'move';
        if (m.dir === this.host.goalDir) return 'go';
        return m.selected ? 'rotate' : 'select';
    }

    /** Where the ring goes, and what the cat and its words must not cover. */
    private target(s: Step): { at: TourSpot; keep: TourSpot[] } {
        switch (s) {
            case 'drag':
                return { at: 'tile', keep: ['tray'] };
            case 'move':
                return { at: 'tile', keep: ['machine'] };
            case 'select':
                return { at: 'machine', keep: [] };
            case 'go':
                return { at: 'paw', keep: ['machine'] };
            default:
                return { at: s, keep: s === 'rotate' ? ['machine'] : [] };
        }
    }

    private tap(): void {
        if (!this.step || this.wait > 0 || !this.greet) return;
        this.host.hello();
        this.wait = ANSWER;
        this.ring.classList.add('hit');
    }

    /** Start a step: new words, and off to its spot. */
    private begin(s: Step): void {
        this.step = s;
        const line = this.lines[s] ?? '';
        this.words.textContent = line;
        this.root.dataset.step = s;
        const tappable = s === 'cat';
        this.ring.classList.toggle('tap', tappable);
        this.ring.classList.remove('hit');
        this.ring.tabIndex = tappable ? 0 : -1;
        this.ring.setAttribute('aria-label', line);
        this.dim.classList.toggle('on', !!LIT[s]);
        this.clock = 0;
        this.place(true);
        this.again();
    }

    /** Find the cat and its words a place beside the spot (also while the screen changes). */
    private place(fly: boolean): void {
        const { at, keep } = this.target(this.step!);
        const spot = this.host.area(at);
        if (!spot) return;
        const bw = this.bubble.offsetWidth;
        const bh = this.bubble.offsetHeight;
        const W = innerWidth;
        const H = innerHeight;
        const cx = spot.x + spot.w / 2;
        const cy = spot.y + spot.h / 2;
        const off = [...keep.flatMap((k) => this.host.area(k) ?? []), ...this.host.scenery()];
        let best: { cost: number; cat: Area; says: Area } | null = null;
        for (const [dx, dy] of AROUND) {
            const x = clamp(cx + dx * (spot.w / 2 + CAT * 0.62) - CAT / 2, MARGIN, W - CAT - MARGIN);
            const y = clamp(cy + dy * (spot.h / 2 + CAT * 0.62) - CAT / 2, MARGIN, H - CAT - MARGIN);
            const cat = { x, y, w: CAT, h: CAT };
            for (const above of [true, false]) {
                const says = { x: clamp(x + CAT / 2 - bw / 2, MARGIN, W - bw - MARGIN), y: above ? y - bh - 8 : y + CAT + 6, w: bw, h: bh };
                if (says.y < MARGIN || says.y + bh > H - MARGIN) continue;
                const hidden = [cat, says].reduce((n, r) => n + overlap(r, spot) * 8 + off.reduce((m, k) => m + overlap(r, k) * 3, 0), 0);
                const cost = hidden / 900 + Math.hypot(x + CAT / 2 - cx, y + CAT / 2 - cy) / 60 + (above ? 0 : 0.2);
                if (!best || cost < best.cost) best = { cost, cat, says };
            }
        }
        if (!best) return;
        const { cat, says } = best;
        this.bubble.style.left = `${says.x}px`;
        this.bubble.style.top = `${says.y}px`;
        this.bubble.classList.toggle('under', says.y > cat.y);
        this.bubble.style.setProperty('--tail', `${clamp(cat.x + CAT / 2 - says.x, 24, bw - 24)}px`);
        // it looks at what it talks about
        this.cat.classList.toggle('right', cx > cat.x + CAT / 2);
        this.to = { x: cat.x, y: cat.y };
        if (fly && !this.host.calm()) {
            this.from = { ...this.at };
            this.t = 0;
            this.host.whoosh();
        }
    }

    update(dt: number): void {
        if (this.over) return;
        const on = this.host.editing();
        this.root.classList.toggle('away', !on);
        this.dim.classList.toggle('away', !on);
        if (!on) return;
        this.clock += dt;
        if (this.wait > 0) {
            this.wait -= dt;
            if (this.wait <= 0) this.greet = false;
        }
        const s = this.next();
        if (s !== this.step && (this.wait <= 0 || !this.greet)) this.begin(s);
        else this.place(false);
        this.fly(dt);
        const busy = this.host.dragging();
        this.root.classList.toggle('busy', busy);
        this.point(busy);
        this.light();
    }

    /** Cut the bright spots out of the grey. */
    private light(): void {
        const lit = LIT[this.step!];
        if (!lit) return; // (it fades out as it was)
        const hole = ({ x, y, w, h }: Area, r: number) => `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}h${2 * r - w}a${r} ${r} 0 0 1 ${-r} ${-r}v${2 * r - h}a${r} ${r} 0 0 1 ${r} ${-r}z`;
        const spots = lit.flatMap((k) => this.host.area(k) ?? []);
        const shape = `M0 0H${innerWidth}V${innerHeight}H0z` + spots.map((q) => hole(q, Math.min(22, q.w / 2, q.h / 2))).join('');
        if (shape !== this.shape) this.grey.setAttribute('d', (this.shape = shape));
    }

    private fly(dt: number): void {
        this.t += dt;
        let tilt = 0;
        if (this.t < FLIGHT) {
            const k = this.t / FLIGHT;
            const u = ease(k);
            const dx = this.to.x - this.from.x;
            const dy = this.to.y - this.from.y;
            const arc = Math.sin(k * Math.PI) * Math.min(70, Math.hypot(dx, dy) * 0.22);
            this.at = { x: this.from.x + dx * u, y: this.from.y + dy * u - arc };
            tilt = Math.sin(k * Math.PI) * clamp(dx / 9, -24, 24);
            this.spark += dt;
            if (this.spark > 0.045) {
                this.spark = 0;
                this.star();
            }
        } else this.at = { ...this.to };
        const bob = this.host.calm() ? 0 : Math.sin(this.clock * 3.2) * 4;
        this.cat.style.transform = `translate(${this.at.x}px, ${this.at.y + bob}px) rotate(${tilt}deg)`;
        this.bubble.classList.toggle('flying', this.t < FLIGHT * 0.8);
    }

    /** A little star left behind while it flies. */
    private star(): void {
        const e = document.createElement('i');
        e.style.left = `${this.at.x + CAT / 2 + (Math.random() - 0.5) * 26}px`;
        e.style.top = `${this.at.y + CAT * 0.62 + (Math.random() - 0.5) * 26}px`;
        this.root.prepend(e);
        e.addEventListener('animationend', () => e.remove());
    }

    /** The ring on the spot, and the paw that taps it or drags the machine there. */
    private point(busy: boolean): void {
        const spot = this.host.area(this.target(this.step!).at);
        const show = (el: HTMLElement, on: boolean) => el.classList.toggle('off', !on);
        show(this.ring, !!spot);
        const start = this.step === 'drag' ? this.host.area('tray') : this.step === 'move' ? this.host.area('machine') : null;
        show(this.piece, !!spot && !!start && !busy);
        show(this.hand, !!spot && !busy && this.wait <= 0 && this.t > FLIGHT * 0.6);
        if (!spot) return;
        this.ring.style.left = `${spot.x}px`;
        this.ring.style.top = `${spot.y}px`;
        this.ring.style.width = `${spot.w}px`;
        this.ring.style.height = `${spot.h}px`;
        const mid = (r: Area) => ({ x: r.x + r.w / 2, y: r.y + r.h / 2 });
        const end = mid(spot);
        let p = { x: end.x, y: end.y + Math.min(14, spot.h * 0.2) };
        let press = 1 - Math.abs(Math.sin(this.clock * 3.4)) * 0.16;
        let see = 1;
        if (start) {
            // press, carry, let go, again
            const k = (this.clock % DEMO) / DEMO;
            const a = mid(start);
            const u = ease(clamp((k - 0.18) / 0.5, 0, 1));
            p = { x: a.x + (end.x - a.x) * u, y: a.y + (end.y - a.y) * u };
            press = k < 0.1 ? 1.15 - k : k < 0.74 ? 0.94 : 1.1;
            see = k < 0.08 ? k / 0.08 : k > 0.86 ? (1 - k) / 0.14 : 1;
            const lift = k > 0.12 && k < 0.72 ? 8 : 0;
            this.piece.style.transform = `translate(${p.x - PIECE / 2}px, ${p.y - PIECE / 2 - lift}px)`;
            this.piece.style.opacity = String(see);
            p.y += 16;
        }
        this.hand.style.opacity = String(see);
        this.hand.style.transform = `translate(${p.x}px, ${p.y}px) scale(${press})`;
    }
}
