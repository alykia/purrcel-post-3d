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
 *      and really needs both,
 *   4. the next two levels after that mix it with machines already known, in different layouts
 *      (the world's first machine waits for the second: there is nothing to mix it with yet),
 *   5. a machine a world renames (Catapult, Star Gate...) comes back in an equally small level,
 *   6. lessons match their entry in DATA_Lessons.ts, and nothing shorter solves them.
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

    levels.forEach((lv, i) => {
        const use = machinesIn(lv);
        const world = worldById(lv.world as Parameters<typeof worldById>[0]);
        const fresh = [...use.keys()].filter((t) => !met.has(t));
        const total = [...use.values()].reduce((a, b) => a + b, 0);

        if (fresh.length > 1) err(lv.id, `teaches ${fresh.length} machines at once: ${fresh.join(', ')}`);
        for (const t of fresh) {
            met.add(t);
            firsts.push({ type: t, level: lv.id });
            if (!world.introduces.includes(t)) err(lv.id, `${t} is new here but not in ${world.id}'s list of new machines`);
            if (use.get(t) !== 1 || total > 2) err(lv.id, `${t} is new, so it should come alone or with one known machine`);
            const next = levels[i + 1];
            const u = next && machinesIn(next);
            if (!u || next.world !== lv.world || u.get(t) !== 2 || [...u.keys()].some((k) => k !== t && k !== 'redirector')) err(lv.id, `the level after it should give two of ${t}`);
            if (world.introduces[0] !== t) {
                const mixes = levels.slice(i + 2, i + 4);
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
            if (use.get(t) !== 1 || total > 2) err(lv.id, `${t} is called "${world.names[t]}" here for the first time: keep this level small`);
        }

        const lesson = LESSON_BY_ID.get(lv.id);
        if (lesson) {
            const want = new Map<ComponentType, number>();
            for (const t of lesson.use) want.set(t, (want.get(t) ?? 0) + 1);
            const line = (m: Map<ComponentType, number>) => [...m].map(([t, n]) => `${t} x${n}`).sort().join(', ');
            if (line(want) !== line(use)) err(lv.id, `the lesson is ${line(want)}, the level has ${line(use)}`);
            const r = searchSolutions(lv, new Board(lv), { budget: 3_000_000, maxSteps: lesson.use.length - 1, maxLayer: 3_000_000, firstOnly: true });
            if (r.solutions.length) err(lv.id, `can be solved with ${r.minPieces} machine(s), so it does not teach all of them`);
            else if (r.capped) err(lv.id, 'too big to prove every machine is needed');
        }
    });
    return { errors, firsts };
}
