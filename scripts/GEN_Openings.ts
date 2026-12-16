/**
 * GEN_Openings
 * ------------
 * The helper cat's opening line for levels that teach nothing new (lessons have their own, in
 * DATA_Lessons.ts). Every line is worked out from the level itself, so it is always true: who wants
 * what, who goes where, how many cats are missing, what is in the way.
 */
import { CatAttrs, catKey, COLOR_LABEL, FORM_LABEL, GEAR_LABEL } from './DATA_Cats';
import { COMPONENTS, ComponentType } from './DATA_Components';
import { LevelDef } from './DATA_Levels';
import { machineName, WorldDef } from './DATA_Worlds';
import { Board } from './SIM_Board';
import { SimResult, simulate } from './SIM_Run';

const COUNT = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight'];
const FLIERS: ComponentType[] = ['launcher', 'magnet', 'fan'];
const cap = (t: string) => t[0].toUpperCase() + t.slice(1);
const list = (w: string[]) => (w.length > 1 ? `${w.slice(0, -1).join(', ')} and ${w[w.length - 1]}` : (w[0] ?? ''));

/** "a large fluffy robot cat with a crown": only what has to change about this cat. */
function order(want: CatAttrs, start: CatAttrs): string | null {
    const words: string[] = [];
    if (want.size !== start.size) words.push(want.size);
    if (!!want.fluffy !== !!start.fluffy) words.push(want.fluffy ? 'fluffy' : 'smooth');
    if (want.color !== start.color) words.push(COLOR_LABEL[want.color].toLowerCase());
    if (want.form !== start.form && want.form) words.push(FORM_LABEL[want.form].toLowerCase());
    const gear = (want.gear ?? []).filter((g) => !start.gear?.includes(g)).map((g) => GEAR_LABEL[g]);
    if (!words.length && !gear.length) return null;
    const first = words[0] ?? 'cat';
    return `${/^[aeiou]/.test(first) ? 'an' : 'a'} ${[...words, 'cat'].join(' ')}${gear.length ? ` with ${list(gear)}` : ''}`;
}

/** The start cat a cat was copied from (itself if it was not). */
function rootOf(run: SimResult, id: number): number {
    let c = run.cats.find((k) => k.id === id)!;
    while (c.parent !== null) c = run.cats.find((k) => k.id === c.parent)!;
    return c.id;
}

export function openingLine(level: LevelDef, world: WorldDef): string {
    const board = new Board(level);
    const run = simulate(board, [...(level.fixed ?? []), ...level.solution]);
    const starts = level.doors.flatMap((d) => d.cats);
    const wanted = level.boxes.reduce((n, b) => n + b.wants.reduce((m, w) => m + (w.count ?? 1), 0), 0);
    const spot = (id: string) => (level.boxes.length > 1 ? `${world.destName} ${id}` : `the ${world.destName}`);
    const pick = (lines: string[]) => lines[(level.id * 7) % lines.length];
    const tray = (t: ComponentType) => level.tray.filter((k) => k.type === t).reduce((n, k) => n + k.count, 0);
    const name = (t: ComponentType) => machineName(world, t, COMPONENTS[t].name);
    /** Who ends up where, in the level's own solution. */
    const trips = run.cats
        .filter((c) => c.correct)
        .map((c) => ({ box: c.box!, end: c.attrs, root: rootOf(run, c.id) }))
        .map((t) => ({ ...t, start: run.cats.find((k) => k.id === t.root)!.moves[0].attrs }))
        .sort((p, q) => p.box.localeCompare(q.box));

    // a whole queue through the same machines
    const queue = Math.max(...level.doors.map((d) => d.cats.length));
    if (queue >= 3) return pick([`${COUNT[queue]} cats in a row! They all walk the same way, so each machine works on every one.`, `Here come ${COUNT[queue].toLowerCase()} cats! Build one good road and they all follow it.`]);

    /** What each place wants done, in a few words. */
    const orders = trips.map((t) => ({ box: t.box, text: order(t.end, t.start) }));
    const different = new Set(trips.map((t) => catKey(t.end))).size > 1;

    if (wanted > starts.length) {
        const come = `${COUNT[starts.length]} cat${starts.length > 1 ? 's' : ''} come${starts.length > 1 ? '' : 's'} in, but ${COUNT[wanted].toLowerCase()} are wanted`;
        const [p, q] = [orders.find((o) => o.box === 'A'), orders.find((o) => o.box === 'B')];
        if (starts.length === 1 && level.boxes.length === 2 && different && p && q) {
            const say = (o: { box: string; text: string | null }) => `${spot(o.box)} wants ${o.text ?? 'it as it is'}`;
            const both = `Copy the cat! ${cap(say(p))}, ${say(q)}.`;
            if (both.length <= 105) return both;
        }
        if (!different && orders[0]?.text) return pick([`${come}. Change the cat first, then copy it!`, `${come}. One copy saves you work!`]);
        return different ? pick([`${come}. Look at each bubble: they are not the same!`, `${come}. What has to happen before the copy, and what after?`]) : `${come}. Where is the best place to copy?`;
    }

    if (trips.length > 1) {
        const looks = new Set(trips.map((t) => t.start.color));
        if (level.boxes.length > 1 && looks.size === trips.length && !tray('paint')) {
            const who = trips.map((t, i) => `the ${COLOR_LABEL[t.start.color].toLowerCase()} ${i ? 'one' : 'cat'} ${i ? '' : 'goes '}to ${spot(t.box)}`);
            return `${cap(who.join(', '))}.`;
        }
        if (level.boxes.length > 1 && different) return `Two cats, two orders. Check the bubbles: who becomes what?`;
        if (looks.size > 1) return 'Two different cats, but the orders are the same. Check the bubbles!';
        return level.boxes.length > 1 ? `Both cats look the same, so it doesn't matter who goes where.` : `Both cats go to the same place. Bring them together!`;
    }

    // one cat, one place
    const wish = orders[0]?.text;
    const flier = FLIERS.find(tray);
    const turns = tray('redirector');
    const route = tray('teleporter')
        ? pick([`The ${name('teleporter')}s are your shortcut.`, `Walk into one ${name('teleporter')}, come out of the other!`])
        : flier
          ? pick([`Part of the way, it has to fly!`, `Find a good place for the ${name(flier)}.`])
          : turns > 1
            ? pick([`It takes ${COUNT[turns].toLowerCase()} turns to get there.`, `${COUNT[turns]} turns, and it's there!`])
            : '';
    if (!wish) return `${cap(spot('A'))} wants the cat as it is. ${route}`.trim();
    return `${cap(spot('A'))} wants ${wish}. ${route}`.trim();
}
