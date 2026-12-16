/**
 * Petting: on the win screen, stroke a cat (finger, or mouse) and it leans into your hand and purrs,
 * with hearts floating up. Keep going and it gets so happy that it hops and meows.
 * Who is where comes from the close-up (or, without 3D, from the cats' pictures); this file only
 * turns the player's hand into strokes, hearts and sounds.
 */
import { ICONS } from './icons';

export interface PetHost {
    /** The whole win screen: takes the pointer, and holds the hearts. */
    layer: HTMLElement;
    hint: HTMLElement;
    /** Which cat is at this point of the page (null = none). */
    catAt(x: number, y: number): number | null;
    /** A hand at this point is stroking cat i. */
    stroke(i: number, x: number, y: number): void;
    /** Cat i is overjoyed. */
    joy(i: number): void;
    purr(i: number): void;
    buzz(ms: number): void;
    /** The player has found out: no more hint. */
    found(): void;
    fewHearts(): boolean;
}

const HEARTS = ['#ff5d8a', '#ff86a8', '#ff6f61'];
/** Seconds of petting until a cat is overjoyed. */
const JOY = 2.2;

export class Petting {
    private on = false;
    private down = false;
    private known = true;
    private at = { x: 0, y: 0 };
    /** Seconds since the hand last moved, since the last heart and the last tickle in the hand. */
    private still = 9;
    private sinceHeart = 9;
    private sinceBuzz = 9;
    private love: number[] = [];
    private hearts = 0;

    constructor(private host: PetHost) {
        const el = host.layer;
        host.hint.insertAdjacentHTML('afterbegin', ICONS.heart);
        el.addEventListener('pointerdown', (e) => {
            if (!this.on || (e.target as HTMLElement).closest('button')) return;
            this.down = true;
            this.move(e);
        });
        el.addEventListener('pointermove', (e) => {
            // a mouse can pet without pressing
            if (this.on && (this.down || e.pointerType === 'mouse')) this.move(e);
        });
        for (const t of ['pointerup', 'pointercancel', 'pointerleave']) el.addEventListener(t, () => (this.down = false));
    }

    start(cats: number, hint: string | null): void {
        this.on = true;
        this.down = false;
        this.still = this.sinceHeart = 9;
        this.love = Array(cats).fill(0);
        this.known = !hint;
        this.host.hint.classList.remove('gone');
        this.host.hint.classList.toggle('hidden', !hint);
        if (hint) this.host.hint.querySelector('span')!.textContent = hint;
    }

    stop(): void {
        this.on = this.down = false;
        this.host.layer.querySelectorAll('.heart').forEach((h) => h.remove());
        this.hearts = 0;
    }

    private move(e: PointerEvent): void {
        this.at = { x: e.clientX, y: e.clientY };
        this.still = 0;
    }

    update(dt: number): void {
        if (!this.on) return;
        this.still += dt;
        this.sinceHeart += dt;
        this.sinceBuzz += dt;
        // a hand resting on a cat still counts, a mouse only while it moves
        if (!this.down && this.still > 0.15) return;
        const h = this.host;
        const i = h.catAt(this.at.x, this.at.y);
        if (i === null) return;
        h.stroke(i, this.at.x, this.at.y);
        h.purr(i);
        if (!this.known) {
            this.known = true;
            h.hint.classList.add('gone'); // (keeps its room: nothing may jump under the hand)
            h.found();
        }
        if (this.sinceBuzz > 0.13) {
            this.sinceBuzz = 0;
            h.buzz(6);
        }
        const moving = this.still < 0.15;
        if (this.sinceHeart > (moving ? 0.16 : 0.5)) {
            this.sinceHeart = 0;
            this.heart(this.at.x, this.at.y);
        }
        this.love[i] += moving ? dt : dt * 0.4;
        if (this.love[i] > JOY) {
            this.love[i] = -1.5; // a while until the next time
            h.joy(i);
            for (let k = 0; k < 7; k++) this.heart(this.at.x + (Math.random() - 0.5) * 90, this.at.y + (Math.random() - 0.5) * 50);
        }
    }

    private heart(x: number, y: number): void {
        if (this.hearts >= (this.host.fewHearts() ? 4 : 18)) return;
        this.hearts++;
        const r = this.host.layer.getBoundingClientRect();
        const e = document.createElement('i');
        e.className = 'heart';
        e.innerHTML = ICONS.heart;
        e.style.left = `${x - r.left + (Math.random() - 0.5) * 34}px`;
        e.style.top = `${y - r.top - 14}px`;
        e.style.setProperty('--c', HEARTS[Math.floor(Math.random() * HEARTS.length)]);
        e.style.setProperty('--s', (0.75 + Math.random() * 0.6).toFixed(2));
        e.style.setProperty('--dx', `${Math.round((Math.random() - 0.5) * 50)}px`);
        e.addEventListener('animationend', () => {
            if (!e.isConnected) return;
            e.remove();
            this.hearts--;
        });
        this.host.layer.appendChild(e);
    }
}
