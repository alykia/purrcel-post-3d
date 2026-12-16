/**
 * Generator test bench:  npx tsx tools/gen.ts [--n 240] [--seed 1] [--template T] [--tier easy|medium|challenging] [--show K]
 *
 * Generates puzzles across every template and difficulty tier, validates each one with the real
 * simulation (GEN_Validate, strict), and reports success rate, rejected attempts and their
 * reasons, generation time and variety. --show prints the first K levels as text maps.
 */
import { generateLevel, TEMPLATES, TemplateId, Tier } from '../scripts/GEN_Generator';
import { validateLevel } from '../scripts/GEN_Validate';
import { LevelDef } from '../scripts/DATA_Levels';
import { describeCat } from '../scripts/DATA_Cats';

const args = process.argv.slice(2);
const arg = (k: string, d: string) => (args.includes(k) ? args[args.indexOf(k) + 1] : d);
const N = Number(arg('--n', '240'));
const seed0 = Number(arg('--seed', '1'));
const onlyT = args.includes('--template') ? (arg('--template', '') as TemplateId) : null;
const onlyTier = args.includes('--tier') ? (arg('--tier', '') as Tier) : null;
const showK = Number(arg('--show', '0'));
const tiers: Tier[] = onlyTier ? [onlyTier] : ['easy', 'medium', 'challenging'];
const tpls = onlyT ? [onlyT] : TEMPLATES;

let ok = 0;
let fail = 0;
let attempts = 0;
let totalMs = 0;
let maxMs = 0;
const rejects: Record<string, number> = {};
const per: Record<string, { ok: number; n: number; ms: number }> = {};
const shapes = new Set<string>();
const layouts = new Set<string>();
const machineMix = new Set<string>();
const shown: LevelDef[] = [];
let recheck = 0;

for (let i = 0; i < N; i++) {
    const template = tpls[i % tpls.length];
    const tier = tiers[Math.floor(i / tpls.length) % tiers.length];
    const seed = seed0 * 100003 + i * 7919;
    const out = generateLevel(seed, { tier, template, id: 1000 + i });
    attempts += out.stats.attempts;
    totalMs += out.stats.ms;
    maxMs = Math.max(maxMs, out.stats.ms);
    for (const [k, v] of Object.entries(out.stats.rejects)) rejects[k] = (rejects[k] ?? 0) + v;
    const key = `${template}/${tier}`;
    per[key] ??= { ok: 0, n: 0, ms: 0 };
    per[key].n++;
    per[key].ms += out.stats.ms;
    if (!out.level) {
        fail++;
        continue;
    }
    // Determinism: the same seed must rebuild the identical level.
    const again = generateLevel(seed, { tier, template, id: 1000 + i });
    if (JSON.stringify(again.level) !== JSON.stringify(out.level)) recheck++;
    if (validateLevel(out.level, { strict: true }).length) recheck++;
    ok++;
    per[key].ok++;
    const lv = out.level;
    shapes.add(`${lv.layout.length}x${lv.layout[0].split(' ').length}`);
    layouts.add(lv.layout.join('/'));
    machineMix.add([...new Set(lv.solution.map((p) => p.type))].sort().join('+'));
    if (shown.length < showK) shown.push(lv);
}

console.log(`Generated ${ok}/${N} valid puzzles (${((ok / N) * 100).toFixed(1)}%), ${fail} gave up.`);
console.log(`Attempts: ${attempts} total, ${(attempts / N).toFixed(2)} per puzzle (${attempts - ok} rejected candidates).`);
console.log(`Time: ${(totalMs / N).toFixed(1)} ms average, ${maxMs} ms worst.`);
console.log(`Determinism / revalidation problems: ${recheck}`);
console.log(`Variety: ${layouts.size} distinct layouts, ${shapes.size} board sizes, ${machineMix.size} machine combinations.`);
console.log('\nPer template / tier (ok/n, avg ms):');
for (const [k, v] of Object.entries(per)) console.log(`  ${k.padEnd(26)} ${v.ok}/${v.n}  ${(v.ms / v.n).toFixed(0)} ms`);
console.log('\nRejected candidates by reason:');
for (const [k, v] of Object.entries(rejects).sort((a, b) => b[1] - a[1]).slice(0, 14)) console.log(`  ${String(v).padStart(6)}  ${k}`);
for (const lv of shown) {
    console.log(`\n#${lv.id} "${lv.name}" [${lv.template}, ${lv.difficulty}] hint: ${lv.hint}`);
    for (const d of lv.doors) console.log(`  ${d.pad ? `pad ${d.pad.x},${d.pad.y} dir ${d.dir}` : `door ${d.side} ${d.at}`}: ${d.cats.map((c) => describeCat(c)).join(", ")}`);
    for (const b of lv.boxes) console.log(`  box ${b.id}: ${b.wants.map((w) => `${w.count}x ${describeCat(w)}`).join(', ')}`);
    console.log(`  tray: ${lv.tray.map((t) => `${t.type}x${t.count}`).join(' ')}`);
    console.log(`  ref: ${lv.solution.map((p) => `${p.type}@${p.x},${p.y}d${p.dir}${p.color ? ':' + p.color : ''}`).join(' ')}`);
    for (const row of lv.layout) console.log('    ' + row);
}
