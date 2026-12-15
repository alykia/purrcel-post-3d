/**
 * GEN_Difficulty
 * --------------
 * Estimates how hard a level really is, for hand-made and generated levels alike, so the campaign
 * can follow a real curve and the generator can reject puzzles that are easier than they look.
 *
 * It never trusts the size of the reference solution alone. It:
 *   - runs the reference solution through the real simulation and reads what actually happens
 *     (transformations, copies, teleports, how many different cats end up in how many boxes,
 *     machines shared by several cats, start spots),
 *   - runs a bounded solution search (GEN_Search) to look for SHORTCUTS: a solution with clearly
 *     fewer pieces than the reference. The search is bounded, so it can miss a shortcut; it only
 *     reports what it found or proved, never a minimum it did not establish.
 *
 * All weights, the campaign curve and the shortcut rules live in DIFFICULTY (below), in one place.
 */
import { COMPONENTS, isTransformer, Placement } from './DATA_Components';
import { catKey } from './DATA_Cats';
import { LevelDef } from './DATA_Levels';
import { Board } from './SIM_Board';
import { searchSolutions } from './GEN_Search';
import { simulate } from './SIM_Run';

export const DIFFICULTY = {
    /** Score weights. A piece the puzzle really needs is worth 1. */
    weights: {
        piece: 1,
        transform: 0.6, // a change of colour / size / fluff the cats must get
        copy: 0.8, // a copycat: branching paths
        portal: 0.6, // a teleporter pair
        aimed: 0.25, // a machine whose direction matters (slide, paw, fan, copycat)
        paint: 0.25, // a paint colour the player must choose
        startSpot: 0.8, // each start spot after the first
        box: 0.6, // each box after the first
        outcome: 0.5, // each different kind of delivered cat after the first
        shared: 0.8, // a machine several cats from different places must share
        spare: 0.3, // a spare piece in the tray that the reference does not use (decoy / choice)
        obstacle: 0.12, // a crate / puddle right next to the cats' route (max 8 counted)
    },
    /** Shortcut rule: a found solution this many pieces shorter than the reference is "obvious". */
    shortcutGap: 2,
    /** Search budgets (simulations). */
    budget: { report: 20_000, generator: 20_000 },
    /**
     * The campaign curve: for each block of levels, the reference pieces we aim for and the score
     * band a level there should land in (spectacle / breather levels may sit a band lower).
     */
    curve: [
        { from: 1, to: 5, pieces: [1, 2], score: [1, 5] }, // level 5 already combines two makeovers
        { from: 6, to: 12, pieces: [2, 3], score: [1.4, 7.5] }, // introductions: one new machine each, plus a spectacle
        { from: 13, to: 20, pieces: [3, 4], score: [4.5, 8] },
        { from: 21, to: 30, pieces: [4, 5], score: [6, 10] },
        { from: 31, to: 40, pieces: [5, 7], score: [8, 13] },
        { from: 41, to: 49, pieces: [6, 9], score: [10, 16] },
        { from: 50, to: 50, pieces: [8, 14], score: [13, 24] },
    ] as { from: number; to: number; pieces: [number, number]; score: [number, number] }[],
};

export interface DifficultyReport {
    pieces: number;
    fixed: number;
    transforms: number;
    copies: number;
    portals: number;
    aimed: number;
    paints: number;
    startSpots: number;
    startCats: number;
    deliveredCats: number;
    boxes: number;
    outcomes: number;
    shared: number;
    spares: number;
    obstaclesNearRoute: number;
    /** Fewest pieces among solutions the bounded search found (Infinity: none found). */
    searchMin: number;
    /** Placement steps the search fully cleared (proven: no solution in that many). */
    searchCleared: number;
    searchCapped: boolean;
    sims: number;
    /** A clearly shorter solution exists. */
    shortcut: boolean;
    /** Pieces the puzzle needs, as far as we know (reference, or a found shorter solution). */
    needed: number;
    score: number;
}

export function curveFor(levelNo: number) {
    const c = DIFFICULTY.curve.find((b) => levelNo >= b.from && levelNo <= b.to);
    return c ?? DIFFICULTY.curve[DIFFICULTY.curve.length - 2];
}

export function analyzeDifficulty(lv: LevelDef, opts: { budget?: number; search?: boolean } = {}): DifficultyReport {
    const board = new Board(lv);
    const fixed = lv.fixed ?? [];
    const sol = lv.solution;
    const sim = simulate(board, [...fixed, ...sol]);
    const W = DIFFICULTY.weights;

    const count = (f: (p: Placement) => boolean) => sol.filter(f).length;
    const transforms = count((p) => isTransformer(p.type));
    const copies = count((p) => p.type === 'copycat');
    const portals = count((p) => p.type === 'teleporter') / 2;
    const aimed = count((p) => COMPONENTS[p.type].rotations > 1);
    const paints = count((p) => p.type === 'paint');
    const startSpots = board.doors.length;
    const startCats = board.doors.reduce((n, d) => n + d.cats.length, 0);
    const delivered = sim.cats.filter((c) => c.end === 'delivered');
    const outcomes = new Set(delivered.map((c) => catKey(c.attrs) + '@' + c.box)).size;

    // Machines used by cats that came from different start spots (or copies of different cats).
    const rootOf = (id: number): number => {
        let c = sim.cats.find((k) => k.id === id);
        while (c && c.parent !== null) c = sim.cats.find((k) => k.id === c!.parent);
        return c?.id ?? id;
    };
    const doorOf = new Map<number, string>();
    for (const c of sim.cats) {
        if (c.parent !== null) continue;
        const m0 = c.moves[0];
        doorOf.set(c.id, `${m0?.fx},${m0?.fy}`);
    }
    let shared = 0;
    for (const p of [...fixed, ...sol]) {
        const users = new Set<string>();
        for (const c of sim.cats) {
            if (c.moves.some((m) => m.tx === p.x && m.ty === p.y)) users.add(doorOf.get(rootOf(c.id)) ?? '?');
        }
        if (users.size > 1) shared++;
    }

    // Spare pieces: tray count minus what the reference uses.
    const trayTotal = lv.tray.reduce((n, t) => n + t.count, 0);
    const spares = Math.max(0, trayTotal - sol.length);

    // Obstacles right next to the route (they make wrong guesses bonk / splash).
    const route = new Set<string>();
    for (const c of sim.cats) for (const m of c.moves) route.add(`${m.tx},${m.ty}`);
    let obstaclesNearRoute = 0;
    for (let y = 0; y < board.h; y++) {
        for (let x = 0; x < board.w; x++) {
            if (board.tiles[y][x] === 'floor') continue;
            if ([[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => route.has(`${x + dx},${y + dy}`))) obstaclesNearRoute++;
        }
    }

    let searchMin = Infinity;
    let searchCleared = -1;
    let searchCapped = false;
    let sims = 0;
    if (opts.search !== false) {
        // Look for anything clearly shorter than the reference.
        const maxSteps = Math.max(0, sol.length - DIFFICULTY.shortcutGap);
        const r = searchSolutions(lv, board, { budget: opts.budget ?? DIFFICULTY.budget.report, maxSteps, firstOnly: true, maxLayer: 60_000 });
        searchMin = r.minPieces;
        searchCleared = r.clearedSteps;
        searchCapped = r.capped;
        sims = r.sims;
    }
    const shortcut = isFinite(searchMin) && searchMin <= sol.length - DIFFICULTY.shortcutGap;
    const needed = Math.min(sol.length, searchMin);
    // A shortcut also makes the reference's extra machines meaningless: scale the rest down.
    const k = sol.length ? needed / sol.length : 1;

    const score =
        W.piece * needed +
        k *
            (W.transform * transforms +
                W.copy * copies +
                W.portal * portals +
                W.aimed * aimed +
                W.paint * paints +
                W.shared * shared) +
        W.startSpot * (startSpots - 1) +
        W.box * (lv.boxes.length - 1) +
        W.outcome * Math.max(0, outcomes - 1) +
        W.spare * spares +
        W.obstacle * Math.min(8, obstaclesNearRoute);

    return {
        pieces: sol.length,
        fixed: fixed.length,
        transforms,
        copies,
        portals,
        aimed,
        paints,
        startSpots,
        startCats,
        deliveredCats: delivered.length,
        boxes: lv.boxes.length,
        outcomes,
        shared,
        spares,
        obstaclesNearRoute,
        searchMin,
        searchCleared,
        searchCapped,
        sims,
        shortcut,
        needed,
        score: Math.round(score * 10) / 10,
    };
}
