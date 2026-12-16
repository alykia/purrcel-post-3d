/**
 * Music: one looping track per screen / world, crossfaded. Tracks are optional files in
 * public/music/ (menu.mp3, map.mp3, workshop.mp3, garden.mp3, bedtime.mp3, space.mp3, gothic.mp3,
 * robots.mp3, medieval.mp3); a missing file is simply silent. Drop the files in, no code change.
 */
const BASE = `${import.meta.env.BASE_URL ?? './'}music/`;

export class Music {
    private tracks = new Map<string, HTMLAudioElement | null>();
    private cur: HTMLAudioElement | null = null;
    private curName = '';
    private volume = 0.7;
    private unlocked = false;
    private wanted = '';

    setVolume(v: number): void {
        this.volume = v;
        if (this.cur) this.cur.volume = v * 0.6;
    }

    /** Call from a user gesture (browsers only play audio after one). */
    unlock(): void {
        if (this.unlocked) return;
        this.unlocked = true;
        if (this.wanted) this.play(this.wanted);
    }

    play(name: string): void {
        this.wanted = name;
        if (!this.unlocked || name === this.curName) return;
        const prev = this.cur;
        this.curName = name;
        this.cur = null;
        if (prev) this.fade(prev, prev.volume, 0, 700, () => prev.pause());
        let a = this.tracks.get(name);
        if (a === null) return;
        if (!a) {
            a = new Audio(`${BASE}${name}.mp3`);
            a.loop = true;
            a.preload = 'auto';
            a.addEventListener('error', () => this.tracks.set(name, null), { once: true });
            this.tracks.set(name, a);
        }
        const el = a;
        el.volume = 0;
        this.cur = el;
        el.play()
            .then(() => this.fade(el, 0, this.volume * 0.6, 900))
            .catch(() => {
                /* missing file or blocked: stay silent */
            });
    }

    private fade(a: HTMLAudioElement, from: number, to: number, ms: number, done?: () => void): void {
        const t0 = performance.now();
        const step = () => {
            const u = Math.min(1, (performance.now() - t0) / ms);
            a.volume = Math.max(0, Math.min(1, from + (to - from) * u));
            if (u < 1) requestAnimationFrame(step);
            else done?.();
        };
        step();
    }
}
