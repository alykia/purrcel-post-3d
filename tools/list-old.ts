import { CAMPAIGN } from '../scripts/DATA_Campaign';
import { analyzeDifficulty } from '../scripts/GEN_Difficulty';
for (const l of CAMPAIGN) {
    const t = [...new Set([...l.tray.map((x) => x.type), ...(l.fixed ?? []).map((x) => x.type)])];
    const d = analyzeDifficulty(l, { search: false });
    console.log(l.id, JSON.stringify(l.name), l.seed ? 'gen' : 'hand', 'score', d.score.toFixed(1), 'pieces', l.solution.length, t.join(','), l.layout.length + 'x' + l.layout[0].replace(/ /g, '').length);
}
