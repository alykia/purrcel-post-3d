/**
 * Adventure level checker:  npx tsx tools/worlds.ts [--solve]
 * Validates all 195 adventure levels (strict: real simulation, every piece needed, empty board
 * fails), checks each world uses only its own machines and palette, that they teach them one at a time
 * (GEN_Teaching), and prints a difficulty line.
 */
import { WORLD_LEVELS, worldOfLevel, WORLD_SIZE, WORLD_START } from '../scripts/DATA_WorldLevels';
import { validateLevel } from '../scripts/GEN_Validate';
import { analyzeDifficulty } from '../scripts/GEN_Difficulty';
import { WORLDS } from '../scripts/DATA_Worlds';
import { searchSolutions } from '../scripts/GEN_Search';
import { Board } from '../scripts/SIM_Board';
import { checkTeaching, machinesIn } from '../scripts/GEN_Teaching';
const solve = process.argv.includes('--solve');
let bad = 0;
for (const w of WORLDS) {
    const n = WORLD_LEVELS.filter((l) => l.id >= WORLD_START[w.id] && l.id < WORLD_START[w.id] + WORLD_SIZE[w.id]).length;
    if (n !== WORLD_SIZE[w.id]) { console.log(`World ${w.number}: ${n}/${WORLD_SIZE[w.id]} levels`); bad++; }
}
const teaching = checkTeaching(WORLD_LEVELS);
/** Two levels close together that start, end and get solved on the same tiles feel like the same level. */
const plan = (lv: (typeof WORLD_LEVELS)[number]) => {
    const spots = lv.layout.flatMap((r, y) => r.split(' ').map((c, x) => (/[A-Z]/.test(c) ? `${x},${y}` : '')).filter(Boolean));
    return JSON.stringify([lv.layout.length, lv.doors.map((d) => [d.side, d.at, d.pad]), spots, lv.solution.map((p) => `${p.x},${p.y}`).sort()]);
};
const TWIN_GAP = 4;
for (const lv of WORLD_LEVELS) {
    const w = worldOfLevel(lv.id);
    const errs = validateLevel(lv, { strict: true });
    for (const t of [...lv.tray.map((x) => x.type), ...(lv.fixed ?? []).map((x) => x.type)]) if (!w.pool.includes(t)) errs.push(`machine ${t} is not in ${w.id}'s pool`);
    errs.push(...(teaching.errors.get(lv.id) ?? []).map((e) => `teaching: ${e}`));
    const twin = WORLD_LEVELS.find((o) => o.id < lv.id && o.id >= lv.id - TWIN_GAP && plan(o) === plan(lv));
    if (twin) errs.push(`plays just like level ${twin.id}`);
    const d = analyzeDifficulty(lv, { search: false });
    let extra = '';
    if (solve) { const r = searchSolutions(lv, new Board(lv), { budget: 200_000 }); extra = ` solutions ${r.solutions.length}${r.capped ? '+' : ''}`; }
    if (errs.length) bad++;
    console.log(`${errs.length ? 'FAIL' : 'ok  '} W${w.number} L${String(lv.id).padStart(2)} ${lv.name.padEnd(30)} score ${d.score.toFixed(1).padStart(4)} pieces ${lv.solution.length} ${[...machinesIn(lv)].map(([t, n]) => (n > 1 ? `${t} x${n}` : t)).join(', ')}${extra}`);
    for (const e of errs) console.log('       - ' + e);
}
console.log('\nNew machines: ' + teaching.firsts.map((f) => `${f.type} L${f.level}`).join(', '));
console.log(bad ? `\n${bad} problem(s).` : '\nAll adventure levels OK.');
process.exit(bad ? 1 : 0);
