/**
 * Route preview checker:  npx tsx tools/route-check.ts
 * Puts every flying machine (Paw Launcher, Magnetic Launcher, Anti-Gravity Beam) on every free tile
 * of every adventure level, in all four directions, on the bare board and beside the solution, with
 * plain and winged cats. The dots must end exactly where the simulated cat comes down.
 */
import { WORLD_LEVELS, worldOfLevel } from '../scripts/DATA_WorldLevels';
import { FAN_RANGE, LAUNCH_DISTANCE, Placement } from '../scripts/DATA_Components';
import { Board } from '../scripts/SIM_Board';
import { simulate } from '../scripts/SIM_Run';
import { Dir, DX, DY } from '../scripts/SIM_Types';
import { probeRoute, routeLegs } from '../web/route';

let checked = 0;
let bad = 0;
const ends: Record<string, number> = {};
const worlds = new Set<string>();
const fail = (what: string, p: Placement) => {
    bad++;
    if (bad < 20) console.log(`FAIL ${what}: ${p.type} ${p.x},${p.y} dir ${p.dir}`);
};
for (const lv of WORLD_LEVELS) {
    const board = new Board(lv);
    worlds.add(worldOfLevel(lv.id).id);
    for (const others of [lv.fixed ?? [], [...(lv.fixed ?? []), ...lv.solution]]) {
        for (let y = 0; y < board.h; y++) for (let x = 0; x < board.w; x++) {
            if (!board.buildable(x, y) || others.some((p) => p.x === x && p.y === y)) continue;
            for (const type of ['launcher', 'magnet', 'fan'] as const) for (let dir = 0 as Dir; dir < 4; dir++) {
                const src: Placement = { type, x, y, dir };
                const tag = `L${lv.id}`;
                const probes = [probeRoute(board, others, src)!, simulate(board, [...others, src], { probe: { x, y, dir, attrs: { color: 'white', size: 'medium', form: 'robot', gear: ['wings'] } } })];
                for (const sim of probes) {
                    checked++;
                    const tr = sim.cats[0];
                    const flight = tr.moves.find((m) => m.kind === 'fly' || m.kind === 'float');
                    const legs = routeLegs(tr, x, y, board, others);
                    const leg = legs[legs.length - 1];
                    const end = leg.pts[leg.pts.length - 1];
                    ends[leg.end] = (ends[leg.end] ?? 0) + 1;
                    if (!flight) {
                        // only a beam with a crate right in front of it has no flight
                        if (type !== 'fan' || board.tile(x + DX[dir], y + DY[dir]) !== 'crate' || leg.end !== 'bad') fail(`${tag} no flight`, src);
                        continue;
                    }
                    const far = Math.abs(flight.tx - x) + Math.abs(flight.ty - y);
                    if (type === 'fan' ? far > FAN_RANGE : far !== LAUNCH_DISTANCE) fail(`${tag} wrong range`, src);
                    if (!board.inside(flight.tx, flight.ty)) {
                        if (leg.end !== 'bad' || board.inside(Math.round(end.x), Math.round(end.y))) fail(`${tag} off the board`, src);
                        continue;
                    }
                    if (Math.abs(end.x - flight.tx) > 1e-9 || Math.abs(end.y - flight.ty) > 1e-9 || end.lift !== 0) fail(`${tag} ends at ${end.x},${end.y}, lands at ${flight.tx},${flight.ty}`, src);
                    const t = board.tile(flight.tx, flight.ty);
                    const shouldFail = t === 'crate' || (t === 'puddle' && !flight.attrs.gear?.includes('wings') && !others.some((p) => p.x === flight.tx && p.y === flight.ty));
                    if ((leg.end === 'bad') !== shouldFail) fail(`${tag} end mark ${leg.end} on ${t}`, src);
                }
            }
        }
    }
}
console.log(`${checked} flights on ${WORLD_LEVELS.length} levels in ${worlds.size} worlds. Ends: ${JSON.stringify(ends)}`);
console.log(bad ? `${bad} problem(s).` : 'Every preview ends where the cat lands.');
process.exit(bad ? 1 : 0);
