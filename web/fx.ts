/**
 * Tiny particle system for juice: paint puffs, pop rings, stars, hearts, splashes, confetti
 * and floating words. Positions are canvas pixels (CSS px). Purely cosmetic: the simulation
 * never looks at it, so randomness here is fine.
 */
import { drawHeart, drawStar } from './catArt';

type Kind = 'dot' | 'puff' | 'ring' | 'star' | 'heart' | 'drop' | 'confetti' | 'text';

interface P {
    kind: Kind;
    x: number;
    y: number;
    vx: number;
    vy: number;
    g: number;
    drag: number;
    life: number;
    max: number;
    size: number;
    grow: number;
    color: string;
    rot: number;
    vr: number;
    text?: string;
}

const TAU = Math.PI * 2;
const rnd = (a: number, b: number) => a + Math.random() * (b - a);
const CONFETTI = ['#ff7aa2', '#ffd24a', '#6fd3c0', '#8f7dff', '#ff9d3c', '#7cc8ff'];

export class Fx {
    private ps: P[] = [];
    /** Reduced effects setting: fewer particles. */
    reduced = false;

    clear(): void {
        this.ps.length = 0;
    }

    private add(p: Partial<P> & { kind: Kind; x: number; y: number }): void {
        if (this.ps.length > 600) return;
        if (this.reduced && p.kind !== 'text' && Math.random() < 0.6) return;
        this.ps.push({ vx: 0, vy: 0, g: 0, drag: 0, life: 0, max: 1, size: 6, grow: 0, color: '#fff', rot: 0, vr: 0, ...p });
    }

    puff(x: number, y: number, color: string, S: number, n = 10): void {
        for (let i = 0; i < n; i++) {
            const a = rnd(0, TAU);
            const sp = rnd(0.6, 1.6) * S;
            this.add({ kind: 'puff', x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp * 0.7 - S * 0.4, drag: 3, max: rnd(0.45, 0.8), size: rnd(0.12, 0.22) * S, grow: S * 0.25, color });
        }
    }

    /** Puffs spread around a point (a ring), leaving the middle (the cat) visible. */
    puffRing(x: number, y: number, color: string, S: number, n = 7): void {
        for (let i = 0; i < n; i++) {
            const a = (i / n) * TAU + rnd(-0.2, 0.2);
            const r = S * 0.38;
            this.add({ kind: 'puff', x: x + Math.cos(a) * r, y: y + Math.sin(a) * r * 0.8, vx: Math.cos(a) * S * 0.9, vy: Math.sin(a) * S * 0.6 - S * 0.3, drag: 3, max: rnd(0.4, 0.65), size: rnd(0.07, 0.12) * S, grow: S * 0.12, color });
        }
    }

    ring(x: number, y: number, color: string, S: number): void {
        this.add({ kind: 'ring', x, y, max: 0.45, size: S * 0.15, grow: S * 1.6, color });
    }

    stars(x: number, y: number, S: number, n = 6): void {
        for (let i = 0; i < n; i++) {
            const a = rnd(0, TAU);
            const sp = rnd(1, 2.2) * S;
            this.add({ kind: 'star', x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - S, g: S * 4, max: rnd(0.5, 0.8), size: rnd(0.08, 0.13) * S, color: '#ffd54a', vr: rnd(-8, 8) });
        }
    }

    hearts(x: number, y: number, S: number, n = 4): void {
        for (let i = 0; i < n; i++) {
            this.add({ kind: 'heart', x: x + rnd(-0.3, 0.3) * S, y, vx: rnd(-0.3, 0.3) * S, vy: -rnd(1, 1.8) * S, drag: 1.2, max: rnd(0.8, 1.2), size: rnd(0.1, 0.16) * S, color: '#ff7aa2' });
        }
    }

    splash(x: number, y: number, S: number): void {
        for (let i = 0; i < 12; i++) {
            const a = rnd(Math.PI * 1.05, Math.PI * 1.95);
            const sp = rnd(1.2, 2.6) * S;
            this.add({ kind: 'drop', x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, g: S * 7, max: rnd(0.4, 0.7), size: rnd(0.04, 0.07) * S, color: '#7cc8ff' });
        }
        this.ring(x, y, '#9bd8ff', S * 0.6);
    }

    dust(x: number, y: number, S: number, n = 6): void {
        for (let i = 0; i < n; i++) {
            const a = rnd(Math.PI * 0.9, Math.PI * 2.1);
            this.add({ kind: 'puff', x, y, vx: Math.cos(a) * S * 0.9, vy: Math.sin(a) * S * 0.3 - S * 0.2, drag: 4, max: rnd(0.3, 0.5), size: S * 0.08, grow: S * 0.15, color: 'rgba(230,205,170,0.9)' });
        }
    }

    confetti(x: number, y: number, S: number, n = 40, spread = 1): void {
        for (let i = 0; i < n; i++) {
            const a = rnd(-Math.PI * 0.95, -Math.PI * 0.05);
            const sp = rnd(2, 5) * S * spread;
            this.add({
                kind: 'confetti',
                x,
                y,
                vx: Math.cos(a) * sp,
                vy: Math.sin(a) * sp,
                g: S * 6,
                drag: 1.4,
                max: rnd(1.2, 2),
                size: rnd(0.07, 0.12) * S,
                color: CONFETTI[i % CONFETTI.length],
                rot: rnd(0, TAU),
                vr: rnd(-12, 12),
            });
        }
    }

    text(x: number, y: number, text: string, color: string, S: number, big = false): void {
        this.add({ kind: 'text', x, y, vy: -S * 0.7, drag: 1.5, max: big ? 1.4 : 1.0, size: S * (big ? 0.36 : 0.26), color, text });
    }

    update(dt: number): void {
        for (const p of this.ps) {
            p.life += dt;
            p.vy += p.g * dt;
            const d = Math.exp(-p.drag * dt);
            p.vx *= d;
            p.vy *= d;
            p.x += p.vx * dt;
            p.y += p.vy * dt;
            p.rot += p.vr * dt;
        }
        this.ps = this.ps.filter((p) => p.life < p.max);
    }

    draw(ctx: CanvasRenderingContext2D): void {
        for (const p of this.ps) {
            const f = p.life / p.max;
            const a = 1 - f;
            ctx.save();
            switch (p.kind) {
                case 'puff':
                    ctx.globalAlpha = a * 0.9;
                    ctx.fillStyle = p.color;
                    ctx.beginPath();
                    ctx.arc(p.x, p.y, p.size + p.grow * f, 0, TAU);
                    ctx.fill();
                    if (p.color === '#ffffff') {
                        ctx.strokeStyle = 'rgba(160,140,130,0.5)';
                        ctx.lineWidth = 1;
                        ctx.stroke();
                    }
                    break;
                case 'ring':
                    ctx.globalAlpha = a;
                    ctx.strokeStyle = p.color;
                    ctx.lineWidth = 2 + 4 * a;
                    ctx.beginPath();
                    ctx.arc(p.x, p.y, p.size + p.grow * Math.sqrt(f), 0, TAU);
                    ctx.stroke();
                    break;
                case 'star':
                    ctx.globalAlpha = Math.min(1, a * 2);
                    ctx.translate(p.x, p.y);
                    ctx.rotate(p.rot);
                    drawStar(ctx, 0, 0, p.size, p.color);
                    break;
                case 'heart':
                    ctx.globalAlpha = Math.min(1, a * 2);
                    drawHeart(ctx, p.x, p.y, p.size, p.color);
                    break;
                case 'drop':
                case 'dot':
                    ctx.globalAlpha = a;
                    ctx.fillStyle = p.color;
                    ctx.beginPath();
                    ctx.arc(p.x, p.y, p.size, 0, TAU);
                    ctx.fill();
                    break;
                case 'confetti':
                    ctx.globalAlpha = Math.min(1, a * 3);
                    ctx.translate(p.x, p.y);
                    ctx.rotate(p.rot);
                    ctx.fillStyle = p.color;
                    ctx.fillRect(-p.size, -p.size * 0.5 * Math.abs(Math.cos(p.rot * 1.7)), p.size * 2, p.size * Math.abs(Math.cos(p.rot * 1.7)) + 1);
                    break;
                case 'text': {
                    ctx.globalAlpha = Math.min(1, a * 2.5);
                    const sc = f < 0.15 ? 0.6 + (f / 0.15) * 0.5 : 1.1 - Math.min(0.1, (f - 0.15) * 0.4);
                    ctx.translate(p.x, p.y);
                    ctx.scale(sc, sc);
                    ctx.font = `900 ${p.size}px ui-rounded, "Arial Rounded MT Bold", "Trebuchet MS", sans-serif`;
                    ctx.textAlign = 'center';
                    ctx.textBaseline = 'middle';
                    ctx.lineJoin = 'round';
                    ctx.lineWidth = Math.max(3, p.size * 0.22);
                    ctx.strokeStyle = '#fff';
                    ctx.strokeText(p.text!, 0, 0);
                    ctx.fillStyle = p.color;
                    ctx.fillText(p.text!, 0, 0);
                    break;
                }
            }
            ctx.restore();
        }
    }
}
