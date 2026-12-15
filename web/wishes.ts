/**
 * Wishes: each delivery spot dreams of the cats it wants, in a thought bubble beside it. The
 * bubbles never take input (taps fall through to the board). Each finds the emptiest side of its
 * spot when the level opens, clear of obstacles and start spots, and stays there.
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
    /** Bubble size. */
    w: number;
    h: number;
}

/** Best place for every bubble inside `area`; tries every order so the last one isn't squeezed. */
export function placeWishes(spots: WishSpot[], avoid: Avoid[], area: Rect): Rect[] {
    let best: { cost: number; out: Rect[] } | null = null;
    for (const order of orders(spots.length)) {
        const out: Rect[] = [];
        const taken: Avoid[] = [];
        let cost = 0;
        for (const i of order) {
            const p = placeOne(spots[i], [...avoid, ...taken], area);
            out[i] = p.r;
            cost += p.cost;
            taken.push({ ...p.r, cost: 30 });
        }
        if (!best || cost < best.cost - 1e-6) best = { cost, out };
    }
    return best?.out ?? [];
}

function placeOne(s: WishSpot, avoid: Avoid[], area: Rect): { r: Rect; cost: number } {
    const { spot } = s;
    const tile = spot.w * spot.h;
    const cx = spot.x + spot.w / 2;
    const cy = spot.y + spot.h / 2;
    const score = (r: Rect): number => {
        const gap = Math.hypot(r.x + r.w / 2 - cx, (r.y + r.h / 2 - cy) * (spot.w / spot.h)) / spot.w;
        // above reads most naturally as a thought
        return coverCost(r, avoid, tile) + gap * 0.45 + (r.y + r.h / 2 > cy ? 0.25 : 0);
    };
    let best: { r: Rect; cost: number } | null = null;
    const nx = 14;
    const ny = 18;
    const rx = spot.w * 0.5 + s.w * 0.75;
    const ry = spot.h * 0.5 + s.h * 1.3;
    for (let i = 0; i <= nx; i++) {
        for (let j = 0; j <= ny; j++) {
            const x = cx + rx * ((i / nx) * 2 - 1) - s.w / 2;
            const y = cy + ry * ((j / ny) * 2 - 1) - s.h / 2;
            const r = {
                x: Math.max(area.x, Math.min(area.x + area.w - s.w, x)),
                y: Math.max(area.y, Math.min(area.y + area.h - s.h, y)),
                w: s.w,
                h: s.h,
            };
            // never over its own spot
            if (overlap(r, { x: spot.x + spot.w * 0.08, y: spot.y - spot.h * 0.05, w: spot.w * 0.84, h: spot.h * 0.95 }) > 0) continue;
            const cost = score(r);
            if (!best || cost < best.cost) best = { r, cost };
        }
    }
    if (!best) return { r: { x: area.x, y: area.y, w: s.w, h: s.h }, cost: 99 };
    return best;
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

/** A puffy cloud of w x h px as SVG. */
export function cloudSvg(w: number, h: number): string {
    const puffs: [number, number, number][] = [];
    const r = h * 0.27;
    const along = Math.max(3, Math.round(w / (r * 1.35)));
    for (let i = 0; i < along; i++) {
        const u = i / (along - 1);
        const x = r + 3 + (w - 2 * r - 6) * u;
        const bulge = Math.sin(u * Math.PI) * h * 0.06;
        puffs.push([x, r + h * 0.11 - bulge, r * (i % 2 ? 1.08 : 0.96)]);
        puffs.push([x, h - r - h * 0.11 + bulge, r * (i % 2 ? 0.96 : 1.08)]);
    }
    const sr = h * 0.25;
    puffs.push([sr + 2, h / 2, sr], [w - sr - 2, h / 2, sr]);
    const body = (g: number) => puffs.map(([x, y, q]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(q + g).toFixed(1)}"/>`).join('') + `<rect x="${r}" y="${h * 0.2}" width="${w - 2 * r}" height="${h * 0.6}"/>`;
    return `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true"><g class="rim">${body(1.8)}</g><g class="puff">${body(0)}</g></svg>`;
}
