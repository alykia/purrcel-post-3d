/**
 * SIM_Run
 * -------
 * The deterministic cat simulation. Pressing PLAY runs the WHOLE level here in one go
 * (no frame timing, no physics, no randomness), producing:
 *   - a track per cat: timed moves (walk, fly, hold inside a machine, ...) the view plays back,
 *   - a list of timed events (paint, bop, copy, delivery, bonk, ...) for effects and sounds,
 *   - the outcome (success, or the first thing that went wrong and where).
 * The same placements always give the same result. tools/levels.ts uses this headless.
 *
 * Rules
 *   - A cat walks one tile per tick in its direction and reacts to the tile it arrives on.
 *   - Crate ahead: bonk (stuck). Puddle ahead: refuses (stuck). Off the board: lost.
 *   - Slide (redirector): leaves in the arrow's direction.
 *   - Paw Launcher: winds up, bops the cat LAUNCH_DISTANCE tiles in the arrow's direction, over
 *     anything; the cat then reacts to the tile it lands on.
 *   - Paint Booth: sets the colour. Chonk Machine: one size up (large stays large).
 *   - Copycat: the cat and an identical copy leave along the two arrows (the original keeps
 *     going straight when one arrow points that way).
 *   - Smol Machine: one size down (small stays small). Fluffifier: the cat becomes fluffy.
 *   - Fan: blows the cat in the arrow's direction, floating up to FAN_RANGE tiles over floor
 *     and puddles. It stops early in front of a crate, or on the first machine / box it reaches
 *     (which then reacts as usual). Landing on a puddle = wet; blown off the board = lost.
 *   - Teleporter: the cat vanishes and pops out of the other portal of the same pair, carrying
 *     on in the same direction. A portal without its twin on the board does nothing.
 *   - Gear machines (Antenna, Bat Wing, Cloak, Armour Forge, Crown): put that gear on the cat
 *     (a cat already wearing it comes out unchanged). Winged cats flutter over puddles.
 *   - Supernatural Converter: sets the form the player picked (vampire / ghost / skeleton);
 *     unset, it does nothing. Robot Converter: the cat becomes a robot cat.
 *   - Magnetic Launcher: like a Paw Launcher, but only for robot cats; other cats walk on.
 *   - Box: the cat hops in. It counts if the box still wants a cat exactly like it.
 *   - Cats never block each other.
 *
 * Success = every box got exactly its order and no box got a wrong cat. Spare cats (an extra
 * copy that wandered off, bonked or got dizzy) do not spoil a delivery: creative solutions count.
 *
 * The same code also runs "probes" for the trajectory preview: one virtual cat that starts on a
 * machine as if it had just arrived there (see simulate's opts.probe).
 */
import { CatAttrs, CatColor, catKey, CatForm, Gear, hasGear, SIZES, sizeDown, sizeUp, withGear } from './DATA_Cats';
import { COMPONENTS, FAN_RANGE, LAUNCH_DISTANCE, MAX_CATS, MAX_TICKS, Placement, TIMING, copyExits, ComponentType } from './DATA_Components';
import { Board, BoardBox } from './SIM_Board';
import { Dir, DX, DY } from './SIM_Types';

export type MoveKind = 'walk' | 'fly' | 'hold' | 'bump' | 'splash' | 'hop' | 'exit' | 'float' | 'warp';

export interface Move {
    t0: number;
    t1: number;
    kind: MoveKind;
    /** From / to, in tile coordinates. */
    fx: number;
    fy: number;
    tx: number;
    ty: number;
    dir: Dir;
    /** What the cat looks like during this move. */
    attrs: CatAttrs;
    /** Inside a machine (the machine is drawn busy instead of the cat). */
    inside?: ComponentType;
}

export type CatEnd = 'delivered' | 'bonk' | 'wet' | 'lost' | 'loop';
export type Mood = 'surprised' | 'offended' | 'confused' | 'happy' | 'dazed' | 'grumpy' | 'dizzy' | 'sad';

export interface MoodSpan {
    t0: number;
    t1: number;
    mood: Mood;
}

export interface CatTrack {
    id: number;
    parent: number | null;
    t0: number;
    moves: Move[];
    moods: MoodSpan[];
    end: CatEnd;
    tEnd: number;
    ex: number;
    ey: number;
    attrs: CatAttrs;
    box?: string;
    /** Delivered and accepted by its box. */
    correct?: boolean;
}

export type EventType =
    | 'door'
    | 'slide'
    | 'windup'
    | 'bop'
    | 'land'
    | 'paint'
    | 'chonk'
    | 'chonkmax'
    | 'copy'
    | 'smol'
    | 'smolmin'
    | 'fluff'
    | 'gear'
    | 'gearmax'
    | 'form'
    | 'flutter'
    | 'magnet'
    | 'fan'
    | 'warp'
    | 'warpout'
    | 'jam'
    | 'hop'
    | 'deliver'
    | 'wrong'
    | 'bonk'
    | 'splash'
    | 'lost'
    | 'loop';

export interface SimEvent {
    t: number;
    type: EventType;
    x: number;
    y: number;
    cat: number;
    color?: CatColor;
    dir?: Dir;
    box?: string;
    gear?: Gear;
    form?: CatForm;
    /** The machine type that caused the event (machines that share an event, e.g. gear). */
    machine?: ComponentType;
}

export type FailKind = 'color' | 'tooSmall' | 'tooBig' | 'colorSize' | 'fluff' | 'form' | 'gear' | 'overfull' | 'wrongBox' | 'bonk' | 'wet' | 'lost' | 'loop' | 'missing';

export interface Fail {
    kind: FailKind;
    t: number;
    x: number;
    y: number;
    cat?: number;
    box?: string;
}

export interface BoxResult {
    id: string;
    /** Accepted count per want (same order as BoxDef.wants). */
    filled: number[];
}

export interface Outcome {
    success: boolean;
    /** The first problem (by time); undefined on success. */
    fail?: Fail;
    fails: Fail[];
    boxes: BoxResult[];
    /** Cats that did not end up in a box (allowed when the orders are complete). */
    strays: number;
}

export interface SimResult {
    cats: CatTrack[];
    events: SimEvent[];
    outcome: Outcome;
    /** Tick at which everything has settled. */
    tEnd: number;
}

export interface SimOptions {
    /** Instead of the level's doors: one cat that starts on (x, y) as if it just arrived there, moving in dir. */
    probe?: { x: number; y: number; dir: Dir; attrs: CatAttrs };
}

interface Pending {
    id: number;
    parent: number | null;
    t: number;
    x: number;
    y: number;
    dir: Dir;
    attrs: CatAttrs;
    fromDoor: boolean;
    /** Start by reacting to the tile it stands on (probes). */
    onTile?: boolean;
}

interface Delivery {
    t: number;
    cat: number;
    box: BoardBox;
    attrs: CatAttrs;
}

const key = (x: number, y: number) => `${x},${y}`;

export function simulate(board: Board, placements: Placement[], opts: SimOptions = {}): SimResult {
    const machines = new Map<string, Placement>();
    for (const p of placements) machines.set(key(p.x, p.y), p);
    /** A teleporter's twin (same pair, other tile), if it is on the board. */
    const twin = (m: Placement) => placements.find((q) => q !== m && q.type === 'teleporter' && (q.pair ?? 0) === (m.pair ?? 0) && (q.x !== m.x || q.y !== m.y));

    const cats: CatTrack[] = [];
    const events: SimEvent[] = [];
    const deliveries: Delivery[] = [];
    const queue: Pending[] = [];
    let nextId = 0;

    if (opts.probe) {
        const pr = opts.probe;
        queue.push({ id: nextId++, parent: null, t: 0, x: pr.x, y: pr.y, dir: pr.dir, attrs: { ...pr.attrs }, fromDoor: false, onTile: true });
    }
    for (const d of opts.probe ? [] : board.doors) {
        d.cats.forEach((a, i) => {
            queue.push({
                id: nextId++,
                parent: null,
                t: (d.start ?? 0) + i * TIMING.doorGap,
                x: d.ox,
                y: d.oy,
                dir: d.dir,
                attrs: { ...a },
                fromDoor: true,
            });
        });
    }

    const runCat = (p: Pending): CatTrack => {
        let { x, y, dir, t } = p;
        const attrs: CatAttrs = { ...p.attrs };
        const track: CatTrack = { id: p.id, parent: p.parent, t0: p.t, moves: [], moods: [], end: 'loop', tEnd: t, ex: x, ey: y, attrs };
        const seen = new Set<string>();

        const move = (kind: MoveKind, dur: number, tx: number, ty: number, inside?: ComponentType) => {
            track.moves.push({ t0: t, t1: t + dur, kind, fx: x, fy: y, tx, ty, dir, attrs: { ...attrs }, inside });
            t += dur;
            x = tx;
            y = ty;
        };
        const mood = (m: Mood, dur: number, from = t) => track.moods.push({ t0: from, t1: from + dur, mood: m });
        const ev = (type: EventType, extra: Partial<SimEvent> = {}, at = t) => events.push({ t: at, type, x, y, cat: p.id, ...extra });
        const finish = (end: CatEnd) => {
            track.end = end;
            track.tEnd = t;
            track.ex = x;
            track.ey = y;
            track.attrs = { ...attrs };
        };

        /** The cat just arrived on (x, y): react. Returns false when the cat is done. */
        const arrive = (): boolean => {
            const tile = board.tile(x, y);
            if (tile === 'box') {
                const box = board.boxAt(x, y)!;
                ev('hop', { box: box.id });
                move('hop', TIMING.boxHop, x, y);
                deliveries.push({ t, cat: p.id, box, attrs: { ...attrs } });
                track.box = box.id;
                finish('delivered');
                return false;
            }
            const m = machines.get(key(x, y));
            if (!m) return true;
            switch (m.type) {
                case 'redirector':
                    if (m.dir !== dir) ev('slide', { dir: m.dir });
                    dir = m.dir;
                    return true;
                case 'magnet':
                    if (attrs.form !== 'robot') {
                        ev('magnet', {});
                        return true; // not magnetic: walks straight over
                    }
                // falls through: robot cats get launched
                case 'launcher': {
                    // Launchers bopping a cat back and forth forever.
                    const state = `L${x},${y},${m.dir},${catKey(attrs)}`;
                    if (seen.has(state) || t > MAX_TICKS) {
                        ev('loop');
                        mood('dizzy', 99);
                        finish('loop');
                        return false;
                    }
                    seen.add(state);
                    dir = m.dir;
                    ev('windup', { dir, machine: m.type });
                    move('hold', TIMING.launchWindup, x, y);
                    ev('bop', { dir, machine: m.type });
                    const lx = x + DX[dir] * LAUNCH_DISTANCE;
                    const ly = y + DY[dir] * LAUNCH_DISTANCE;
                    const lt = board.tile(lx, ly);
                    mood('surprised', TIMING.flight + 0.4);
                    if (lt === null) {
                        // Yeeted clean off the board.
                        move('fly', TIMING.flight, lx, ly);
                        ev('lost');
                        finish('lost');
                        return false;
                    }
                    move('fly', TIMING.flight, lx, ly);
                    ev('land');
                    if (lt === 'crate') {
                        ev('bonk');
                        mood('dazed', 99);
                        finish('bonk');
                        return false;
                    }
                    if (lt === 'puddle' && !hasGear(attrs, 'wings')) {
                        ev('splash');
                        mood('grumpy', 99);
                        finish('wet');
                        return false;
                    }
                    return arrive();
                }
                case 'paint': {
                    if (!m.color) {
                        // No colour picked yet: a dry puff, and the cat comes out unchanged.
                        ev('paint', {});
                        move('hold', TIMING.paint * 0.6, x, y, 'paint');
                        mood('confused', 1.2);
                        return true;
                    }
                    ev('paint', { color: m.color });
                    move('hold', TIMING.paint, x, y, 'paint');
                    attrs.color = m.color;
                    mood('surprised', 1.4);
                    return true;
                }
                case 'chonk': {
                    const max = attrs.size === 'large';
                    ev(max ? 'chonkmax' : 'chonk');
                    move('hold', TIMING.chonk, x, y, 'chonk');
                    attrs.size = sizeUp(attrs.size);
                    mood('offended', 3.5);
                    return true;
                }
                case 'smol': {
                    const min = attrs.size === 'small';
                    ev(min ? 'smolmin' : 'smol');
                    move('hold', TIMING.smol, x, y, 'smol');
                    attrs.size = sizeDown(attrs.size);
                    mood(min ? 'grumpy' : 'surprised', 2.5);
                    return true;
                }
                case 'fluff': {
                    ev('fluff');
                    move('hold', TIMING.fluff, x, y, 'fluff');
                    attrs.fluffy = true;
                    mood('happy', 2.5);
                    return true;
                }
                case 'antenna':
                case 'wings':
                case 'cloak':
                case 'armour':
                case 'crown': {
                    const g = COMPONENTS[m.type].gear!;
                    const had = hasGear(attrs, g);
                    ev(had ? 'gearmax' : 'gear', { gear: g, machine: m.type });
                    move('hold', TIMING.gear, x, y, m.type);
                    if (!had) Object.assign(attrs, withGear(attrs, g));
                    mood(had ? 'grumpy' : 'surprised', 2.2);
                    return true;
                }
                case 'converter':
                case 'robot': {
                    const f = m.type === 'robot' ? 'robot' : m.form;
                    if (!f) {
                        ev('form', { machine: m.type });
                        move('hold', TIMING.form * 0.6, x, y, m.type);
                        mood('confused', 1.2);
                        return true;
                    }
                    ev('form', { form: f, machine: m.type });
                    move('hold', TIMING.form, x, y, m.type);
                    attrs.form = f;
                    mood('surprised', 1.6);
                    return true;
                }
                case 'fan': {
                    const state = `F${x},${y},${m.dir},${catKey(attrs)}`;
                    if (seen.has(state) || t > MAX_TICKS) {
                        ev('loop');
                        mood('dizzy', 99);
                        finish('loop');
                        return false;
                    }
                    seen.add(state);
                    dir = m.dir;
                    ev('fan', { dir });
                    move('hold', TIMING.fanSpin, x, y, 'fan');
                    // Where does the wind drop the cat?
                    let k = 0;
                    let fx = x;
                    let fy = y;
                    let stop: 'land' | 'enter' | 'off' = 'land';
                    while (k < FAN_RANGE) {
                        const nx = fx + DX[dir];
                        const ny = fy + DY[dir];
                        const nt = board.tile(nx, ny);
                        if (nt === 'crate') break;
                        k++;
                        fx = nx;
                        fy = ny;
                        if (nt === null) {
                            stop = 'off';
                            break;
                        }
                        if (nt === 'box' || machines.has(key(nx, ny))) {
                            stop = 'enter';
                            break;
                        }
                    }
                    if (k === 0) return true; // crate right in front: it just walks on (and bonks)
                    mood('surprised', TIMING.floatTile * k + 0.3);
                    move('float', TIMING.floatTile * k, fx, fy);
                    if (stop === 'off') {
                        ev('lost');
                        finish('lost');
                        return false;
                    }
                    if (stop === 'land' && board.tile(x, y) === 'puddle' && !hasGear(attrs, 'wings')) {
                        ev('splash');
                        mood('grumpy', 99);
                        finish('wet');
                        return false;
                    }
                    ev('land');
                    return arrive();
                }
                case 'teleporter': {
                    const q = twin(m);
                    if (!q) return true;
                    ev('warp');
                    move('hold', TIMING.warpIn, x, y, 'teleporter');
                    move('warp', TIMING.warpOut, q.x, q.y);
                    ev('warpout');
                    // Pops out of the twin and carries on (the twin does not send it back).
                    return true;
                }
                case 'copycat': {
                    ev('copy');
                    move('hold', TIMING.copy, x, y, 'copycat');
                    let [a, b] = copyExits(m.dir);
                    if (b === dir) [a, b] = [b, a];
                    dir = a;
                    if (nextId < MAX_CATS) {
                        queue.push({ id: nextId++, parent: p.id, t, x, y, dir: b, attrs: { ...attrs }, fromDoor: false });
                    } else {
                        ev('jam');
                    }
                    mood('confused', 3.5);
                    return true;
                }
            }
        };

        if (p.fromDoor) ev('door');
        else if (!p.onTile) mood('confused', 3.5);
        if (p.onTile && !arrive()) return track;

        for (let guard = 0; guard < 1000; guard++) {
            // Same tile, direction and looks as before: this cat will go round forever.
            const state = `${x},${y},${dir},${catKey(attrs)}`;
            if (seen.has(state) || t > MAX_TICKS) {
                ev('loop');
                mood('dizzy', 99);
                finish('loop');
                return track;
            }
            seen.add(state);

            const nx = x + DX[dir];
            const ny = y + DY[dir];
            const tile = board.tile(nx, ny);
            if (tile === null) {
                move('exit', TIMING.walk, nx, ny);
                ev('lost');
                finish('lost');
                return track;
            }
            if (tile === 'crate') {
                ev('bonk', { x: x + DX[dir] * 0.5, y: y + DY[dir] * 0.5 }, t + TIMING.bump * 0.35);
                move('bump', TIMING.bump, x, y);
                mood('dazed', 99, t - TIMING.bump * 0.6);
                finish('bonk');
                return track;
            }
            if (tile === 'puddle' && hasGear(attrs, 'wings')) {
                // Winged cats flutter across water.
                if (board.tile(x, y) !== 'puddle') ev('flutter', { x: nx, y: ny }, t + 0.3);
                move('walk', TIMING.walk, nx, ny);
                if (!arrive()) return track;
                continue;
            }
            if (tile === 'puddle') {
                ev('splash', { x: nx, y: ny }, t + TIMING.splash * 0.35);
                move('splash', TIMING.splash, x, y);
                mood('grumpy', 99, t - TIMING.splash * 0.6);
                finish('wet');
                return track;
            }
            move('walk', TIMING.walk, nx, ny);
            if (!arrive()) return track;
        }
        finish('loop');
        return track;
    };

    while (queue.length) cats.push(runCat(queue.shift()!));
    cats.sort((a, b) => a.id - b.id);

    // ---- Judge the deliveries in the order they happened ----
    const fails: Fail[] = [];
    const filled = board.boxes.map((b) => b.wants.map(() => 0));
    deliveries.sort((a, b) => a.t - b.t || a.cat - b.cat);
    for (const d of deliveries) {
        const bi = board.boxes.indexOf(d.box);
        const wants = d.box.wants;
        const wi = wants.findIndex((w, i) => filled[bi][i] < w.count && wantMatches(w, d.attrs));
        const track = cats.find((c) => c.id === d.cat)!;
        if (wi >= 0) {
            filled[bi][wi]++;
            track.correct = true;
            track.moods.push({ t0: d.t - TIMING.boxHop, t1: 999, mood: 'happy' });
            events.push({ t: d.t, type: 'deliver', x: d.box.x, y: d.box.y, cat: d.cat, box: d.box.id });
        } else {
            track.moods.push({ t0: d.t - TIMING.boxHop, t1: 999, mood: 'sad' });
            events.push({ t: d.t, type: 'wrong', x: d.box.x, y: d.box.y, cat: d.cat, box: d.box.id });
            fails.push({ kind: classifyWrong(board, d), t: d.t, x: d.box.x, y: d.box.y, cat: d.cat, box: d.box.id });
        }
    }
    for (const c of cats) {
        if (c.end === 'bonk' || c.end === 'wet' || c.end === 'lost' || c.end === 'loop') {
            fails.push({ kind: c.end, t: c.tEnd, x: c.ex, y: c.ey, cat: c.id });
        }
    }
    const tEnd = Math.max(1, ...cats.map((c) => c.tEnd)) + 0.2;
    let missing = false;
    board.boxes.forEach((b, bi) => {
        if (b.wants.some((w, wi) => filled[bi][wi] < w.count)) {
            missing = true;
            fails.push({ kind: 'missing', t: tEnd, x: b.x, y: b.y, box: b.id });
        }
    });
    fails.sort((a, b) => a.t - b.t);
    // Orders complete and nothing wrong in a box: delivered, whatever the spare cats are up to.
    const wrongInBox = fails.some((f) => f.box !== undefined && f.kind !== 'missing');
    const success = !missing && !wrongInBox;
    events.sort((a, b) => a.t - b.t);

    return {
        cats,
        events,
        tEnd,
        outcome: {
            success,
            fail: success ? undefined : fails[0],
            fails: success ? [] : fails,
            strays: cats.filter((c) => c.end !== 'delivered').length,
            boxes: board.boxes.map((b, bi) => ({ id: b.id, filled: filled[bi] })),
        },
    };
}

/** Does a delivered cat match an order line? */
export function wantMatches(w: { color: CatColor; size: string; fluffy?: boolean; form?: CatForm; gear?: Gear[] }, a: CatAttrs): boolean {
    return catKey(w) === catKey(a);
}

function classifyWrong(board: Board, d: Delivery): FailKind {
    const a = d.attrs;
    const wants = d.box.wants;
    if (wants.some((w) => wantMatches(w, a))) return 'overfull';
    if (board.boxes.some((b) => b !== d.box && b.wants.some((w) => wantMatches(w, a)))) return 'wrongBox';
    const w = wants[0];
    if (!w) return 'overfull';
    if (w.color === a.color && w.size === a.size) {
        if ((w.form ?? '') !== (a.form ?? '')) return 'form';
        if ((w.gear ?? []).join() !== (a.gear ?? []).join()) return 'gear';
        return 'fluff';
    }
    const sizeCmp = SIZES.indexOf(a.size) - SIZES.indexOf(w.size);
    const colorOk = w.color === a.color;
    if (colorOk && sizeCmp < 0) return 'tooSmall';
    if (colorOk && sizeCmp > 0) return 'tooBig';
    if (!colorOk && sizeCmp === 0) return 'color';
    return 'colorSize';
}
