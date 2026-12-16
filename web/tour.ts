/**
 * The guided levels (GUIDES in DATA_Messages.ts: the first one, and those of the trickier machines):
 * the helper cat flies in, carries each machine to its tile to show where it goes, then points at the
 * turn button or the colour to pick, and at the paw. While the player places and sets a machine,
 * everything else is greyed out.
 *
 * It never stands in the way: only the spot to tap takes taps, everything else keeps working, and
 * what it says next is worked out from the board (`nextTask`), so playing ahead is fine, and so is any
 * other way that works.
 * The game (web/game.ts) says where things are (TourHost); this file flies and talks.
 */
import { COMPONENTS, Placement } from '../scripts/DATA_Components';
import { Guide, TOUR_LINES, TOUR_SKIP } from '../scripts/DATA_Messages';
import { Board } from '../scripts/SIM_Board';
import { simulate } from '../scripts/SIM_Run';
import { Cell } from '../scripts/SIM_Types';

export interface Area {
    x: number;
    y: number;
    w: number;
    h: number;
}

export type TourSpot = 'cat' | 'tray' | 'tile' | 'machine' | 'rotate' | 'pick' | 'paw';

type Step = 'cat' | 'drag' | 'move' | 'select' | 'rotate' | 'pick' | 'go';

/** One thing to do: which machine of the guide it is about, where that stands and where it should. */
export interface Task {
    step: Step;
    part: number;
    tile?: Cell;
    machine?: Placement;
}

/**
 * What is left to do on a guided level. `goals` is its solution; a machine on another tile counts as
 * well placed when the level still works out with it there.
 */
export function nextTask(board: Board, goals: Placement[], mine: Placement[], selected: Placement | null): Task {
    const works = (list: Placement[]) => simulate(board, list).outcome.success;
    const last = goals.length - 1;
    if (works(mine)) return { step: 'go', part: last, machine: mine[mine.length - 1] };
    const same = (p: Placement, q: Placement) => p.type === q.type && (p.pair ?? 0) === (q.pair ?? 0);
    const on = (p: Cell, q: Cell) => p.x === q.x && p.y === q.y;
    const placed: (Placement | undefined)[] = goals.map((g) => mine.find((p) => same(p, g) && on(p, g)));
    const spare = (g: Placement, not?: Placement) => mine.find((p) => same(p, g) && p !== not && !placed.includes(p));
    goals.forEach((g, i) => {
        const p = placed[i] ? undefined : spare(g);
        if (!p) return;
        const others = goals.flatMap((o, j) => (j === i ? [] : [{ ...o, x: placed[j]?.x ?? o.x, y: placed[j]?.y ?? o.y }]));
        if (!others.some((o) => on(o, p)) && works([...others, { ...g, x: p.x, y: p.y }])) placed[i] = p;
    });
    for (let i = 0; i < goals.length; i++) {
        const g = goals[i];
        const p = placed[i];
        if (!p) {
            const stray = spare(g);
            const inTheWay = mine.find((q) => q !== stray && on(q, g));
            if (!inTheWay) return { step: stray ? 'move' : 'drag', part: i, tile: g, machine: stray };
            // another machine stands here: that one first, to its own tile or just out of the way
            const part = goals.findIndex((q, j) => !placed[j] && same(q, inTheWay));
            const open = (c: Cell) => board.buildable(c.x, c.y) && !mine.some((q) => on(q, c));
            const tiles = board.tiles.flatMap((row, y) => row.map((_, x) => ({ x, y })));
            const tile = part >= 0 && open(goals[part]) ? goals[part] : tiles.find((c) => open(c) && !goals.some((q) => on(q, c)));
            return { step: 'move', part: Math.max(0, part), tile, machine: inTheWay };
        }
        const turns = COMPONENTS[p.type].rotations;
        const turn = !!turns && p.dir % turns !== g.dir % turns;
        if (turn || p.color !== g.color || p.form !== g.form) return { step: selected !== p ? 'select' : turn ? 'rotate' : 'pick', part: i, machine: p };
    }
    return { step: 'go', part: last, machine: placed[last] };
}

export interface TourHost {
    /** What is left to do on the board. */
    task(): Task;
    /** Where something of this task is on the page (null: not on screen now). */
    area(spot: TourSpot, task: Task): Area | null;
    /** What its words should not cover: the delivery spots, the waiting cat and its arrow. */
    scenery(): Area[];
    /** Nothing of the player's is on the board yet. */
    untouched(): boolean;
    /** What this world calls a machine of the guide. */
    name(part: number): string;
    /** It has arrows to turn (else a colour or a look to choose). */
    turns(part: number): boolean;
    /** The player is dragging something. */
    dragging(): boolean;
    /** The board can be changed now (no run going on, no menu open). */
    editing(): boolean;
    /** The player tapped the waiting cat: let it answer. */
    hello(): void;
    /** The helper cat looking to its left, and its pointing paw (null without 3D). */
    picture(px: number): HTMLCanvasElement;
    paw(): HTMLCanvasElement | null;
    /** A machine of the guide as it lies in the toolbox. */
    piece(dst: HTMLCanvasElement, px: number, part: number): void;
    whoosh(): void;
    /** Reduced effects: no flying about. */
    calm(): boolean;
    /** Skipped or finished. */
    done(skipped: boolean): void;
}

/** What stays bright while the rest is greyed out. */
const LIT: Partial<Record<Step, TourSpot[]>> = {
    drag: ['tray', 'tile'],
    move: ['machine', 'tile'],
    select: ['machine'],
    rotate: ['machine', 'rotate'],
    // (the colours or looks sit where the turn button would)
    pick: ['machine', 'rotate'],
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
    private task: Task | null = null;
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

    constructor(private host: TourHost, private guide: Guide) {
        this.greet = !!guide.cat;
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
        this.host.piece(this.piece, PIECE, this.task?.part ?? 0);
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
        return this.task?.step === 'go';
    }

    /** What the player needs to hear now. */
    private next(): Task {
        // grabbed the machine already: no need for hellos
        if (!this.host.untouched() || this.host.dragging()) this.greet = false;
        return this.greet ? { step: 'cat', part: 0 } : this.host.task();
    }

    private line({ step, part }: Task): string {
        const { cat, parts, go } = this.guide;
        const p = parts[part];
        const name = this.host.name(part);
        switch (step) {
            case 'cat':
                return cat ?? '';
            case 'drag':
                return p.drag;
            case 'move':
                return p.move ?? TOUR_LINES.move(name);
            case 'select':
                return p.select ?? (this.host.turns(part) ? TOUR_LINES.turn(name) : TOUR_LINES.choose(name));
            case 'rotate':
                return p.set ?? TOUR_LINES.rotate;
            case 'pick':
                return p.set ?? TOUR_LINES.pick;
            case 'go':
                return go;
        }
    }

    private area(spot: TourSpot): Area | null {
        return this.host.area(spot, this.task!);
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
                return { at: s, keep: s === 'rotate' || s === 'pick' ? ['machine', 'rotate'] : [] };
        }
    }

    private tap(): void {
        if (!this.task || this.wait > 0 || !this.greet) return;
        this.host.hello();
        this.wait = ANSWER;
        this.ring.classList.add('hit');
    }

    /** Start a step: new words, and off to its spot. */
    private begin(task: Task): void {
        const s = task.step;
        this.task = task;
        const line = this.line(task);
        this.host.piece(this.piece, PIECE, task.part);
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
        const { at, keep } = this.target(this.task!.step);
        const spot = this.area(at);
        if (!spot) return;
        const bw = this.bubble.offsetWidth;
        const bh = this.bubble.offsetHeight;
        const W = innerWidth;
        const H = innerHeight;
        const cx = spot.x + spot.w / 2;
        const cy = spot.y + spot.h / 2;
        const off = [...keep.flatMap((k) => this.area(k) ?? []), ...this.host.scenery()];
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
        const task = this.next();
        const now = this.task;
        if ((task.step !== now?.step || task.part !== now.part) && (this.wait <= 0 || !this.greet)) this.begin(task);
        else {
            this.task = task;
            this.place(false);
        }
        this.fly(dt);
        const busy = this.host.dragging();
        this.root.classList.toggle('busy', busy);
        this.point(busy);
        this.light();
    }

    /** Cut the bright spots out of the grey. */
    private light(): void {
        const lit = LIT[this.task!.step];
        if (!lit) return; // (it fades out as it was)
        const hole = ({ x, y, w, h }: Area, r: number) => `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}h${2 * r - w}a${r} ${r} 0 0 1 ${-r} ${-r}v${2 * r - h}a${r} ${r} 0 0 1 ${r} ${-r}z`;
        const spots = lit.flatMap((k) => this.area(k) ?? []);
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
        const { step } = this.task!;
        const spot = this.area(this.target(step).at);
        const show = (el: HTMLElement, on: boolean) => el.classList.toggle('off', !on);
        show(this.ring, !!spot);
        const start = step === 'drag' ? this.area('tray') : step === 'move' ? this.area('machine') : null;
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
