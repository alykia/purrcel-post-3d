/**
 * BoardView: draws the board, machines, boxes and cats onto the canvas, and plays back a
 * SimResult at any time `runT` (in ticks). It also owns the board geometry (tile size,
 * screen <-> tile conversion) used by the input code.
 *
 * Layers, bottom to top:
 *   floor, puddles, doors -> machines (open contraptions) + placement preview -> trajectory
 *   preview -> crates / cats / boxes (depth sorted) -> effects -> badges.
 * Machines are always BELOW cats, so a cat stays visible the whole time it is being slid,
 * bopped, painted, inflated or copied. This is presentation only: positions come from the
 * simulation's moves and never feed back into it.
 */
import { CatAttrs, CatColor, SIZE_SCALE } from '../scripts/DATA_Cats';
import { ComponentType, Placement, TIMING } from '../scripts/DATA_Components';
import { Board } from '../scripts/SIM_Board';
import { CatTrack, Fail, Mood, Move, SimResult } from '../scripts/SIM_Run';
import { Dir, DX, DY } from '../scripts/SIM_Types';
import { drawCat } from './catArt';
import { Fx } from './fx';
import { BoxLook, drawBoxBack, drawBoxFront, drawCrate, drawDoor, drawFloor, drawGrid, drawMachine, drawStartArrow, drawStartArrow3d, drawStartPad, PAD_COLORS, drawPuddle, MachineLook, rr } from './machineArt';
import type { BusyKind } from './view3d/machines';
import type { Cat3D, Machine3D, Marker3D, View3D } from './view3d/scene';

export type Mode = 'edit' | 'run' | 'result';

/** Translucent "it will go here" machine while dragging. */
export interface Preview {
    type: ComponentType;
    dir: Dir;
    color?: CatColor;
    pair?: number;
    x: number;
    y: number;
    ok: boolean;
}

export interface ViewState {
    board: Board;
    placements: Placement[];
    mode: Mode;
    sim: SimResult | null;
    /** Playback time in ticks. */
    runT: number;
    /** Wall-clock seconds (idle animations). */
    time: number;
    selected: Placement | null;
    /** Machine currently being dragged around (not drawn in its old spot). */
    dragging: Placement | null;
    preview: Preview | null;
    /** Hint: where a reference machine goes (glowing outline). */
    hintGhost: Placement | null;
    /** Probe runs from the selected / dragged directional machine (edit mode only). */
    trajectory: { x: number; y: number; sims: SimResult[] } | null;
    fails: Fail[] | null;
    /** The run failed and its result is showing: red alert. */
    alarm?: boolean;
    /** Spots whose goal bubble hangs under them. */
    bubbleBelow: ReadonlySet<string>;
    /** Seconds since the waiting cat at door i was tapped. */
    doorPoke: number[];
}

interface CatDraw {
    x: number;
    y: number;
    lift: number;
    attrs: CatAttrs;
    facing: 1 | -1;
    bob: number;
    walk: number;
    mood: Mood | null;
    squash: number;
    rot: number;
    alpha: number;
    seed: number;
    scale: number;
    belly: number;
    air: boolean;
    breathe: boolean;
}

interface Busy {
    kind: BusyKind;
    t0: number;
    dur: number;
}

const TAU = Math.PI * 2;
/** Tiles of path the trajectory preview shows past a machine (a hint, not the whole answer). */
const TRAJ_TILES = 5;
/** How far (in tiles) the two cats move apart on the Copycat before walking off. */
const SPLIT = 0.28;
/** How far back from the middle of its tile a cat waits at a door (tiles). */
const DOORSTEP = 0.16;

export class BoardView {
    readonly canvas: HTMLCanvasElement;
    private ctx: CanvasRenderingContext2D;
    readonly fx = new Fx();
    /**
     * Sprite size in CSS px (cats, machines, effects): the smaller side of a tile. Tiles may be a
     * little taller than wide (or wider than tall): the board always fills the same frame on screen
     * and each level's grid is stretched to it, so positions use Sx / Sy and sprites use S.
     */
    S = 60;
    /** Tile width and height in CSS px. */
    Sx = 60;
    Sy = 60;
    /** Gutter around the board (door mats, overhanging sprites), CSS px. */
    gutter = 28;
    gutterY = 28;
    /** Top-left of tile (0, 0) in CSS px. */
    ox = 0;
    oy = 0;
    private cssW = 0;
    private cssH = 0;
    private dpr = 1;
    shake = 0;
    private busyCache = new WeakMap<SimResult, Map<string, Busy[]>>();
    private facingCache = new WeakMap<CatTrack, (1 | -1)[]>();
    private curSim: SimResult | null = null;
    /** Grid visibility, eased: 0 hidden (playing), 1 placing, 1.8 while dragging a machine. */
    private gridA = 1;
    /** Tiles with a Slide on them ("x,y"), for the belly-slide animation. */
    private slideTiles = new Set<string>();
    /** The 3D diorama (when set, it draws the board, machines and cats; this canvas keeps the overlays). */
    three: View3D | null = null;
    /** Reduced effects setting: no screen shake. */
    reducedMotion = false;
    /** Where this canvas sits on the page (CSS px), for the 3D mapping. */
    pageX = 0;
    pageY = 0;
    private ids = new WeakMap<Placement, string>();
    private nextId = 1;
    private machineId(p: Placement): string {
        let id = this.ids.get(p);
        if (!id) {
            id = `m${this.nextId++}`;
            this.ids.set(p, id);
        }
        return id;
    }

    constructor(canvas: HTMLCanvasElement) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d')!;
    }

    /** Fit the board into the canvas' CSS size. */
    layout(board: Board, cssW: number, cssH: number, bleed = 0, bleedTop = 0, roomTop = 0): void {
        this.dpr = Math.min(3, window.devicePixelRatio || 1);
        this.cssW = cssW;
        this.cssH = cssH;
        this.canvas.width = Math.round(cssW * this.dpr);
        this.canvas.height = Math.round(cssH * this.dpr);
        // The frame is the same for every level on a given screen: the whole board area minus a
        // fixed gutter. Only the number of tiles inside it changes from level to level (and its top
        // moves down a little when a goal in the top row needs room for its bubble).
        const gy = Math.round(Math.min(44, Math.max(24, (cssW - bleed * 2) * 0.075)));
        const g = gy + bleed;
        this.gutter = g;
        this.gutterY = gy + bleedTop + roomTop;
        const fw = cssW - g * 2;
        const top = bleedTop + gy + roomTop;
        const fh = cssH - top - Math.round(gy * 0.75);
        let sx = fw / board.w;
        let sy = fh / board.h;
        // Tiles may stretch so the frame stays the same on every level; only past this (very short
        // or very wide screens) is the excess shared out as a margin instead.
        const MAX_RATIO = 1.6;
        if (sy > sx * MAX_RATIO) sy = sx * MAX_RATIO;
        if (sx > sy * MAX_RATIO) sx = sy * MAX_RATIO;
        this.Sx = sx;
        this.Sy = sy;
        this.S = Math.floor(Math.min(sx, sy));
        this.ox = Math.round(g + (fw - sx * board.w) / 2);
        this.oy = Math.round(top + (fh - sy * board.h) / 2);
    }

    cellCenter(x: number, y: number): { x: number; y: number } {
        return { x: this.ox + (x + 0.5) * this.Sx, y: this.oy + (y + 0.5) * this.Sy };
    }

    /** Screen offset for a step of k tiles in direction dir. */
    step(dir: Dir, k: number): { x: number; y: number } {
        return { x: DX[dir] * this.Sx * k, y: DY[dir] * this.Sy * k };
    }

    cellAt(px: number, py: number, board: Board): { x: number; y: number } | null {
        const x = Math.floor((px - this.ox) / this.Sx);
        const y = Math.floor((py - this.oy) / this.Sy);
        return board.inside(x, y) ? { x, y } : null;
    }

    /** Ground point (where a cat's feet go) for tile coordinates (may be fractional / off-board). */
    ground(x: number, y: number): { x: number; y: number } {
        return { x: this.ox + (x + 0.5) * this.Sx, y: this.oy + (y + 0.5) * this.Sy + (this.three ? 0 : this.S * 0.22) };
    }

    // ------------------------------------------------------------------ frame

    draw(st: ViewState, dt: number): void {
        if (this.three) {
            this.draw3d(st, dt);
            return;
        }
        const ctx = this.ctx;
        const { board } = st;
        this.curSim = st.sim;
        this.slideTiles = new Set(st.placements.filter((p) => p.type === 'redirector').map((p) => `${p.x},${p.y}`));
        const S = this.S;
        const playing = st.mode !== 'edit';
        // after a failed run the goal bubbles are back: each count moves to the other side of its spot
        const badgeLow = (id: string) => !!st.alarm && !st.bubbleBelow.has(id);
        ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
        ctx.clearRect(0, 0, this.cssW, this.cssH);
        this.shake = Math.max(0, this.shake - dt * 30);
        if (this.shake > 0) ctx.translate((Math.random() - 0.5) * this.shake, (Math.random() - 0.5) * this.shake);

        // ---- table + floor (one open surface + a soft chalk grid while building) ----
        const bx = this.ox;
        const by = this.oy;
        const bw = board.w * this.Sx;
        const bh = board.h * this.Sy;
        ctx.fillStyle = 'rgba(120,70,35,0.18)';
        rr(ctx, bx - S * 0.2, by - S * 0.2 + S * 0.1, bw + S * 0.4, bh + S * 0.4, S * 0.28);
        ctx.fill();
        ctx.fillStyle = '#d99a5f';
        rr(ctx, bx - S * 0.2, by - S * 0.2, bw + S * 0.4, bh + S * 0.4, S * 0.28);
        ctx.fill();
        ctx.fillStyle = '#c4834a';
        rr(ctx, bx - S * 0.08, by - S * 0.08, bw + S * 0.16, bh + S * 0.16, S * 0.18);
        ctx.fill();
        ctx.save();
        rr(ctx, bx, by, bw, bh, S * 0.12);
        ctx.clip();
        drawFloor(ctx, bx, by, bw, bh, S);
        const gridTarget = playing ? 0 : st.preview || st.dragging ? 1.8 : 1;
        this.gridA += (gridTarget - this.gridA) * (1 - Math.exp(-dt * (gridTarget === 0 ? 5 : 9)));
        if (this.gridA > 0.02) drawGrid(ctx, bx, by, board.w, board.h, this.Sx, this.Sy, this.gridA);
        for (let y = 0; y < board.h; y++) {
            for (let x = 0; x < board.w; x++) {
                if (board.tiles[y][x] === 'puddle') {
                    const c = this.cellCenter(x, y);
                    drawPuddle(ctx, c.x, c.y, S, st.time, x * 7 + y * 3);
                }
            }
        }
        ctx.restore();

        // ---- doors (+ a "keep clear" mark on the doorway while placing) ----
        board.doors.forEach((d, di) => {
            const c = this.cellCenter(d.x, d.y);
            if (d.isPad) {
                const pc = this.cellCenter(d.ox, d.oy);
                drawStartPad(ctx, pc.x, pc.y, S, PAD_COLORS[di % PAD_COLORS.length]);
            } else {
                const e = this.step(d.dir, -0.5);
                drawDoor(ctx, c.x + e.x, c.y + e.y, d.dir, S, st.time, Math.min(S * 0.95, this.gutter + S * 0.12));
            }
            if (st.preview && !playing) {
                ctx.save();
                ctx.strokeStyle = 'rgba(217,147,74,0.7)';
                ctx.lineWidth = Math.max(1.5, S * 0.03);
                ctx.setLineDash([S * 0.08, S * 0.07]);
                rr(ctx, c.x - S * 0.42, c.y - S * 0.42, S * 0.84, S * 0.84, S * 0.22);
                ctx.stroke();
                ctx.restore();
            }
        });

        // ---- machines: always under the cats ----
        const busyMap = st.sim && playing ? this.busyMap(st.sim) : null;
        const machines = st.placements.filter((p) => p !== st.dragging).sort((a, b) => a.y - b.y);
        for (const p of machines) {
            const c = this.cellCenter(p.x, p.y);
            const look: MachineLook = { type: p.type, dir: p.dir, color: p.color, fixed: p.fixed, t: st.time, busy: null, pair: p.pair };
            if (busyMap) {
                const b = busyMap
                    .get(`${p.x},${p.y}`)
                    ?.filter((e) => st.runT >= e.t0 && st.runT < e.t0 + e.dur)
                    .pop();
                if (b) look.busy = { kind: b.kind, u: (st.runT - b.t0) / b.dur };
            }
            if (st.selected === p && !playing) this.drawSelection(c.x, c.y, st.time);
            drawMachine(ctx, c.x, c.y, S, look);
        }
        if (st.preview && !playing) this.drawPreview(st.preview, st.time);
        if (st.hintGhost && !playing) this.drawHintGhost(st.hintGhost, st.time);

        // ---- trajectory preview (edit mode only) ----
        if (st.trajectory && !playing) this.drawTrajectory(st.trajectory, st.placements, st.dragging, board, st.time);

        // ---- depth-sorted: crates, cats, boxes ----
        const items: { depth: number; draw: () => void }[] = [];
        for (let y = 0; y < board.h; y++) {
            for (let x = 0; x < board.w; x++) {
                if (board.tiles[y][x] === 'crate') {
                    const c = this.cellCenter(x, y);
                    items.push({ depth: c.y + S * 0.3, draw: () => drawCrate(ctx, c.x, c.y, S) });
                }
            }
        }
        const catsInBox = new Map<string, CatDraw[]>();
        if (st.sim && playing) {
            for (const tr of st.sim.cats) {
                for (const r of this.catDraws(tr, st.runT, board)) {
                    if (r.inBox) {
                        const list = catsInBox.get(r.inBox) ?? [];
                        list.push(r.d);
                        catsInBox.set(r.inBox, list);
                        continue;
                    }
                    const d = r.d;
                    items.push({ depth: d.lift > S * 0.2 ? 1e6 + d.y : d.y + S * 0.12, draw: () => this.drawCatAt(d, st.time) });
                }
            }
        }
        // cats waiting at the doors (edit mode, or not yet released during the run)
        board.doors.forEach((door, di) => {
            const first = st.sim && playing ? st.sim.cats.find((c) => c.parent === null && c.moves[0]?.fx === door.ox && c.moves[0]?.fy === door.oy && c.t0 > st.runT) : null;
            const waiting = !playing ? door.cats[0] : first ? first.moves[0].attrs : null;
            if (!waiting) return;
            let g = this.ground(door.ox, door.oy);
            if (!door.isPad) {
                const e = this.step(door.dir, -0.5);
                const c = this.ground(door.x, door.y);
                // as far out as fits: the whole cat stays on screen, overlapping the frame if needed
                const room =
                    door.dir === 0 || door.dir === 2
                        ? this.gutter - S * 0.72 // tails stick out up to 0.7 S behind a large cat
                        : door.dir === 1
                          ? this.gutterY + S * 0.22 - S * 0.9 // top door: keep the ears on screen
                          : this.gutterY * 0.75 - S * 0.3;
                const out = Math.max(-S * 0.15, Math.min(S * 0.38, room)); // may nudge onto the board edge
                g = { x: c.x + e.x - DX[door.dir] * out, y: c.y + e.y - DY[door.dir] * out };
            }
            const poke = st.doorPoke[di] ?? 99;
            const hop = poke < 0.4 ? Math.sin((poke / 0.4) * Math.PI) * S * 0.25 : 0;
            const d: CatDraw = {
                ...this.baseDraw(di * 3.1),
                x: g.x + (door.isPad ? DX[door.dir] * S * 0.12 : 0),
                y: g.y,
                lift: hop,
                attrs: waiting,
                facing: door.dir === 2 ? -1 : 1,
                mood: poke < 1.2 ? 'happy' : null,
                squash: poke < 0.12 ? 0.2 : 0,
            };
            items.push({ depth: d.y, draw: () => this.drawCatAt(d, st.time) });
            if (door.isPad && !playing) {
                const pc = this.cellCenter(door.ox, door.oy);
                items.push({ depth: 2e6 - 1, draw: () => drawStartArrow(ctx, pc.x, pc.y, door.dir, S, st.time, PAD_COLORS[di % PAD_COLORS.length]) });
            }
            const queued = !playing ? door.cats.length : 0;
            if (queued > 1) items.push({ depth: 2e6, draw: () => this.label(`×${queued}`, d.x + S * (door.oy < 0 ? 0.55 : 0.3), d.y - S * (door.oy < 0 ? 0.1 : 0.7), '#6b3d1f', S * 0.22) });
        });
        for (const box of board.boxes) {
            const c = this.cellCenter(box.x, box.y);
            const look: BoxLook = {
                index: box.index,
                id: box.id,
                bump: 0,
                wantColor: box.wants[0].color,
                wantCount: box.wants.reduce((n, w) => n + w.count, 0),
            };
            if (st.sim && playing) {
                for (const e of st.sim.events) {
                    if ((e.type === 'deliver' || e.type === 'wrong') && e.box === box.id && e.t <= st.runT) look.bump = Math.max(look.bump, 1 - (st.runT - e.t) / 1.2);
                }
            }
            const inside = catsInBox.get(box.id) ?? [];
            items.push({
                depth: c.y + S * 0.36,
                draw: () => {
                    drawBoxBack(ctx, c.x, c.y, S, look);
                    for (const d of inside) this.drawCatAt(d, st.time);
                    drawBoxFront(ctx, c.x, c.y, S, look, st.time);
                },
            });
            if (st.sim && playing) {
                const got = st.sim.events.filter((e) => e.type === 'deliver' && e.box === box.id && e.t <= st.runT).length;
                const wrong = st.sim.events.some((e) => e.type === 'wrong' && e.box === box.id && e.t <= st.runT);
                items.push({ depth: 3e6, draw: () => this.drawBoxBadge(c.x + S * 0.3, badgeLow(box.id) ? c.y + S * 0.64 : c.y - S * 0.42, got, look.wantCount, wrong) });
            }
        }
        items.sort((a, b) => a.depth - b.depth);
        for (const it of items) it.draw();

        // ---- failure markers ----
        if (st.fails && st.mode === 'result') {
            for (const f of st.fails) {
                const c = this.cellCenter(f.x, f.y);
                const pulse = 0.5 + 0.5 * Math.sin(st.time * 6);
                ctx.strokeStyle = `rgba(235,70,80,${0.5 + 0.5 * pulse})`;
                ctx.lineWidth = Math.max(2.5, S * 0.06);
                ctx.beginPath();
                ctx.arc(c.x, c.y, S * (0.5 + 0.06 * pulse), 0, TAU);
                ctx.stroke();
            }
        }

        this.fx.update(dt);
        this.fx.draw(ctx);
    }

    /** Where a waiting cat stands: on its start cushion, or just inside its door (always a clear tile). */
    startSpot(door: Board['doors'][number]): { x: number; y: number } {
        if (door.isPad) return this.ground(door.ox, door.oy);
        return this.ground(door.x - DX[door.dir] * DOORSTEP, door.y - DY[door.dir] * DOORSTEP);
    }

    /** Do these two cats come in by the same start spot? */
    private entersWith(a: CatTrack, b: CatTrack): boolean {
        return a.parent === null && b.parent === null && a.moves[0]?.fx === b.moves[0]?.fx && a.moves[0]?.fy === b.moves[0]?.fy;
    }

    // ------------------------------------------------------------------ 3D frame

    /** 3D mode: hand machines, cats and destinations to the diorama; draw only overlays here. */
    private draw3d(st: ViewState, dt: number): void {
        const ctx = this.ctx;
        const { board } = st;
        const S = this.S;
        this.curSim = st.sim;
        this.slideTiles = new Set(st.placements.filter((p) => p.type === 'redirector').map((p) => `${p.x},${p.y}`));
        const playing = st.mode !== 'edit';
        // after a failed run the goal bubbles are back: each count moves to the other side of its spot
        const badgeLow = (id: string) => !!st.alarm && !st.bubbleBelow.has(id);
        ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
        ctx.clearRect(0, 0, this.cssW, this.cssH);
        const gridTarget = playing ? 0 : st.preview || st.dragging ? 1.8 : 1;
        this.gridA += (gridTarget - this.gridA) * (1 - Math.exp(-dt * (gridTarget === 0 ? 5 : 9)));
        const px = this.pageX;
        const py = this.pageY;

        // machines (+ preview / hint ghosts and floor markers)
        const busyMap = st.sim && playing ? this.busyMap(st.sim) : null;
        const machines: Machine3D[] = [];
        const markers: Marker3D[] = [];
        for (const p of st.placements) {
            if (p === st.dragging) continue;
            let busy: Machine3D['busy'] = null;
            if (busyMap) {
                const b = busyMap
                    .get(`${p.x},${p.y}`)
                    ?.filter((e) => st.runT >= e.t0 && st.runT < e.t0 + e.dur)
                    .pop();
                if (b) busy = { kind: b.kind, u: (st.runT - b.t0) / b.dur };
            }
            machines.push({ id: this.machineId(p), type: p.type, dir: p.dir, color: p.color, form: p.form, pair: p.pair, fixed: p.fixed, busy, x: p.x, y: p.y });
            if (st.selected === p && !playing) markers.push({ x: p.x, y: p.y, kind: 'select' });
        }
        if (!playing) {
            if (st.preview) {
                const pv = st.preview;
                machines.push({ id: 'preview', type: pv.type, dir: pv.dir, color: pv.color, pair: pv.pair, busy: null, x: pv.x, y: pv.y, ghost: pv.ok ? 0.62 : 0.35, ghostTint: pv.ok ? 'ok' : 'bad' });
                markers.push({ x: pv.x, y: pv.y, kind: pv.ok ? 'ok' : 'bad' });
                for (const d of board.doors) markers.push({ x: d.x, y: d.y, kind: 'keep' });
            }
            if (st.hintGhost) {
                const h = st.hintGhost;
                machines.push({ id: 'hint', type: h.type, dir: h.dir, color: h.color, form: h.form, pair: h.pair, busy: null, x: h.x, y: h.y, ghost: 0.45 + 0.15 * Math.sin(st.time * 5), ghostTint: 'hint' });
                markers.push({ x: h.x, y: h.y, kind: 'hint' });
            }
        }

        // cats
        const cats: Cat3D[] = [];
        const push = (d: CatDraw, key: string, box?: string) =>
            cats.push({ key, attrs: d.attrs, bob: d.bob, walk: d.walk, mood: d.mood, squash: d.squash, rot: d.rot, alpha: d.alpha, seed: d.seed, scale: d.scale, belly: d.belly, air: d.air, breathe: d.breathe, px: d.x + px, py: d.y + py, lift: d.lift, facing: d.facing, box });
        if (st.sim && playing) {
            for (const tr of st.sim.cats) {
                const rs = this.catDraws(tr, st.runT, board);
                rs.forEach((r, i) => push(r.d, i === 0 ? `c${tr.id}` : `s${tr.id}`, r.inBox));
            }
        }
        const startArrows: { x: number; y: number; dir: Dir }[] = [];
        board.doors.forEach((door, di) => {
            const first = st.sim && playing ? st.sim.cats.find((c) => c.parent === null && c.moves[0]?.fx === door.ox && c.moves[0]?.fy === door.oy && c.t0 > st.runT) : null;
            const waiting = !playing ? door.cats[0] : first ? first.moves[0].attrs : null;
            if (!waiting) return;
            // later cats of a queue stay behind the door and pop out when it is their turn
            if (first && !door.isPad && st.sim!.cats.some((c) => this.entersWith(c, first) && c.t0 < first.t0)) return;
            const g = this.startSpot(door);
            const poke = st.doorPoke[di] ?? 99;
            const hop = poke < 0.4 ? Math.sin((poke / 0.4) * Math.PI) * S * 0.25 : 0;
            const d: CatDraw = { ...this.baseDraw(di * 3.1), x: g.x, y: g.y, lift: hop, attrs: waiting, facing: door.dir === 2 ? -1 : 1, mood: poke < 1.2 ? 'happy' : null, squash: poke < 0.12 ? 0.2 : 0 };
            push(d, first ? `c${first.id}` : `door${di}`);
            if (!playing) {
                const tile = door.isPad ? this.cellCenter(door.ox, door.oy) : this.cellCenter(door.x, door.y);
                startArrows.push({ x: tile.x, y: tile.y, dir: door.dir });
                const back = door.isPad ? 0 : DOORSTEP;
                markers.push({ x: (door.isPad ? door.ox : door.x) - DX[door.dir] * back, y: (door.isPad ? door.oy : door.y) - DY[door.dir] * back, kind: 'start' });
            }
            const queued = !playing ? door.cats.length : 0;
            // the count sits beside the cat, off the arrow's path
            const upDown = door.dir % 2 === 1;
            if (queued > 1) this.label(`×${queued}`, g.x + S * (upDown ? 0.58 : 0.1), g.y - S * (upDown ? 0.15 : 0.72), '#6b3d1f', S * 0.3);
        });

        // destinations
        const boxBump = new Map<string, number>();
        const boxDone = new Set<string>();
        for (const box of board.boxes) {
            if (!st.sim || !playing) continue;
            let bump = 0;
            for (const e of st.sim.events) {
                if ((e.type === 'deliver' || e.type === 'wrong') && e.box === box.id && e.t <= st.runT) bump = Math.max(bump, 1 - (st.runT - e.t) / 1.2);
            }
            boxBump.set(box.id, bump);
            const want = box.wants.reduce((n, w) => n + w.count, 0);
            const got = st.sim.events.filter((e) => e.type === 'deliver' && e.box === box.id && e.t <= st.runT).length;
            const wrong = st.sim.events.some((e) => e.type === 'wrong' && e.box === box.id && e.t <= st.runT);
            if (got >= want && !wrong) boxDone.add(box.id);
        }

        this.three!.render({ time: st.time, dt, grid: this.gridA, machines, cats, markers, boxBump, boxDone, playing, shake: this.reducedMotion ? 0 : this.shake, alarm: st.alarm });
        this.shake = Math.max(0, this.shake - dt * 30);

        // overlays: trajectory preview, badges, failure rings, effects
        for (const a of startArrows) drawStartArrow3d(ctx, a.x, a.y, a.dir, S, this.reducedMotion ? 0 : st.time);
        if (st.trajectory && !playing) this.drawTrajectory(st.trajectory, st.placements, st.dragging, board, st.time);
        if (st.sim && playing) {
            for (const box of board.boxes) {
                const c = this.cellCenter(box.x, box.y);
                const got = st.sim.events.filter((e) => e.type === 'deliver' && e.box === box.id && e.t <= st.runT).length;
                const wrong = st.sim.events.some((e) => e.type === 'wrong' && e.box === box.id && e.t <= st.runT);
                // (in the bottom row: beside its spot, off the fail line on the rail)
                const low = badgeLow(box.id);
                const side = low && box.y === board.h - 1 ? (box.x < board.w - 1 ? 0.82 : -0.82) : 0;
                this.drawBoxBadge(c.x + S * (side || 0.34), side ? c.y + S * 0.3 : low ? c.y + S * 0.64 : c.y - S * 0.6, got, box.wants.reduce((n, w) => n + w.count, 0), wrong);
            }
        }
        if (st.fails && st.mode === 'result') {
            for (const f of st.fails) {
                const c = this.cellCenter(f.x, f.y);
                const pulse = 0.5 + 0.5 * Math.sin(st.time * 6);
                // the first fail is the one the message is about: its tile glows, its cat sees stars
                if (f === st.fails[0]) this.drawFailSpot(c.x, c.y, pulse);
                if (f.cat !== undefined && (f.kind === 'bonk' || f.kind === 'loop')) this.drawStars(c.x, c.y, this.reducedMotion ? 0 : st.time);
                ctx.strokeStyle = `rgba(229,52,66,${0.65 + 0.35 * pulse})`;
                ctx.lineWidth = Math.max(3, S * 0.07);
                ctx.beginPath();
                ctx.ellipse(c.x, c.y, S * (0.5 + 0.06 * pulse), S * (0.44 + 0.05 * pulse), 0, 0, TAU);
                ctx.stroke();
            }
        }
        this.fx.update(dt);
        this.fx.draw(ctx);
    }

    /** A red glow over the tile where the run went wrong. */
    private drawFailSpot(x: number, y: number, pulse: number): void {
        const ctx = this.ctx;
        const R = Math.max(this.Sx, this.Sy) * 0.62;
        const g = ctx.createRadialGradient(x, y, R * 0.2, x, y, R);
        g.addColorStop(0.35, 'rgba(255,50,62,0)');
        g.addColorStop(0.72, `rgba(255,50,62,${0.34 + 0.16 * pulse})`);
        g.addColorStop(1, 'rgba(255,60,70,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.ellipse(x, y, R, R, 0, 0, TAU);
        ctx.fill();
    }

    /** Three little stars circling over a dizzy head. */
    private drawStars(x: number, y: number, time: number): void {
        const ctx = this.ctx;
        const S = this.S;
        const cy = y - S * 0.82;
        const rx = S * 0.36;
        const ry = S * 0.1;
        ctx.save();
        ctx.strokeStyle = 'rgba(255,255,255,0.85)';
        ctx.lineWidth = Math.max(1.5, S * 0.028);
        ctx.beginPath();
        ctx.ellipse(x, cy, rx, ry, 0, 0, TAU);
        ctx.stroke();
        for (let i = 0; i < 3; i++) {
            const a = time * 2.6 + (i * TAU) / 3 - Math.PI / 2;
            const r = S * (0.1 + 0.025 * Math.sin(a));
            ctx.beginPath();
            for (let k = 0; k < 10; k++) {
                const q = (k * Math.PI) / 5 - Math.PI / 2;
                const rr = k % 2 ? r * 0.48 : r;
                ctx[k ? 'lineTo' : 'moveTo'](x + Math.cos(a) * rx + Math.cos(q) * rr, cy + Math.sin(a) * ry + Math.sin(q) * rr);
            }
            ctx.closePath();
            ctx.lineJoin = 'round';
            ctx.lineWidth = Math.max(2, S * 0.045);
            ctx.strokeStyle = '#b87a10';
            ctx.stroke();
            ctx.fillStyle = '#ffd23f';
            ctx.fill();
        }
        ctx.restore();
    }

    // ------------------------------------------------------------------ edit overlays

    private drawSelection(x: number, y: number, time: number): void {
        const ctx = this.ctx;
        const S = this.S;
        ctx.save();
        ctx.fillStyle = 'rgba(255,190,60,0.18)';
        ctx.strokeStyle = '#ffb020';
        ctx.lineWidth = Math.max(2.5, S * 0.055);
        ctx.setLineDash([S * 0.12, S * 0.08]);
        ctx.lineDashOffset = -time * S * 0.5;
        ctx.beginPath();
        ctx.ellipse(x, y + S * 0.05, S * 0.56, S * 0.5, 0, 0, TAU);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
    }

    private drawHintGhost(p: Placement, time: number): void {
        const ctx = this.ctx;
        const S = this.S;
        const c = this.cellCenter(p.x, p.y);
        const pulse = 0.5 + 0.5 * Math.sin(time * 5);
        ctx.save();
        ctx.strokeStyle = '#ffd23f';
        ctx.fillStyle = `rgba(255,226,110,${0.18 + 0.15 * pulse})`;
        ctx.lineWidth = Math.max(2.5, S * 0.06);
        ctx.setLineDash([S * 0.1, S * 0.07]);
        ctx.lineDashOffset = -time * S * 0.4;
        ctx.beginPath();
        ctx.ellipse(c.x, c.y + S * 0.05, S * (0.55 + 0.04 * pulse), S * (0.5 + 0.04 * pulse), 0, 0, TAU);
        ctx.fill();
        ctx.stroke();
        ctx.globalAlpha = 0.45 + 0.2 * pulse;
        drawMachine(ctx, c.x, c.y, S, { type: p.type, dir: p.dir, color: p.color, t: time, pair: p.pair });
        ctx.restore();
    }

    private drawPreview(p: Preview, time: number): void {
        const ctx = this.ctx;
        const S = this.S;
        const c = this.cellCenter(p.x, p.y);
        ctx.save();
        const pulse = 0.85 + 0.15 * Math.sin(time * 8);
        ctx.fillStyle = p.ok ? `rgba(90,205,115,${0.32 * pulse})` : `rgba(235,80,80,${0.32 * pulse})`;
        ctx.strokeStyle = p.ok ? '#3fae5c' : '#d94a4a';
        ctx.lineWidth = Math.max(2, S * 0.045);
        ctx.beginPath();
        ctx.ellipse(c.x, c.y + S * 0.05, S * 0.52, S * 0.46, 0, 0, TAU);
        ctx.fill();
        ctx.stroke();
        ctx.globalAlpha = p.ok ? 0.6 : 0.32;
        drawMachine(ctx, c.x, c.y, S, { type: p.type, dir: p.dir, color: p.color, t: time, pair: p.pair });
        ctx.restore();
    }

    /**
     * The next few tiles a cat would travel from this machine, taken from probe runs of the real
     * simulation. Stops at the next machine or box, so it hints without solving the level.
     */
    private drawTrajectory(tj: { x: number; y: number; sims: SimResult[] }, placements: Placement[], dragging: Placement | null, board: Board, time: number): void {
        const S = this.S;
        const other = (x: number, y: number) => (x !== tj.x || y !== tj.y) && placements.some((p) => p !== dragging && p.x === x && p.y === y);
        for (const sim of tj.sims) {
            for (const tr of sim.cats) {
                const pts: { x: number; y: number }[] = [this.cellCenter(tj.x, tj.y)];
                let end: 'more' | 'bad' | 'target' | 'none' = 'none';
                let tiles = 0;
                let lastDir: Dir = tr.moves[0]?.dir ?? 0;
                for (const m of tr.moves) {
                    if (m.kind === 'hold') continue;
                    lastDir = m.dir;
                    if (m.kind === 'bump' || m.kind === 'splash') {
                        pts.push(this.cellCenter(m.fx + DX[m.dir] * 0.45, m.fy + DY[m.dir] * 0.45));
                        end = 'bad';
                        break;
                    }
                    if (m.kind === 'hop') {
                        pts.push(this.cellCenter(m.tx, m.ty));
                        end = 'target';
                        break;
                    }
                    const b = this.cellCenter(m.tx, m.ty);
                    if (m.kind === 'warp') {
                        // dotted path breaks: draw this leg, then restart at the twin portal
                        this.drawDots(pts.splice(0), time, 'none', m.dir);
                        pts.push(b);
                        continue;
                    }
                    if (m.kind === 'float') {
                        const a = this.cellCenter(m.fx, m.fy);
                        const n = Math.max(4, Math.round(Math.hypot(m.tx - m.fx, m.ty - m.fy) * 4));
                        for (let i = 1; i <= n; i++) {
                            const u = i / n;
                            pts.push({ x: a.x + (b.x - a.x) * u, y: a.y + (b.y - a.y) * u - S * 0.4 * Math.min(1, u * 4, (1 - u) * 4) });
                        }
                    } else if (m.kind === 'fly') {
                        const a = this.cellCenter(m.fx, m.fy);
                        for (let i = 1; i <= 12; i++) {
                            const u = i / 12;
                            pts.push({ x: a.x + (b.x - a.x) * u, y: a.y + (b.y - a.y) * u - Math.sin(u * Math.PI) * S * 1.35 });
                        }
                    } else pts.push(b);
                    tiles += m.kind === 'float' ? Math.abs(m.tx - m.fx) + Math.abs(m.ty - m.fy) : 1;
                    if (!board.inside(m.tx, m.ty)) {
                        end = 'bad';
                        break;
                    }
                    const t = board.tile(m.tx, m.ty);
                    if (t === 'crate' || t === 'puddle') {
                        end = 'bad';
                        break;
                    }
                    if (t === 'box' || other(m.tx, m.ty)) {
                        end = 'target';
                        break;
                    }
                    if (tiles >= TRAJ_TILES) {
                        end = 'more';
                        break;
                    }
                }
                if (end === 'none') end = tr.end === 'delivered' ? 'target' : tr.end === 'loop' ? 'more' : 'bad';
                this.drawDots(pts, time, end, lastDir);
            }
        }
    }

    private drawDots(pts: { x: number; y: number }[], time: number, end: 'more' | 'bad' | 'target' | 'none', dir: Dir): void {
        const ctx = this.ctx;
        const S = this.S;
        if (pts.length < 2) return;
        // a dot every ~0.22 tile along the polyline, marching forward, fading out
        const step = S * 0.22;
        let total = 0;
        const segs: number[] = [];
        for (let i = 1; i < pts.length; i++) {
            const l = Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
            segs.push(l);
            total += l;
        }
        const off = (time * S * 0.6) % step;
        ctx.save();
        for (let dpos = off + S * 0.32; dpos < total - S * 0.06; dpos += step) {
            let rem = dpos;
            let i = 0;
            while (i < segs.length - 1 && rem > segs[i]) rem -= segs[i++];
            const u = segs[i] ? rem / segs[i] : 0;
            const x = pts[i].x + (pts[i + 1].x - pts[i].x) * u;
            const y = pts[i].y + (pts[i + 1].y - pts[i].y) * u;
            ctx.globalAlpha = 0.95 - (dpos / total) * 0.5;
            ctx.fillStyle = '#fff';
            ctx.strokeStyle = 'rgba(107,61,31,0.55)';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.arc(x, y, Math.max(2, S * 0.045), 0, TAU);
            ctx.fill();
            ctx.stroke();
        }
        ctx.globalAlpha = 0.9;
        const e = pts[pts.length - 1];
        if (end === 'none') {
            // end of a leg (a teleport): a small portal ring
            ctx.strokeStyle = 'rgba(166,107,255,0.8)';
            ctx.lineWidth = Math.max(2, S * 0.04);
            ctx.beginPath();
            ctx.ellipse(e.x, e.y, S * 0.14, S * 0.1, 0, 0, TAU);
            ctx.stroke();
        } else if (end === 'bad') {
            ctx.strokeStyle = '#e04050';
            ctx.lineWidth = Math.max(2.5, S * 0.05);
            const r = S * 0.1;
            ctx.beginPath();
            ctx.moveTo(e.x - r, e.y - r);
            ctx.lineTo(e.x + r, e.y + r);
            ctx.moveTo(e.x + r, e.y - r);
            ctx.lineTo(e.x - r, e.y + r);
            ctx.stroke();
        } else if (end === 'target') {
            ctx.strokeStyle = 'rgba(107,61,31,0.6)';
            ctx.lineWidth = Math.max(2, S * 0.04);
            ctx.beginPath();
            ctx.ellipse(e.x, e.y, S * 0.2, S * 0.14, 0, 0, TAU);
            ctx.stroke();
        } else {
            ctx.fillStyle = 'rgba(107,61,31,0.55)';
            ctx.translate(e.x, e.y);
            ctx.rotate((dir * Math.PI) / 2);
            ctx.beginPath();
            ctx.moveTo(S * 0.12, 0);
            ctx.lineTo(-S * 0.04, -S * 0.1);
            ctx.lineTo(-S * 0.04, S * 0.1);
            ctx.closePath();
            ctx.fill();
        }
        ctx.restore();
    }

    private label(txt: string, x: number, y: number, color: string, size: number): void {
        const ctx = this.ctx;
        ctx.font = `900 ${size}px ui-rounded, "Arial Rounded MT Bold", sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.lineWidth = 3;
        ctx.strokeStyle = '#fff';
        ctx.strokeText(txt, x, y);
        ctx.fillStyle = color;
        ctx.fillText(txt, x, y);
    }

    private drawBoxBadge(x: number, y: number, got: number, total: number, wrong: boolean): void {
        const ctx = this.ctx;
        const S = this.S;
        const done = got >= total && !wrong;
        const w = S * 0.5;
        const h = S * 0.28;
        ctx.fillStyle = wrong ? '#ff5a6a' : done ? '#3fbf6a' : '#ffffff';
        ctx.strokeStyle = wrong ? '#b8323f' : done ? '#2a8a4b' : '#c99a6a';
        ctx.lineWidth = Math.max(1.5, S * 0.03);
        rr(ctx, x - w / 2, y - h / 2, w, h, h / 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = wrong || done ? '#fff' : '#6b3d1f';
        ctx.font = `900 ${S * 0.2}px ui-rounded, "Arial Rounded MT Bold", sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(wrong ? '✗' : done ? '✓' : `${got}/${total}`, x, y + 1);
    }

    private drawCatAt(d: CatDraw, time: number): void {
        drawCat(this.ctx, d.x, d.y, this.S, d.attrs, {
            facing: d.facing,
            mood: d.mood,
            time,
            bob: d.bob,
            walk: d.walk,
            squash: d.squash,
            rot: d.rot,
            alpha: d.alpha,
            seed: d.seed,
            lift: d.lift,
            scale: d.scale,
            belly: d.belly,
            air: d.air,
            breathe: d.breathe,
        });
    }

    // ------------------------------------------------------------------ playback

    private busyMap(sim: SimResult): Map<string, Busy[]> {
        let m = this.busyCache.get(sim);
        if (m) return m;
        const map = new Map<string, Busy[]>();
        const add = (x: number, y: number, b: Busy) => {
            const k = `${x},${y}`;
            const l = map.get(k) ?? [];
            l.push(b);
            map.set(k, l);
        };
        for (const e of sim.events) {
            switch (e.type) {
                case 'slide':
                    add(e.x, e.y, { kind: 'slide', t0: e.t - 0.25, dur: 0.6 });
                    break;
                case 'windup':
                    add(e.x, e.y, { kind: 'windup', t0: e.t, dur: TIMING.launchWindup });
                    break;
                case 'bop':
                    add(e.x, e.y, { kind: 'bop', t0: e.t, dur: 0.6 });
                    break;
                case 'paint':
                    add(e.x, e.y, { kind: 'paint', t0: e.t, dur: TIMING.paint });
                    break;
                case 'chonk':
                case 'chonkmax':
                    add(e.x, e.y, { kind: e.type, t0: e.t, dur: TIMING.chonk });
                    break;
                case 'copy':
                    add(e.x, e.y, { kind: 'copy', t0: e.t, dur: TIMING.copy });
                    break;
                case 'smol':
                case 'smolmin':
                    add(e.x, e.y, { kind: e.type, t0: e.t, dur: TIMING.smol });
                    break;
                case 'fluff':
                    add(e.x, e.y, { kind: 'fluff', t0: e.t, dur: TIMING.fluff });
                    break;
                case 'fan':
                    add(e.x, e.y, { kind: 'fan', t0: e.t, dur: TIMING.fanSpin + 1.2 });
                    break;
                case 'warp':
                    add(e.x, e.y, { kind: 'warp', t0: e.t, dur: TIMING.warpIn });
                    break;
                case 'warpout':
                    add(e.x, e.y, { kind: 'warp', t0: e.t - TIMING.warpOut, dur: TIMING.warpOut + 0.2 });
                    break;
                case 'gear':
                case 'gearmax':
                    add(e.x, e.y, { kind: 'gear', t0: e.t, dur: TIMING.gear });
                    break;
                case 'form':
                    add(e.x, e.y, { kind: 'form', t0: e.t, dur: TIMING.form });
                    break;
                case 'magnet':
                    add(e.x, e.y, { kind: 'magnet', t0: e.t, dur: 0.6 });
                    break;
                default:
            }
        }
        this.busyCache.set(sim, map);
        m = map;
        return m;
    }

    private facings(tr: CatTrack): (1 | -1)[] {
        let f = this.facingCache.get(tr);
        if (f) return f;
        f = [];
        let cur: 1 | -1 = 1;
        for (const m of tr.moves) {
            if (m.dir === 0) cur = 1;
            else if (m.dir === 2) cur = -1;
            f.push(cur);
        }
        this.facingCache.set(tr, f);
        return f;
    }

    private baseDraw(seed: number): CatDraw {
        return {
            x: 0,
            y: 0,
            lift: 0,
            attrs: { color: 'white', size: 'medium' },
            facing: 1,
            bob: 0,
            walk: 0,
            mood: null,
            squash: 0,
            rot: 0,
            alpha: 1,
            seed,
            scale: 1,
            belly: 0,
            air: false,
            breathe: true,
        };
    }

    /** How a cat (or, while being copied, the pair of cats) is drawn at time t. */
    private catDraws(tr: CatTrack, t: number, board: Board): { d: CatDraw; inBox?: string }[] {
        const S = this.S;
        if (t < tr.t0 || tr.moves.length === 0) return [];
        // A fresh copy is drawn by its parent's split animation until it walks off.
        const moves = tr.moves;
        const i = moves.findIndex((m) => t >= m.t0 && t < m.t1);
        const facings = this.facings(tr);
        const base: CatDraw = { ...this.baseDraw(tr.id * 1.37), attrs: tr.attrs, mood: this.moodAt(tr, t) };

        if (i < 0) {
            // Finished.
            base.facing = facings[facings.length - 1] ?? 1;
            if (tr.end === 'lost') return [];
            if (tr.end === 'delivered' && tr.box) {
                const p = this.boxSpot(tr, board);
                base.x = p.x;
                base.y = p.y;
                // soft landing bounce, then content breathing with the head poking out
                const since = t - tr.tEnd;
                base.squash = since < 1.6 ? 0.24 * Math.exp(-since * 3) * Math.cos(since * 14) : 0;
                if (tr.correct !== false) base.mood = 'happy';
                return [{ d: base, inBox: tr.box }];
            }
            const g = this.ground(tr.ex, tr.ey);
            base.x = g.x;
            base.y = g.y;
            if (tr.end === 'bonk' && board.tile(tr.ex, tr.ey) === 'crate') base.y -= S * 0.45; // sat on a crate after a bad landing
            if (tr.end === 'wet' && board.tile(tr.ex, tr.ey) === 'puddle') base.y += S * 0.04;
            base.squash = 0.06;
            return [{ d: base }];
        }

        const m = moves[i];
        const u = (t - m.t0) / (m.t1 - m.t0);
        base.facing = facings[i];
        base.attrs = m.attrs;
        const prev = moves[i - 1];
        const next = moves[i + 1];

        switch (m.kind) {
            case 'walk':
            case 'exit': {
                base.breathe = false;
                let p: { x: number; y: number; curve: boolean };
                const fromCopy = (i === 0 && tr.parent !== null) || (prev?.kind === 'hold' && prev.inside === 'copycat');
                if (next?.kind === 'hop') {
                    // Stop at the box's edge, then hop in.
                    p = { ...lerpP(this.ground(m.fx, m.fy), this.ground(m.fx + (m.tx - m.fx) * 0.5, m.fy + (m.ty - m.fy) * 0.5), u), curve: false };
                } else if (fromCopy) {
                    // Carry on from where the split left this cat (no snap back to the middle).
                    p = { ...lerpP(this.ground(m.fx + DX[m.dir] * SPLIT, m.fy + DY[m.dir] * SPLIT), this.ground(m.tx, m.ty), u), curve: false };
                } else if (this.three && i === 0 && !board.inside(m.fx, m.fy)) {
                    // In through a door. The first cat already stands just inside: a little hop, then off
                    // it goes. The rest of a queue pops out of the doorway.
                    const queued = this.curSim?.cats.some((c) => this.entersWith(c, tr) && c.t0 < tr.t0);
                    const back = queued ? 0.62 : DOORSTEP;
                    p = { ...lerpP(this.ground(m.tx - DX[m.dir] * back, m.ty - DY[m.dir] * back), this.ground(m.tx, m.ty), queued ? u : u * u), curve: false };
                    if (queued) base.scale = Math.min(1, 0.3 + u * 1.6);
                    else base.lift = Math.sin(Math.min(1, u / 0.6) * Math.PI) * S * 0.14;
                } else {
                    p = this.walkPoint(moves, i, t);
                }
                base.x = p.x;
                base.y = p.y;
                // Belly slide over a Slide (curved or straight): eases in as the cat reaches the
                // ramp, full on it, eases out as it leaves. Purely visual.
                const slide = this.slideAmount(m, u);
                if (slide > 0) {
                    base.belly = slide;
                    if (slide > 0.4) base.mood = base.mood ?? 'surprised';
                    // tilt along the direction of travel (nose down going down, up going up)
                    const a = this.walkPoint(moves, i, Math.max(m.t0, t - 0.03));
                    const b = this.walkPoint(moves, i, Math.min(m.t1 - 1e-4, t + 0.03));
                    const vx = b.x - a.x;
                    const vy = b.y - a.y;
                    const slope = Math.max(-0.38, Math.min(0.38, Math.atan2(vy, Math.abs(vx) + 1e-6) * 0.6));
                    base.rot = base.facing * (slope + 0.08) * slide;
                }
                base.bob = Math.abs(Math.sin(u * TAU)) * (1 - slide);
                base.walk = t * TAU * 2;
                // a small, brief squash on landing after a flight (no stretch)
                if (prev?.kind === 'fly' && t - m.t0 < 0.25) {
                    const k = (t - m.t0) / 0.25;
                    base.squash = 0.12 * (1 - k) * (1 - k);
                    base.bob = 0;
                }
                if (m.kind === 'exit' && u > 0.4) base.alpha = Math.max(0, 1 - (u - 0.4) / 0.6);
                break;
            }
            case 'fly': {
                const a = this.ground(m.fx, m.fy);
                const b = this.ground(m.tx, m.ty);
                const e = easeInOut(u);
                base.x = a.x + (b.x - a.x) * e;
                base.y = a.y + (b.y - a.y) * e;
                base.lift = Math.sin(u * Math.PI) * S * 1.35;
                base.breathe = false;
                base.mood = 'surprised';
                if (u < 0.1) {
                    // squished by the paw (brief), back to normal shape for the flight
                    base.squash = 0.3 * (1 - u / 0.1);
                } else {
                    base.air = true;
                    base.rot = m.dir % 2 === 0 ? (m.dir === 2 ? -1 : 1) * Math.sin(u * Math.PI) * 0.45 : Math.sin(u * TAU * 2) * 0.25;
                }
                if (!board.inside(m.tx, m.ty) && u > 0.55) base.alpha = Math.max(0, 1 - (u - 0.55) / 0.45);
                break;
            }
            case 'hold':
                return this.holdDraws(tr, m, u, base, next, t);
            case 'float': {
                // Carried by the wind: floats along, legs out, wobbling.
                const a = this.ground(m.fx, m.fy);
                const b = this.ground(m.tx, m.ty);
                base.x = a.x + (b.x - a.x) * u;
                base.y = a.y + (b.y - a.y) * u;
                const up = Math.min(1, u * 5, (1 - u) * 5);
                base.lift = S * (0.5 + 0.08 * Math.sin(t * 9)) * up;
                base.air = true;
                base.breathe = false;
                base.rot = Math.sin(t * 7 + tr.id) * 0.25;
                base.mood = 'surprised';
                if (!board.inside(m.tx, m.ty) && u > 0.6) base.alpha = Math.max(0, 1 - (u - 0.6) / 0.4);
                break;
            }
            case 'warp': {
                // Pops out of the twin portal.
                const b = this.ground(m.tx, m.ty);
                base.x = b.x;
                base.y = b.y;
                base.scale = Math.max(0.05, easeOutBack(u));
                base.lift = S * 0.15 * Math.sin(u * Math.PI);
                base.rot = (1 - u) * 3;
                base.mood = 'surprised';
                base.breathe = false;
                break;
            }
            case 'bump':
            case 'splash': {
                const g = this.ground(m.fx, m.fy);
                const reach = m.kind === 'bump' ? 0.42 : 0.36;
                const k = u < 0.35 ? u / 0.35 : 1 - (u - 0.35) / 0.65;
                base.x = g.x + DX[m.dir] * this.Sx * reach * k;
                base.y = g.y + DY[m.dir] * this.Sy * reach * k;
                base.lift = u > 0.35 ? Math.sin(((u - 0.35) / 0.65) * Math.PI) * S * 0.25 : 0;
                base.squash = u > 0.3 && u < 0.45 ? 0.22 : 0;
                base.bob = u < 0.35 ? Math.abs(Math.sin(u * TAU)) : 0;
                base.breathe = false;
                break;
            }
            case 'hop': {
                const from = this.ground(m.fx - DX[m.dir] * 0.5, m.fy - DY[m.dir] * 0.5);
                const to = this.boxSpot(tr, board);
                base.x = from.x + (to.x - from.x) * u;
                base.y = from.y + (to.y - from.y) * u;
                base.lift = Math.sin(u * Math.PI) * S * 0.6;
                base.squash = u < 0.18 ? 0.14 * (1 - u / 0.18) : 0;
                base.air = u > 0.15 && u < 0.8;
                base.mood = 'happy';
                return [{ d: base, inBox: u > 0.45 ? tr.box : undefined }];
            }
        }
        return [{ d: base }];
    }

    /** The cat on a machine: launcher wind-up, paint shower, inflating, being copied. */
    private holdDraws(tr: CatTrack, m: Move, u: number, base: CatDraw, next: Move | undefined, t: number): { d: CatDraw }[] {
        const S = this.S;
        const g = this.ground(m.fx, m.fy);
        base.x = g.x;
        base.y = g.y;
        const after = next?.attrs ?? tr.attrs;
        switch (m.inside) {
            case 'paint': {
                // Shaken in the spray; the fur changes colour halfway through.
                base.x += Math.sin(t * 90) * S * 0.025 * Math.sin(u * Math.PI);
                base.attrs = u < 0.5 ? m.attrs : { ...m.attrs, color: after.color };
                base.mood = 'surprised';
                base.squash = 0.06 * Math.sin(u * Math.PI * 4);
                return [{ d: base }];
            }
            case 'chonk': {
                // Visibly inflates (face always visible), overshoots, jiggles, settles.
                base.attrs = { ...m.attrs, size: after.size };
                const grow = m.attrs.size !== after.size;
                const from = SIZE_SCALE[m.attrs.size] / SIZE_SCALE[after.size];
                if (grow) {
                    if (u < 0.8) {
                        const k = u / 0.8;
                        base.scale = from + (1.12 - from) * k * k;
                        base.squash = 0.14 * k; // rounder
                    } else {
                        const k = (u - 0.8) / 0.2;
                        base.scale = 1.12 - 0.12 * k + 0.06 * Math.sin(k * Math.PI * 3) * (1 - k);
                        base.squash = 0.14 * (1 - k);
                    }
                } else {
                    // Already max chonk: wobbles indignantly.
                    base.scale = 1 + 0.08 * Math.sin(u * Math.PI);
                    base.squash = 0.08 * Math.sin(u * Math.PI * 5);
                }
                base.mood = u < 0.55 ? 'surprised' : 'offended';
                return [{ d: base }];
            }
            case 'smol': {
                // Zapped smaller, with a startled jiggle.
                base.attrs = { ...m.attrs, size: after.size };
                const from = SIZE_SCALE[m.attrs.size] / SIZE_SCALE[after.size];
                if (m.attrs.size !== after.size) {
                    const k = Math.min(1, u / 0.7);
                    base.scale = from + (0.88 - from) * k * k + (u > 0.7 ? ((u - 0.7) / 0.3) * 0.12 : 0);
                    base.squash = u > 0.7 ? 0.1 * Math.sin(((u - 0.7) / 0.3) * Math.PI * 3) : -0.08 * k;
                } else {
                    base.squash = 0.08 * Math.sin(u * Math.PI * 5);
                }
                base.x += Math.sin(t * 100) * S * 0.012 * (u < 0.7 ? 1 : 0);
                base.mood = u < 0.6 ? 'surprised' : m.attrs.size === after.size ? 'grumpy' : 'confused';
                return [{ d: base }];
            }
            case 'fluff': {
                // Blow-dried and brushed: shakes, then POOF, fluffy.
                const poof = u >= 0.55;
                base.attrs = poof ? { ...m.attrs, fluffy: after.fluffy } : m.attrs;
                base.x += Math.sin(t * 80) * S * 0.02 * (poof ? 0 : 1);
                base.scale = poof ? 1 + 0.15 * Math.max(0, 1 - (u - 0.55) / 0.3) : 1;
                base.squash = poof ? -0.06 * Math.sin(((u - 0.55) / 0.45) * Math.PI * 2) : 0.05 * Math.sin(u * 30);
                base.mood = poof ? 'happy' : 'surprised';
                return [{ d: base }];
            }
            case 'fan': {
                // Braces against the wind, ears back, then lifts off.
                base.facing = next?.dir === 2 ? -1 : next?.dir === 0 ? 1 : base.facing;
                base.squash = 0.12 * Math.min(1, u * 2);
                base.rot = (next?.dir === 2 ? -1 : 1) * 0.15 * Math.sin(t * 30) * 0.4;
                base.lift = u > 0.6 ? ((u - 0.6) / 0.4) * S * 0.2 : 0;
                base.mood = 'surprised';
                return [{ d: base }];
            }
            case 'teleporter': {
                // Spins down into the portal.
                base.scale = Math.max(0.05, 1 - easeOut(u));
                base.rot = u * u * 6;
                base.y += S * 0.05 * u;
                base.mood = 'surprised';
                return [{ d: base }];
            }
            case 'copycat': {
                base.mood = 'surprised';
                if (u < 0.45) {
                    // Scanned: jitters in place.
                    base.x += Math.sin(t * 120) * S * 0.02;
                    base.squash = 0.1 * Math.sin(u * Math.PI * 6);
                    return [{ d: base }];
                }
                // Splits into two along the exits, both baffled.
                const v = easeOut((u - 0.45) / 0.55);
                const copy = this.curSim?.cats.find((c) => c.parent === tr.id && Math.abs(c.t0 - m.t1) < 1e-6);
                const dirA = next?.dir ?? m.dir;
                const spread = (dir: Dir) => ({ x: g.x + DX[dir] * this.Sx * SPLIT * v, y: g.y + DY[dir] * this.Sy * SPLIT * v });
                const face = (dir: Dir, f: 1 | -1): 1 | -1 => (dir === 2 ? -1 : dir === 0 ? 1 : f);
                const out = [{ d: { ...base, ...spread(dirA), mood: 'confused' as Mood, facing: face(dirA, base.facing), squash: 0.15 * (1 - v) } }];
                if (copy?.moves[0]) {
                    const dirB = copy.moves[0].dir;
                    out.push({ d: { ...base, ...spread(dirB), seed: copy.id * 1.37, mood: 'confused', facing: face(dirB, base.facing), squash: 0.15 * (1 - v) } });
                }
                return out;
            }
            case 'antenna':
            case 'wings':
            case 'cloak':
            case 'armour':
            case 'crown': {
                // Hopped up into the machine, the gear pops on at the top of the hop.
                const k = Math.sin(Math.min(1, u) * Math.PI);
                base.lift = k * S * 0.35;
                base.attrs = u < 0.5 ? m.attrs : after;
                base.squash = u < 0.12 ? 0.18 * (1 - u / 0.12) : u > 0.88 ? 0.14 * ((u - 0.88) / 0.12) : 0;
                base.air = u > 0.12 && u < 0.88;
                base.mood = u < 0.5 ? 'surprised' : 'happy';
                return [{ d: base }];
            }
            case 'converter':
            case 'robot': {
                // Shaken in the brew / assembly arms, then the new form fizzes in.
                base.x += Math.sin(t * 110) * S * 0.02 * (u < 0.55 ? 1 : 0);
                base.attrs = u < 0.55 ? m.attrs : after;
                base.scale = u >= 0.55 ? 1 + 0.14 * Math.max(0, 1 - (u - 0.55) / 0.3) : 1 - 0.06 * Math.sin(u * Math.PI * 6);
                base.squash = u < 0.55 ? 0.08 * Math.sin(u * 30) : 0;
                base.mood = u < 0.55 ? 'surprised' : after.form ? 'happy' : 'confused';
                return [{ d: base }];
            }
            default: {
                // Paw Launcher wind-up: crouch and tremble, eyes wide.
                base.x += Math.sin(t * 140) * S * 0.015;
                base.squash = 0.2 * Math.min(1, u * 2);
                base.mood = 'surprised';
                return [{ d: base }];
            }
        }
    }

    /** Where a delivered cat sits inside its box (several cats share a box side by side). */
    private boxSpot(tr: CatTrack, board: Board): { x: number; y: number } {
        const box = board.boxes.find((b) => b.id === tr.box)!;
        const c = this.cellCenter(box.x, box.y);
        const mates = (this.curSim?.cats ?? [tr]).filter((o) => o.box === tr.box).sort((a, b) => a.tEnd - b.tEnd || a.id - b.id);
        const idx = Math.max(0, mates.indexOf(tr));
        const off = (idx - (mates.length - 1) / 2) * 0.3;
        return { x: c.x + off * this.S, y: c.y + this.S * 0.36 };
    }

    private moodAt(tr: CatTrack, t: number): Mood | null {
        let best: Mood | null = null;
        let bestT = -Infinity;
        for (const s of tr.moods) {
            if (t >= s.t0 && t < s.t1 && s.t0 >= bestT) {
                best = s.mood;
                bestT = s.t0;
            }
        }
        return best;
    }

    /** Walking position, with smooth curves where the path turns (slides feel like slides). */
    /** 0..1: how much the cat is on a Slide during this walk step (smooth at the tile edges). */
    private slideAmount(m: Move, u: number): number {
        let d = Infinity; // distance (in tiles along the path) to the middle of a Slide tile
        if (this.slideTiles.has(`${m.tx},${m.ty}`)) d = 1 - u;
        if (this.slideTiles.has(`${m.fx},${m.fy}`)) d = Math.min(d, u);
        const k = Math.max(0, Math.min(1, (0.62 - d) / 0.3));
        return k * k * (3 - 2 * k);
    }

    private walkPoint(moves: Move[], i: number, t: number): { x: number; y: number; curve: boolean } {
        const m = moves[i];
        const d = m.t1 - m.t0;
        const u = (t - m.t0) / d;
        const prev = moves[i - 1];
        const next = moves[i + 1];
        const walky = (mm?: Move) => !!mm && (mm.kind === 'walk' || mm.kind === 'exit');
        const mid = (mm: Move) => this.ground((mm.fx + mm.tx) / 2, (mm.fy + mm.ty) / 2);
        if (u > 0.5 && walky(next) && next.t0 === m.t1 && next.dir !== m.dir) {
            const dn = next.t1 - next.t0;
            const w = (t - (m.t0 + d / 2)) / (d / 2 + dn / 2);
            return { ...bez(mid(m), this.ground(m.tx, m.ty), mid(next), w), curve: true };
        }
        if (u < 0.5 && walky(prev) && prev.t1 === m.t0 && prev.dir !== m.dir) {
            const dp = prev.t1 - prev.t0;
            const w = (t - (prev.t0 + dp / 2)) / (dp / 2 + d / 2);
            return { ...bez(mid(prev), this.ground(m.fx, m.fy), mid(m), w), curve: true };
        }
        return { ...lerpP(this.ground(m.fx, m.fy), this.ground(m.tx, m.ty), u), curve: false };
    }
}

function lerpP(a: { x: number; y: number }, b: { x: number; y: number }, u: number) {
    return { x: a.x + (b.x - a.x) * u, y: a.y + (b.y - a.y) * u };
}

function bez(a: { x: number; y: number }, c: { x: number; y: number }, b: { x: number; y: number }, w: number) {
    const v = 1 - w;
    return { x: v * v * a.x + 2 * v * w * c.x + w * w * b.x, y: v * v * a.y + 2 * v * w * c.y + w * w * b.y };
}

function easeInOut(u: number): number {
    return u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
}

function easeOutBack(u: number): number {
    const c = 1.9;
    return 1 + (c + 1) * Math.pow(u - 1, 3) + c * Math.pow(u - 1, 2);
}

function easeOut(u: number): number {
    return 1 - (1 - u) * (1 - u);
}
