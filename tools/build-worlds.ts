/**
 * Builds the generated adventure levels:  npx tsx tools/build-worlds.ts [--level N] [--jobs N]
 *
 * Every level without a hand-made one (scripts/DATA_WorldLevels.ts) gets a slot from planWorld():
 * a target difficulty on its world's curve, a puzzle template and the world machines it must
 * feature. Each world starts gentler than the last one ended and climbs to a finale; every fifth
 * level is a breather or a many-cats spectacle, every tenth a mini-boss.
 *
 * Fixed seeds are tried in order until the generator returns a strictly valid level in band with
 * no obvious shortcut, so a rebuild gives the same levels. Slots run in parallel child processes;
 * names are handed out at the end (tools/world-names.ts). Result: scripts/DATA_WorldGen.ts.
 */
import { spawn } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { cpus } from 'node:os';
import { catKey } from '../scripts/DATA_Cats';
import { ComponentType } from '../scripts/DATA_Components';
import { LevelDef } from '../scripts/DATA_Levels';
import { analyzeDifficulty } from '../scripts/GEN_Difficulty';
import { Lesson, LESSON_BY_ID, LESSONS } from '../scripts/DATA_Lessons';
import { searchSolutions } from '../scripts/GEN_Search';
import { Board } from '../scripts/SIM_Board';
import { generateLevel, TemplateId, templatesFor, Tier } from '../scripts/GEN_Generator';
import { TEMPLATE_HINTS } from '../scripts/GEN_Names';
import { validateLevel } from '../scripts/GEN_Validate';
import { allMedium, SIZES_FROM, WORLD_HAND, WORLD_SIZE, WORLD_START, worldOfLevel } from '../scripts/DATA_WorldLevels';
import { WorldDef, WorldId, WORLDS } from '../scripts/DATA_Worlds';
import { EXTRA_HINTS, Tag, WORLD_NAMES } from './world-names';

interface Slot {
    id: number;
    t: TemplateId;
    target: number;
    feat: ComponentType[];
    min: number;
    crowd: number;
    tag?: 'finale' | 'boss';
    /** Lessons: exactly the machines to teach with. */
    lesson?: Lesson;
}

/** Difficulty score (GEN_Difficulty) right after each world's lessons, and at its end. */
const CURVE: Record<WorldId, [number, number]> = { workshop: [1, 9], garden: [4, 9], bedtime: [6, 9.5], space: [6, 11.5], gothic: [6.5, 13], robots: [7, 14], medieval: [7, 15.5] };
/**
 * Seeds count from here, not from the level number, so giving a world more levels does not change
 * the puzzles of the worlds after it. (Never change these numbers; a new world gets a free range.)
 */
const SEED_BASE: Record<WorldId, number> = { workshop: 0, garden: 200, bedtime: 10, space: 25, gothic: 50, robots: 80, medieval: 120 };
const seedId = (id: number) => {
    const w = worldOfLevel(id).id;
    let n = id - WORLD_START[w] + 1;
    // the night world's two Fluffifier lessons moved to the garden: the lessons after them keep their puzzles
    if (w === 'bedtime' && n <= 10) n = n <= 8 ? n + 2 : n - 8;
    return SEED_BASE[w] + n;
};
/**
 * The plan of a world whose machines changed after its levels were made, so a rebuild still gives
 * those same levels: where its template rotation starts, its star machines, and what it leaves out.
 */
const KEEP: Partial<Record<WorldId, { turn: number; stars?: ComponentType[]; without?: ComponentType[] }>> = {
    bedtime: { turn: 2, stars: ['fluff', 'chonk', 'teleporter'], without: ['copycat'] },
    space: { turn: 3, stars: ['antenna', 'fan', 'copycat'] },
    gothic: { turn: 4 },
    robots: { turn: 5 },
    medieval: { turn: 6 },
};
const starsOf = (w: WorldDef) => KEEP[w.id]?.stars ?? w.introduces;
const poolOf = (w: WorldDef) => w.pool.filter((c) => !KEEP[w.id]?.without?.includes(c));
/** Machines to show off, in rotation. */
const FEATURE: Record<WorldId, ComponentType[][]> = {
    workshop: [],
    garden: [['paint'], ['fluff'], ['copycat']],
    bedtime: [['fluff'], ['teleporter'], ['chonk']],
    space: [['antenna'], ['fan'], ['copycat'], ['antenna', 'fan'], ['teleporter']],
    gothic: [['converter'], ['wings'], ['cloak'], ['converter', 'cloak', 'wings']],
    robots: [['robot'], ['magnet'], ['smol'], ['robot', 'magnet']],
    medieval: [['armour'], ['launcher'], ['crown'], ['armour', 'crown'], ['fan', 'teleporter']],
};
const GENTLE: TemplateId[] = ['transform', 'airborne', 'mixed', 'obstacle', 'teleport', 'duplicate', 'specialize', 'branching'];
const TRICKY: TemplateId[] = ['specialize', 'mixed', 'airborne', 'branching', 'combo', 'teleport', 'specialize', 'obstacle', 'mixed', 'combo'];
/** Templates made only of slides, paws and copies: they cannot promise a makeover machine. */
const PLAIN: TemplateId[] = ['directional', 'obstacle', 'duplicate', 'branching'];

function planWorld(w: WorldDef): Slot[] {
    const size = WORLD_SIZE[w.id];
    const [lo, hi] = CURVE[w.id];
    const ok = templatesFor(poolOf(w));
    const out: Slot[] = [];
    let g = KEEP[w.id]?.turn ?? w.number;
    let f = 0;
    let last: TemplateId | null = null;
    const first = Math.max(0, ...LESSONS.filter((l) => worldOfLevel(l.id) === w).map((l) => l.id - WORLD_START[w.id] + 1)) + 1;
    for (let i = 1; i <= size; i++) {
        const id = WORLD_START[w.id] + i - 1;
        if (WORLD_HAND.some((l) => l.id === id)) continue;
        const lesson = LESSON_BY_ID.get(id);
        if (lesson) {
            out.push({ id, t: 'directional', target: lesson.target ?? 3, feat: [], min: 1, crowd: 0, lesson });
            continue;
        }
        let target = lo + ((hi - lo) * (i - first)) / Math.max(1, size - first);
        let t: TemplateId;
        let crowd = 0;
        let min = 1;
        let tag: Slot['tag'];
        if (i === size) {
            t = 'combo';
            target = hi + 0.5;
            min = 2;
            tag = 'finale';
        } else if (i % 10 === 0) {
            t = 'combo';
            target += 0.8;
            tag = 'boss';
        } else if (i % 5 === 0) {
            t = 'chaos';
            target = Math.max(4.5, target - 2);
            crowd = 3;
        } else {
            const list = target < 7 ? GENTLE : TRICKY;
            do t = list[g++ % list.length];
            while (!ok.includes(t) || t === last || (t === 'obstacle' && target > 10)); // long slide-only mazes drag
        }
        last = t;
        let feat: ComponentType[] = [];
        if (!PLAIN.includes(t)) {
            const all = FEATURE[w.id];
            feat = all[f++ % all.length];
            // only these two templates place portals
            if (feat.every((c) => c === 'teleporter') && t !== 'teleport' && t !== 'combo') feat = all[f++ % all.length];
            if (t === 'teleport') feat = ['teleporter'];
            // a flight level shows off something that flies; a crowd needs a makeover
            const fly = (['launcher', 'fan', 'magnet'] as ComponentType[]).filter((c) => w.pool.includes(c));
            if (t === 'airborne') feat = fly;
            if (t === 'chaos') feat = starsOf(w).filter((c) => !['launcher', 'fan', 'magnet', 'teleporter', 'copycat'].includes(c));
            if (tag) feat = starsOf(w);
        }
        out.push({ id, t, target, feat, min, crowd, tag });
    }
    return out;
}

/** What makes two puzzles the same puzzle to a player. */
const shape = (lv: LevelDef) => JSON.stringify([lv.layout, lv.doors.map((d) => [d.side, d.at])]);

/**
 * A lesson: exactly the machines it names. Every one of them must be needed, and nothing shorter
 * may work (the whole search space is checked), so "two of these" really takes two.
 */
function buildLesson(s: Slot): LevelDef | null {
    const w = worldOfLevel(s.id);
    const { use, starts } = s.lesson!;
    const big = use.length >= 4;
    // Magnets only fling robot cats: without a Robot Converter the cats arrive as robots.
    const startForm = use.includes('magnet') && !use.includes('robot') ? ('robot' as const) : undefined;
    for (let k = 0; k < 400; k++) {
        const slack = k < 120 ? 0.8 : k < 250 ? 1.5 : 3;
        const { level: lv } = generateLevel(500_000 + seedId(s.id) * 1000 + k, {
            tier: 'easy',
            id: s.id,
            allowed: [...new Set(use)],
            exact: use,
            starts,
            startForm,
            palette: w.palette,
            band: [s.target - slack, s.target + slack],
            noShortcut: false,
            obstacles: big ? [2, 4] : [1, 3],
            w: big ? [5, 6] : [5, 5],
            h: big ? [6, 7] : [5, 6],
            maxAttempts: 60,
        });
        if (!lv) continue;
        if (s.id < SIZES_FROM) {
            allMedium(lv);
            if (lv.boxes.some((b) => new Set(b.wants.map((x) => catKey({ ...x }))).size < b.wants.length)) continue;
        }
        if (validateLevel(lv, { strict: true }).length) continue;
        const r = searchSolutions(lv, new Board(lv), { budget: 300_000, maxSteps: use.length - 1, firstOnly: true });
        if (r.solutions.length || r.capped) continue;
        return lv;
    }
    return null;
}

function build(s: Slot): LevelDef | null {
    if (s.lesson) return buildLesson(s);
    const w = worldOfLevel(s.id);
    // First the planned template; if it cannot reach the target, all-rounders with a wider band.
    const tries: { t: TemplateId; slack: number; feat: ComponentType[]; n: number }[] = [
        { t: s.t, slack: 0.8, feat: s.feat, n: 60 },
        { t: s.t, slack: 1.5, feat: s.feat, n: 60 },
        { t: s.crowd ? 'chaos' : 'mixed', slack: 1.5, feat: s.feat, n: 60 },
        { t: s.crowd ? 'chaos' : 'combo', slack: 2, feat: starsOf(w), n: 120 },
        { t: 'transform', slack: 2, feat: s.feat, n: 60 }, // very gentle targets
    ];
    let k = 0;
    for (const a of tries) {
        for (let j = 0; j < a.n; j++, k++) {
            const tier: Tier = s.target < 7.5 ? 'medium' : 'challenging';
            const pieces: [number, number] = [Math.max(2, Math.round(s.target * 0.45)), Math.max(3, Math.min(9, Math.round(s.target * 0.66)))];
            const big = s.target >= 9;
            const res = generateLevel(700_000 + seedId(s.id) * 1000 + k, {
                tier,
                template: a.t,
                id: s.id,
                allowed: poolOf(w),
                palette: w.palette,
                pieces,
                band: [s.target - a.slack, s.target + a.slack],
                featured: a.feat.length ? a.feat : undefined,
                featuredMin: s.min,
                noShortcut: true,
                w: big ? [6, 7] : [5, 6],
                h: big ? [6, 8] : [5, 7],
                maxAttempts: 80,
            });
            const lv = res.level;
            if (!lv) continue;
            if (s.crowd && lv.boxes.reduce((n, b) => n + b.wants.reduce((m, x) => m + x.count, 0), 0) < s.crowd) continue;
            if (validateLevel(lv, { strict: true }).length) continue;
            return lv;
        }
    }
    return null;
}

/** Hand out names: tagged ones to levels that fit, then the general ones. */
function nameWorld(w: WorldDef, levels: LevelDef[], slots: Map<number, Slot>): void {
    const taken = new Set(LESSONS.map((l) => l.name));
    const pool = WORLD_NAMES[w.id].filter((e) => !taken.has(typeof e === 'string' ? e : e[0]));
    const fits = (lv: LevelDef, tag: Tag) => slots.get(lv.id)?.tag === tag || (!slots.get(lv.id)?.tag && (lv.template === tag || lv.solution.some((p) => p.type === tag)));
    const left = new Set(levels);
    // rare tags first, so a name with few possible homes is not left over
    const tagged = pool.filter((e): e is [string, Tag] => Array.isArray(e)).map((e) => ({ e, n: levels.filter((l) => fits(l, e[1])).length }));
    tagged.sort((a, b) => a.n - b.n);
    for (const { e } of tagged) {
        const homes = [...left].filter((l) => fits(l, e[1]));
        if (!homes.length) continue;
        const lv = homes[(e[0].length * 7) % homes.length];
        lv.name = e[0];
        left.delete(lv);
    }
    const plain = pool.filter((e): e is string => typeof e === 'string');
    for (const lv of left) {
        const n = plain.shift();
        if (!n) throw new Error(`${w.id}: not enough names (${left.size} levels without a tagged one)`);
        lv.name = n;
    }
}

const arg = (k: string) => (process.argv.includes(k) ? process.argv[process.argv.indexOf(k) + 1] : null);
const slots = WORLDS.flatMap(planWorld);
const byId = new Map(slots.map((s) => [s.id, s]));

if (arg('--slot')) {
    // child process: one level as JSON on stdout
    const s = byId.get(Number(arg('--slot')))!;
    process.stdout.write(JSON.stringify(build(s)));
} else {
    const only = arg('--level') ? Number(arg('--level')) : null;
    const todo = slots.filter((s) => only === null || s.id === only);
    const jobs = Number(arg('--jobs') ?? Math.max(1, cpus().length - 6));
    const got = new Map<number, LevelDef>();
    const t0 = Date.now();
    const run = (s: Slot) =>
        new Promise<void>((done) => {
            const c = spawn(process.execPath, ['--import', 'tsx', 'tools/build-worlds.ts', '--slot', String(s.id)], { stdio: ['ignore', 'pipe', 'inherit'] });
            let buf = '';
            c.stdout.on('data', (d) => (buf += d));
            c.on('close', () => {
                const lv = buf ? (JSON.parse(buf) as LevelDef | null) : null;
                if (lv) got.set(s.id, lv);
                const d = lv ? analyzeDifficulty(lv, { search: false }).score : 0;
                console.log(`L${s.id} ${worldOfLevel(s.id).id} ${s.t} target ${s.target.toFixed(1)}: ${lv ? `${lv.template} seed ${lv.seed}, score ${d.toFixed(1)} [${lv.solution.map((p) => p.type).join(',')}]` : 'NO LEVEL'}`);
                done();
            });
        });
    const queue = [...todo];
    await Promise.all(
        Array.from({ length: jobs }, async () => {
            for (let s = queue.shift(); s; s = queue.shift()) await run(s);
        }),
    );
    const out = [...got.values()].sort((a, b) => a.id - b.id);
    const seen = new Map<string, number>();
    for (const lv of out) {
        const k = shape(lv);
        if (seen.has(k)) console.log(`SAME LAYOUT: ${seen.get(k)} and ${lv.id}`);
        seen.set(k, lv.id);
    }
    let prevHint = '';
    for (const lv of out) {
        const list = [...(TEMPLATE_HINTS[lv.template as TemplateId] ?? []), ...(EXTRA_HINTS[lv.template as TemplateId] ?? [])];
        let i = seedId(lv.id) % list.length;
        if (list[i] === prevHint) i = (i + 1) % list.length;
        lv.hint = prevHint = list[i];
    }
    console.log(`${out.length}/${todo.length} levels in ${Math.round((Date.now() - t0) / 1000)} s`);
    if (only === null) {
        if (out.length !== todo.length) throw new Error('some slots have no level: nothing written');
        for (const lv of out) {
            const l = LESSON_BY_ID.get(lv.id);
            if (l) Object.assign(lv, { name: l.name, hint: l.hint, template: 'lesson' });
        }
        for (const w of WORLDS) nameWorld(w, out.filter((l) => worldOfLevel(l.id).id === w.id && !LESSON_BY_ID.has(l.id)), byId);
        writeFileSync('scripts/DATA_WorldGen.ts', `/**\n * Generated adventure levels. Written by tools/build-worlds.ts from fixed seeds.\n * Do not edit by hand: change the plan or the generator and run the tool again.\n */\nimport { LevelDef } from './DATA_Levels';\n\nexport const WORLD_GEN: LevelDef[] = ${JSON.stringify(out, null, 1)};\n`);
        console.log(`Wrote ${out.length} levels.`);
    }
}
