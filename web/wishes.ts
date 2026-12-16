/**
 * Wishes: each delivery spot has a pop-out bubble with the cats it wants. It stands right above its
 * spot, a little over it, and its short tail ends in the middle of it. Bubbles never take input (taps fall through to the
 * board) and keep their place for the whole level. When a start, another spot or an obstacle is
 * right above, the bubble hangs below its spot instead, its tail pointing up, or leans to one side.
 */
export interface Rect {
    x: number;
    y: number;
    w: number;
    h: number;
}

/** Something a bubble should not cover, and how bad covering it would be. */
export interface Avoid extends Rect {
    cost: number;
}

function overlap(a: Rect, b: Rect): number {
    const w = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x);
    const h = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
    return w > 0 && h > 0 ? w * h : 0;
}

/** Total cost of covering things with `r` (in tiles covered x cost). */
export function coverCost(r: Rect, avoid: Avoid[], tile: number): number {
    let c = 0;
    for (const a of avoid) c += (overlap(r, a) / tile) * a.cost;
    return c;
}

export interface WishSpot {
    /** The delivery spot's tile. */
    spot: Rect;
    /** Bubble size, without its tail. */
    w: number;
    h: number;
    /** How far the bubble's middle may move off its spot's middle with its tail still straight. */
    reach: number;
}

export interface WishPlace {
    r: Rect;
    /** Hangs under its spot, tail on top. */
    below: boolean;
}

/** How far a bubble leans over its own spot (part of a tile). */
const TUCK = 0.31;
/** What hanging below costs: above is the rule, below only to keep something in sight. */
const BELOW = 0.7;
/** What a slanted tail costs: only when there is no room above or below. */
const SLANT = 1.2;

/** Best place for every bubble; tries every order so the last one isn't squeezed. */
export function placeWishes(spots: WishSpot[], avoid: Avoid[], area: Rect): WishPlace[] {
    let best: { cost: number; out: WishPlace[] } | null = null;
    for (const order of orders(spots.length)) {
        const out: WishPlace[] = [];
        const taken: Avoid[] = [];
        let cost = 0;
        for (const i of order) {
            const p = placeOne(spots[i], [...avoid, ...taken], area);
            out[i] = p.at;
            cost += p.cost;
            taken.push({ ...p.at.r, cost: 30 });
        }
        if (!best || cost < best.cost - 1e-6) best = { cost, out };
    }
    return best?.out ?? [];
}

function placeOne(s: WishSpot, avoid: Avoid[], area: Rect): { at: WishPlace; cost: number } {
    const { spot } = s;
    const tile = spot.w * spot.h;
    // its own spot is under the tail on purpose
    const others = avoid.filter((a) => Math.abs(a.x - spot.x) > 1 || Math.abs(a.y - spot.y) > 1);
    let best: { at: WishPlace; cost: number } | null = null;
    for (const below of [false, true]) {
        const y = below ? spot.y + spot.h * (1 - TUCK) : spot.y + spot.h * TUCK - s.h;
        for (let i = -16; i <= 16; i++) {
            // the outer half of the steps reach over the neighbouring tile
            const far = Math.abs(i) > 8;
            const dx = Math.sign(i) * (far ? s.reach + (spot.w * (Math.abs(i) - 8)) / 8 : (s.reach * Math.abs(i)) / 8);
            const x = spot.x + spot.w / 2 - s.w / 2 + dx;
            const r = { x, y, w: s.w, h: s.h };
            const off = Math.max(0, area.x - x) + Math.max(0, x + s.w - area.x - area.w);
            // (the board makes room at the top, never at the bottom)
            const low = Math.max(0, y + s.h - area.y - area.h);
            const cost = coverCost(r, others, tile) + (Math.abs(dx) / spot.w) * 0.4 + off * 5 + low * 0.2 + (below ? BELOW : 0) + (far ? SLANT : 0);
            if (!best || cost < best.cost - 1e-6) best = { at: { r, below }, cost };
        }
    }
    return best!;
}

function orders(n: number): number[][] {
    if (n <= 1) return [[...Array(n).keys()]];
    const out: number[][] = [];
    const go = (head: number[], rest: number[]) => {
        if (!rest.length) out.push(head);
        rest.forEach((r, i) => go([...head, r], [...rest.slice(0, i), ...rest.slice(i + 1)]));
    };
    go([], [...Array(n).keys()]);
    return out;
}

/**
 * The bubble's two drawings: `back` (cream backing, behind the cats) and `front` (letter plate, over
 * them; with nothing to write, `plain`, only the bubble's bottom edge, for the paws to hold). `bar`
 * is how high the plate is, `tip` how wide the tail starts (about). `tx` is where the tail ends, `tail` how far it reaches past the bubble, in bubble px.
 */
export function bubbleArt(w: number, h: number, bar: number, tip: number, tx: number, tail: number, below: boolean, plain: boolean): { back: string; front: string } {
    const n = (v: number) => v.toFixed(1);
    const pad = 2.5; // the backing is a little narrower than the plate
    const plateY = h - bar;
    const r = bar * 0.46;
    const plate = `M${n(r)} ${n(plateY)}H${n(w - r)}a${n(r)} ${n(r)} 0 0 1 ${n(r)} ${n(r)}V${n(h - r)}a${n(r)} ${n(r)} 0 0 1 ${n(-r)} ${n(r)}H${n(r)}a${n(r)} ${n(r)} 0 0 1 ${n(-r)} ${n(-r)}V${n(plateY + r)}a${n(r)} ${n(r)} 0 0 1 ${n(r)} ${n(-r)}z`;
    const R = Math.min(w / 2 - pad, plateY * 0.82);
    const dome = `M${pad} ${n(plateY + bar / 2)}V${n(R)}a${n(R)} ${n(R)} 0 0 1 ${n(R)} ${n(-R)}H${n(w - pad - R)}a${n(R)} ${n(R)} 0 0 1 ${n(R)} ${n(R)}V${n(plateY + bar / 2)}z`;
    const half = Math.min(tip * 0.42, w * 0.2);
    const edge = below ? pad + R * 0.5 : tip * 0.32;
    const base = Math.max(edge + half, Math.min(w - edge - half, tx));
    const from = below ? Math.min(R * 0.3, plateY * 0.3) : h - 2;
    const end = below ? -tail : h + tail;
    const point = `M${n(base - half)} ${n(from)}L${n(tx)} ${n(end)}L${n(base + half)} ${n(from)}z`;
    const svg = (cls: string, body: string) => `<svg class="${cls}" width="${n(w)}" height="${n(h)}" aria-hidden="true">${body}</svg>`;
    const shape = (cls: string, ...ds: string[]) => ds.map((d) => `<path class="rim" d="${d}"/>`).join('') + ds.map((d) => `<path class="${cls}" d="${d}"/>`).join('');
    const edgeOf = (...ds: string[]) => `<g class="edge" transform="translate(0 3)">${ds.map((d) => `<path d="${d}"/>`).join('')}</g>`;
    if (plain) {
        const floor = h - bar / 2;
        const c = Math.min(10, w / 4); // the bottom corners
        const cup = `V${n(floor - c)}a${n(c)} ${n(c)} 0 0 0 ${n(c)} ${n(c)}H${n(w - pad - c)}a${n(c)} ${n(c)} 0 0 0 ${n(c)} ${n(-c)}`;
        const body = `M${pad} ${n(R)}a${n(R)} ${n(R)} 0 0 1 ${n(R)} ${n(-R)}H${n(w - pad - R)}a${n(R)} ${n(R)} 0 0 1 ${n(R)} ${n(R)}V${n(floor - c)}a${n(c)} ${n(c)} 0 0 1 ${n(-c)} ${n(c)}H${n(pad + c)}a${n(c)} ${n(c)} 0 0 1 ${n(-c)} ${n(-c)}z`;
        const lip = svg('wishPlate lip', `<path class="rim" d="M${pad} ${n(floor - c)}${cup}"/>`);
        return below
            ? { back: svg('wishBack', edgeOf(body) + shape('cream', body, point)), front: lip }
            : { back: svg('wishBack', edgeOf(body, point) + shape('tip', point) + shape('cream', body)), front: lip };
    }
    return below
        ? { back: svg('wishBack', shape('cream', dome, point)), front: svg('wishPlate', edgeOf(plate) + shape('plum', plate)) }
        : { back: svg('wishBack', shape('cream', dome)), front: svg('wishPlate', edgeOf(plate, point) + shape('plum', plate, point)) };
}
