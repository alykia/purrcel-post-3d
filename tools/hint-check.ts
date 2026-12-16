/**
 * Tries out the helper cat's hints (web/hints.ts) on boards a player could be stuck on: nothing
 * placed, a machine missing, turned, moved or too many, and a few random messes, on every level.
 *   npx tsx tools/hint-check.ts [every=1] [from=1] [to=195] [show=0]
 * Checks that every hint says something, stays short, only names machines the level has, points at
 * the board, and that doing what the hints say, step by step, solves the level.
 * `show=1` prints them all, to read.
 */
import { COMPONENTS, ComponentType, Placement } from '../scripts/DATA_Components';
import { WORLD_LEVELS, worldOfLevel } from '../scripts/DATA_WorldLevels';
import { CLASSIC_COLORS } from '../scripts/DATA_Cats';
import { machineName } from '../scripts/DATA_Worlds';
import { variants } from '../scripts/GEN_Search';
import { Board } from '../scripts/SIM_Board';
import { simulate } from '../scripts/SIM_Run';
import { HintScene, nextHint, nextStep, Step } from '../web/hints';

const opt = Object.fromEntries(process.argv.slice(2).map((a) => a.split('=')));
const every = Number(opt.every ?? 1);
const from = Number(opt.from ?? 1);
const to = Number(opt.to ?? WORLD_LEVELS.length);
const show = opt.show === '1';

let seed = 7;
const rnd = (n: number) => {
    seed = (Math.imul(seed, 1103515245) + 12345) & 0x7fffffff;
    return (seed >>> 8) % n;
};
const without = (list: Placement[], i: number) => list.filter((_, k) => k !== i);

/** Do what the step says. */
function follow(list: Placement[], s: Step): Placement[] {
    const rest = list.filter((p) => p !== s.mine && p !== s.from && !(p.x === s.ref.x && p.y === s.ref.y));
    return s.kind === 'remove' ? rest : [...rest, { ...s.ref }];
}

const problems: string[] = [];
const kinds = new Map<string, number>();
let tries = 0;
let longest = '';
let slowest = 0;
for (let n = from; n <= to; n += every) {
    const level = WORLD_LEVELS[n - 1];
    const board = new Board(level);
    const world = worldOfLevel(n);
    const fixed = (level.fixed ?? []).map((p) => ({ ...p, fixed: true }));
    const ref = level.solution.map((p) => ({ ...p }));
    const palette = level.palette ?? world.palette ?? CLASSIC_COLORS;
    const free = (list: Placement[]) => {
        for (let k = 0; k < 200; k++) {
            const x = rnd(board.w);
            const y = rnd(board.h);
            if (board.buildable(x, y) && ![...fixed, ...list].some((p) => p.x === x && p.y === y)) return { x, y };
        }
        return null;
    };
    const boards: [string, Placement[]][] = [['empty', []]];
    const i = rnd(ref.length);
    boards.push(['one missing', without(ref, i)]);
    const set = variants(ref[i].type, palette);
    if (set.length > 1) boards.push(['one turned', ref.map((p, k) => (k === i ? { ...p, ...set[rnd(set.length)] } : p))]);
    const spot = free(ref);
    const j = rnd(ref.length);
    if (spot) boards.push(['one moved', ref.map((p, k) => (k === j ? { ...p, ...spot } : p))]);
    const half: Placement[] = ref.filter(() => rnd(2) === 0);
    boards.push(['half', half]);
    const mess: Placement[] = [];
    for (const p of ref) {
        const at = rnd(3) ? free(mess) : null;
        const v = variants(p.type, palette);
        if (at) mess.push({ ...p, ...v[rnd(v.length)], ...at });
    }
    boards.push(['mess', mess]);
    const names = new Set(level.tray.map((t) => machineName(world, t.type, COMPONENTS[t.type].name)));
    const others = [...new Set((Object.keys(COMPONENTS) as ComponentType[]).map((t) => machineName(world, t, COMPONENTS[t].name)))].filter((m) => ![...names].some((k) => k.includes(m)));

    for (const [what, list] of boards) {
        if (simulate(board, [...fixed, ...list]).outcome.success) continue;
        tries++;
        const scene = (now: Placement[]): HintScene => ({ level, board, world, placements: [...fixed, ...now] });
        const say = (text: string) => problems.push(`level ${n} (${what}): ${text}`);
        const said: string[] = [];
        let before: ReturnType<typeof nextHint> = null;
        for (let used = 0; used < 3; used++) {
            const t0 = performance.now();
            const h = nextHint(scene(list), used, before ?? undefined);
            slowest = Math.max(slowest, performance.now() - t0);
            before = h;
            if (!h) {
                say(`no hint ${used + 1}`);
                break;
            }
            said.push(h.text);
            if (h.text.length > longest.length) longest = h.text;
            if (h.text.length > 125) say(`too long: ${h.text}`);
            if (/undefined|null|NaN/.test(h.text)) say(`broken: ${h.text}`);
            for (const m of others) if (new RegExp(`\\b${m}\\b`).test(h.text)) say(`names a ${m}: ${h.text}`);
            if (h.cell && !board.inside(h.cell.x, h.cell.y)) say(`points off the board: ${h.text}`);
        }
        if (show) console.log(`${n} ${what}\n   ${said.join('\n   ')}`);
        // doing what they say works out
        let now = list;
        let k = 0;
        for (; k < 14; k++) {
            const s = nextStep(scene(now));
            if (!s) break;
            if (k === 0) kinds.set(`${s.kind} ${s.ref.type}`, (kinds.get(`${s.kind} ${s.ref.type}`) ?? 0) + 1);
            now = follow(now, s);
            for (const t of level.tray) if (now.filter((p) => p.type === t.type && (t.type !== 'teleporter' || (p.pair ?? 0) === (t.pair ?? 0))).length > t.count) say(`asks for more ${t.type} than there are`);
        }
        if (k === 14) say(`following the hints never solves it: ${said.join(' / ')}`);
    }
}
console.log(`${tries} stuck boards. First steps: ${[...kinds].sort((p, q) => q[1] - p[1]).map(([k, v]) => `${k} ${v}`).join(', ')}`);
console.log(`Longest (${longest.length}): ${longest}\nSlowest hint: ${slowest.toFixed(0)} ms`);
if (problems.length) {
    console.log(`\n${problems.length} PROBLEMS\n${problems.slice(0, 60).join('\n')}`);
    process.exitCode = 1;
} else console.log('Every hint makes sense and leads to a solution.');
