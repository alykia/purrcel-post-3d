/**
 * Hints: what the helper cat says when the player is stuck. No DOM here.
 *
 * Every hint is about the player's own board and the cat that is in trouble on it:
 *   1. look for a setup that works and is as close as possible to what the player has built
 *      (nearestWin; the level's own solution only when nothing closer turns up),
 *   2. follow the cats through it: where the two boards differ on their way are the things left to
 *      do, in the order the cats meet them (stepsTo),
 *   3. pick the step that answers what went wrong, and say it (nextHint).
 * So a hint never names a machine, a turn or a tile that does not help.
 *
 * A level has a few hints (hintCount), each earned with a try that failed and went differently
 * from the tries already used. They go from gentle to strong:
 *   1. why    what goes wrong, and what the cat needs instead,
 *   2. what   which machine does that,
 *   3. where  the tile it goes on (big levels have two of these).
 * A level with a single hint gets 1 and 2 in one go. tools/hint-check.ts tries them all out.
 */
import { CatAttrs, CatColor, CLASSIC_COLORS, COLOR_LABEL, FORM_LABEL, GEAR_LABEL, catKey } from '../scripts/DATA_Cats';
import { COMPONENTS, ComponentType, LAUNCH_DISTANCE, Placement } from '../scripts/DATA_Components';
import { LevelDef } from '../scripts/DATA_Levels';
import { HINT_LINES as SAY } from '../scripts/DATA_Messages';
import { machineName, WorldDef } from '../scripts/DATA_Worlds';
import { searchSolutions, variants } from '../scripts/GEN_Search';
import { Board } from '../scripts/SIM_Board';
import { CatTrack, Fail, SimResult, simulate } from '../scripts/SIM_Run';
import { Dir, DX, DY } from '../scripts/SIM_Types';

export interface Hint {
    text: string;
    /** The tile the cat points at. */
    cell?: { x: number; y: number };
    /** A machine to show on the board, see-through. */
    spot?: Placement;
    /** The machine it is about (it wiggles in the tray). */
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

// ---------------------------------------------------------------------- 1. a setup that works

/** Most simulations for one look ahead (a few dozen ms on a phone). */
const LOOK = 1500;

const slot = (p: { type: ComponentType; pair?: number }) => (p.type === 'teleporter' ? `teleporter#${p.pair ?? 0}` : p.type);

/** The player's machines as they should be: the nearest board that works. Null = it works already. */
export function nearestWin(s: HintScene): Placement[] | null {
    const { level, board, world, placements } = s;
    const palette: CatColor[] = level.palette ?? world.palette ?? CLASSIC_COLORS;
    const fixed = placements.filter((p) => p.fixed);
    const mine = placements.filter((p) => !p.fixed);
    const wins = (list: Placement[]) => simulate(board, [...fixed, ...list]).outcome.success;
    if (wins(mine)) return null;
    // one machine too many, or set the wrong way
    for (const p of mine) if (wins(mine.filter((q) => q !== p))) return mine.filter((q) => q !== p);
    for (const p of mine) {
        for (const v of variants(p.type, palette)) {
            const list = mine.map((q) => (q === p ? { ...p, ...v } : q));
            if (wins(list)) return list;
        }
    }
    /** The fewest machines that finish the level on top of `have`, or null. */
    const finish = (have: Placement[], maxSteps: number, budget: number): Placement[] | null => {
        const tray = level.tray.map((t) => ({ ...t, count: t.count - have.filter((p) => slot(p) === slot(t)).length }));
        const r = searchSolutions({ ...level, palette, tray, fixed: [...fixed, ...have] }, board, { budget, maxSteps, firstOnly: true, maxLayer: budget });
        return r.solutions[0] ? [...have, ...r.solutions[0]] : null;
    };
    if (mine.length) {
        const one = finish(mine, 1, LOOK);
        if (one) return one;
        for (const p of mine) {
            const moved = finish(mine.filter((q) => q !== p), 1, LOOK / 3);
            if (moved) return moved;
        }
        const two = finish(mine, 2, LOOK);
        if (two) return two;
    }
    return level.solution;
}

// ---------------------------------------------------------------------- 2. what is left to do

export interface Step {
    kind: 'add' | 'move' | 'tweak' | 'swap' | 'remove';
    /** The machine as it should be (all but 'remove'). */
    ref: Placement;
    /** The player's machine it is about (all but 'add'). */
    mine?: Placement;
    /** 'swap': the machine to bring here, when the tray has none left. */
    from?: Placement;
    /** The cat that meets it first (in the run that works), and when. */
    cat: number;
    t: number;
}

/** What differs between the player's board and one that works, in the order the cats get there. */
export function stepsTo(win: Placement[], run: SimResult, placements: Placement[], level: LevelDef): Step[] {
    const mine = placements.filter((p) => !p.fixed);
    const visits = new Map<string, { x: number; y: number; t: number; cat: number }>();
    for (const c of run.cats) {
        for (const m of c.moves) {
            const k = `${m.tx},${m.ty}`;
            const v = visits.get(k);
            if (!v || m.t1 < v.t) visits.set(k, { x: m.tx, y: m.ty, t: m.t1, cat: c.id });
        }
    }
    const free = mine.filter((p) => !win.some((w) => w.x === p.x && w.y === p.y && w.type === p.type));
    const spare = new Map<string, number>();
    for (const t of level.tray) spare.set(slot(t), (spare.get(slot(t)) ?? 0) + t.count);
    for (const p of mine) spare.set(slot(p), (spare.get(slot(p)) ?? 0) - 1);
    /** One from the tray (undefined), or else one that stands somewhere useless. */
    const take = (ref: Placement): Placement | undefined => {
        const left = spare.get(slot(ref)) ?? 0;
        spare.set(slot(ref), left - 1);
        if (left > 0) return undefined;
        const i = free.findIndex((p) => slot(p) === slot(ref));
        return i < 0 ? undefined : free.splice(i, 1)[0];
    };
    const out: Step[] = [];
    for (const v of [...visits.values()].sort((p, q) => p.t - q.t)) {
        const ref = win.find((p) => p.x === v.x && p.y === v.y);
        const cur = mine.find((p) => p.x === v.x && p.y === v.y);
        const at = { cat: v.cat, t: v.t };
        if (ref && cur) {
            if (matches(ref, cur)) continue;
            if (ref.type === cur.type) out.push({ kind: 'tweak', ref, mine: cur, ...at });
            else out.push({ kind: 'swap', ref, mine: cur, from: take(ref), ...at });
        } else if (ref) {
            const other = take(ref);
            out.push({ kind: other ? 'move' : 'add', ref, mine: other, ...at });
        } else if (cur) out.push({ kind: 'remove', ref: cur, mine: cur, ...at });
    }
    // a machine that has to go somewhere else is moved, not taken away
    return out.filter((q) => q.kind !== 'remove' || !out.some((o) => o.kind === 'move' && o.mine === q.mine));
}

// ---------------------------------------------------------------------- 3. say it

const WAY = ['right', 'down', 'left', 'up'];
const THROWS: ComponentType[] = ['launcher', 'magnet', 'fan'];
const MOVERS: ComponentType[] = ['redirector', 'copycat', 'teleporter', ...THROWS];
const ON_FOOT = ['bonk', 'wet', 'lost', 'loop'];
const a = (name: string) => `${/^[aeiou]/i.test(name) ? 'an' : 'a'} ${name}`;

/** One way a cat differs from an order, and the machines that change it. */
interface Look {
    want: string;
    got: string;
    cure: ComponentType[];
}

function looks(w: CatAttrs, c: CatAttrs): Look[] {
    const out: Look[] = [];
    if (w.color !== c.color) out.push({ want: `${a(COLOR_LABEL[w.color].toLowerCase())} cat`, got: COLOR_LABEL[c.color].toLowerCase(), cure: ['paint'] });
    if (w.size !== c.size) out.push({ want: `a ${w.size} cat`, got: c.size, cure: ['chonk', 'smol'] });
    if (!!w.fluffy !== !!c.fluffy) out.push({ want: w.fluffy ? 'a fluffy cat' : 'a smooth cat', got: c.fluffy ? 'fluffy' : 'smooth', cure: ['fluff'] });
    if (w.form !== c.form) out.push({ want: w.form ? `a ${FORM_LABEL[w.form].toLowerCase()} cat` : 'an ordinary cat', got: c.form ? `a ${FORM_LABEL[c.form].toLowerCase()}` : 'not', cure: ['converter', 'robot'] });
    for (const g of w.gear ?? []) if (!c.gear?.includes(g)) out.push({ want: `a cat with ${GEAR_LABEL[g]}`, got: '', cure: [g] });
    for (const g of c.gear ?? []) if (!w.gear?.includes(g)) out.push({ want: `a cat without ${GEAR_LABEL[g]}`, got: '', cure: [g] });
    return out;
}

/** The first cat of the family (copies go back to the one they came from). */
function rootOf(run: SimResult, id: number): number {
    for (let c = run.cats.find((k) => k.id === id); c; c = run.cats.find((k) => k.id === c!.parent)) if (c.parent === null) return c.id;
    return id;
}

/**
 * The next hint for a player who used `used` of them. Null when the board already works.
 * `before` is the hint they had last: a "where" stays with the machine it named.
 */
export function nextHint(s: HintScene, used: number, before?: Hint): Hint | null {
    const { board, level, world, placements } = s;
    const win = nearestWin(s);
    if (!win) return null;
    const sim = simulate(board, placements);
    const run = simulate(board, [...placements.filter((p) => p.fixed), ...win]);
    const steps = stepsTo(win, run, placements, level);
    const name = (t: ComponentType) => machineName(world, t, COMPONENTS[t].name);

    // a machine that did nothing because its colour or look was never picked
    const blank = sim.events.find((e) => (e.type === 'paint' && !e.color) || (e.type === 'form' && !e.form));
    if (blank) return { text: blank.type === 'paint' ? SAY.noPaint(name('paint')) : SAY.noSpell(name('converter')), cell: { x: blank.x, y: blank.y } };

    const { fail, step, look } = trouble(s, sim, run, steps);
    const tell = teller(s, run, win, steps);
    const why = problem(s, sim, fail, look);
    const cell = { x: Math.max(0, Math.min(board.w - 1, fail.x)), y: Math.max(0, Math.min(board.h - 1, fail.y)) };
    if (used === 0) {
        if (hintCount(level) === 1) return { text: `${why} ${step.kind === 'move' ? tell.need(step, fail) : tell.what(step)}`, cell, machine: step.kind === 'add' ? step.ref.type : undefined };
        return { text: `${why} ${tell.need(step, fail)}`, cell };
    }
    const now = (used >= 2 && steps.find((q) => q.ref.type === before?.machine)) || step;
    const hint: Hint = { text: tell.what(now), machine: now.ref.type };
    if (now.kind === 'tweak' || now.kind === 'remove' || now.kind === 'swap') return { ...hint, cell: { x: now.mine!.x, y: now.mine!.y } };
    if (used === 1) return now.kind === 'move' ? { ...hint, cell: { x: now.mine!.x, y: now.mine!.y } } : hint;
    // where: the tile, and how it is set up too while there is more to do
    return { text: tell.where(now), machine: now.ref.type, cell: { x: now.ref.x, y: now.ref.y }, spot: steps.length > 1 ? { ...now.ref } : undefined };
}

/** The step the hints talk about now (for tools/hint-check.ts). Null when the board works. */
export function nextStep(s: HintScene): Step | null {
    const win = nearestWin(s);
    if (!win) return null;
    const run = simulate(s.board, [...s.placements.filter((p) => p.fixed), ...win]);
    return trouble(s, simulate(s.board, s.placements), run, stepsTo(win, run, s.placements, s.level)).step;
}

/** What goes wrong on this board, in one sentence (for the cat that has no hints left). */
export function whatHappens(s: HintScene): Hint | null {
    const h = nearestWin(s);
    if (!h) return null;
    const sim = simulate(s.board, s.placements);
    const run = simulate(s.board, [...s.placements.filter((p) => p.fixed), ...h]);
    const { fail, look } = trouble(s, sim, run, stepsTo(h, run, s.placements, s.level));
    return { text: problem(s, sim, fail, look), cell: { x: Math.max(0, Math.min(s.board.w - 1, fail.x)), y: Math.max(0, Math.min(s.board.h - 1, fail.y)) } };
}

/** The failure to talk about, and the step that answers it. */
function trouble(s: HintScene, sim: SimResult, run: SimResult, steps: Step[]): { fail: Fail; step: Step; look?: Look } {
    const wanted = s.board.boxes.reduce((n, b) => n + b.wants.reduce((m, w) => m + w.count, 0), 0);
    /** Does this step get a cat somewhere else? (Wings and robot cats cross what others cannot.) */
    const moves = (q: Step) => q.kind === 'remove' || q.kind === 'swap' || MOVERS.includes(q.ref.type) || q.ref.type === 'wings' || q.ref.type === 'robot';
    for (const fail of sim.outcome.fails) {
        const family = fail.cat === undefined ? steps : steps.filter((q) => rootOf(run, q.cat) === rootOf(sim, fail.cat!));
        if (ON_FOOT.includes(fail.kind)) {
            // a spare copy that walks off is fine, unless it is the one that is missing
            const step = family.find(moves);
            if (step) return { fail, step };
            continue;
        }
        if (fail.kind === 'missing') {
            const copy = wanted > sim.cats.length && steps.find((q) => q.ref.type === 'copycat' && q.kind !== 'remove');
            return { fail, step: copy || steps.find(moves) || steps[0] };
        }
        if (fail.kind === 'overfull' || fail.kind === 'wrongBox') {
            const step = family.find(moves);
            if (step) return { fail, step };
            if (fail.kind === 'overfull') continue;
        }
        // the wrong looks: the order it came closest to, and a difference there is a machine for
        const cat = sim.cats.find((k) => k.id === fail.cat)!;
        const box = s.board.boxes.find((b) => b.id === fail.box)!;
        for (const list of box.wants.map((w) => looks(w, cat.attrs)).sort((p, q) => p.length - q.length)) {
            for (const look of list) {
                const step = family.find((q) => look.cure.includes(q.ref.type));
                if (step) return { fail, step, look };
            }
        }
        const step = family.find(moves) ?? family[0];
        if (step) return { fail, step, look: looks(box.wants[0], cat.attrs)[0] };
    }
    return { fail: sim.outcome.fails[0], step: steps[0] };
}

/** "box A", or "the box" when there is only one. */
function spotName(s: HintScene, id: string): string {
    return s.board.boxes.length > 1 ? `${s.world.destName} ${id}` : `the ${s.world.destName}`;
}

const cap = (t: string) => t[0].toUpperCase() + t.slice(1);

/** What went wrong, as anyone watching would say it. */
function problem(s: HintScene, sim: SimResult, f: Fail, look?: Look): string {
    const { world, board } = s;
    const cat = sim.cats.find((k) => k.id === f.cat);
    const flew = !!cat && lastHop(cat);
    switch (f.kind) {
        case 'bonk':
            return SAY.bonk(world.crateName);
        case 'wet':
            return flew ? SAY.splash(world.puddleName) : SAY.wet(world.puddleName);
        case 'lost':
            return flew ? SAY.flewOff : SAY.lost;
        case 'loop':
            return SAY.loop;
        case 'overfull':
            return SAY.overfull(cap(spotName(s, f.box!)));
        case 'wrongBox': {
            if (look) return SAY.looks(cap(spotName(s, f.box!)), look.want, look.got);
            const home = board.boxes.find((b) => b.id !== f.box && b.wants.some((w) => catKey(w) === catKey(cat!.attrs)));
            return home ? SAY.wrongBox(spotName(s, home.id), spotName(s, f.box!)) : SAY.overfull(cap(spotName(s, f.box!)));
        }
        case 'missing': {
            const wanted = board.boxes.reduce((n, b) => n + b.wants.reduce((m, w) => m + w.count, 0), 0);
            return wanted > sim.cats.length ? SAY.tooFew(wanted, sim.cats.length) : SAY.waiting(cap(spotName(s, f.box!)));
        }
        default:
            return look ? SAY.looks(cap(spotName(s, f.box!)), look.want, look.got) : SAY.waiting(cap(spotName(s, f.box!)));
    }
}

/** Was the cat in the air just before its trip ended? */
function lastHop(c: CatTrack): boolean {
    const m = [...c.moves].reverse().find((k) => k.kind !== 'bump' && k.kind !== 'splash' && k.kind !== 'exit' && k.kind !== 'hold');
    return m?.kind === 'fly' || m?.kind === 'float';
}

/** The sentences about one step, in this level's own words. */
function teller(s: HintScene, run: SimResult, win: Placement[], steps: Step[]) {
    const { board, world, level, placements } = s;
    const mine = placements.filter((p) => !p.fixed);
    const name = (t: ComponentType) => machineName(world, t, COMPONENTS[t].name);
    const many = (t: ComponentType) => mine.filter((q) => q.type === t).length > 1;
    const total = (t: ComponentType) => level.tray.filter((k) => k.type === t).reduce((n, k) => n + k.count, 0);
    /** "the Slide" when there is only one of them, else "a Slide". */
    const one = (t: ComponentType) => (total(t) > 1 ? a(name(t)) : `the ${name(t)}`);

    /** "the grey cat" when that tells them apart. */
    const who = (q: Step): string => {
        const roots = run.cats.filter((c) => c.parent === null);
        const look = (c: CatTrack) => c.moves[0]?.attrs.color ?? c.attrs.color;
        const root = roots.find((c) => c.id === rootOf(run, q.cat));
        if (!root || roots.length < 2 || total('paint') || roots.filter((c) => look(c) === look(root)).length > 1) return 'the cat';
        return `the ${COLOR_LABEL[look(root)].toLowerCase()} cat`;
    };

    /** Where a cat that leaves this machine goes next, if that is worth saying. */
    const towards = (q: Step): string => {
        const { x, y, dir } = q.ref;
        for (let nx = x + DX[dir], ny = y + DY[dir]; board.inside(nx, ny); nx += DX[dir], ny += DY[dir]) {
            const box = board.boxes.find((b) => b.x === nx && b.y === ny);
            if (box) return ` to ${spotName(s, box.id)}`;
            const m = win.find((p) => p.x === nx && p.y === ny);
            if (m) return placements.some((p) => matches(m, p)) ? ` to your ${name(m.type)}` : '';
            if (board.tiles[ny][nx] !== 'floor') return '';
        }
        return '';
    };

    /** What a throw passes over. */
    const over = (q: Step): string => {
        const { x, y, dir } = q.ref;
        const far = q.ref.type === 'fan' ? 4 : LAUNCH_DISTANCE;
        const seen: string[] = [];
        for (let i = 1; i < far; i++) {
            const t = board.tiles[y + DY[dir] * i]?.[x + DX[dir] * i];
            if (t === 'puddle' || t === 'crate') seen.push(t);
        }
        return seen.includes('puddle') ? ` over the ${world.puddleName}` : seen.length ? ` over the ${world.crateName}` : '';
    };

    const way = (d: Dir) => WAY[d];
    const ways = (d: Dir) => (d % 2 ? 'up and down' : 'left and right');

    /** "to send the cat down to box A". */
    const purpose = (q: Step): string => {
        const { type, dir, color, form } = q.ref;
        const c = who(q);
        const gear = COMPONENTS[type].gear;
        if (gear) {
            const flies = gear === 'wings' && run.events.some((e) => e.type === 'flutter');
            return `to give ${c} ${GEAR_LABEL[gear]}${flies ? `, so it can cross the ${world.puddleName}` : ''}`;
        }
        switch (type) {
            case 'redirector':
                return `to send ${c} ${way(dir)}${towards(q)}`;
            case 'launcher':
            case 'magnet':
                return `to throw ${c} ${way(dir)}${over(q)}`;
            case 'fan':
                return `to float ${c} ${way(dir)}${over(q)}`;
            case 'copycat':
                return `to make two cats: one goes ${dir % 2 ? 'up, one goes down' : 'left, one goes right'}`;
            case 'teleporter':
                return `as a shortcut for ${c}`;
            case 'paint':
                return `to make ${c} ${COLOR_LABEL[color!].toLowerCase()}`;
            case 'chonk':
                return `to make ${c} bigger`;
            case 'smol':
                return `to make ${c} smaller`;
            case 'fluff':
                return `to make ${c} fluffy`;
            default:
                return `to turn ${c} into a ${FORM_LABEL[COMPONENTS[type].sets ?? form!].toLowerCase()}`;
        }
    };

    /** The first hint's second half: what the cat needs, without naming the machine. */
    const need = (q: Step, f: Fail): string => {
        const { type } = q.ref;
        const foot = ON_FOOT.includes(f.kind);
        if (q.kind === 'remove') return SAY.needRemove(name(type));
        if (q.kind === 'tweak') {
            if (type === 'paint') return SAY.needColour(name(type));
            if (type === 'converter') return SAY.needLook(name(type));
            if (type !== 'teleporter') return SAY.needTurn(name(type));
        }
        if (q.kind === 'move') return SAY.needMove(name(type));
        if (type === 'redirector') return foot ? SAY.needSooner : SAY.needRoute;
        if (type === 'teleporter') return SAY.needPortal;
        if (THROWS.includes(type)) return f.kind === 'wet' || f.kind === 'bonk' ? SAY.needOver : SAY.needThrow;
        if (type === 'wings') return f.kind === 'wet' ? SAY.needWings : SAY.needDress;
        if (type === 'robot' || type === 'converter') return foot ? SAY.needRobot : SAY.needForm;
        if (type === 'copycat') return foot ? SAY.needSplit : SAY.needCopy;
        if (COMPONENTS[type].gear) return SAY.needDress;
        return { paint: SAY.needPaint, chonk: SAY.needBig, smol: SAY.needSmall, fluff: SAY.needFluff }[type as 'paint'];
    };

    /** The second hint: the machine, and what it is for. */
    const what = (q: Step): string => {
        const { type, dir, color, form } = q.ref;
        const yours = many(type) ? `this ${name(type)}` : `your ${name(type)}`;
        switch (q.kind) {
            case 'remove':
                return SAY.remove(yours, MOVERS.includes(type));
            case 'swap':
                return SAY.swap(name(q.mine!.type), q.from ? `your ${name(type)}` : a(name(type)), purpose(q));
            case 'move':
                return type === 'teleporter' ? SAY.portalMove(yours) : SAY.move(yours, purpose(q));
            case 'tweak':
                if (type === 'paint') return SAY.set(yours, COLOR_LABEL[color!].toLowerCase());
                if (type === 'converter') return SAY.set(yours, FORM_LABEL[form!].toLowerCase());
                if (type === 'copycat') return SAY.turnCopy(yours, ways(dir));
                return SAY.turn(yours, way(dir));
            default:
                return type === 'teleporter' ? SAY.portals(name(type), who(q)) : SAY.use(one(type), purpose(q));
        }
    };

    /** The third hint: the tile. */
    const where = (q: Step): string => {
        const { type } = q.ref;
        if (type === 'teleporter') {
            const twin = steps.some((o) => o !== q && o.ref.type === type && (o.ref.pair ?? 0) === (q.ref.pair ?? 0));
            return twin ? SAY.portalIn(name(type)) : SAY.portalOut(name(type));
        }
        return SAY.here(q.kind === 'move' ? `your ${name(type)}` : one(type), purpose(q));
    };
    return { need, what, where };
}
