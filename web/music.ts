/**
 * Music: one looping track per screen / world, crossfaded; asking again for the one that is playing
 * leaves it alone, so a song carries on from level to level. Tracks are optional files in
 * public/music/ (menu.mp3, map.mp3, workshop.mp3, garden.mp3, bedtime.mp3, space.mp3, gothic.mp3,
 * robots.mp3, medieval.mp3); a missing file is simply silent. Drop the files in, no code change,
 * except for the names in SHARED below.
 */
const BASE = `${import.meta.env.BASE_URL ?? './'}music/`;

/** Screens that borrow another one's track, which then carries on without a break between the two.
 * Take the line out when map.mp3 exists. */
const SHARED: Record<string, string> = { map: 'menu' };

/** How loud a track is with the slider all the way up: it sits under the meows and machines. */
const LOUDEST = 0.6;
const FADE_IN = 900;
const FADE_OUT = 700;

interface Track {
    el: HTMLAudioElement;
    /** Where its fade is, 0..1. */
    level: number;
    missing: boolean;
}

export class Music {
    private tracks = new Map<string, Track>();
    private volume = 0.7;
    private wanted = '';
    private ticking = 0;
    private last = 0;

    constructor() {
        // phones keep playing when the game is put away or the screen locks: hush until it is back
        document.addEventListener('visibilitychange', () => this.sync());
        // browsers only play sound after a tap, whatever it lands on
        for (const ev of ['pointerdown', 'pointerup', 'keydown']) {
            document.addEventListener(ev, () => this.unlock(), { capture: true });
        }
    }

    setVolume(v: number): void {
        this.volume = v;
        this.sync();
    }

    /** Call from a user gesture: starts the track the browser may have refused to play before one. */
    unlock(): void {
        if (this.tracks.get(this.wanted)?.el.paused) this.sync();
    }

    play(name: string): void {
        const file = SHARED[name] ?? name;
        if (file === this.wanted) return;
        this.wanted = file;
        this.sync();
    }

    private track(name: string): Track {
        let t = this.tracks.get(name);
        if (!t) {
            const el = new Audio(`${BASE}${name}.mp3`);
            el.loop = true;
            el.preload = 'auto';
            el.volume = 0;
            const made: Track = { el, level: 0, missing: false };
            el.addEventListener('error', () => (made.missing = true), { once: true });
            this.tracks.set(name, (t = made));
        }
        return t;
    }

    /** Bring what is playing in line with the screen, the slider and whether anyone is looking. */
    private sync(): void {
        // paused rather than turned down to nothing: iPhones ignore the volume of a track
        if (document.hidden || this.volume <= 0.001) {
            for (const t of this.tracks.values()) {
                t.el.pause();
                t.level = 0;
            }
            return;
        }
        if (this.wanted) {
            const t = this.track(this.wanted);
            if (t.el.paused && !t.missing) {
                t.el.play().then(
                    () => this.fade(),
                    () => {
                        /* missing file, or no tap yet: stay silent */
                    },
                );
            }
        }
        this.fade();
    }

    private fade(): void {
        if (this.ticking) return;
        this.last = performance.now();
        this.step();
    }

    private step = (): void => {
        const now = performance.now();
        const dt = now - this.last;
        this.last = now;
        let busy = false;
        for (const [name, t] of this.tracks) {
            if (t.el.paused) continue;
            const on = name === this.wanted;
            // still loading: the fade waits for the first note (play() comes back here)
            if (on && t.el.readyState < 3 && t.level === 0) continue;
            t.level = on ? Math.min(1, t.level + dt / FADE_IN) : Math.max(0, t.level - dt / FADE_OUT);
            t.el.volume = Math.min(1, t.level * this.volume * LOUDEST);
            if (!on && t.level === 0) t.el.pause();
            else if (!on || t.level < 1) busy = true;
        }
        // a timer, not frames: a busy or slow screen must not hold a fade up
        this.ticking = busy ? window.setTimeout(this.step, 30) : 0;
    };
}
