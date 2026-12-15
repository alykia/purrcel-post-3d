/**
 * Procedural art for the board: floor, pads, crates, puddles, delivery boxes, doors and the
 * five machines. Everything is drawn around a tile centre (cx, cy) with tile size S, in a soft
 * 3/4 top-down look (top faces + front faces), so the board reads at a glance on a phone.
 */
import { CatColor, CAT_PALETTES } from '../scripts/DATA_Cats';
import { ComponentType, COMPONENTS, LAUNCH_DISTANCE } from '../scripts/DATA_Components';
import { Dir, DX, DY } from '../scripts/SIM_Types';
import { drawChonkBalloon, drawCopyY, drawFluffCloud, drawLockBadge, drawPawLauncher, drawRoundFan, drawSlide, drawSmolFunnel } from './machineShapes';

const TAU = Math.PI * 2;
export const OUTLINE = '#5b4031';
export const BOX_TAG_COLORS = ['#35b8a0', '#ff6f9f', '#8f7dff'];
export const PAINT_SWATCH: Record<CatColor, string> = {
    white: '#ffffff',
    orange: '#ff9d3c',
    black: '#3b3346',
    grey: '#aaa3a1',
    green: '#86d873',
    purple: '#a77de8',
    pink: '#ff9cc2',
    blue: '#74b4f2',
    red: '#e8584f',
};

export function rr(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number): void {
    const rad = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
}

function shade(hex: string, f: number): string {
    const n = parseInt(hex.slice(1), 16);
    const r = (n >> 16) & 255;
    const g = (n >> 8) & 255;
    const b = n & 255;
    const m = (c: number) => Math.max(0, Math.min(255, Math.round(f < 0 ? c * (1 + f) : c + (255 - c) * f)));
    return `rgb(${m(r)},${m(g)},${m(b)})`;
}

// ---------------------------------------------------------------- floor & terrain

/**
 * The workshop floor as one smooth surface (no visible grid): warm boards with a soft light
 * pool and a few worn spots, so the board reads as an open playground.
 */
export function drawFloor(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, S: number): void {
    ctx.fillStyle = '#f6e6cf';
    ctx.fillRect(x, y, w, h);
    const g = ctx.createRadialGradient(x + w * 0.45, y + h * 0.4, S * 0.5, x + w / 2, y + h / 2, Math.max(w, h) * 0.75);
    g.addColorStop(0, 'rgba(255,250,240,0.7)');
    g.addColorStop(1, 'rgba(225,190,150,0.25)');
    ctx.fillStyle = g;
    ctx.fillRect(x, y, w, h);
    // worn spots and specks, fixed positions (deterministic), not aligned to anything
    let seed = 7;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    ctx.fillStyle = 'rgba(214,170,120,0.13)';
    for (let i = 0; i < Math.round((w * h) / (S * S * 3)); i++) {
        ctx.beginPath();
        ctx.ellipse(x + rnd() * w, y + rnd() * h, S * (0.25 + rnd() * 0.5), S * (0.12 + rnd() * 0.25), rnd() * 3, 0, TAU);
        ctx.fill();
    }
    ctx.fillStyle = 'rgba(190,140,95,0.25)';
    for (let i = 0; i < Math.round((w * h) / (S * S) * 2); i++) {
        ctx.beginPath();
        ctx.arc(x + rnd() * w, y + rnd() * h, Math.max(0.8, S * 0.012), 0, TAU);
        ctx.fill();
    }
}

/**
 * Soft workshop grid, like chalk on a cutting mat: faint dashed lines between tiles and little
 * "+" marks where they cross. Purely a visual reference: machines still go anywhere free.
 * `a` is the visibility (1 = normal while building, ~1.8 = while dragging a machine).
 */
export function drawGrid(ctx: CanvasRenderingContext2D, x: number, y: number, cols: number, rows: number, Sx: number, Sy: number, a: number): void {
    const S = Math.min(Sx, Sy);
    ctx.save();
    ctx.lineCap = 'round';
    // dashed lines
    ctx.strokeStyle = `rgba(170,120,75,${0.11 * a})`;
    ctx.lineWidth = Math.max(1, S * 0.018);
    ctx.setLineDash([S * 0.09, S * 0.11]);
    ctx.lineDashOffset = -S * 0.2;
    ctx.beginPath();
    for (let i = 1; i < cols; i++) {
        ctx.moveTo(x + i * Sx, y + S * 0.12);
        ctx.lineTo(x + i * Sx, y + rows * Sy - S * 0.12);
    }
    for (let j = 1; j < rows; j++) {
        ctx.moveTo(x + S * 0.12, y + j * Sy);
        ctx.lineTo(x + cols * Sx - S * 0.12, y + j * Sy);
    }
    ctx.stroke();
    // little crosses at the corners
    ctx.setLineDash([]);
    ctx.strokeStyle = `rgba(160,105,60,${0.2 * a})`;
    ctx.lineWidth = Math.max(1.2, S * 0.026);
    const k = S * 0.07;
    ctx.beginPath();
    for (let i = 1; i < cols; i++) {
        for (let j = 1; j < rows; j++) {
            const px = x + i * Sx;
            const py = y + j * Sy;
            ctx.moveTo(px - k, py);
            ctx.lineTo(px + k, py);
            ctx.moveTo(px, py - k);
            ctx.lineTo(px, py + k);
        }
    }
    ctx.stroke();
    ctx.restore();
}

/** Cushion colours for start pads (one per pad, so several starts are easy to tell apart). */
export const PAD_COLORS = ['#ffb3cb', '#9fd8f5', '#c5e8a0', '#ffd88a'];

/**
 * Start pad inside the board: a round cushion the cat sits on before PLAY, with stitching and a
 * little arrow on the edge showing which way the cat will set off.
 */
export function drawStartPad(ctx: CanvasRenderingContext2D, cx: number, cy: number, S: number, color: string): void {
    const lw = Math.max(1.2, S * 0.03);
    const y = cy + S * 0.18;
    ctx.save();
    // shadow + cushion
    ctx.fillStyle = 'rgba(90,55,30,0.16)';
    ctx.beginPath();
    ctx.ellipse(cx, y + S * 0.05, S * 0.42, S * 0.2, 0, 0, TAU);
    ctx.fill();
    ctx.fillStyle = color;
    ctx.strokeStyle = 'rgba(107,61,31,0.55)';
    ctx.lineWidth = lw;
    ctx.beginPath();
    ctx.ellipse(cx, y, S * 0.4, S * 0.19, 0, 0, TAU);
    ctx.fill();
    ctx.stroke();
    // stitching
    ctx.strokeStyle = 'rgba(255,255,255,0.8)';
    ctx.setLineDash([S * 0.05, S * 0.045]);
    ctx.beginPath();
    ctx.ellipse(cx, y, S * 0.31, S * 0.13, 0, 0, TAU);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
}

/** The "sets off this way" arrow of a start pad, drawn in front of the waiting cat. */
export function drawStartArrow(ctx: CanvasRenderingContext2D, cx: number, cy: number, dir: Dir, S: number, t: number, color: string): void {
    const lw = Math.max(1.2, S * 0.03);
    const bob = Math.sin(t * 4) * S * 0.03;
    ctx.save();
    // on the edge between the pad tile and the next one, at cat-belly height
    ctx.translate(cx + DX[dir] * (S * 0.5 + bob), cy + DY[dir] * (S * 0.5 + bob) + S * 0.05);
    ctx.rotate((dir * Math.PI) / 2);
    ctx.fillStyle = color;
    ctx.strokeStyle = 'rgba(107,61,31,0.85)';
    ctx.lineWidth = lw;
    ctx.beginPath();
    ctx.moveTo(S * 0.15, 0);
    ctx.lineTo(-S * 0.07, -S * 0.13);
    ctx.lineTo(-S * 0.03, 0);
    ctx.lineTo(-S * 0.07, S * 0.13);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
}

/**
 * Start marker of the 3D board: a chunky arrow in front of every waiting cat, blinking and nudging
 * the way it will walk. The same coral in every world, with a white rim and a dark edge, so it
 * stands out on any floor.
 */
export function drawStartArrow3d(ctx: CanvasRenderingContext2D, cx: number, cy: number, dir: Dir, S: number, t: number): void {
    const beat = 0.5 + 0.5 * Math.cos(t * 5);
    const s = S * 0.26;
    // clear of the cat: it stands taller than its tile, so an arrow going up starts further out
    const at = (dir === 3 ? 0.66 : dir === 1 ? 0.44 : 0.48) + 0.09 * (1 - beat);
    ctx.save();
    ctx.translate(cx + DX[dir] * S * at, cy + DY[dir] * S * at);
    ctx.rotate((dir * Math.PI) / 2);
    ctx.beginPath();
    ctx.moveTo(s * 0.95, 0);
    ctx.lineTo(s * 0.05, -s * 0.85);
    ctx.lineTo(s * 0.05, -s * 0.36);
    ctx.lineTo(-s * 0.7, -s * 0.36);
    ctx.lineTo(-s * 0.7, s * 0.36);
    ctx.lineTo(s * 0.05, s * 0.36);
    ctx.lineTo(s * 0.05, s * 0.85);
    ctx.closePath();
    ctx.lineJoin = 'round';
    ctx.strokeStyle = 'rgba(60,25,45,0.8)';
    ctx.lineWidth = S * 0.15;
    ctx.stroke();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = S * 0.1;
    ctx.stroke();
    // blinks between bright coral and pale pink (never vanishes)
    ctx.fillStyle = `rgb(255,${Math.round(77 + 115 * (1 - beat))},${Math.round(99 + 105 * (1 - beat))})`;
    ctx.fill();
    ctx.restore();
}

export function drawCrate(ctx: CanvasRenderingContext2D, cx: number, cy: number, S: number): void {
    const w = S * 0.84;
    const top = cy - S * 0.5;
    const frontY = cy + S * 0.1;
    const bottom = cy + S * 0.42;
    const lw = Math.max(1.2, S * 0.03);
    ctx.lineWidth = lw;
    ctx.strokeStyle = '#7a4b26';
    // shadow
    ctx.fillStyle = 'rgba(90,55,30,0.18)';
    rr(ctx, cx - w / 2 + S * 0.04, bottom - S * 0.06, w, S * 0.14, S * 0.06);
    ctx.fill();
    // front
    ctx.fillStyle = '#c98a4e';
    rr(ctx, cx - w / 2, frontY - S * 0.05, w, bottom - frontY + S * 0.05, S * 0.08);
    ctx.fill();
    ctx.stroke();
    // top
    ctx.fillStyle = '#e7ad6b';
    rr(ctx, cx - w / 2, top, w, frontY - top, S * 0.1);
    ctx.fill();
    ctx.stroke();
    // planks
    ctx.strokeStyle = 'rgba(122,75,38,0.5)';
    ctx.beginPath();
    for (const f of [0.33, 0.66]) {
        ctx.moveTo(cx - w / 2 + S * 0.06, top + (frontY - top) * f);
        ctx.lineTo(cx + w / 2 - S * 0.06, top + (frontY - top) * f);
    }
    ctx.moveTo(cx - w / 2 + S * 0.1, frontY + S * 0.04);
    ctx.lineTo(cx + w / 2 - S * 0.1, bottom - S * 0.04);
    ctx.stroke();
    // a fish stencil on top, because cats
    ctx.fillStyle = 'rgba(122,75,38,0.35)';
    const fx = cx;
    const fy = top + (frontY - top) * 0.5;
    ctx.beginPath();
    ctx.ellipse(fx - S * 0.03, fy, S * 0.12, S * 0.06, 0, 0, TAU);
    ctx.moveTo(fx + S * 0.08, fy);
    ctx.lineTo(fx + S * 0.18, fy - S * 0.06);
    ctx.lineTo(fx + S * 0.18, fy + S * 0.06);
    ctx.closePath();
    ctx.fill();
}

export function drawPuddle(ctx: CanvasRenderingContext2D, cx: number, cy: number, S: number, t: number, seed: number): void {
    ctx.fillStyle = '#8fd3f4';
    ctx.strokeStyle = '#5fb4de';
    ctx.lineWidth = Math.max(1, S * 0.025);
    ctx.beginPath();
    const n = 9;
    for (let i = 0; i <= n; i++) {
        const a = (i / n) * TAU;
        const r = S * (0.4 + 0.05 * Math.sin(a * 3 + seed));
        const px = cx + Math.cos(a) * r;
        const py = cy + Math.sin(a) * r * 0.82;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.7)';
    ctx.beginPath();
    ctx.ellipse(cx - S * 0.14, cy - S * 0.12, S * 0.1, S * 0.04, -0.4, 0, TAU);
    ctx.fill();
    const f = (t * 0.5 + seed * 0.37) % 1;
    ctx.strokeStyle = `rgba(255,255,255,${0.6 * (1 - f)})`;
    ctx.beginPath();
    ctx.ellipse(cx + S * 0.08, cy + S * 0.06, S * 0.05 + f * S * 0.2, (S * 0.05 + f * S * 0.2) * 0.6, 0, 0, TAU);
    ctx.stroke();
}

// ---------------------------------------------------------------- doors

/** A welcome mat just outside the board, where cats wait and enter. */
export function drawDoor(ctx: CanvasRenderingContext2D, ex: number, ey: number, dir: Dir, S: number, t: number, len = S * 0.95): void {
    ctx.save();
    ctx.translate(ex, ey);
    ctx.rotate((dir * Math.PI) / 2);
    // squeeze the mat to the space outside the board, keeping its look
    ctx.scale(len / (S * 0.95), 1);
    // local frame: +x points into the board; mat spans x in [-0.95S, 0]
    ctx.fillStyle = 'rgba(90,55,30,0.15)';
    rr(ctx, -S * 0.95, -S * 0.4 + S * 0.04, S * 0.95, S * 0.8, S * 0.18);
    ctx.fill();
    ctx.fillStyle = '#ffcf8a';
    ctx.strokeStyle = '#d9934a';
    ctx.lineWidth = Math.max(1.2, S * 0.03);
    rr(ctx, -S * 0.95, -S * 0.4, S * 0.95, S * 0.8, S * 0.18);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#ffb760';
    rr(ctx, -S * 0.88, -S * 0.33, S * 0.81, S * 0.66, S * 0.13);
    ctx.fill();
    // moving chevrons into the board
    ctx.strokeStyle = 'rgba(255,255,255,0.9)';
    ctx.lineWidth = Math.max(2, S * 0.06);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    for (let i = 0; i < 2; i++) {
        const ph = (t * 0.8 + i * 0.5) % 1;
        const px = -S * 0.8 + ph * S * 0.7;
        ctx.globalAlpha = Math.sin(ph * Math.PI);
        ctx.beginPath();
        ctx.moveTo(px - S * 0.06, -S * 0.12);
        ctx.lineTo(px + S * 0.06, 0);
        ctx.lineTo(px - S * 0.06, S * 0.12);
        ctx.stroke();
    }
    ctx.globalAlpha = 1;
    ctx.restore();
}

// ---------------------------------------------------------------- delivery boxes

export interface BoxLook {
    index: number;
    id: string;
    /** 0..1 wiggle after a cat lands in it. */
    bump: number;
    /** Wanted cat colour (for the sticker) and how many. */
    wantColor: CatColor;
    wantCount: number;
}

/** Back half of an open box (draw cats peeking in between back and front). */
export function drawBoxBack(ctx: CanvasRenderingContext2D, cx: number, cy: number, S: number, look: BoxLook): void {
    const w = S * 0.86;
    const rimY = cy - S * 0.05 - look.bump * S * 0.04;
    const lw = Math.max(1.2, S * 0.03);
    ctx.lineWidth = lw;
    ctx.strokeStyle = '#8a5a2e';
    // shadow
    ctx.fillStyle = 'rgba(90,55,30,0.2)';
    ctx.beginPath();
    ctx.ellipse(cx, cy + S * 0.44, w * 0.55, S * 0.08, 0, 0, TAU);
    ctx.fill();
    // back flap
    ctx.fillStyle = '#e0a868';
    ctx.beginPath();
    ctx.moveTo(cx - w / 2 + S * 0.04, rimY - S * 0.28);
    ctx.lineTo(cx + w / 2 - S * 0.04, rimY - S * 0.28);
    ctx.lineTo(cx + w / 2 - S * 0.1, rimY - S * 0.52);
    ctx.lineTo(cx - w / 2 + S * 0.1, rimY - S * 0.52);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // inside
    ctx.fillStyle = '#8f5d32';
    rr(ctx, cx - w / 2, rimY - S * 0.3, w, S * 0.32, S * 0.05);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#6e4423';
    rr(ctx, cx - w / 2 + S * 0.05, rimY - S * 0.26, w - S * 0.1, S * 0.24, S * 0.04);
    ctx.fill();
}

export function drawBoxFront(ctx: CanvasRenderingContext2D, cx: number, cy: number, S: number, look: BoxLook, t: number): void {
    const w = S * 0.86;
    const rimY = cy - S * 0.05 - look.bump * S * 0.04;
    const bottom = cy + S * 0.44;
    const lw = Math.max(1.2, S * 0.03);
    ctx.lineWidth = lw;
    ctx.strokeStyle = '#8a5a2e';
    // side flaps, flapping a little after a landing
    const flap = Math.sin(t * 18) * look.bump * 0.25;
    for (const s of [-1, 1]) {
        ctx.save();
        ctx.translate(cx + (s * w) / 2, rimY - S * 0.02);
        ctx.rotate(s * (0.35 + flap));
        ctx.fillStyle = '#e6b073';
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(s * S * 0.24, -S * 0.1);
        ctx.lineTo(s * S * 0.22, -S * 0.3);
        ctx.lineTo(0, -S * 0.27);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
    }
    // front face
    ctx.fillStyle = '#d99c5c';
    rr(ctx, cx - w / 2, rimY, w, bottom - rimY, S * 0.06);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.14)';
    ctx.fillRect(cx - w / 2 + lw, rimY + lw, w - lw * 2, S * 0.06);
    // tape
    ctx.fillStyle = 'rgba(255,236,190,0.75)';
    ctx.fillRect(cx - S * 0.06, rimY, S * 0.12, bottom - rimY);
    // tag with the box letter
    const tagC = BOX_TAG_COLORS[look.index % BOX_TAG_COLORS.length];
    const ty = rimY + (bottom - rimY) * 0.52;
    ctx.fillStyle = tagC;
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = Math.max(1.5, S * 0.035);
    rr(ctx, cx - w / 2 + S * 0.05, ty - S * 0.13, S * 0.26, S * 0.26, S * 0.07);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#fff';
    ctx.font = `900 ${S * 0.2}px ui-rounded, "Arial Rounded MT Bold", "Trebuchet MS", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(look.id, cx - w / 2 + S * 0.18, ty + S * 0.01);
    // sticker: the wanted cat's face colour
    drawMiniCatFace(ctx, cx + w / 2 - S * 0.19, ty, S * 0.12, look.wantColor);
    if (look.wantCount > 1) {
        ctx.font = `900 ${S * 0.15}px ui-rounded, "Arial Rounded MT Bold", "Trebuchet MS", sans-serif`;
        ctx.lineWidth = 3;
        ctx.strokeStyle = '#fff';
        ctx.strokeText(`×${look.wantCount}`, cx + w / 2 - S * 0.08, ty + S * 0.13);
        ctx.fillStyle = '#6b3d1f';
        ctx.fillText(`×${look.wantCount}`, cx + w / 2 - S * 0.08, ty + S * 0.13);
    }
}

export function drawMiniCatFace(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, color: CatColor): void {
    const pal = CAT_PALETTES[color];
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(x, y, r * 1.35, 0, TAU);
    ctx.fill();
    ctx.fillStyle = pal.fur;
    ctx.strokeStyle = pal.outline;
    ctx.lineWidth = Math.max(1, r * 0.14);
    ctx.beginPath();
    ctx.moveTo(x - r * 0.95, y - r * 0.1);
    ctx.lineTo(x - r * 0.75, y - r * 1.05);
    ctx.lineTo(x - r * 0.25, y - r * 0.7);
    ctx.lineTo(x + r * 0.25, y - r * 0.7);
    ctx.lineTo(x + r * 0.75, y - r * 1.05);
    ctx.lineTo(x + r * 0.95, y - r * 0.1);
    ctx.arc(x, y, r * 0.95, -0.1, Math.PI + 0.1);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = pal.iris ?? pal.eye;
    for (const s of [-1, 1]) {
        ctx.beginPath();
        ctx.arc(x + s * r * 0.38, y, r * 0.14, 0, TAU);
        ctx.fill();
    }
}

// ---------------------------------------------------------------- machines

export interface MachineLook {
    type: ComponentType;
    dir: Dir;
    color?: CatColor;
    fixed?: boolean;
    /** Seconds, idle animation. */
    t: number;
    /** Current activity: which action and how far through it (0..1). */
    busy?: { kind: 'slide' | 'windup' | 'bop' | 'paint' | 'chonk' | 'chonkmax' | 'copy' | 'smol' | 'smolmin' | 'fluff' | 'fan' | 'warp' | 'gear' | 'form' | 'magnet'; u: number } | null;
    ghost?: boolean;
    /** Teleporter pair (colour + number). */
    pair?: number;
}

export function drawMachine(ctx: CanvasRenderingContext2D, cx: number, cy: number, S: number, m: MachineLook): void {
    ctx.save();
    if (m.ghost) ctx.globalAlpha *= 0.85;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    // Every machine draws its own silhouette (no shared square plate).
    switch (m.type) {
        case 'redirector':
            drawSlide(ctx, cx, cy, S, m);
            break;
        case 'launcher':
            drawPawLauncher(ctx, cx, cy, S, m);
            break;
        case 'paint':
            drawPaint(ctx, cx, cy, S, m);
            break;
        case 'chonk':
            drawChonkBalloon(ctx, cx, cy, S, m);
            break;
        case 'copycat':
            drawCopyY(ctx, cx, cy, S, m);
            break;
        case 'smol':
            drawSmolFunnel(ctx, cx, cy, S, m);
            break;
        case 'fan':
            drawRoundFan(ctx, cx, cy, S, m);
            break;
        case 'teleporter':
            drawTeleporter(ctx, cx, cy, S, m);
            break;
        case 'fluff':
            drawFluffCloud(ctx, cx, cy, S, m);
            break;
    }
    if (m.fixed) drawLockBadge(ctx, cx, cy, S);
    ctx.restore();
}

/** Portal colours per teleporter pair. */
export const PORTAL_COLORS = ['#a66bff', '#20b8a8', '#ff8a3d'];

function lwOf(S: number): number {
    return Math.max(1.2, S * 0.03);
}

function busyU(m: MachineLook, ...kinds: string[]): number {
    return m.busy && kinds.includes(m.busy.kind) ? m.busy.u : -1;
}

/** A thin metal post standing on the plate (open frame part). */
function post(ctx: CanvasRenderingContext2D, x: number, y0: number, y1: number, S: number, color = '#b9b2c4'): void {
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = S * 0.075 + lwOf(S) * 2;
    ctx.beginPath();
    ctx.moveTo(x, y0);
    ctx.lineTo(x, y1);
    ctx.stroke();
    ctx.strokeStyle = color;
    ctx.lineWidth = S * 0.075;
    ctx.stroke();
}

/**
 * Paint Booth (open gantry): a big splat of the paint colour on the plate, two posts with spray
 * nozzles and a bucket on the cross beam. The cat stands IN the frame, fully visible, and the
 * nozzles spray it while the bucket tips.
 */
function drawPaint(ctx: CanvasRenderingContext2D, cx: number, cy: number, S: number, m: MachineLook): void {
    // No colour picked yet: empty, pale booth with a dashed plate and an empty bucket.
    const set = !!m.color;
    const paint = m.color ? PAINT_SWATCH[m.color] : '#ece5da';
    const u = busyU(m, 'paint');
    const lw = lwOf(S);
    ctx.fillStyle = 'rgba(90,55,30,0.15)';
    ctx.beginPath();
    ctx.ellipse(cx, cy + S * 0.2, S * 0.44, S * 0.16, 0, 0, TAU);
    ctx.fill();
    // splat on the plate
    ctx.fillStyle = paint;
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = lw;
    if (!set) ctx.setLineDash([S * 0.06, S * 0.05]);
    ctx.beginPath();
    for (let i = 0; i <= 12; i++) {
        const a = (i / 12) * TAU;
        const r = S * (0.3 + (i % 2 ? 0.05 : -0.02) + 0.02 * Math.sin(i * 2.3));
        const px = cx + Math.cos(a) * r;
        const py = cy + S * 0.12 + Math.sin(a) * r * 0.55;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.setLineDash([]);
    // frame
    const top = cy - S * 0.5;
    post(ctx, cx - S * 0.38, cy + S * 0.3, top, S);
    post(ctx, cx + S * 0.38, cy + S * 0.3, top, S);
    ctx.fillStyle = '#ffe0a8';
    ctx.strokeStyle = OUTLINE;
    rr(ctx, cx - S * 0.45, top - S * 0.08, S * 0.9, S * 0.12, S * 0.05);
    ctx.fill();
    ctx.stroke();
    // nozzles + spray
    for (const s of [-1, 1]) {
        const nx = cx + s * S * 0.38;
        const ny = cy - S * 0.12;
        ctx.fillStyle = paint;
        ctx.beginPath();
        ctx.moveTo(nx, ny - S * 0.05);
        ctx.lineTo(nx - s * S * 0.1, ny - S * 0.02);
        ctx.lineTo(nx - s * S * 0.1, ny + S * 0.02);
        ctx.lineTo(nx, ny + S * 0.05);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        if (set && u >= 0 && u < 0.85) {
            ctx.strokeStyle = paint;
            ctx.lineWidth = Math.max(1.5, S * 0.03);
            for (let i = -1; i <= 1; i++) {
                const len = S * (0.12 + 0.06 * Math.sin(m.t * 40 + i));
                ctx.beginPath();
                ctx.moveTo(nx - s * S * 0.12, ny + i * S * 0.02);
                ctx.lineTo(nx - s * (S * 0.12 + len), ny + i * S * 0.07);
                ctx.stroke();
            }
            ctx.strokeStyle = OUTLINE;
            ctx.lineWidth = lw;
        }
    }
    // bucket on the beam, tipping while busy
    const tip = u >= 0 ? Math.sin(u * Math.PI) * 0.7 : Math.sin(m.t * 2) * 0.04;
    ctx.save();
    ctx.translate(cx + S * 0.1, top - S * 0.08);
    ctx.rotate(tip);
    ctx.fillStyle = '#c9d2dc';
    ctx.beginPath();
    ctx.moveTo(-S * 0.12, -S * 0.18);
    ctx.lineTo(S * 0.12, -S * 0.18);
    ctx.lineTo(S * 0.09, 0);
    ctx.lineTo(-S * 0.09, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = set ? paint : '#8f99a4'; // paint inside, or the bucket's empty bottom
    ctx.beginPath();
    ctx.ellipse(0, -S * 0.18, S * 0.12, S * 0.04, 0, 0, TAU);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    if (!set) {
        // a little "?" tag: pick a colour
        const tx = cx - S * 0.2;
        const ty = top - S * 0.22;
        ctx.fillStyle = '#fff';
        ctx.strokeStyle = OUTLINE;
        ctx.lineWidth = lw;
        ctx.beginPath();
        ctx.arc(tx, ty, S * 0.11, 0, TAU);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = OUTLINE;
        ctx.font = `900 ${Math.round(S * 0.16)}px system-ui, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('?', tx, ty + S * 0.01);
    }
}

/**
 * Teleporter: a swirling portal ring on the plate in its pair's colour, with the pair number.
 * Flashes when a cat goes in or out.
 */
function drawTeleporter(ctx: CanvasRenderingContext2D, cx: number, cy: number, S: number, m: MachineLook): void {
    const u = busyU(m, 'warp');
    const col = PORTAL_COLORS[(m.pair ?? 0) % PORTAL_COLORS.length];
    const lw = lwOf(S);
    const pulse = u >= 0 ? Math.sin(u * Math.PI) : 0;
    const rx = S * (0.36 + pulse * 0.05);
    const ry = S * (0.27 + pulse * 0.04);
    ctx.fillStyle = 'rgba(90,55,30,0.15)';
    ctx.beginPath();
    ctx.ellipse(cx, cy + S * 0.1, rx + S * 0.06, ry + S * 0.04, 0, 0, TAU);
    ctx.fill();
    ctx.fillStyle = '#2a1f3d';
    ctx.strokeStyle = col;
    ctx.lineWidth = S * 0.07;
    ctx.beginPath();
    ctx.ellipse(cx, cy + S * 0.04, rx, ry, 0, 0, TAU);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = lw;
    ctx.beginPath();
    ctx.ellipse(cx, cy + S * 0.04, rx + S * 0.04, ry + S * 0.04, 0, 0, TAU);
    ctx.stroke();
    // swirl
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(cx, cy + S * 0.04, rx * 0.92, ry * 0.92, 0, 0, TAU);
    ctx.clip();
    ctx.strokeStyle = col;
    ctx.globalAlpha = 0.85;
    ctx.lineWidth = Math.max(1.5, S * 0.03);
    const spin = m.t * (u >= 0 ? 9 : 2);
    for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        for (let k = 0; k <= 20; k++) {
            const a = spin + (i * TAU) / 3 + k * 0.22;
            const r = (k / 20) * 0.9;
            const x = cx + Math.cos(a) * rx * r;
            const y = cy + S * 0.04 + Math.sin(a) * ry * r;
            if (k === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.stroke();
    }
    if (pulse > 0) {
        ctx.fillStyle = `rgba(255,255,255,${pulse * 0.6})`;
        ctx.fillRect(cx - rx, cy - ry, rx * 2, ry * 2 + S * 0.1);
    }
    ctx.restore();
    // pair badge
    ctx.fillStyle = col;
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = Math.max(1.5, S * 0.03);
    ctx.beginPath();
    ctx.arc(cx + S * 0.33, cy - S * 0.3, S * 0.11, 0, TAU);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#fff';
    ctx.font = `900 ${S * 0.14}px ui-rounded, "Arial Rounded MT Bold", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(String((m.pair ?? 0) + 1), cx + S * 0.33, cy - S * 0.29);
}

// ---------------------------------------------------------------- previews / markers

/** Dotted arc from a launcher to where cats will land. */
export function drawLaunchPreview(ctx: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, S: number, t: number, bad: boolean): void {
    ctx.save();
    const mx = (x0 + x1) / 2;
    const my = (y0 + y1) / 2 - S * 0.9;
    ctx.strokeStyle = bad ? 'rgba(230,80,80,0.7)' : 'rgba(224,96,126,0.7)';
    ctx.lineWidth = Math.max(2, S * 0.045);
    ctx.setLineDash([S * 0.02, S * 0.1]);
    ctx.lineDashOffset = -t * S * 0.4;
    ctx.beginPath();
    ctx.moveTo(x0, y0 - S * 0.1);
    ctx.quadraticCurveTo(mx, my, x1, y1);
    ctx.stroke();
    ctx.setLineDash([]);
    // landing target
    const pulse = 1 + Math.sin(t * 4) * 0.08;
    ctx.strokeStyle = bad ? 'rgba(230,80,80,0.85)' : 'rgba(224,96,126,0.85)';
    ctx.lineWidth = Math.max(1.5, S * 0.035);
    ctx.beginPath();
    ctx.ellipse(x1, y1, S * 0.3 * pulse, S * 0.2 * pulse, 0, 0, TAU);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(x1, y1, S * 0.12 * pulse, S * 0.08 * pulse, 0, 0, TAU);
    ctx.stroke();
    ctx.restore();
}

export { LAUNCH_DISTANCE };
