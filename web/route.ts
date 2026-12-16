/**
 * The dotted route preview, worked out from probe runs of the real simulation. No drawing here, so
 * tools/route-check.ts can compare it with what really happens on every level.
 *
 * Points are in tiles (feet on the ground) with the cat's height above them; render.ts uses the
 * same curves for the flying cats, so the dots lie on the path the cat will take.
 *
 * A flight ends on the tile the cat lands on: the preview never runs on past it.
 */
import type { CatAttrs } from '../scripts/DATA_Cats';
import { COMPONENTS, ComponentType, Placement } from '../scripts/DATA_Components';
import type { Board } from '../scripts/SIM_Board';
import { CatTrack, simulate, SimResult } from '../scripts/SIM_Run';
import { Dir, DX, DY } from '../scripts/SIM_Types';

/** Height of a launched cat at the top of its flight / of a floating cat (tiles). */
export const FLY_LIFT = 1.35;
export const FLOAT_LIFT = 0.5;
/** Tiles of walking the preview shows past a machine (a hint, not the whole answer). */
const WALK_TILES = 5;

export interface RoutePoint {
    x: number;
    y: number;
    /** Height above the ground, in sprite sizes. */
    lift: number;
}

/** land: touches down here. bad: ends badly here. target: a machine or box takes over. more: walks on. warp: into a portal. */
export type RouteEnd = 'land' | 'bad' | 'target' | 'more' | 'warp';

export interface RouteLeg {
    pts: RoutePoint[];
    end: RouteEnd;
    dir: Dir;
    /** This leg is (or ends with) a flight. */
    flight: boolean;
}

export const easeInOut = (u: number) => (u < 0.5 ? 2 * u * u : 1 - (-2 * u + 2) ** 2 / 2);

/** Where a launched cat is, u = 0..1 through its flight. */
export function flyAt(u: number): { along: number; lift: number } {
    return { along: easeInOut(u), lift: Math.sin(u * Math.PI) * FLY_LIFT };
}

/** Where a floating cat is, u = 0..1 (the caller adds its wobble). */
export function floatAt(u: number): { along: number; lift: number } {
    return { along: u, lift: FLOAT_LIFT * Math.min(1, u * 5, (1 - u) * 5) };
}

/** Machines that carry a cat through the air. */
export const carries = (t: ComponentType) => t === 'launcher' || t === 'magnet' || t === 'fan';

/**
 * Runs a virtual cat from one machine. It looks like the cat that will really get there (its wings
 * or form can change the route); when none does yet, like the first cat of the level.
 */
export function probeRoute(board: Board, others: Placement[], src: Placement): SimResult | null {
    if (!COMPONENTS[src.type].rotations) return null;
    const all = [...others, src];
    let attrs: CatAttrs = board.doors[0].cats[0];
    for (const c of simulate(board, all).cats) {
        const m = c.moves.find((k) => k.tx === src.x && k.ty === src.y && k.kind !== 'hold');
        if (m) {
            attrs = m.attrs;
            break;
        }
    }
    // A magnet only does something to robot cats, so that is the flight worth showing.
    if (src.type === 'magnet') attrs = { ...attrs, form: 'robot' };
    // Copycat: probe from the side so both exits show.
    const dir = src.type === 'copycat' ? (((src.dir % 2) + 1) as Dir) : src.dir;
    return simulate(board, all, { probe: { x: src.x, y: src.y, dir, attrs } });
}

/** The dotted legs for one probe cat leaving (x, y). `stops` are the other machines. */
export function routeLegs(tr: CatTrack, x: number, y: number, board: Board, stops: Placement[]): RouteLeg[] {
    const legs: RouteLeg[] = [];
    let pts: RoutePoint[] = [{ x, y, lift: 0 }];
    let dir: Dir = tr.moves[0]?.dir ?? 0;
    const close = (end: RouteEnd, flight = false) => {
        legs.push({ pts, end, dir, flight });
        return legs;
    };
    let tiles = 0;
    for (let i = 0; i < tr.moves.length; i++) {
        const m = tr.moves[i];
        if (m.kind === 'hold') continue;
        dir = m.dir;
        if (m.kind === 'bump' || m.kind === 'splash') {
            pts.push({ x: m.fx + DX[m.dir] * 0.45, y: m.fy + DY[m.dir] * 0.45, lift: 0 });
            return close('bad');
        }
        if (m.kind === 'hop') return close('target');
        if (m.kind === 'warp') {
            // the route breaks: this leg ends in the portal, the next starts at its twin
            close('warp');
            pts = [{ x: m.tx, y: m.ty, lift: 0 }];
            continue;
        }
        if (m.kind === 'fly' || m.kind === 'float') {
            const at = m.kind === 'fly' ? flyAt : floatAt;
            const n = 24;
            const edge = 0.65; // a cat thrown off the board: stop just past the edge, where it can still be seen
            for (let k = 1; k <= n; k++) {
                const p = at(k / n);
                pts.push({ x: m.fx + (m.tx - m.fx) * p.along, y: m.fy + (m.ty - m.fy) * p.along, lift: k === n ? 0 : p.lift });
                const q = pts[pts.length - 1];
                if (q.x <= -edge || q.y <= -edge || q.x >= board.w - 1 + edge || q.y >= board.h - 1 + edge) return close('bad', true);
            }
            const failed = i === tr.moves.length - 1 && (tr.end === 'bonk' || tr.end === 'wet' || tr.end === 'lost');
            return close(failed ? 'bad' : 'land', true);
        }
        pts.push({ x: m.tx, y: m.ty, lift: 0 });
        tiles++;
        if (!board.inside(m.tx, m.ty)) return close('bad');
        if (board.tile(m.tx, m.ty) === 'box' || stops.some((p) => p.x === m.tx && p.y === m.ty)) return close('target');
        if (tiles >= WALK_TILES) return close('more');
    }
    return close(tr.end === 'delivered' ? 'target' : tr.end === 'loop' ? 'more' : 'bad');
}
