/**
 * GEN_Validate
 * ------------
 * One validator for every level, hand-made or generated, using the REAL simulation (SIM_Run),
 * never a simplified model. tools/levels.ts runs it on the campaign, the generator runs it on
 * every candidate before a player can see it.
 *
 * A level is valid when:
 *   - the layout parses and fits one phone screen, and is not too crowded to play on a phone,
 *   - fixed machines and the reference solution sit on legal tiles, never overlapping,
 *   - the reference solution only uses pieces from the tray,
 *   - running it delivers EVERY cat to a box that wanted it (no strays, loops or jams),
 *     well within the internal tick limit,
 *   - the empty board (fixed machines only) fails, so there is a puzzle at all,
 *   - (strict) every reference piece matters: taking any one out breaks the delivery.
 */
import { MAX_TICKS, Placement } from './DATA_Components';
import { LevelDef } from './DATA_Levels';
import { Board } from './SIM_Board';
import { simulate } from './SIM_Run';

/** Largest board that still reads well on a portrait phone. */
export const MAX_W = 7;
export const MAX_H = 8;
/**
 * Most of a board that may be taken up (crates, puddles, boxes, cushions, bolted machines and the
 * reference machines), so there is always room to see the cats and move pieces with a thumb.
 */
export const MAX_FILL = 0.5;

/** Share of the board's tiles in use (see MAX_FILL). */
export function boardFill(lv: LevelDef, board: Board): number {
    let used = 0;
    for (let y = 0; y < board.h; y++) for (let x = 0; x < board.w; x++) if (board.tiles[y][x] !== 'floor') used++;
    used += board.boxes.length + board.doors.filter((d) => d.isPad).length + (lv.fixed?.length ?? 0) + lv.solution.length;
    return used / (board.w * board.h);
}

export interface ValidateOptions {
    /** Also require every reference piece to be needed. */
    strict?: boolean;
}

export function validateLevel(lv: LevelDef, opts: ValidateOptions = {}): string[] {
    const errs: string[] = [];
    let board: Board;
    try {
        board = new Board(lv);
    } catch (e) {
        return [`layout: ${(e as Error).message}`];
    }
    if (board.w > MAX_W || board.h > MAX_H) errs.push(`board ${board.w}x${board.h} is too big for one screen`);
    if (!lv.doors.length) errs.push('no doors');
    const fill = boardFill(lv, board);
    if (fill > MAX_FILL + 1e-9) errs.push(`board too crowded (${Math.round(fill * 100)}% full)`);
    const fixed = (lv.fixed ?? []).map((p) => ({ ...p, fixed: true }));
    const all = [...fixed, ...lv.solution];
    errs.push(...board.checkPlacements(all).map((e) => `placement: ${e}`));
    errs.push(...trayProblems(lv));
    // The player always picks paint colours: a tray must never hand out a pre-set one.
    if (lv.tray.some((t) => 'color' in t)) errs.push('tray presets a paint colour');
    if (lv.tray.some((t) => 'form' in t)) errs.push('tray presets a converter form');
    if (lv.palette) for (const p of all) if (p.color && !lv.palette.includes(p.color)) errs.push(`paint colour ${p.color} is not in the level palette`);

    const sol = simulate(board, all);
    if (!sol.outcome.success) errs.push(`reference solution fails: ${sol.outcome.fail?.kind}`);
    else {
        if (sol.outcome.strays > 0) errs.push(`reference leaves ${sol.outcome.strays} stray cat(s)`);
        if (sol.events.some((e) => e.type === 'jam' || e.type === 'loop')) errs.push('reference jams or loops');
        if (sol.tEnd > MAX_TICKS * 0.8) errs.push(`reference too long (${sol.tEnd.toFixed(1)} ticks)`);
    }
    if (simulate(board, fixed).outcome.success) errs.push('empty board already succeeds');
    if (opts.strict && sol.outcome.success) {
        lv.solution.forEach((p, i) => {
            const without = [...fixed, ...lv.solution.filter((_, j) => j !== i)];
            if (simulate(board, without).outcome.success) errs.push(`reference piece ${p.type}@${p.x},${p.y} is not needed`);
        });
    }
    return errs;
}

/** The reference solution must fit in the tray (teleporters per pair). */
export function trayProblems(lv: LevelDef): string[] {
    const errs: string[] = [];
    const slot = (p: Placement) => lv.tray.findIndex((t) => t.type === p.type && (p.type !== 'teleporter' || (t.pair ?? 0) === (p.pair ?? 0)));
    const used = lv.tray.map(() => 0);
    for (const p of lv.solution) {
        const i = slot(p);
        if (i < 0) errs.push(`solution uses ${p.type}${p.pair !== undefined ? ` pair ${p.pair}` : ''}, not in tray`);
        else used[i]++;
    }
    // Several tray slots of the same type (e.g. two paint colours) pool together.
    const byKey = new Map<string, { have: number; need: number }>();
    lv.tray.forEach((t, i) => {
        const k = t.type === 'teleporter' ? `${t.type}#${t.pair ?? 0}` : t.type;
        const e = byKey.get(k) ?? { have: 0, need: 0 };
        e.have += t.count;
        byKey.set(k, e);
        void i;
    });
    for (const p of lv.solution) {
        const k = p.type === 'teleporter' ? `${p.type}#${p.pair ?? 0}` : p.type;
        const e = byKey.get(k);
        if (e) e.need++;
    }
    for (const [k, e] of byKey) if (e.need > e.have) errs.push(`solution uses ${e.need} ${k}, tray has ${e.have}`);
    return errs;
}
