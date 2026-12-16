/**
 * The guided first level: the helper cat flies to each thing a new player has to know (the kitty at
 * the door, the same kitty on the shelf, where it must go), carries the Slide to its tile to show how
 * dragging works, then points at the turn and flip buttons and at the paw.
 *
 * It never stands in the way: only the spot to tap takes taps, everything else keeps working, and
 * what it says next is worked out from the board (`Tour.next`), so playing ahead is fine.
 * The game (web/game.ts) says where things are (TourHost); this file flies and talks.
 */
import { Dir } from '../scripts/SIM_Types';
import { TOUR_LINES } from '../scripts/DATA_Messages';

export interface Area {
    x: number;
    y: number;
    w: number;
    h: number;
}

export type TourSpot = 'cat' | 'shelf' | 'goal' | 'tray' | 'tile' | 'machine' | 'rotate' | 'flip' | 'paw' | 'ahead';

export interface TourHost {
    /** Where something is on the page (null: not on screen now). */
    area(spot: TourSpot): Area | null;
    /** The player's machine (the level has one), and whether it stands on the right tile. */
    machine(): { right: boolean; dir: Dir; selected: boolean } | null;
    /** Which way it must point. */
    goalDir: Dir;
    /** The player is dragging something. */
    dragging(): boolean;
    /** The board can be changed now (no run going on, no menu open). */
    editing(): boolean;
    /** The player tapped the spot shown: let it answer (a meow, a hop). */
    tapped(spot: TourSpot): void;
    /** The helper cat looking to its left, and its pointing paw (null without 3D). */
    picture(px: number): HTMLCanvasElement;
    paw(): HTMLCanvasElement | null;
    /** The machine as it lies in the toolbox. */
    piece(dst: HTMLCanvasElement, px: number): void;
    whoosh(): void;
    /** Reduced effects: no flying about. */
    calm(): boolean;
    /** Skipped or finished. */
    done(): void;
}

type Step = 'cat' | 'shelf' | 'goal' | 'drag' | 'move' | 'select' | 'rotate' | 'flip' | 'turn' | 'go';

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
    private cat = document.createElement('div');
    private bubble = document.createElement('div');
    private words = document.createElement('span');
    private skip = document.createElement('button');
    private ring = document.createElement('button');
    private hand = document.createElement('div');
    private piece = document.createElement('canvas');
    private step: Step | null = null;
    /** The three things it shows before the player gets to build. */
    private shown: Step[];
    private turned = false;
    private flipped = false;
    /** Flying from -> to, `t` seconds in. */
    private from = { x: 0, y: 0 };
    private to = { x: 0, y: 0 };
    private at: { x: number; y: number };
    private t = 99;
    private clock = 0;
    private wait = 0;
    private spark = 0;
    private over = false;

    constructor(private host: TourHost, intro: boolean) {
        this.shown = intro ? ['cat', 'shelf', 'goal'] : [];
        this.root.id = 'tour';
        this.cat.className = 'tourCat';
        this.bubble.className = 'tourSays';
        this.bubble.setAttribute('role', 'status');
        this.ring.className = 'tourRing';
        this.hand.className = 'tourHand';
        this.piece.className = 'tourPiece';
        this.skip.className = 'tourSkip';
        this.skip.textContent = TOUR_LINES.skip;
        this.skip.addEventListener('click', () => this.finish());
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

    /** The player used a button of the machine. */
    did(what: 'rotate' | 'flip'): void {
        if (what === 'rotate') this.turned = true;
        else this.flipped = true;
    }

    /** Say it again (the bulb was pressed). */
    again(): void {
        this.bubble.style.animation = 'none';
        void this.bubble.offsetWidth;
        this.bubble.style.animation = '';
    }

    finish(): void {
        if (this.over) return;
        this.remove();
        this.host.done();
    }

    /** Gone without being finished (the level was left): it starts again next time. */
    remove(): void {
        this.over = true;
        this.root.remove();
    }

    /** What the player needs to hear now. */
    private next(): Step {
        const m = this.host.machine();
        // grabbed the machine already: no need for the introductions
        if (m || this.host.dragging()) this.shown = [];
        if (this.shown.length) return this.shown[0];
        if (!m) return 'drag';
        if (!m.right) return 'move';
        const ready = m.dir === this.host.goalDir;
        if (this.turned && ready && (this.flipped || !m.selected)) return 'go';
        if (!m.selected) return 'select';
        if (!this.turned) return 'rotate';
        return this.flipped ? 'turn' : 'flip';
    }

    /** Where the ring goes, and what the cat and its words must not cover. */
    private target(s: Step): { at: TourSpot; keep: TourSpot[] } {
        const tools: TourSpot[] = ['machine', 'rotate', 'flip', 'cat', 'goal'];
        switch (s) {
            case 'drag':
                return { at: 'tile', keep: ['tray', 'cat', 'goal'] };
            case 'move':
                return { at: 'tile', keep: ['machine', 'cat', 'goal'] };
            case 'select':
                return { at: 'machine', keep: ['cat', 'goal'] };
            case 'rotate':
            case 'flip':
                return { at: s, keep: tools };
            case 'turn':
                // half a turn away: the flip button does it in one tap
                return { at: ((this.host.machine()?.dir ?? 0) + 2) % 4 === this.host.goalDir ? 'flip' : 'rotate', keep: tools };
            case 'go':
                return { at: 'paw', keep: ['machine', 'goal'] };
            default:
                return { at: s, keep: ['cat', 'ahead', 'goal'] };
        }
    }

    private tap(): void {
        if (!this.step || this.wait > 0 || !this.shown.length) return;
        this.host.tapped(this.target(this.step).at);
        this.wait = ANSWER;
        this.ring.classList.add('hit');
    }

    /** Start a step: new words, and off to its spot. */
    private begin(s: Step): void {
        this.step = s;
        this.words.textContent = TOUR_LINES[s];
        this.root.dataset.step = s;
        const tappable = this.shown.length > 0;
        this.ring.classList.toggle('tap', tappable);
        this.ring.classList.remove('hit');
        this.ring.tabIndex = tappable ? 0 : -1;
        this.ring.setAttribute('aria-label', TOUR_LINES[s]);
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
        const off = keep.filter((k) => k !== at).flatMap((k) => this.host.area(k) ?? []);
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
        if (!on) return;
        this.clock += dt;
        if (this.wait > 0) {
            this.wait -= dt;
            if (this.wait <= 0) this.shown.shift();
        }
        const s = this.next();
        if (s !== this.step && (this.wait <= 0 || !this.shown.length)) this.begin(s);
        else this.place(false);
        this.fly(dt);
        const busy = this.host.dragging();
        this.root.classList.toggle('busy', busy);
        this.point(busy);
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
