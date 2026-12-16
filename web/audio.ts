import { CLICK_TO_FIRST, CLIPS } from './effectClips';
import { pickMeow, type MeowMood } from './meows';

type Clip = keyof typeof CLIPS;

/**
 * The game's sounds. Each one plays recordings: the clips of public/sounds/effects.aac (cut by
 * tools/sounds) and the meows (meows.ts). Every effect also has a synth version, used when the
 * effects file is missing (it is not in the repo, see tools/sounds/README.md) or still loading.
 * Synth adapted from the Stone Refinery's Sfx.
 */
export class Sfx {
    private ctx: AudioContext | null = null;
    private master: GainNode | null = null;
    muted = false;
    /** 0..1 (settings slider). */
    volume = 0.9;
    private lastPlay: Record<string, number> = {};
    private meows: AudioBuffer | null = null;
    /** Fetched at once, so that the very first tap can already meow; decoded once sound is allowed. */
    private meowFile = fetch(`${import.meta.env.BASE_URL ?? './'}sounds/meows.wav`).then((r) => (r.ok ? r.arrayBuffer() : null), () => null);
    private meowsReady: Promise<void> | null = null;
    private effects: AudioBuffer | null = null;
    /** Where the first clip starts in the decoded file. */
    private effectsStart = 0;
    private effectsFile = fetch(`${import.meta.env.BASE_URL ?? './'}sounds/effects.aac`).then((r) => (r.ok ? r.arrayBuffer() : null), () => null);
    /** Playback speed of the run: faster runs get shorter, slightly higher sounds. */
    speed = 1;

    /** Must be called from a user gesture. */
    unlock(): void {
        if (!this.ctx) {
            const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
            if (!Ctor) return;
            this.ctx = new Ctor();
            this.master = this.ctx.createGain();
            this.master.gain.value = this.muted ? 0 : 0.55 * this.volume;
            this.master.connect(this.ctx.destination);
            this.meowsReady = this.loadMeows(this.ctx);
            void this.loadEffects(this.ctx);
        }
        if (this.ctx.state === 'suspended') void this.ctx.resume();
    }

    setMuted(m: boolean): void {
        this.muted = m;
        if (this.master) this.master.gain.value = m ? 0 : 0.55 * this.volume;
    }

    setVolume(v: number): void {
        this.volume = v;
        this.setMuted(v <= 0.001);
    }

    private async loadMeows(ctx: AudioContext): Promise<void> {
        try {
            const file = await this.meowFile;
            if (file) this.meows = await ctx.decodeAudioData(file);
        } catch {
            // unreadable: the synth meow below stands in
        }
        this.meowsReady = null;
    }

    private async loadEffects(ctx: AudioContext): Promise<void> {
        try {
            const file = await this.effectsFile;
            if (!file) return;
            const buf = await ctx.decodeAudioData(file);
            // every decoder puts its own bit of silence in front: the file opens with a click to count from
            const click = buf.getChannelData(0).subarray(0, buf.sampleRate).findIndex((x) => Math.abs(x) > 0.3);
            if (click < 0) return;
            this.effectsStart = click / buf.sampleRate + CLICK_TO_FIRST;
            this.effects = buf;
        } catch {
            // missing or unreadable: the synth versions stand in
        }
    }

    /** Play a recorded clip. False when there are no recordings, so the caller can synthesize instead. */
    private clip(name: Clip, gain: number, o: { rate?: number; delay?: number; vary?: number } = {}): boolean {
        if (!this.effects) return false;
        const ctx = this.ctx!;
        const [start, length] = CLIPS[name];
        const vary = o.vary ?? 0.05;
        const src = ctx.createBufferSource();
        src.buffer = this.effects;
        src.playbackRate.value = (o.rate ?? 1) * (1 + (this.speed - 1) * 0.15) * (1 - vary + Math.random() * vary * 2);
        const g = ctx.createGain();
        g.gain.value = gain * (0.92 + Math.random() * 0.08);
        src.connect(g).connect(this.master!);
        src.onended = () => {
            src.disconnect();
            g.disconnect();
        };
        src.start(ctx.currentTime + (o.delay ?? 0) / this.speed, this.effectsStart + start, length);
        return true;
    }

    private ok(key: string, minGap: number): boolean {
        if (this.muted || !this.ctx || !this.master) return false;
        const now = this.ctx.currentTime;
        if ((this.lastPlay[key] ?? -1) > now - minGap) return false;
        this.lastPlay[key] = now;
        return true;
    }

    // ------------------------------------------------------------ cats

    /** A real cat's meow. size 0 small .. 2 large. */
    meow(size = 1, mood: MeowMood = 'normal'): void {
        if (!this.ok('meow', 0.12)) return;
        if (this.meows) this.realMeow(this.meows, size, mood);
        else if (this.meowsReady) {
            // a moment too early: meow as soon as the recordings are in, unless that takes too long
            const asked = performance.now();
            void this.meowsReady.then(() => {
                if (this.meows && !this.muted && performance.now() - asked < 400) this.realMeow(this.meows, size, mood);
            });
        } else this.synthMeow(size, mood);
    }

    private realMeow(clips: AudioBuffer, size: number, mood: MeowMood): void {
        const ctx = this.ctx!;
        const { start, length, rate } = pickMeow(size, mood);
        const src = ctx.createBufferSource();
        src.buffer = clips;
        src.playbackRate.value = rate;
        const g = ctx.createGain();
        g.gain.value = 0.55;
        src.connect(g).connect(this.master!);
        src.onended = () => {
            src.disconnect();
            g.disconnect();
        };
        src.start(0, start, length);
    }

    /** Stand-in when the recordings can't be loaded: a saw voice through two moving formant filters, "mee-ow". */
    private synthMeow(size: number, mood: MeowMood): void {
        const ctx = this.ctx!;
        const t = ctx.currentTime;
        const base = [760, 560, 400][size] * (0.94 + Math.random() * 0.12);
        const dur = mood === 'annoyed' ? 0.32 : mood === 'sad' ? 0.6 : 0.45;
        const o = ctx.createOscillator();
        o.type = 'sawtooth';
        const f1 = ctx.createBiquadFilter();
        const f2 = ctx.createBiquadFilter();
        f1.type = 'bandpass';
        f2.type = 'bandpass';
        f1.Q.value = 6;
        f2.Q.value = 9;
        const g = ctx.createGain();
        const p = o.frequency;
        p.setValueAtTime(base * 0.85, t);
        if (mood === 'sad') {
            p.linearRampToValueAtTime(base * 1.05, t + dur * 0.3);
            p.linearRampToValueAtTime(base * 0.6, t + dur);
        } else if (mood === 'happy') {
            p.linearRampToValueAtTime(base * 1.35, t + dur * 0.45);
            p.linearRampToValueAtTime(base * 1.05, t + dur);
        } else {
            p.linearRampToValueAtTime(base * 1.2, t + dur * 0.35);
            p.linearRampToValueAtTime(base * 0.78, t + dur);
        }
        // "m-ee-ow": formants open from closed "m" to "ee" then round to "ow"
        f1.frequency.setValueAtTime(400, t);
        f1.frequency.linearRampToValueAtTime(900, t + dur * 0.3);
        f1.frequency.linearRampToValueAtTime(650, t + dur);
        f2.frequency.setValueAtTime(1400, t);
        f2.frequency.linearRampToValueAtTime(2300, t + dur * 0.3);
        f2.frequency.linearRampToValueAtTime(1000, t + dur);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.5, t + 0.05);
        g.gain.setValueAtTime(0.5, t + dur * 0.6);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        o.connect(f1);
        o.connect(f2);
        f1.connect(g);
        f2.connect(g);
        g.connect(this.master!);
        o.onended = () => {
            o.disconnect();
            f1.disconnect();
            f2.disconnect();
            g.disconnect();
        };
        o.start(t);
        o.stop(t + dur + 0.05);
    }

    /** A rolling "mrrp?" trill. */
    mrrp(size = 1): void {
        if (!this.ok('mrrp', 0.15)) return;
        const ctx = this.ctx!;
        const t = ctx.currentTime;
        const base = [520, 400, 300][size];
        const o = ctx.createOscillator();
        o.type = 'triangle';
        o.frequency.setValueAtTime(base, t);
        o.frequency.linearRampToValueAtTime(base * 1.5, t + 0.22);
        const lfo = ctx.createOscillator();
        lfo.frequency.value = 28;
        const lg = ctx.createGain();
        lg.gain.value = 0.25;
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.35, t + 0.03);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.26);
        lfo.connect(lg).connect(g.gain);
        o.connect(g).connect(this.master!);
        o.onended = () => {
            o.disconnect();
            lfo.disconnect();
            lg.disconnect();
            g.disconnect();
        };
        o.start(t);
        lfo.start(t);
        o.stop(t + 0.3);
        lfo.stop(t + 0.3);
    }

    // ------------------------------------------------------------ machines

    boop(): void {
        if (!this.ok('boop', 0.06)) return;
        if (this.clip('confirm', 0.36, { vary: 0.02 })) return;
        this.tone(520, 0.1, 'sine', 0.3, 780);
    }

    slide(): void {
        if (!this.ok('slide', 0.08)) return;
        if (this.clip('slide', 0.42, { vary: 0.08 })) {
            this.tone(420, 0.18, 'sine', 0.05, 860);
            return;
        }
        this.tone(380, 0.22, 'sine', 0.16, 900);
        this.noise(0.18, 0.05, 2500);
    }

    windup(): void {
        if (!this.ok('wind', 0.1)) return;
        if (this.clip('windup', 0.4, { rate: 1.45 })) return;
        this.tone(180, 0.28, 'square', 0.05, 420);
    }

    bop(): void {
        if (!this.ok('bop', 0.08)) return;
        if (this.clip('boing', 0.72)) {
            this.clip('thwack', 0.6);
            this.clip('rise', 0.2, { rate: 1.45, delay: 0.06 }); // up into the air
            return;
        }
        this.noise(0.06, 0.45, 3000);
        this.tone(160, 0.18, 'sine', 0.5, 55);
        this.tone(900, 0.06, 'triangle', 0.15, 500);
        // the "whee" of the flight
        this.tone(600, 0.5, 'sine', 0.08, 1300, 0.08);
    }

    land(): void {
        if (!this.ok('land', 0.06)) return;
        if (this.clip('land', 0.55)) return;
        this.tone(180, 0.1, 'sine', 0.3, 90);
        this.noise(0.06, 0.12, 1200);
    }

    paint(): void {
        if (!this.ok('paint', 0.1)) return;
        if (this.clip('spray', 0.52)) return;
        this.noise(0.35, 0.25, 6000);
        this.tone(900, 0.12, 'sine', 0.1, 1400, 0.25);
    }

    chonk(max = false): void {
        if (!this.ok('chonk', 0.1)) return;
        if (this.clip(max ? 'squeak' : 'stretch', max ? 0.36 : 0.5, { rate: max ? 1.1 : 1.35 })) return;
        if (max) {
            this.tone(300, 0.25, 'square', 0.06, 200);
            this.tone(200, 0.25, 'square', 0.06, 120, 0.2);
            return;
        }
        // inflating "fwoooo" (the pop is played by the game when the cat reaches full chonk)
        this.tone(160, 0.45, 'sine', 0.3, 420);
        this.tone(320, 0.4, 'triangle', 0.06, 840);
    }

    pop(delay = 0, kind: 'cork' | 'blip' = 'blip'): void {
        if (!this.ctx || this.muted) return;
        if (this.clip(kind, kind === 'cork' ? 0.75 : 0.5, { delay })) return;
        this.noise(0.05, 0.4, 5000, delay);
        this.tone(900, 0.07, 'sine', 0.3, 200, delay);
    }

    smol(min = false): void {
        if (!this.ok('smol', 0.1)) return;
        if (min ? this.clip('toyLow', 0.36) : this.clip('glissDown', 0.42, { rate: 1.8, vary: 0.02 })) return;
        if (min) {
            this.tone(500, 0.12, 'square', 0.05, 380);
            this.tone(380, 0.16, 'square', 0.05, 300, 0.14);
            return;
        }
        // zappy "pew-pew-pew" sliding down
        for (let i = 0; i < 3; i++) this.tone(1500 - i * 250, 0.1, 'sawtooth', 0.05, 500 - i * 80, i * 0.13);
        this.tone(900, 0.3, 'sine', 0.15, 1400, 0.4);
    }

    /** Down to size: a tiny squeak. */
    squeeze(): void {
        if (!this.ctx || this.muted) return;
        this.clip('toy', 0.4, { rate: 1.5 });
    }

    fluff(): void {
        if (!this.ok('fluff', 0.1)) return;
        if (this.clip('dryer', 0.36, { rate: 1.15 })) return;
        // hair dryer whirr, then a soft poof
        this.noise(0.45, 0.12, 2200);
        this.tone(220, 0.4, 'triangle', 0.04, 260);
        this.noise(0.18, 0.2, 900, 0.42);
        this.tone(600, 0.2, 'sine', 0.15, 1100, 0.45);
    }

    /** The fluff bursts out: a soft blanket "fwoomp". */
    floof(): void {
        if (!this.ctx || this.muted) return;
        this.clip('fwoomp', 0.68);
    }

    fan(): void {
        if (!this.ok('fan', 0.1)) return;
        if (this.clip('gust', 0.45)) return;
        this.noise(0.7, 0.14, 1400);
        this.tone(120, 0.6, 'triangle', 0.05, 180);
        this.tone(500, 0.5, 'sine', 0.06, 900, 0.2);
    }
    warp(out = false): void {
        if (!this.ok(out ? 'warpout' : 'warp', 0.05)) return;
        if (this.clip('warp', 0.45, { rate: out ? 1.4 : 1.05 })) return;
        if (out) {
            this.tone(300, 0.18, 'sine', 0.18, 1200);
            this.tone(600, 0.14, 'triangle', 0.06, 2000, 0.05);
            return;
        }
        this.tone(1200, 0.25, 'sine', 0.18, 200);
        this.tone(2000, 0.2, 'triangle', 0.05, 400, 0.04);
    }
    copy(): void {
        if (!this.ok('copy', 0.1)) return;
        if (this.clip('printer', 0.4, { rate: 1.3 })) return;
        this.tone(880, 0.07, 'square', 0.06, undefined, 0);
        this.tone(880, 0.07, 'square', 0.06, undefined, 0.12);
        this.tone(700, 0.12, 'sine', 0.2, 1050, 0.3);
        this.tone(1050, 0.14, 'sine', 0.2, 1400, 0.42);
    }

    /** Out of paper: the printer grinds and gives up. */
    jam(): void {
        if (!this.ok('jam', 0.1)) return;
        if (this.clip('printerStuck', 0.36, { rate: 0.85 })) return;
        this.tone(220, 0.1, 'square', 0.05);
        this.tone(180, 0.14, 'square', 0.05, undefined, 0.14);
    }

    /** A cat going round and round. */
    dizzy(): void {
        if (!this.ok('dizzy', 0.3)) return;
        if (this.clip('fall', 0.3, { rate: 1.2 })) return;
        this.tone(700, 0.6, 'sine', 0.08, 300);
    }

    /** Home at last: every world's box, bed, saucer, coffin, charger or cushion lands its own way. */
    home(dest: string, right = true): void {
        if (!this.ok('home', 0.05)) return;
        const rate = right ? 1 : 0.78;
        switch (this.effects ? dest : '') {
            case 'basket':
                this.clip('cardboard', 0.5, { rate: rate * 1.3 });
                this.clip('blanket', 0.3, { rate: rate * 1.15, delay: 0.06 });
                break;
            case 'bed':
                this.clip('fwoomp', 0.6, { rate });
                this.clip('blanket', 0.28, { rate, delay: 0.16 });
                break;
            case 'ufo':
                this.clip('ufo', 0.55, { rate });
                this.clip('fwoomp', 0.3, { rate: rate * 1.3 });
                break;
            case 'coffin':
                this.clip('creak', 0.34, { rate: rate * 1.4 });
                this.clip('cardboard', 0.6, { rate: rate * 0.72, delay: 0.42 });
                break;
            case 'charger':
                this.clip('magnet', 0.5, { rate: rate * 1.5 });
                if (right) this.clip('charger', 0.55, { delay: 0.12, vary: 0.02 });
                break;
            case 'cushion':
                this.clip('fwoomp', 0.62, { rate: rate * 0.88 });
                if (right) this.clip('harp', 0.18, { rate: 1.5, delay: 0.12, vary: 0.02 });
                break;
            default:
                if (!this.clip('cardboard', 0.62, { rate })) this.boxLand();
        }
        if (!right) this.clip('deny', 0.16, { delay: 0.1 });
    }

    private boxLand(): void {
        this.tone(120, 0.16, 'sine', 0.45, 70);
        this.noise(0.1, 0.25, 900);
        this.noise(0.05, 0.12, 3000, 0.05);
    }

    bonk(): void {
        if (!this.ok('bonk', 0.08)) return;
        if (this.clip('bonk', 0.75)) return;
        this.tone(240, 0.12, 'square', 0.12, 120);
        this.tone(1800, 0.25, 'sine', 0.06, 1700, 0.05);
        this.tone(2400, 0.25, 'sine', 0.04, 2300, 0.1);
    }

    splash(): void {
        if (!this.ok('splash', 0.08)) return;
        if (this.clip('splash', 0.6)) return;
        this.noise(0.3, 0.3, 2200);
        [900, 1300, 1100].forEach((f, i) => this.tone(f, 0.06, 'sine', 0.08, f * 1.6, 0.04 + i * 0.05));
    }

    whoosh(): void {
        if (!this.ok('whoosh', 0.1)) return;
        if (this.clip('whistleDown', 0.3, { rate: 2 })) return;
        this.noise(0.4, 0.12, 1500);
        this.tone(500, 0.4, 'sine', 0.06, 200);
    }

    // ------------------------------------------------------------ UI

    place(): void {
        if (!this.ok('place', 0.04)) return;
        if (this.clip('place', 0.5, { vary: 0.1 })) return;
        this.tone(300, 0.07, 'sine', 0.35, 180);
        this.noise(0.04, 0.1, 2000);
    }

    pick(): void {
        if (!this.ok('pick', 0.04)) return;
        if (this.clip('pick', 0.34, { vary: 0.1 })) return;
        this.tone(500, 0.06, 'sine', 0.18, 700);
    }

    rotate(): void {
        if (!this.ok('rot', 0.04)) return;
        if (this.clip('click', 0.32, { vary: 0.1 })) return;
        this.tone(700, 0.05, 'triangle', 0.15, 900);
        this.tone(1000, 0.04, 'triangle', 0.1, undefined, 0.04);
    }

    remove(): void {
        if (!this.ok('rem', 0.04)) return;
        if (this.clip('remove', 0.42, { vary: 0.08 })) return;
        this.tone(600, 0.15, 'sine', 0.2, 200);
    }

    tap(): void {
        if (!this.ok('tap', 0.03)) return;
        if (this.clip('tap', 0.24)) return;
        this.tone(800, 0.04, 'sine', 0.12);
    }

    deny(): void {
        if (!this.ok('deny', 0.1)) return;
        if (this.clip('deny', 0.2, { vary: 0.02 })) return;
        this.tone(220, 0.1, 'square', 0.06);
        this.tone(180, 0.12, 'square', 0.06, undefined, 0.09);
    }

    /** Level done: up the toy xylophone, then the happy chime; the party horn comes with the confetti. */
    jingle(): void {
        if (!this.ctx || this.muted) return;
        if (this.clip('xylo', 0.5, { vary: 0 })) {
            this.clip('chime', 0.5, { vary: 0, delay: 0.42 });
            this.clip('party', 0.2, { vary: 0.06, delay: 0.5 });
            return;
        }
        const notes = [523, 659, 784, 1047, 784, 1047, 1319];
        const times = [0, 0.1, 0.2, 0.3, 0.45, 0.55, 0.65];
        notes.forEach((f, i) => {
            this.tone(f, i === notes.length - 1 ? 0.6 : 0.14, 'triangle', 0.22, undefined, times[i]);
            this.tone(f * 2, 0.1, 'sine', 0.05, undefined, times[i]);
        });
    }

    /** Sad trombone-ish "wah wah". */
    fail(): void {
        if (!this.ctx || this.muted) return;
        if (this.clip('lose', 0.5, { vary: 0 })) return;
        [
            [392, 370],
            [370, 349],
            [349, 262],
        ].forEach(([a, b], i) => this.tone(a, i === 2 ? 0.7 : 0.28, 'sawtooth', 0.06, b, i * 0.3));
    }

    // ------------------------------------------------------------ synth helpers (from Stone Refinery)

    // ------------------------------------------------------------ themed machines & UI

    /** A costume machine starts to work; what it makes sounds when it lands on the cat (gear, form). */
    machine(): void {
        if (!this.ok('machine', 0.08)) return;
        if (!this.clip('click', 0.34, { rate: 0.72 })) this.tone(260, 0.08, 'triangle', 0.1, 340);
    }

    /** Gear clicked on: antennas boing, wings flap, cloak swish, armour clank, crown sparkle. */
    gear(kind: 'antenna' | 'wings' | 'cloak' | 'armour' | 'crown' | string): void {
        if (!this.ok('gear', 0.08)) return;
        if (this.effects) {
            if (kind === 'wings') for (let i = 0; i < 3; i++) this.clip('wing', 0.5 - i * 0.1, { rate: 1.25, delay: i * 0.13 });
            else if (kind === 'cloak') this.clip('cloak', 0.6, { rate: 0.85 });
            else if (kind === 'armour') this.clip('clank', 0.6);
            else if (kind === 'antenna') this.clip('antenna', 0.42, { rate: 1.15 });
            else this.clip('harp', 0.45, { vary: 0.02 });
            return;
        }
        switch (kind) {
            case 'antenna':
                this.tone(900, 0.18, 'sine', 0.16, 1800);
                this.tone(1200, 0.22, 'sine', 0.1, 2600, 0.08);
                break;
            case 'wings':
                for (let i = 0; i < 4; i++) this.noise(0.06, 0.18, 1400, i * 0.07);
                break;
            case 'cloak':
                this.noise(0.32, 0.16, 1800);
                this.tone(300, 0.3, 'sine', 0.06, 160);
                break;
            case 'armour':
                this.tone(1650, 0.12, 'square', 0.05, 1500);
                this.tone(2480, 0.2, 'triangle', 0.08, 2400, 0.02);
                this.noise(0.05, 0.2, 6000);
                this.tone(1650, 0.12, 'square', 0.04, 1500, 0.16);
                break;
            default:
                // crown: royal sparkle
                [1318, 1568, 2093, 2637].forEach((f, i) => this.tone(f, 0.16, 'triangle', 0.09, undefined, i * 0.06));
        }
    }

    /** Already wearing it: a little "nope" double tick. */
    gearMax(): void {
        if (!this.ok('gearmax', 0.1)) return;
        if (this.clip('click', 0.3, { rate: 0.8 })) {
            this.clip('click', 0.3, { rate: 0.66, delay: 0.1 });
            return;
        }
        this.tone(500, 0.06, 'square', 0.05);
        this.tone(420, 0.08, 'square', 0.05, undefined, 0.08);
    }

    /** Spooky / robotic transformation. */
    form(kind: string | undefined): void {
        if (!this.ok('form', 0.1)) return;
        if (this.effects) {
            if (kind === 'robot') this.clip('robot', 0.4, { rate: 1.1, vary: 0.02 });
            else if (kind === 'skeleton') this.clip('bones', 0.55);
            else if (kind === 'ghost') this.clip('ghost', 0.5);
            else if (kind === 'vampire') {
                this.clip('cloak', 0.5, { rate: 0.7 });
                this.clip('ghost', 0.4, { rate: 0.7 });
            } else this.clip('blanket', 0.3);
            return;
        }
        if (kind === 'robot') {
            [523, 659, 784, 1046].forEach((f, i) => this.tone(f, 0.08, 'square', 0.05, undefined, i * 0.07));
            this.tone(220, 0.35, 'sawtooth', 0.04, 880, 0.05);
        } else if (kind === 'ghost') {
            this.tone(600, 0.6, 'sine', 0.1, 900);
            this.tone(606, 0.6, 'sine', 0.08, 880, 0.03);
        } else if (kind === 'skeleton') {
            for (let i = 0; i < 5; i++) this.tone(900 + i * 140, 0.04, 'square', 0.05, undefined, i * 0.05);
        } else if (kind === 'vampire') {
            this.tone(330, 0.4, 'triangle', 0.1, 220);
            this.tone(392, 0.4, 'triangle', 0.08, 262, 0.12);
            this.noise(0.3, 0.08, 1200, 0.05);
        } else {
            this.noise(0.2, 0.1, 900);
        }
    }

    /** Magnet clunk and hum (robot cats only). */
    magnet(): void {
        if (!this.ok('magnet', 0.1)) return;
        if (this.clip('magnet', 0.45)) return;
        this.tone(110, 0.25, 'sawtooth', 0.05, 220);
        this.tone(1400, 0.08, 'square', 0.04, 900, 0.18);
    }

    /** Little wing flutters over water. */
    flutter(): void {
        if (!this.ok('flutter', 0.05)) return;
        if (this.effects) {
            for (let i = 0; i < 2; i++) this.clip('wing', 0.3, { rate: 1.5, delay: i * 0.1 });
            return;
        }
        for (let i = 0; i < 3; i++) this.noise(0.04, 0.12, 2200, i * 0.06);
    }

    /** Contented purr (cats tucked into bed). */
    purr(): void {
        if (!this.ok('purr', 0.5)) return;
        this.purring(1, 0.22, 0.9);
    }

    private purrBuf: AudioBuffer | null = null;
    private purrNow: { src: AudioBufferSourceNode; g: GainNode } | null = null;

    /**
     * A cat being petted: call it for as long as the hand is there. The purr swells, rolls on with
     * every breath, and dies away by itself `hold` seconds after the last call.
     */
    purring(size = 1, gain = 0.6, hold = 0.45): void {
        if (this.muted || !this.ctx || !this.master) return;
        const ctx = this.ctx;
        const t = ctx.currentTime;
        if (!this.purrNow) {
            this.purrBuf ??= purrLoop(ctx);
            const src = ctx.createBufferSource();
            src.buffer = this.purrBuf;
            src.loop = true;
            const g = ctx.createGain();
            g.gain.value = 0;
            src.connect(g).connect(this.master);
            const me = { src, g };
            src.onended = () => {
                src.disconnect();
                g.disconnect();
                if (this.purrNow === me) this.purrNow = null;
            };
            src.start();
            this.purrNow = me;
        }
        const { src, g } = this.purrNow;
        // a small cat purrs faster and higher
        src.playbackRate.setTargetAtTime([1.2, 1, 0.84][size] ?? 1, t, 0.05);
        g.gain.cancelScheduledValues(t);
        g.gain.setTargetAtTime(gain, t, 0.14);
        g.gain.setTargetAtTime(0, t + hold, 0.3);
        src.stop(t + hold + 2);
    }

    /** Stop purring now (the cats are gone). */
    hush(): void {
        if (!this.purrNow || !this.ctx) return;
        const t = this.ctx.currentTime;
        this.purrNow.g.gain.cancelScheduledValues(t);
        this.purrNow.g.gain.setTargetAtTime(0, t, 0.08);
        this.purrNow.src.stop(t + 0.6);
    }

    /** A world opens: rising arpeggio with a shimmering tail. */
    unlockFanfare(): void {
        if (!this.ctx || this.muted) return;
        if (this.clip('bigHarp', 0.5, { vary: 0 })) return;
        [523, 659, 784, 1046, 1318].forEach((f, i) => {
            this.tone(f, 0.28, 'triangle', 0.12, undefined, i * 0.09);
            this.tone(f * 2, 0.2, 'sine', 0.04, undefined, i * 0.09 + 0.02);
        });
        [1568, 2093, 2637].forEach((f, i) => this.tone(f, 0.5, 'sine', 0.05, undefined, 0.5 + i * 0.05));
        this.noise(0.6, 0.04, 9000, 0.45);
    }

    /** Soft page-turn swish between screens. */
    swish(): void {
        if (!this.ok('swish', 0.15)) return;
        if (this.clip('page', 0.3)) return;
        this.noise(0.18, 0.06, 2600);
    }

    private tone(freq: number, dur: number, type: OscillatorType, vol: number, slideTo?: number, delay = 0): void {
        const ctx = this.ctx!;
        const t = ctx.currentTime + delay;
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = type;
        o.frequency.setValueAtTime(freq, t);
        if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(vol, t + 0.008);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        o.connect(g).connect(this.master!);
        o.onended = () => {
            o.disconnect();
            g.disconnect();
        };
        o.start(t);
        o.stop(t + dur + 0.02);
    }

    private noiseBuf: AudioBuffer | null = null;

    private noise(dur: number, vol: number, cutoff: number, delay = 0): void {
        const ctx = this.ctx!;
        if (!this.noiseBuf) {
            const len = ctx.sampleRate;
            this.noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
            const d = this.noiseBuf.getChannelData(0);
            for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
        }
        const t = ctx.currentTime + delay;
        const src = ctx.createBufferSource();
        src.buffer = this.noiseBuf;
        const f = ctx.createBiquadFilter();
        f.type = 'lowpass';
        f.frequency.value = cutoff;
        const g = ctx.createGain();
        g.gain.setValueAtTime(vol, t);
        g.gain.linearRampToValueAtTime(0.0001, t + dur);
        src.connect(f).connect(g).connect(this.master!);
        src.onended = () => {
            src.disconnect();
            f.disconnect();
            g.disconnect();
        };
        src.start(t, Math.random() * Math.max(0, 1 - dur), dur);
    }
}

/**
 * Two breaths of purring, made the way a cat makes it: the throat snaps open some 25 times a second,
 * each time a little puff of air that rings in the chest and the mouth. Breathing in is quicker,
 * higher and softer; breathing out is slower and deeper. It is silent between breaths, so it loops.
 */
function purrLoop(ctx: BaseAudioContext): AudioBuffer {
    const sr = ctx.sampleRate;
    const breaths = [
        { secs: 0.95, beat: 27, loud: 0.62, bright: 1.15 },
        { secs: 1.3, beat: 23.5, loud: 1, bright: 1 },
        { secs: 1.02, beat: 26.4, loud: 0.66, bright: 1.12 },
        { secs: 1.22, beat: 23, loud: 0.95, bright: 0.97 },
    ];
    const gap = 0.07;
    const out = ctx.createBuffer(1, Math.ceil(breaths.reduce((n, b) => n + b.secs + gap, 0) * sr), sr);
    const y = out.getChannelData(0);
    let from = 0;
    for (const b of breaths) {
        const n = Math.floor(b.secs * sr);
        const puffs = new Float32Array(n);
        for (let t = 0.01; t < b.secs - 0.03; t += (1 / b.beat) * (0.96 + Math.random() * 0.08)) {
            const at = Math.floor(t * sr);
            const power = 0.8 + Math.random() * 0.35;
            // a soft snap, then air
            for (let i = 0; i < sr * 0.03 && at + i < n; i++) {
                const s = i / sr;
                puffs[at + i] += power * (Math.exp(-s / 0.0012) * 0.9 + (Math.random() * 2 - 1) * Math.min(1, s / 0.002) * Math.exp(-s / 0.008) * 0.5);
            }
        }
        // chest, throat and mouth (enough throat that a phone's small speaker still purrs)
        for (const [freq, width, gain] of [[130, 70, 0.5], [290, 110, 1], [560, 180, 0.95], [1050, 340, 0.36], [2300, 900, 0.08]]) {
            const r = Math.exp((-Math.PI * width) / sr);
            const w = (2 * Math.PI * freq * b.bright) / sr;
            const c = 2 * r * Math.cos(w);
            const level = (1 - r) * Math.sin(w) * gain;
            let y1 = 0;
            let y2 = 0;
            for (let i = 0; i < n; i++) {
                const v = (puffs[i] - (i ? puffs[i - 1] * 0.97 : 0)) * level + c * y1 - r * r * y2;
                y2 = y1;
                y1 = v;
                const u = i / n;
                // the breath swells and fades
                y[from + i] += v * b.loud * Math.min(1, u / 0.18) * Math.min(1, (1 - u) / 0.22);
            }
        }
        from += n + Math.floor(gap * sr);
    }
    let sum = 0;
    for (const v of y) sum += v * v;
    const k = 0.17 / Math.sqrt(sum / y.length);
    for (let i = 0; i < y.length; i++) y[i] = 0.9 * Math.tanh((y[i] * k) / 0.9);
    return out;
}
