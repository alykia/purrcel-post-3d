/**
 * GEN_Teaching
 * ------------
 * Checks that the adventure teaches the way DATA_Lessons.ts promises. It looks at the finished
 * levels only (trays and bolted-down machines), so a hand edit or a rebuild that breaks the order
 * fails `npx tsx tools/worlds.ts`:
 *
 *   1. a level never brings more than one machine the player has not met,
 *   2. a level with a new machine has nothing else in it, or just one machine already known,
 *   3. the level right after it gives two of the new machine (and at most the Slide with it),
 *      and really needs both; or it comes one level later, after the machine with one Slide,
 *   4. the two levels around or after that mix it with machines already known, in different layouts
 *      (the world's first machine waits for the second: there is nothing to mix it with yet),
 *   5. a machine a world renames (Catapult, Star Gate...) comes back in an equally small level,
 *   6. until a level brings a machine that changes a cat's size, every cat is a medium one,
 *   7. once a new (or renamed) machine is in, every lesson uses it until the next one arrives,
 *   8. lessons match their entry in DATA_Lessons.ts, and nothing shorter solves them.
 */
import { ComponentType } from './DATA_Components';
import { LESSON_BY_ID } from './DATA_Lessons';
import { LevelDef } from './DATA_Levels';
import { worldById } from './DATA_Worlds';
import { searchSolutions } from './GEN_Search';
import { Board } from './SIM_Board';

/** Machines in a level, with how many (a pair of portals is one). */
export function machinesIn(lv: LevelDef): Map<ComponentType, number> {
    const out = new Map<ComponentType, number>();
    for (const t of lv.tray) out.set(t.type, (out.get(t.type) ?? 0) + (t.type === 'teleporter' ? t.count / 2 : t.count));
    for (const p of lv.fixed ?? []) out.set(p.type, (out.get(p.type) ?? 0) + (p.type === 'teleporter' ? 0.5 : 1));
    return out;
}

export interface TeachingReport {
    /** Problems by level number. */
    errors: Map<number, string[]>;
    /** The level each machine first appears in, in order. */
    firsts: { type: ComponentType; level: number }[];
}

export function checkTeaching(levels: LevelDef[]): TeachingReport {
    const errors = new Map<number, string[]>();
    const err = (id: number, text: string) => errors.set(id, [...(errors.get(id) ?? []), text]);
    const met = new Set<ComponentType>();
    const firsts: TeachingReport['firsts'] = [];
    const renamed = new Set<string>();
    /** The last machine that came in, and in which world. */
    let newest: { type: ComponentType; world?: string } | null = null;

    levels.forEach((lv, i) => {
        const use = machinesIn(lv);
        const world = worldById(lv.world as Parameters<typeof worldById>[0]);
        const fresh = [...use.keys()].filter((t) => !met.has(t));
        const total = [...use.values()].reduce((a, b) => a + b, 0);

        if (fresh.length > 1) err(lv.id, `teaches ${fresh.length} machines at once: ${fresh.join(', ')}`);
        for (const t of fresh) {
            met.add(t);
            newest = { type: t, world: lv.world };
            firsts.push({ type: t, level: lv.id });
            if (!world.introduces.includes(t)) err(lv.id, `${t} is new here but not in ${world.id}'s list of new machines`);
            if (use.get(t) !== 1 || total > 2) err(lv.id, `${t} is new, so it should come alone or with one known machine`);
            const pair = (next?: LevelDef) => {
                const u = next && machinesIn(next);
                return !!u && next.world === lv.world && u.get(t) === 2 && [...u.keys()].every((k) => k === t || k === 'redirector');
            };
            const after = levels.slice(i + 1, i + 4);
            const eased = after[0] ? machinesIn(after[0]) : new Map<ComponentType, number>();
            const waits = eased.size === 2 && eased.get(t) === 1 && eased.get('redirector') === 1;
            const two = pair(after[0]) ? 0 : waits && pair(after[1]) ? 1 : -1;
            if (two < 0) err(lv.id, `the level after it should give two of ${t} (or one with a Slide, then two)`);
            if (world.introduces[0] !== t) {
                const mixes = after.filter((_, k) => k !== Math.max(two, 0));
                for (const m of mixes) {
                    const mu = machinesIn(m);
                    if (!mu.has(t) || mu.size < 2) err(lv.id, `level ${m.id} should mix ${t} with known machines`);
                }
                if (mixes.length < 2 || mixes[0].layout.join() === mixes[1].layout.join()) err(lv.id, 'the two practice levels after it need different layouts');
            }
        }
        // a familiar machine under a new name
        for (const t of Object.keys(world.names) as ComponentType[]) {
            if (!use.has(t) || fresh.includes(t)) continue;
            const key = `${world.id}:${t}`;
            if (renamed.has(key) || world.introduces.includes(t)) continue;
            renamed.add(key);
            newest = { type: t, world: lv.world };
            if (use.get(t) !== 1 || total > 2) err(lv.id, `${t} is called "${world.names[t]}" here for the first time: keep this level small`);
        }

        if (!met.has('chonk') && !met.has('smol')) {
            const cats = [...lv.doors.flatMap((d) => d.cats), ...lv.boxes.flatMap((b) => b.wants)];
            if (cats.some((c) => c.size !== 'medium')) err(lv.id, 'has small or large cats before the player knows about sizes');
        }

        const lesson = LESSON_BY_ID.get(lv.id);
        if (lesson) {
            if (!lesson.play && newest && newest.world === lv.world && !use.has(newest.type)) err(lv.id, `does without ${newest.type}, so it belongs before the level that brings it`);
            const want = new Map<ComponentType, number>();
            for (const t of lesson.use) want.set(t, (want.get(t) ?? 0) + 1);
            const line = (m: Map<ComponentType, number>) => [...m].map(([t, n]) => `${t} x${n}`).sort().join(', ');
            if (line(want) !== line(use)) err(lv.id, `the lesson is ${line(want)}, the level has ${line(use)}`);
            const r = searchSolutions(lv, new Board(lv), { budget: 3_000_000, maxSteps: lesson.use.length - 1, maxLayer: 3_000_000, firstOnly: true });
            if (r.solutions.length) err(lv.id, `can be solved with ${r.minPieces} machine(s), so it does not teach all of them`);
            else if (r.capped && !needsAll(lv, lesson.use)) err(lv.id, 'too big to prove every machine is needed');
        }
    });
    return { errors, firsts };
}

/**
 * For levels too big to search whole. Paint and fluff never change where a cat walks, so the proof
 * splits in two: someone wants a colour (and fluff) no cat arrives with, so one of each is needed;
 * and with every cat already dressed for the party, the walking machines still can't spare one.
 */
function needsAll(lv: LevelDef, use: readonly ComponentType[]): boolean {
    const styling = (t: ComponentType) => t === 'paint' || t === 'fluff';
    const cats = lv.doors.flatMap((d) => d.cats);
    const wants = lv.boxes.flatMap((b) => b.wants);
    const count = (t: ComponentType) => use.filter((u) => u === t).length;
    if (count('paint') > 1 || (count('paint') && !wants.some((w) => cats.every((c) => c.color !== w.color)))) return false;
    if (count('fluff') > 1 || (count('fluff') && (!wants.some((w) => w.fluffy) || cats.some((c) => c.fluffy)))) return false;
    const dress = <T extends object>(c: T): T => ({ ...c, color: 'orange', fluffy: true });
    const walk: LevelDef = {
        ...lv,
        doors: lv.doors.map((d) => ({ ...d, cats: d.cats.map(dress) })),
        boxes: lv.boxes.map((b) => ({ ...b, wants: [{ ...dress(b.wants[0]), count: b.wants.reduce((n, w) => n + w.count, 0) }] })),
        tray: lv.tray.filter((t) => !styling(t.type)),
        solution: lv.solution.filter((s) => !styling(s.type)),
    };
    const r = searchSolutions(walk, new Board(walk), { budget: 3_000_000, maxSteps: use.filter((t) => !styling(t)).length - 1, maxLayer: 3_000_000, firstOnly: true });
    return !r.solutions.length && !r.capped;
}
