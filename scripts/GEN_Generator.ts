/**
 * GEN_Generator
 * -------------
 * Solution-first puzzle generator. It never scatters boxes and machines at random and hopes;
 * it builds a working contraption first and derives the puzzle from it:
 *
 *   1. pick a template (what kind of puzzle) and a difficulty tier,
 *   2. pick the board size, the door and the starting cat(s),
 *   3. grow a reference contraption one machine at a time, ALWAYS at the end of a cat's
 *      current path, running the real simulation after every step,
 *   4. put a delivery box on the path where each cat ends up,
 *   5. the boxes' orders = exactly the cats (colour, size, fluff, count) that arrive there,
 *   6. add obstacles on tiles no cat uses (puddles under flights, walls for teleporters...),
 *   7. validate the whole level with GEN_Validate (real simulation; every piece needed),
 *   8. the player gets the reference pieces as a tray (sometimes plus a spare), the board shows
 *      none of them. The reference is kept, hidden, for validation and hints.
 *
 * Everything is driven by a seeded PRNG: the same seed and options always give the same level.
 * Attempts are bounded; a failed candidate is rejected (with a reason, for the stats) and the
 * next one is tried.
 */
import { CatAttrs, CatColor, CatForm, catKey, CatSize, CLASSIC_COLORS, hasGear, SIZES, SPOOKY_FORMS } from './DATA_Cats';
import { COMPONENTS, ComponentType, Placement } from './DATA_Components';
import { BoxDef, Difficulty, DoorDef, LevelDef, TrayItem, Want } from './DATA_Levels';
import { Board } from './SIM_Board';
import { CatTrack, simulate, SimResult } from './SIM_Run';
import { Dir, DX, DY, opposite, Side } from './SIM_Types';
import { validateLevel } from './GEN_Validate';
import { levelName, TEMPLATE_HINTS } from './GEN_Names';
import { analyzeDifficulty, DIFFICULTY } from './GEN_Difficulty';

export type Tier = Difficulty;
export type TemplateId =
    | 'directional'
    | 'obstacle'
    | 'transform'
    | 'duplicate'
    | 'branching'
    | 'specialize'
    | 'airborne'
    | 'teleport'
    | 'mixed'
    | 'chaos'
    | 'combo';

export const TEMPLATES: TemplateId[] = ['directional', 'obstacle', 'transform', 'duplicate', 'branching', 'specialize', 'airborne', 'teleport', 'mixed', 'chaos', 'combo'];

/** Machines that change a cat's looks. */
const TF: ComponentType[] = ['paint', 'chonk', 'smol', 'fluff', 'antenna', 'wings', 'cloak', 'armour', 'crown', 'converter', 'robot'];

/** Machines each template needs to exist at all. */
const TEMPLATE_NEEDS: Record<TemplateId, ComponentType[][]> = {
    directional: [['redirector']],
    obstacle: [['redirector']],
    transform: [TF],
    duplicate: [['copycat']],
    branching: [['copycat'], ['redirector']],
    specialize: [['copycat'], TF],
    airborne: [['launcher', 'fan', 'magnet']],
    teleport: [['teleporter']],
    mixed: [TF, ['redirector']],
    chaos: [[...TF, 'copycat']],
    combo: [TF, ['redirector'], ['copycat', 'launcher', 'fan', 'teleporter', 'magnet']],
};

export interface GenOptions {
    tier: Tier;
    template?: TemplateId;
    /** Machines the player knows (default: all). */
    allowed?: ComponentType[];
    /** Level id to stamp on the result. */
    id?: number;
    maxAttempts?: number;
    /** Reference pieces to aim for (overrides the tier's range). */
    pieces?: [number, number];
    /** Accept only levels whose GEN_Difficulty score lands in this band. */
    band?: [number, number];
    /** Reject levels with an obvious shortcut (default: on for medium and challenging). */
    noShortcut?: boolean;
    /** Simulations the shortcut search may spend per candidate (default DIFFICULTY.budget.generator). */
    shortcutBudget?: number;
    /** Chance of a second start spot (overrides the tier's). */
    second?: number;
    /** Board size limits (override the tier's). */
    w?: [number, number];
    h?: [number, number];
    /** Colours for starting cats and Paint Booths (default CLASSIC_COLORS). */
    palette?: CatColor[];
    /** The reference must use at least one of these machines (a world's own machines). */
    featured?: ComponentType[];
    /** ...and at least this many of them in total (default 1). */
    featuredMin?: number;
    /** A lesson: exactly these machines, no more, no fewer (a teleporter counts as its pair). */
    exact?: ComponentType[];
    /** Lessons: how many start spots (always doors, never cushions). */
    starts?: 1 | 2;
    /** Lessons: the form the starting cats come in (Magnetic Launchers need robot cats). */
    startForm?: CatForm;
    /** Lessons: how many crates / puddles to scatter. */
    obstacles?: [number, number];
}

export interface GenStats {
    attempts: number;
    rejects: Record<string, number>;
    ms: number;
}

export interface GenOutput {
    level: LevelDef | null;
    template: TemplateId;
    stats: GenStats;
}

// ------------------------------------------------------------------ PRNG

export function makeRng(seed: number): () => number {
    let a = seed >>> 0 || 0x9e3779b9;
    return () => {
        a = (a + 0x6d2b79f5) >>> 0;
        let t = a;
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

type Rng = () => number;
const ri = (r: Rng, lo: number, hi: number) => lo + Math.floor(r() * (hi - lo + 1));
const pick = <T>(r: Rng, xs: readonly T[]): T => xs[Math.floor(r() * xs.length)];
function shuffle<T>(r: Rng, xs: T[]): T[] {
    for (let i = xs.length - 1; i > 0; i--) {
        const j = Math.floor(r() * (i + 1));
        [xs[i], xs[j]] = [xs[j], xs[i]];
    }
    return xs;
}

// ------------------------------------------------------------------ public

export function templatesFor(allowed: ComponentType[]): TemplateId[] {
    return TEMPLATES.filter((t) => TEMPLATE_NEEDS[t].every((group) => group.some((c) => allowed.includes(c))));
}

/** Generate one validated level (or null after maxAttempts rejected candidates). */
export function generateLevel(seed: number, opts: GenOptions): GenOutput {
    const t0 = Date.now();
    const rng = makeRng(seed);
    // Separate stream for start-spot variety, so the main stream (layouts, machines, orders)
    // still makes the same level for a seed whenever no extra start spot is rolled.
    const startRng = makeRng((seed ^ 0x5bd1e995) >>> 0);
    const allowed = opts.allowed ?? (Object.keys(COMPONENTS) as ComponentType[]);
    // 'combo' is only picked when asked for (the world plan), so other seeds keep
    // their templates.
    const options = templatesFor(allowed).filter((t) => t !== 'combo');
    const template: TemplateId = opts.exact ? 'directional' : opts.template && templatesFor(allowed).includes(opts.template) ? opts.template : pick<TemplateId>(rng, options.length ? options : ['directional']);
    const noShortcut = opts.noShortcut ?? opts.tier !== 'easy';
    const stats: GenStats = { attempts: 0, rejects: {}, ms: 0 };
    const reject = (why: string) => (stats.rejects[why] = (stats.rejects[why] ?? 0) + 1);
    const max = opts.maxAttempts ?? 60;
    for (let i = 0; i < max; i++) {
        stats.attempts++;
        const res = attempt(rng, startRng, template, opts.tier, allowed, opts.id ?? 0, seed, opts);
        if (typeof res === 'string') {
            reject(res);
            continue;
        }
        const errs = validateLevel(res, { strict: true });
        if (errs.length) {
            reject(`invalid: ${errs[0].replace(/[@\d,.]+/g, '').trim()}`);
            continue;
        }
        if (opts.featured && res.solution.filter((p) => opts.featured!.includes(p.type)).length < (opts.featuredMin ?? 1)) {
            reject('does not feature the world machines');
            continue;
        }
        if (opts.palette) res.palette = [...opts.palette];
        if (opts.pieces && (res.solution.length < opts.pieces[0] || res.solution.length > opts.pieces[1] + 1)) {
            reject('wrong number of pieces');
            continue;
        }
        // Difficulty: no obvious shortcut (a solution clearly shorter than the reference), and
        // the score inside the requested band. Bounded search, so this stays fast.
        if (noShortcut || opts.band) {
            const d = analyzeDifficulty(res, { budget: opts.shortcutBudget ?? DIFFICULTY.budget.generator, search: noShortcut });
            if (noShortcut && d.shortcut) {
                reject('trivial: shortcut solution');
                continue;
            }
            if (opts.band && d.score < opts.band[0]) {
                reject('too easy for its band');
                continue;
            }
            if (opts.band && d.score > opts.band[1]) {
                reject('too hard for its band');
                continue;
            }
        }
        stats.ms = Date.now() - t0;
        return { level: res, template, stats };
    }
    stats.ms = Date.now() - t0;
    return { level: null, template, stats };
}

// ------------------------------------------------------------------ one candidate

type Op =
    | { kind: 'transform'; force?: ComponentType }
    | { kind: 'turn' }
    | { kind: 'launch' }
    | { kind: 'fan' }
    | { kind: 'teleport' }
    | { kind: 'copy' };

interface Recipe {
    ops: Op[];
    doorCats: number;
    shareBox: boolean;
    obstacles: number;
    airGaps: boolean;
    wall: boolean;
    /** Transforms after a copy go to different branches. */
    specialize: boolean;
}

const TIER_SIZE: Record<Tier, { pieces: [number, number]; w: [number, number]; h: [number, number]; obstacles: [number, number] }> = {
    easy: { pieces: [1, 2], w: [5, 5], h: [5, 6], obstacles: [1, 3] },
    medium: { pieces: [2, 4], w: [5, 6], h: [5, 7], obstacles: [2, 5] },
    challenging: { pieces: [4, 6], w: [6, 6], h: [6, 8], obstacles: [3, 7] },
};

function recipe(r: Rng, tpl: TemplateId, tier: Tier, allowed: ComponentType[], want?: [number, number]): Recipe {
    const [lo, hi] = want ?? TIER_SIZE[tier].pieces;
    const n = ri(r, lo, hi);
    const has = (c: ComponentType) => allowed.includes(c);
    const mover = (): Op => {
        const opts: Op[] = [{ kind: 'turn' }, { kind: 'turn' }, { kind: 'turn' }];
        if (has('launcher') || has('magnet')) opts.push({ kind: 'launch' });
        if (has('fan')) opts.push({ kind: 'fan' });
        const list = has('redirector') ? opts : opts.filter((o) => o.kind !== 'turn');
        return list.length ? pick(r, list) : { kind: 'turn' };
    };
    const T: Op = { kind: 'transform' };
    const base: Recipe = { ops: [], doorCats: 1, shareBox: false, obstacles: ri(r, ...TIER_SIZE[tier].obstacles), airGaps: false, wall: false, specialize: false };
    const fill = (k: number, f: () => Op) => Array.from({ length: Math.max(0, k) }, f);
    switch (tpl) {
        case 'directional':
            base.ops = fill(n, () => (r() < 0.75 || !has('launcher') ? { kind: 'turn' } : { kind: 'launch' }));
            break;
        case 'obstacle':
            base.ops = fill(Math.max(2, n), () => ({ kind: 'turn' }));
            base.obstacles += 3;
            break;
        case 'transform':
            base.ops = [...fill(Math.min(3, n), () => T), ...(n > 3 ? fill(n - 3, mover) : r() < 0.5 && has('redirector') ? [{ kind: 'turn' } as Op] : [])];
            break;
        case 'duplicate':
            base.ops = [{ kind: 'copy' }, ...fill(n - 1, mover)];
            base.shareBox = r() < 0.5;
            break;
        case 'branching':
            base.ops = [...fill(r() < 0.5 ? 1 : 0, mover), { kind: 'copy' }, ...fill(Math.max(1, n - 1), mover)];
            break;
        case 'specialize':
            base.ops = [{ kind: 'copy' }, T, ...(n >= 3 ? [T] : []), ...(n >= 6 ? [T] : []), ...fill(n - (n >= 6 ? 4 : 3), mover)];
            base.specialize = true;
            break;
        case 'airborne':
            base.ops = shuffle(r, [(has('launcher') || has('magnet')) && (!has('fan') || r() < 0.5) ? { kind: 'launch' } : { kind: 'fan' }, ...fill(n - 1, mover)]) as Op[];
            base.airGaps = true;
            break;
        case 'teleport':
            base.ops = [...fill(r() < 0.5 ? 1 : 0, mover), { kind: 'teleport' }, ...fill(Math.max(0, n - 2), () => (r() < 0.5 ? T : mover()))];
            base.wall = true;
            break;
        case 'mixed':
            base.ops = shuffle(r, [T, T, ...(n >= 6 ? [T] : []), ...fill(Math.max(1, n - (n >= 6 ? 3 : 2)), mover)]);
            break;
        case 'chaos':
            base.doorCats = ri(r, 2, 3);
            base.ops = [T, ...(has('copycat') && r() < 0.6 ? [{ kind: 'copy' } as Op] : []), ...fill(tier === 'easy' ? 0 : 1, () => T)];
            if (want && base.ops.length < n) base.ops.push(...fill(n - base.ops.length, () => (r() < 0.35 ? T : mover())));
            base.shareBox = true;
            base.obstacles = Math.min(base.obstacles, want ? 4 : 2);
            break;
        case 'combo': {
            // Advanced mix: a branch maker (copy / portal / flight), 2-3 different makeovers on
            // different branches, and routing in between. Never just one long straight chain.
            const special: Op[] = [];
            if (has('copycat')) special.push({ kind: 'copy' });
            const extra: Op[] = [];
            if (has('teleporter') && r() < 0.35) extra.push({ kind: 'teleport' });
            if ((has('launcher') || has('magnet')) && r() < 0.5) extra.push({ kind: 'launch' });
            else if (has('fan') && r() < 0.5) extra.push({ kind: 'fan' });
            const nT = n >= 7 ? 3 : 2;
            const used = special.length + extra.length * 1 + nT + extra.filter((o) => o.kind === 'teleport').length;
            base.ops = [...special, T, ...shuffle(r, [...fill(nT - 1, () => T), ...extra, ...fill(Math.max(1, n - used), mover)])];
            base.specialize = special.length > 0;
            base.shareBox = r() < 0.3;
            break;
        }
    }
    // Only use machines the player has met.
    base.ops = base.ops.filter((o) => o.kind !== 'copy' || has('copycat'));
    base.ops = base.ops.filter((o) => o.kind !== 'launch' || has('launcher') || has('magnet'));
    // Magnets only fling robot cats: with no Paw Launcher, make the cat a robot first.
    if (has('magnet') && !has('launcher') && has('robot') && base.ops.some((o) => o.kind === 'launch')) {
        const i = base.ops.findIndex((o) => o.kind === 'launch');
        base.ops.splice(Math.max(0, i - (r() < 0.5 ? 1 : 0)), 0, { kind: 'transform', force: 'robot' });
        base.ops = base.ops.filter((o, k) => o.kind !== 'launch' || base.ops.findIndex((q) => q.kind === 'transform' && q.force === 'robot') < k);
    }
    base.ops = base.ops.filter((o) => o.kind !== 'fan' || has('fan'));
    base.ops = base.ops.filter((o) => o.kind !== 'teleport' || has('teleporter'));
    base.ops = base.ops.filter((o) => o.kind !== 'turn' || has('redirector'));
    return base;
}

/** A lesson uses exactly the machines it is told to, in a random order along the route. */
function lessonRecipe(r: Rng, exact: ComponentType[], obstacles: [number, number]): Recipe {
    const op = (t: ComponentType): Op =>
        t === 'redirector' ? { kind: 'turn' } : t === 'launcher' || t === 'magnet' ? { kind: 'launch' } : t === 'fan' ? { kind: 'fan' } : t === 'teleporter' ? { kind: 'teleport' } : t === 'copycat' ? { kind: 'copy' } : { kind: 'transform', force: t };
    return { ops: shuffle(r, exact.map(op)), doorCats: 1, shareBox: false, obstacles: ri(r, ...obstacles), airGaps: true, wall: exact.includes('teleporter'), specialize: exact.includes('copycat') };
}

interface Path {
    /** Cats that share this exact path (same door queue). */
    cats: number[];
    track: CatTrack;
    /** Tiles walked onto in order, with the direction of travel. */
    tiles: { x: number; y: number; dir: Dir }[];
    /** Index in tiles after the last machine (or landing / teleport): the free "tail". */
    tailFrom: number;
}

/** How often a level starts its first cats on a pad inside the board / adds a second start spot. */
const START_VARIETY: Record<Tier, { pad: number; second: number }> = {
    easy: { pad: 0.1, second: 0 },
    medium: { pad: 0.25, second: 0.25 },
    challenging: { pad: 0.3, second: 0.35 },
};

/** A start pad with room to walk: at least 3 tiles ahead inside the board. */
function pickPad(r: Rng, w: number, h: number, taken: Set<string>): DoorDef | null {
    for (let k = 0; k < 20; k++) {
        const dir = Math.floor(r() * 4) as Dir;
        const x = ri(r, 0, w - 1);
        const y = ri(r, 0, h - 1);
        const ahead = dir === 0 ? w - 1 - x : dir === 2 ? x : dir === 1 ? h - 1 - y : y;
        if (ahead < 3) continue;
        if (taken.has(`${x},${y}`) || taken.has(`${x + DX[dir]},${y + DY[dir]}`)) continue;
        return { pad: { x, y }, dir, cats: [] };
    }
    return null;
}

function attempt(r: Rng, r2: Rng, tpl: TemplateId, tier: Tier, allowed: ComponentType[], id: number, seed: number, opts: GenOptions): LevelDef | string {
    const sz = TIER_SIZE[tier];
    const w = ri(r, ...(opts.w ?? sz.w));
    const h = ri(r, ...(opts.h ?? sz.h));
    const rec = opts.exact ? lessonRecipe(r, opts.exact, opts.obstacles ?? [1, 3]) : recipe(r, tpl, tier, allowed, opts.pieces);
    if (!rec.ops.length) return 'empty recipe';

    // ---- door + cats ----
    const side: Side = pick(r, ['left', 'top', 'top', 'right', 'bottom'] as Side[]);
    const along = side === 'left' || side === 'right' ? h : w;
    const at = ri(r, 1, along - 2);
    const PAL = opts.palette ?? CLASSIC_COLORS;
    const start: CatAttrs = { color: pick(r, PAL), size: pick(r, ['small', 'medium', 'medium', 'large'] as CatSize[]), ...(opts.startForm ? { form: opts.startForm } : {}) };
    const doorCats: CatAttrs[] = [];
    for (let i = 0; i < rec.doorCats; i++) {
        doorCats.push(tpl === 'chaos' && r() < 0.6 ? { color: pick(r, PAL), size: pick(r, SIZES) } : { ...start });
    }
    const doors: DoorDef[] = [{ side, at, cats: doorCats }];
    // Start-spot variety (its own random stream): sometimes the cats start on a pad inside the
    // board instead of a door, sometimes a second spot sends in another cat.
    const variety = START_VARIETY[tier];
    const wantPad = r2() < variety.pad && !opts.exact;
    const wantSecond = opts.exact ? opts.starts === 2 : rec.ops.length >= 2 && tpl !== 'teleport' && r2() < (opts.second ?? (tpl === 'chaos' && tier === 'easy' ? 0.2 : variety.second));
    if (wantPad) {
        const p = pickPad(r2, w, h, new Set());
        if (p) doors[0] = { ...p, cats: doorCats };
    }
    if (wantSecond) {
        const taken = new Set<string>();
        const tmp = new Board({ id, name: '', hint: '', layout: Array.from({ length: h }, () => Array(w).fill('.').join(' ')), doors, boxes: [], tray: [], solution: [] });
        for (const d of tmp.doors) {
            taken.add(`${d.x},${d.y}`);
            taken.add(`${d.ox},${d.oy}`);
            // keep the new spot off the first cat's opening run
            for (let k = 1; k <= 2; k++) taken.add(`${d.x + DX[d.dir] * k},${d.y + DY[d.dir] * k}`);
        }
        const cat2: CatAttrs = tpl === 'chaos' || r2() < 0.6 ? { color: pick(r2, PAL), size: pick(r2, SIZES), ...(opts.startForm ? { form: opts.startForm } : {}) } : { ...start };
        let second: DoorDef | null = null;
        if (r2() < 0.5 && !opts.exact) second = pickPad(r2, w, h, taken);
        if (!second) {
            const s2 = pick(r2, (['left', 'top', 'right', 'bottom'] as Side[]).filter((s) => s !== side));
            const along2 = s2 === 'left' || s2 === 'right' ? h : w;
            second = { side: s2, at: ri(r2, 1, along2 - 2), cats: [] };
        }
        second.cats = tpl === 'chaos' && r2() < 0.5 ? [cat2, { ...cat2 }] : [cat2];
        doors.push(second);
    }

    const grid: string[][] = Array.from({ length: h }, () => Array.from({ length: w }, () => '.'));
    const refs: Placement[] = [];
    let pairs = 0;

    const level = (boxes: BoxDef[] = []): LevelDef => ({
        id,
        name: '',
        hint: '',
        layout: grid.map((row) => row.join(' ')),
        doors: doors.map((d) => ({ ...d, cats: d.cats.map((c) => ({ ...c })) })),
        boxes,
        tray: [],
        solution: refs.map((p) => ({ ...p })),
    });
    const run = (boxes: BoxDef[] = []): { board: Board; sim: SimResult } => {
        const board = new Board(level(boxes));
        return { board, sim: simulate(board, refs) };
    };

    /** Group cats by identical tile paths, and find each path's free tail. */
    const paths = (board: Board, sim: SimResult): Path[] | string => {
        if (sim.events.some((e) => e.type === 'loop' || e.type === 'jam')) return 'loop';
        const out: Path[] = [];
        const seen = new Map<string, Path>();
        for (const c of sim.cats) {
            const tiles: Path['tiles'] = [];
            let tailFrom = 0;
            for (const m of c.moves) {
                if (m.kind === 'walk') {
                    tiles.push({ x: m.tx, y: m.ty, dir: m.dir });
                    if (refs.some((p) => p.x === m.tx && p.y === m.ty)) tailFrom = tiles.length;
                } else if (m.kind === 'fly' || m.kind === 'float' || m.kind === 'warp') {
                    // the landing tile itself is free again (a box or machine there catches the cat)
                    tiles.push({ x: m.tx, y: m.ty, dir: m.dir });
                    tailFrom = refs.some((p) => p.x === m.tx && p.y === m.ty) ? tiles.length : tiles.length - 1;
                }
            }
            // The very first tile on a door path is the doorway: never part of the tail.
            if (c.parent === null) tailFrom = Math.max(tailFrom, 1);
            const sig = tiles.map((t) => `${t.x},${t.y}`).join(' ') + `|${c.parent === null ? 'd' : 'c'}`;
            const ex = seen.get(sig);
            if (ex) ex.cats.push(c.id);
            else {
                const p: Path = { cats: [c.id], track: c, tiles, tailFrom };
                seen.set(sig, p);
                out.push(p);
            }
        }
        void board;
        return out;
    };

    /** Every tile any cat touches (walk, landing, teleport exit) and fly-over tiles. */
    const usage = (ps: Path[]) => {
        const visits = new Map<string, number>();
        for (const p of ps) for (const t of p.tiles) visits.set(`${t.x},${t.y}`, (visits.get(`${t.x},${t.y}`) ?? 0) + 1);
        return visits;
    };

    const tailOk = (ps: Path[], board: Board) =>
        ps.every((p) => {
            const tail = p.tiles.slice(p.tailFrom).filter((t) => board.inside(t.x, t.y));
            return tail.length >= 2;
        });

    // ---- grow the contraption ----
    const transformsDone: string[] = [];
    let branchTurn = 0;
    const gaps: { x: number; y: number; kind: 'fly' | 'float' }[] = [];
    let wallPair: { a: Placement; b: Placement } | null = null;
    let copied = false;

    let state = run();
    let ps = paths(state.board, state.sim);
    if (typeof ps === 'string') return ps;
    if (!tailOk(ps, state.board)) return 'door path too short';

    for (const op of rec.ops) {
        let placed = false;
        // Every (path, tail tile, direction) this machine could go on, in seeded random order.
        const cur = ps as Path[];
        const visits = usage(cur);
        const targets = copied && rec.specialize && op.kind === 'transform' && cur.length > 1 ? [cur[branchTurn % cur.length]] : cur;
        const cands: { path: Path; spot: Path['tiles'][number]; dir: Dir }[] = [];
        for (const path of targets) {
            const tail = path.tiles.slice(path.tailFrom).filter((t) => state.board.buildable(t.x, t.y) && (visits.get(`${t.x},${t.y}`) ?? 0) === 1 && !refs.some((p) => p.x === t.x && p.y === t.y));
            // keep the last tail tile free for a box
            for (const spot of tail.slice(0, Math.max(0, tail.length - 1))) {
                const turns = [((spot.dir + 1) % 4) as Dir, ((spot.dir + 3) % 4) as Dir];
                const dirs: Dir[] =
                    op.kind === 'turn' ? turns : op.kind === 'launch' || op.kind === 'fan' ? [spot.dir, ...turns] : op.kind === 'copy' ? [((spot.dir + 1) % 2) as Dir, ((spot.dir + 1) % 2) as Dir, (spot.dir % 2) as Dir] : [spot.dir];
                for (const dir of dirs) cands.push({ path, spot, dir });
            }
        }
        shuffle(r, cands);
        for (let tries = 0; tries < Math.min(48, cands.length) && !placed; tries++) {
            const { path, spot, dir: cdir } = cands[tries];
            const attrs = catAttrsAt(path.track, spot.x, spot.y);
            const added: Placement[] = [];
            switch (op.kind) {
                case 'transform': {
                    const t = op.force === 'robot' ? (attrs.form === 'robot' ? null : { type: 'robot' as ComponentType }) : pickTransform(r, attrs, op.force ? [op.force] : allowed, transformsDone, PAL);
                    if (!t) break;
                    added.push({ ...t, x: spot.x, y: spot.y, dir: 0 });
                    break;
                }
                case 'turn': {
                    added.push({ type: 'redirector', x: spot.x, y: spot.y, dir: cdir });
                    break;
                }
                case 'launch':
                case 'fan': {
                    if (op.kind === 'launch') {
                        const mag = allowed.includes('magnet') && attrs.form === 'robot' && (!allowed.includes('launcher') || r() < 0.7);
                        if (!mag && !allowed.includes('launcher')) break;
                        added.push({ type: mag ? 'magnet' : 'launcher', x: spot.x, y: spot.y, dir: cdir });
                    } else added.push({ type: 'fan', x: spot.x, y: spot.y, dir: cdir });
                    break;
                }
                case 'copy': {
                    added.push({ type: 'copycat', x: spot.x, y: spot.y, dir: cdir });
                    break;
                }
                case 'teleport': {
                    // twin somewhere no cat goes, with room to walk on in the same direction
                    const free: { x: number; y: number }[] = [];
                    for (let y = 0; y < h; y++) {
                        for (let x = 0; x < w; x++) {
                            if (!state.board.buildable(x, y) || visits.has(`${x},${y}`) || refs.some((p) => p.x === x && p.y === y)) continue;
                            if (Math.abs(x - spot.x) + Math.abs(y - spot.y) < 3) continue;
                            let room = 0;
                            for (let k = 1; k <= 3; k++) {
                                const nx = x + DX[spot.dir] * k;
                                const ny = y + DY[spot.dir] * k;
                                if (state.board.tile(nx, ny) === 'floor' && !visits.has(`${nx},${ny}`)) room++;
                                else break;
                            }
                            if (room >= 2) free.push({ x, y });
                        }
                    }
                    if (!free.length) break;
                    const q = pick(r, free);
                    const pair = pairs;
                    added.push({ type: 'teleporter', x: spot.x, y: spot.y, dir: 0, pair }, { type: 'teleporter', x: q.x, y: q.y, dir: 0, pair });
                    break;
                }
            }
            if (!added.length) continue;
            refs.push(...added);
            const next = run();
            const nps = paths(next.board, next.sim);
            const bad = typeof nps === 'string' || !tailOk(nps, next.board) || [...usage(nps).values()].some((v) => v > 1) || next.sim.cats.length > 8 || next.sim.cats.some((c) => c.end === 'wet' || c.end === 'loop');
            if (bad) {
                refs.splice(refs.length - added.length, added.length);
                continue;
            }
            // effect check: the transform really changed the cat
            if (op.kind === 'transform') {
                const after = catAttrsAt(next.sim.cats.find((c) => c.id === path.track.id) ?? path.track, -1, -1);
                if (JSON.stringify(after) === JSON.stringify(path.track.attrs)) {
                    refs.splice(refs.length - added.length, added.length);
                    continue;
                }
                transformsDone.push(added[0].type + (added[0].color ?? '') + (added[0].form ?? ''));
                branchTurn++;
            }
            if (op.kind === 'copy') copied = true;
            if (op.kind === 'teleport') {
                wallPair = { a: added[0], b: added[1] };
                pairs++;
            }
            if (op.kind === 'launch' || op.kind === 'fan') {
                const p = added[0];
                const fl = next.sim.cats.flatMap((c) => c.moves).find((m) => (m.kind === 'fly' || m.kind === 'float') && m.fx === p.x && m.fy === p.y);
                if (fl) {
                    const n = Math.abs(fl.tx - fl.fx) + Math.abs(fl.ty - fl.fy);
                    for (let k = 1; k < n; k++) gaps.push({ x: p.x + DX[fl.dir] * k, y: p.y + DY[fl.dir] * k, kind: m2k(fl.kind) });
                }
            }
            state = next;
            ps = nps as Path[];
            placed = true;
        }
        if (!placed) return `could not place ${op.kind}`;
    }

    // ---- boxes where the cats end up ----
    let final = ps as Path[];
    // With two start spots, each starting cat must meet at least one machine (no freebies).
    if (doors.length > 1 && final.some((p) => p.track.parent === null && p.tailFrom <= 1)) return 'a start spot needs no machine';
    const visits = usage(final);
    const boxes: { id: string; x: number; y: number; cats: number[] }[] = [];
    const letters = ['A', 'B', 'C', 'D'];
    for (const p of final) {
        const tail = p.tiles.slice(p.tailFrom).filter((t) => state.board.tile(t.x, t.y) === 'floor' && !state.board.isDoorway(t.x, t.y) && (visits.get(`${t.x},${t.y}`) ?? 0) === 1 && !refs.some((q) => q.x === t.x && q.y === t.y));
        if (!tail.length) return 'no room for a box';
        // mostly the last tile (the edge / in front of a crate), sometimes a bit earlier
        const spot = r() < 0.65 ? tail[tail.length - 1] : tail[Math.max(0, tail.length - 1 - ri(r, 1, Math.min(2, tail.length - 1)))];
        if (boxes.length >= letters.length) return 'too many boxes';
        boxes.push({ id: letters[boxes.length], x: spot.x, y: spot.y, cats: [...p.cats] });
    }
    // Shared box: try to steer the second path into the first box with up to two extra slides.
    if (rec.shareBox && boxes.length === 2 && allowed.includes('redirector')) {
        const merged = converge(r, boxes, final, refs, run, grid);
        if (merged) boxes.splice(1, 1);
    }
    for (const b of boxes) grid[b.y][b.x] = b.id;

    // ---- obstacles on tiles nobody uses ----
    const used = new Set<string>();
    {
        const { board, sim } = run(boxesDef(boxes, []));
        for (const c of sim.cats) for (const m of c.moves) used.add(`${m.tx},${m.ty}`), used.add(`${m.fx},${m.fy}`);
        for (const p of refs) used.add(`${p.x},${p.y}`);
        for (const d of board.doors) used.add(`${d.x},${d.y}`);
        void board;
    }
    for (const g of gaps) {
        if (used.has(`${g.x},${g.y}`) || grid[g.y]?.[g.x] !== '.') continue;
        grid[g.y][g.x] = g.kind === 'float' || r() < 0.6 ? '~' : '#';
    }
    if (rec.wall && wallPair) addWall(r, grid, wallPair.a, wallPair.b, used);
    const free: { x: number; y: number }[] = [];
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (grid[y][x] === '.' && !used.has(`${x},${y}`)) free.push({ x, y });
    shuffle(r, free);
    // prefer tiles next to the path: they make wrong guesses bonk
    free.sort((a, b) => nearPath(b, used) - nearPath(a, used));
    const nObs = Math.min(free.length, rec.obstacles);
    for (let i = 0; i < nObs; i++) {
        const f = i < nObs / 2 ? free[i] : free[Math.floor(r() * free.length)];
        if (grid[f.y][f.x] === '.') grid[f.y][f.x] = r() < 0.7 ? '#' : '~';
    }

    // ---- orders from what really arrives ----
    const { sim } = run(boxesDef(boxes, []));
    const arrivals = new Map<string, CatAttrs[]>();
    for (const c of sim.cats) {
        if (c.end !== 'delivered' || !c.box) return 'cat missed its box';
        const l = arrivals.get(c.box) ?? [];
        l.push(c.attrs);
        arrivals.set(c.box, l);
    }
    const boxDefs = boxesDef(boxes, [...arrivals.entries()]);
    if (boxDefs.some((b) => !b.wants.length)) return 'empty box';

    // ---- tray ----
    const tray = makeTray(r, refs, tier, allowed);
    const lv: LevelDef = {
        ...level(boxDefs),
        tray,
        solution: refs.map((p) => ({ ...p })),
        name: levelName(r, tpl, tier),
        hint: pick(r, TEMPLATE_HINTS[tpl]),
        difficulty: tier,
        template: tpl,
        seed,
    };
    return lv;
}

function m2k(k: string): 'fly' | 'float' {
    return k === 'float' ? 'float' : 'fly';
}

function nearPath(t: { x: number; y: number }, used: Set<string>): number {
    let n = 0;
    for (let d = 0; d < 4; d++) if (used.has(`${t.x + DX[d]},${t.y + DY[d]}`)) n++;
    return n;
}

function boxesDef(boxes: { id: string }[], arrivals: [string, CatAttrs[]][]): BoxDef[] {
    return boxes.map((b) => {
        const cats = arrivals.find(([id]) => id === b.id)?.[1] ?? [];
        const wants: Want[] = [];
        for (const a of cats) {
            const w = wants.find((x) => catKey(x) === catKey(a));
            if (w) w.count++;
            else wants.push({ color: a.color, size: a.size, ...(a.fluffy ? { fluffy: true } : {}), ...(a.form ? { form: a.form } : {}), ...(a.gear?.length ? { gear: [...a.gear] } : {}), count: 1 });
        }
        return { id: b.id, wants };
    });
}

/** The cat's looks when it reaches (x, y) (or at the end with x = -1). */
function catAttrsAt(track: CatTrack, x: number, y: number): CatAttrs {
    if (x < 0) return track.attrs;
    const m = track.moves.find((mm) => mm.tx === x && mm.ty === y && mm.kind === 'walk');
    return m ? m.attrs : track.attrs;
}

function pickTransform(r: Rng, a: CatAttrs, allowed: ComponentType[], done: string[], palette: CatColor[]): { type: ComponentType; color?: CatColor; form?: CatForm } | null {
    const opts: { type: ComponentType; color?: CatColor; form?: CatForm }[] = [];
    if (allowed.includes('paint')) for (const c of palette) if (c !== a.color) opts.push({ type: 'paint', color: c });
    if (allowed.includes('chonk') && a.size !== 'large') opts.push({ type: 'chonk' }, { type: 'chonk' });
    if (allowed.includes('smol') && a.size !== 'small') opts.push({ type: 'smol' }, { type: 'smol' });
    if (allowed.includes('fluff') && !a.fluffy) opts.push({ type: 'fluff' }, { type: 'fluff' });
    // themed makeovers count double so a world's own machines show up often
    for (const t of ['antenna', 'wings', 'cloak', 'armour', 'crown'] as ComponentType[]) {
        if (allowed.includes(t) && !hasGear(a, COMPONENTS[t].gear!)) opts.push({ type: t }, { type: t }, { type: t });
    }
    if (allowed.includes('converter')) for (const f of SPOOKY_FORMS) if (a.form !== f) opts.push({ type: 'converter', form: f }, { type: 'converter', form: f });
    if (allowed.includes('robot') && a.form !== 'robot') opts.push({ type: 'robot' }, { type: 'robot' }, { type: 'robot' });
    // variety: avoid repeating a transform already used in this level
    const fresh = opts.filter((o) => !done.includes(o.type + (o.color ?? '') + (o.form ?? '')));
    const list = fresh.length ? fresh : opts;
    return list.length ? pick(r, list) : null;
}

function makeTray(r: Rng, refs: Placement[], tier: Tier, allowed: ComponentType[]): TrayItem[] {
    const tray: TrayItem[] = [];
    for (const p of refs) {
        const slot = tray.find((t) => t.type === p.type && (p.type !== 'teleporter' || t.pair === p.pair));
        if (slot) {
            slot.count++;
            continue;
        }
        const def = COMPONENTS[p.type];
        const item: TrayItem = { type: p.type, count: 1 };
        if (def.rotations) item.dir = tier === 'easy' ? p.dir : (1 as Dir);
        // Paint Booths come unset (the player picks the colour). Keep the old random draws so
        // every seed still produces exactly the same level as before.
        if (def.colorable && tier !== 'easy' && r() >= 0.5) pick(r, CLASSIC_COLORS);
        if (p.type === 'teleporter') item.pair = p.pair;
        tray.push(item);
    }
    // Easy levels with one directional piece: give it already pointing the right way only
    // sometimes, so rotating stays part of the game.
    if (tier !== 'easy' && allowed.includes('redirector') && r() < 0.35) {
        const s = tray.find((t) => t.type === 'redirector');
        if (s) s.count++;
        else tray.push({ type: 'redirector', count: 1, dir: 1 });
    }
    const order = ['redirector', 'launcher', 'magnet', 'fan', 'teleporter', 'copycat', 'paint', 'chonk', 'smol', 'fluff', 'antenna', 'wings', 'cloak', 'converter', 'robot', 'armour', 'crown'];
    return tray.sort((a, b) => order.indexOf(a.type) - order.indexOf(b.type) || (a.pair ?? 0) - (b.pair ?? 0));
}

/**
 * Steer path B into box A with one or two extra slides on B's tail (tried in a fixed order
 * from the seeded RNG). Returns true and keeps the slides when it works.
 */
function converge(
    r: Rng,
    boxes: { id: string; x: number; y: number; cats: number[] }[],
    ps: Path[],
    refs: Placement[],
    run: (b?: BoxDef[]) => { board: Board; sim: SimResult },
    grid: string[][],
): boolean {
    const A = boxes[0];
    const pathB = ps.find((p) => p.cats.includes(boxes[1].cats[0]));
    if (!pathB) return false;
    grid[A.y][A.x] = 'A';
    const def: BoxDef[] = [{ id: 'A', wants: [] }];
    const occupied = (x: number, y: number) => refs.some((p) => p.x === x && p.y === y);
    const lands = () => {
        const { sim } = run(def);
        return sim.cats.every((c) => c.end === 'delivered' && c.box === 'A') && !sim.events.some((e) => e.type === 'loop');
    };
    const tail = pathB.tiles.slice(pathB.tailFrom);
    const { board } = run(def);
    const cands = shuffle(
        r,
        tail.filter((t) => board.buildable(t.x, t.y) && !occupied(t.x, t.y)),
    );
    for (const t1 of cands.slice(0, 6)) {
        for (const d1 of [((t1.dir + 1) % 4) as Dir, ((t1.dir + 3) % 4) as Dir]) {
            refs.push({ type: 'redirector', x: t1.x, y: t1.y, dir: d1 });
            if (lands()) return true;
            // second slide somewhere along the new leg
            for (let k = 1; k <= 4; k++) {
                const x = t1.x + DX[d1] * k;
                const y = t1.y + DY[d1] * k;
                if (!board.buildable(x, y) || occupied(x, y)) break;
                for (const d2 of [((d1 + 1) % 4) as Dir, ((d1 + 3) % 4) as Dir]) {
                    refs.push({ type: 'redirector', x, y, dir: d2 });
                    if (lands()) return true;
                    refs.pop();
                }
            }
            refs.pop();
        }
    }
    grid[A.y][A.x] = '.';
    void opposite;
    return false;
}

/** A full row / column of crates or puddles between the two portals, on tiles nobody uses. */
function addWall(r: Rng, grid: string[][], a: Placement, b: Placement, used: Set<string>): void {
    const h = grid.length;
    const w = grid[0].length;
    const lines: { horiz: boolean; i: number }[] = [];
    for (let y = Math.min(a.y, b.y) + 1; y < Math.max(a.y, b.y); y++) lines.push({ horiz: true, i: y });
    for (let x = Math.min(a.x, b.x) + 1; x < Math.max(a.x, b.x); x++) lines.push({ horiz: false, i: x });
    shuffle(r, lines);
    for (const ln of lines) {
        const cells = ln.horiz ? Array.from({ length: w }, (_, x) => ({ x, y: ln.i })) : Array.from({ length: h }, (_, y) => ({ x: ln.i, y }));
        if (cells.every((c) => grid[c.y][c.x] !== '.' ? grid[c.y][c.x] === '#' || grid[c.y][c.x] === '~' : !used.has(`${c.x},${c.y}`))) {
            const ch = r() < 0.5 ? '#' : '~';
            for (const c of cells) if (grid[c.y][c.x] === '.') grid[c.y][c.x] = ch;
            return;
        }
    }
}
