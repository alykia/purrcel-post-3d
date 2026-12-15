// Quick probe: can the generator make levels for each world's pool?
import { WORLDS } from '../scripts/DATA_Worlds';
import { generateLevel, templatesFor } from '../scripts/GEN_Generator';
import { describeCat } from '../scripts/DATA_Cats';
for (const w of WORLDS) {
    const tiers = ['easy', 'medium', 'challenging'] as const;
    const line: string[] = [];
    for (const tier of tiers) {
        let ok = 0, ms = 0; const types = new Map<string, number>();
        for (let s = 1; s <= 12; s++) {
            const g = generateLevel(s * 7919 + w.number, { tier, allowed: w.pool, palette: w.palette, maxAttempts: 40, shortcutBudget: 3000 });
            ms += g.stats.ms;
            if (g.level) { ok++; for (const p of g.level.solution) types.set(p.type, (types.get(p.type) ?? 0) + 1); }
            if (g.level && s === 1 && tier === 'medium') line.push('   sample: ' + g.level.boxes.map(b => b.wants.map(x => x.count + 'x ' + describeCat(x as any)).join(', ')).join(' | '));
        }
        line.push(`  ${tier}: ${ok}/12 ok, ${(ms / 12).toFixed(0)} ms avg; machines ${[...types].map(([k, v]) => k + ':' + v).join(' ')}`);
    }
    console.log(`W${w.number} ${w.id}  templates: ${templatesFor(w.pool).join(',')}`);
    console.log(line.join('\n'));
}
