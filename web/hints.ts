/**
 * Hints: what the helper cat may say when the player is stuck. No DOM here.
 *
 * The rule: a level has a few hints (hintCount), and each one has to be earned with a try that
 * failed and went differently from the tries already used. They go from gentle to strong:
 *   1. why    what went wrong in the last try,
 *   2. what   which machine could help,
 *   3. where  one spot on the board (big levels have two of these).
 * They never finish a level: when a single change is left, only its row is given away, and the
 * one- and two-machine levels never get a "where".
 *
 * A level can have other solutions than the reference one. So plan() first looks for a way to
 * finish from what the player has built, and only then falls back on the reference, worded as
 * "my version".
 */
import { CatAttrs, CatColor, CLASSIC_COLORS, COLOR_LABEL, FORM_LABEL, GEAR_LABEL, catKey } from '../scripts/DATA_Cats';
import { COMPONENTS, ComponentType, Placement } from '../scripts/DATA_Components';
import { LevelDef } from '../scripts/DATA_Levels';
import { HINT_LINES as SAY } from '../scripts/DATA_Messages';
import { machineName, WorldDef } from '../scripts/DATA_Worlds';
import { searchSolutions, variants } from '../scripts/GEN_Search';
import { Board } from '../scripts/SIM_Board';
import { FailKind, SimResult, simulate } from '../scripts/SIM_Run';

export interface Hint {
    text: string;
    /** The tile (or its row) the cat points at. */
    cell?: { x: number; y: number };
    /** A machine to outline on the board. */
    spot?: Placement;
    /** The machine it is about. */
    machine?: ComponentType;
}

/** What is remembered about a level's hints (saved; forgotten when the level is solved). */
export interface HintRecord {
    used: number;
    /** The tries (runKey) that were already paid for with a hint. */
    spent: string[];
    /** The latest hint, and the board (boardKey) it was about. */
    last?: Hint & { board: string };
}

/** The helpers a hint needs to know about the level being played. */
export interface HintScene {
    level: LevelDef;
    board: Board;
    world: WorldDef;
    /** Everything on the board now, fixed machines included. */
    placements: Placement[];
    /** The last failed try. */
    sim: SimResult;
}

/** Placements that count as one step: a pair of portals is one. */
function steps(list: Placement[]): number {
    const portals = list.filter((p) => p.type === 'teleporter');
    return list.length - portals.length + new Set(portals.map((p) => p.pair ?? 0)).size;
}

/** How many hints a level has. */
export function hintCount(level: LevelDef): number {
    const n = steps(level.solution);
    return n <= 2 ? n : n <= 5 ? 3 : 4;
}

function digest(s: string): string {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
    return (h >>> 0).toString(36);
}

/** The same key = the cats did exactly the same thing (moving a machine nobody meets changes nothing). */
export function runKey(sim: SimResult): string {
    return digest(sim.cats.map((c) => `${c.end}:${c.moves.map((m) => `${m.kind}${m.tx},${m.ty},${catKey(m.attrs)}`).join(';')}`).join('/'));
}

export function boardKey(placements: Placement[]): string {
    const one = (p: Placement) => `${p.type}${p.x},${p.y},${p.dir},${p.color ?? ''},${p.form ?? ''},${p.pair ?? ''}`;
    return digest(placements.filter((p) => !p.fixed).map(one).sort().join(' '));
}

/** Is this piece already where (and how) the solution has it? */
export function matches(ref: Placement, p: Placement): boolean {
    if (p.type !== ref.type || p.x !== ref.x || p.y !== ref.y) return false;
    const def = COMPONENTS[ref.type];
    if (def.rotations === 4 && p.dir !== ref.dir) return false;
    if (def.rotations === 2 && p.dir % 2 !== ref.dir % 2) return false;
    if (def.colorable && p.color !== ref.color) return false;
    if (def.formable && p.form !== ref.form) return false;
    if (ref.type === 'teleporter' && (p.pair ?? 0) !== (ref.pair ?? 0)) return false;
    return true;
}

// ---------------------------------------------------------------------- 1. why

const AIRBORNE: ComponentType[] = ['launcher', 'fan', 'teleporter', 'magnet'];

/** What went wrong in a failed try, in the words of someone who watched it. Reveals nothing. */
export function diagnose(s: HintScene): Hint {
    const { board, world, sim, level } = s;
    const name = (t: ComponentType) => machineName(world, t, COMPONENTS[t].name);
    // a machine that did nothing because its colour or spell was never picked
    const blank = sim.events.find((e) => (e.type === 'paint' && !e.color) || (e.type === 'form' && !e.form));
    if (blank) return { text: blank.type === 'paint' ? SAY.noPaint(name('paint')) : SAY.noSpell(name('converter')), cell: { x: blank.x, y: blank.y } };

    const f = sim.outcome.fail!;
    const cell = { x: Math.max(0, Math.min(board.w - 1, f.x)), y: Math.max(0, Math.min(board.h - 1, f.y)) };
    const spot = (id: string) => `${world.destName} ${id}`;
    const over = level.tray.some((t) => AIRBORNE.includes(t.type));
    const at = (text: string): Hint => ({ text, cell });
    switch (f.kind) {
        case 'bonk':
            return at(SAY.bonk(over));
        case 'wet':
            return at(SAY.wet(over));
        case 'lost':
            return at(SAY.lost);
        case 'loop':
            return at(SAY.loop);
        case 'overfull':
            return at(SAY.overfull(spot(f.box!)));
        case 'missing': {
            const wanted = board.boxes.reduce((n, b) => n + b.wants.reduce((m, w) => m + w.count, 0), 0);
            if (wanted > sim.cats.length) return at(SAY.tooFew(wanted, sim.cats.length));
            const got = sim.events.some((e) => e.type === 'deliver' && e.box === f.box);
            return at(got ? SAY.waiting(spot(f.box!)) : SAY.nobody(spot(f.box!)));
        }
        case 'wrongBox': {
            const c = sim.cats.find((k) => k.id === f.cat)!;
            const home = board.boxes.find((b) => b.id !== f.box && b.wants.some((w) => catKey(w) === catKey(c.attrs)));
            return at(home ? SAY.wrongBox(spot(home.id)) : SAY.overfull(spot(f.box!)));
        }
        default: {
            // the wrong looks: compare with the order it came closest to
            const c = sim.cats.find((k) => k.id === f.cat)!;
            const b = board.boxes.find((k) => k.id === f.box)!;
            const best = b.wants.map((w) => looks(w, c.attrs)).sort((p, q) => p.length - q.length)[0];
            return at(SAY.looks(spot(b.id), best[0].want, best[0].got, best.length > 1));
        }
    }
}

/** Every way a cat differs from an order, as "should be ..., not ...". */
function looks(w: CatAttrs, a: CatAttrs): { want: string; got: string }[] {
    const out: { want: string; got: string }[] = [];
    if (w.color !== a.color) out.push({ want: COLOR_LABEL[w.color].toLowerCase(), got: COLOR_LABEL[a.color].toLowerCase() });
    if (w.size !== a.size) out.push({ want: w.size, got: a.size });
    if (!!w.fluffy !== !!a.fluffy) out.push(w.fluffy ? { want: 'fluffy', got: 'smooth' } : { want: 'smooth', got: 'fluffy' });
    if (w.form !== a.form) {
        const form = (x: CatAttrs) => (x.form ? `a ${FORM_LABEL[x.form].toLowerCase()}` : 'an ordinary cat');
        out.push({ want: form(w), got: form(a) });
    }
    const miss = (w.gear ?? []).filter((g) => !a.gear?.includes(g));
    const extra = (a.gear ?? []).filter((g) => !w.gear?.includes(g));
    if (miss.length) out.push({ want: `wearing ${GEAR_LABEL[miss[0]]}`, got: 'without' });
    else if (extra.length) out.push({ want: `without ${GEAR_LABEL[extra[0]]}`, got: 'wearing it' });
    return out;
}

// ---------------------------------------------------------------------- 2. what, 3. where

type Plan =
    /** The board works as it is: nothing to say but "press the paw". */
    | { kind: 'works' }
    /** One machine too many. */
    | { kind: 'extra' }
    /** A machine is in the right place but turned (or painted) wrong. */
    | { kind: 'tweak'; piece: Placement }
    /** One machine should be elsewhere, or be another machine. */
    | { kind: 'move'; piece: Placement; to: Placement }
    /** Everything placed is fine: these are missing, in the order the cats meet them. */
    | { kind: 'add'; todo: Placement[] }
    /** Too far from any answer we can see: what our own solution still has that the player has not. */
    | { kind: 'mine'; todo: Placement[] };

/** Most simulations for one look ahead (a few dozen ms on a phone). */
const LOOK = 1500;

function plan(s: HintScene): Plan {
    const { level, board, world, placements } = s;
    const palette: CatColor[] = level.palette ?? world.palette ?? CLASSIC_COLORS;
    const fixed = placements.filter((p) => p.fixed);
    const mine = placements.filter((p) => !p.fixed);
    const wins = (list: Placement[]) => simulate(board, [...fixed, ...list]).outcome.success;
    if (wins(mine)) return { kind: 'works' };
    for (const p of mine) if (wins(mine.filter((q) => q !== p))) return { kind: 'extra' };
    for (const p of mine) {
        for (const v of variants(p.type, palette)) if (wins(mine.map((q) => (q === p ? { ...p, ...v } : q)))) return { kind: 'tweak', piece: p };
    }
    /** The fewest machines that finish the level on top of `have`, or null. */
    const finish = (have: Placement[], maxSteps: number, budget: number): Placement[] | null => {
        const tray = level.tray.map((t) => ({ ...t, count: t.count - have.filter((p) => p.type === t.type && (t.type !== 'teleporter' || (p.pair ?? 0) === (t.pair ?? 0))).length }));
        const r = searchSolutions({ ...level, palette, tray, fixed: [...fixed, ...have] }, board, { budget, maxSteps, firstOnly: true, maxLayer: budget });
        return r.solutions[0] ?? null;
    };
    const one = mine.length && finish(mine, 1, LOOK);
    if (one) return { kind: 'add', todo: one };
    for (const p of mine) {
        const to = finish(mine.filter((q) => q !== p), 1, LOOK / 3);
        if (to?.length === 1) return { kind: 'move', piece: p, to: to[0] };
    }
    const two = mine.length && finish(mine, 2, LOOK);
    if (two) return { kind: 'add', todo: two };
    const todo = level.solution.filter((ref) => !mine.some((p) => matches(ref, p)));
    return todo.length ? { kind: 'mine', todo } : { kind: 'extra' };
}

/** Machines that fix a kind of failure. */
const CURE: Partial<Record<FailKind, ComponentType[]>> = {
    color: ['paint'],
    tooSmall: ['chonk'],
    tooBig: ['smol'],
    fluff: ['fluff'],
    form: ['converter', 'robot'],
    gear: ['antenna', 'wings', 'cloak', 'armour', 'crown'],
    colorSize: ['paint', 'chonk', 'smol'],
    missing: ['copycat'],
    wet: AIRBORNE,
    bonk: [...AIRBORNE, 'redirector'],
    lost: ['redirector'],
};

/**
 * The next hint for a player who used `used` of them. Null when the board already works.
 * `before` is the hint they had last: a "where" stays with the machine it named.
 */
export function nextHint(s: HintScene, used: number, before?: Hint): Hint | null {
    const p = plan(s);
    if (p.kind === 'works') return null;
    if (used === 0) return diagnose(s);
    const where = used >= 2;
    const { board, level, world, placements } = s;
    const name = (t: ComponentType) => machineName(world, t, COMPONENTS[t].name);
    const mine = placements.filter((q) => !q.fixed);
    /** "your Slide", or "one of your Slides" when there are more. */
    const yours = (t: ComponentType) => (mine.filter((q) => q.type === t).length > 1 ? `one of your ${name(t)}s` : `your ${name(t)}`);
    /** A whole row, never the tile: the cat leans in next to it. */
    const row = (t: ComponentType, y: number): Hint => ({ text: SAY.row(name(t)), cell: { x: Math.floor(board.w / 2), y } });

    if (p.kind === 'extra') return { text: SAY.extra };
    if (p.kind === 'tweak') {
        const def = COMPONENTS[p.piece.type];
        return { text: def.colorable ? SAY.recolour(yours(p.piece.type)) : def.formable ? SAY.respell(yours(p.piece.type)) : SAY.turn(yours(p.piece.type)) };
    }
    if (p.kind === 'move') {
        if (where) return row(p.to.type, p.to.y);
        return { text: p.piece.type === p.to.type ? SAY.move(yours(p.piece.type)) : SAY.swap(yours(p.piece.type), name(p.to.type)) };
    }

    const cure = CURE[s.sim.outcome.fail?.kind ?? 'lost'] ?? [];
    const inTray = (q: Placement) => level.tray.some((t) => t.type === q.type && (q.type !== 'teleporter' || (t.pair ?? 0) === (q.pair ?? 0)) && t.count > mine.filter((m) => m.type === t.type && (t.type !== 'teleporter' || (m.pair ?? 0) === (t.pair ?? 0))).length);
    const pick = (ok: (q: Placement) => boolean) => p.todo.find(ok);
    const ref = (where && pick((q) => q.type === before?.machine)) || (p.kind === 'mine' && (pick((q) => inTray(q) && cure.includes(q.type)) ?? pick(inTray))) || p.todo[0];
    const left = steps(p.todo);
    if (!where) {
        const text = p.kind === 'add' ? (left > 1 ? SAY.addMore(name(ref.type), left) : SAY.addOne(name(ref.type))) : inTray(ref) ? SAY.tryMachine(name(ref.type)) : SAY.elsewhere(name(ref.type));
        return { text, machine: ref.type };
    }
    if (left < 2) return row(ref.type, ref.y);
    const there = placements.find((q) => q.x === ref.x && q.y === ref.y);
    return { text: there?.type === ref.type ? SAY.spotSame(name(ref.type)) : there ? SAY.spotTaken(name(ref.type), name(there.type)) : SAY.spot(name(ref.type)), cell: { x: ref.x, y: ref.y }, spot: { ...ref } };
}
