/**
 * Cute WebAudio synth sounds (no audio files). Adapted from the Stone Refinery's Sfx
 * (same tone / noise helpers and per-sound rate limiting), with a new set of cat sounds:
 * meows and mrrps (formant-filtered saw), boops, bops, pops, cardboard thumps, jingles.
 */
export class Sfx {
    private ctx: AudioContext | null = null;
    private master: GainNode | null = null;
    muted = false;
    /** 0..1 (settings slider). */
    volume = 0.9;
    private lastPlay: Record<string, number> = {};

    /** Must be called from a user gesture. */
    unlock(): void {
        if (!this.ctx) {
            const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
            if (!Ctor) return;
            this.ctx = new Ctor();
            this.master = this.ctx.createGain();
            this.master.gain.value = this.muted ? 0 : 0.55 * this.volume;
            this.master.connect(this.ctx.destination);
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

    private ok(key: string, minGap: number): boolean {
        if (this.muted || !this.ctx || !this.master) return false;
        const now = this.ctx.currentTime;
        if ((this.lastPlay[key] ?? -1) > now - minGap) return false;
        this.lastPlay[key] = now;
        return true;
    }

    // ------------------------------------------------------------ cats

    /** "Mee-ow": a saw voice through two moving formant filters. size 0 small .. 2 large. */
    meow(size = 1, mood: 'normal' | 'happy' | 'sad' | 'annoyed' = 'normal'): void {
        if (!this.ok('meow', 0.12)) return;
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
        this.tone(520, 0.1, 'sine', 0.3, 780);
    }

    slide(): void {
        if (!this.ok('slide', 0.08)) return;
        this.tone(380, 0.22, 'sine', 0.16, 900);
        this.noise(0.18, 0.05, 2500);
    }

    windup(): void {
        if (!this.ok('wind', 0.1)) return;
        this.tone(180, 0.28, 'square', 0.05, 420);
    }

    bop(): void {
        if (!this.ok('bop', 0.08)) return;
        this.noise(0.06, 0.45, 3000);
        this.tone(160, 0.18, 'sine', 0.5, 55);
        this.tone(900, 0.06, 'triangle', 0.15, 500);
        // the "whee" of the flight
        this.tone(600, 0.5, 'sine', 0.08, 1300, 0.08);
    }

    land(): void {
        if (!this.ok('land', 0.06)) return;
        this.tone(180, 0.1, 'sine', 0.3, 90);
        this.noise(0.06, 0.12, 1200);
    }

    paint(): void {
        if (!this.ok('paint', 0.1)) return;
        this.noise(0.35, 0.25, 6000);
        this.tone(900, 0.12, 'sine', 0.1, 1400, 0.25);
    }

    chonk(max = false): void {
        if (!this.ok('chonk', 0.1)) return;
        if (max) {
            this.tone(300, 0.25, 'square', 0.06, 200);
            this.tone(200, 0.25, 'square', 0.06, 120, 0.2);
            return;
        }
        // inflating "fwoooo" (the pop is played by the game when the cat reaches full chonk)
        this.tone(160, 0.45, 'sine', 0.3, 420);
        this.tone(320, 0.4, 'triangle', 0.06, 840);
    }

    pop(delay = 0): void {
        if (!this.ctx || this.muted) return;
        this.noise(0.05, 0.4, 5000, delay);
        this.tone(900, 0.07, 'sine', 0.3, 200, delay);
    }

    smol(min = false): void {
        if (!this.ok('smol', 0.1)) return;
        if (min) {
            this.tone(500, 0.12, 'square', 0.05, 380);
            this.tone(380, 0.16, 'square', 0.05, 300, 0.14);
            return;
        }
        // zappy "pew-pew-pew" sliding down
        for (let i = 0; i < 3; i++) this.tone(1500 - i * 250, 0.1, 'sawtooth', 0.05, 500 - i * 80, i * 0.13);
        this.tone(900, 0.3, 'sine', 0.15, 1400, 0.4);
    }
    fluff(): void {
        if (!this.ok('fluff', 0.1)) return;
        // hair dryer whirr, then a soft poof
        this.noise(0.45, 0.12, 2200);
        this.tone(220, 0.4, 'triangle', 0.04, 260);
        this.noise(0.18, 0.2, 900, 0.42);
        this.tone(600, 0.2, 'sine', 0.15, 1100, 0.45);
    }
    fan(): void {
        if (!this.ok('fan', 0.1)) return;
        this.noise(0.7, 0.14, 1400);
        this.tone(120, 0.6, 'triangle', 0.05, 180);
        this.tone(500, 0.5, 'sine', 0.06, 900, 0.2);
    }
    warp(out = false): void {
        if (!this.ok(out ? 'warpout' : 'warp', 0.05)) return;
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
        this.tone(880, 0.07, 'square', 0.06, undefined, 0);
        this.tone(880, 0.07, 'square', 0.06, undefined, 0.12);
        this.tone(700, 0.12, 'sine', 0.2, 1050, 0.3);
        this.tone(1050, 0.14, 'sine', 0.2, 1400, 0.42);
    }

    boxLand(): void {
        if (!this.ok('box', 0.05)) return;
        this.tone(120, 0.16, 'sine', 0.45, 70);
        this.noise(0.1, 0.25, 900);
        this.noise(0.05, 0.12, 3000, 0.05);
    }

    bonk(): void {
        if (!this.ok('bonk', 0.08)) return;
        this.tone(240, 0.12, 'square', 0.12, 120);
        this.tone(1800, 0.25, 'sine', 0.06, 1700, 0.05);
        this.tone(2400, 0.25, 'sine', 0.04, 2300, 0.1);
    }

    splash(): void {
        if (!this.ok('splash', 0.08)) return;
        this.noise(0.3, 0.3, 2200);
        [900, 1300, 1100].forEach((f, i) => this.tone(f, 0.06, 'sine', 0.08, f * 1.6, 0.04 + i * 0.05));
    }

    whoosh(): void {
        if (!this.ok('whoosh', 0.1)) return;
        this.noise(0.4, 0.12, 1500);
        this.tone(500, 0.4, 'sine', 0.06, 200);
    }

    // ------------------------------------------------------------ UI

    place(): void {
        if (!this.ok('place', 0.04)) return;
        this.tone(300, 0.07, 'sine', 0.35, 180);
        this.noise(0.04, 0.1, 2000);
    }

    pick(): void {
        if (!this.ok('pick', 0.04)) return;
        this.tone(500, 0.06, 'sine', 0.18, 700);
    }

    rotate(): void {
        if (!this.ok('rot', 0.04)) return;
        this.tone(700, 0.05, 'triangle', 0.15, 900);
        this.tone(1000, 0.04, 'triangle', 0.1, undefined, 0.04);
    }

    remove(): void {
        if (!this.ok('rem', 0.04)) return;
        this.tone(600, 0.15, 'sine', 0.2, 200);
    }

    tap(): void {
        if (!this.ok('tap', 0.03)) return;
        this.tone(800, 0.04, 'sine', 0.12);
    }

    deny(): void {
        if (!this.ok('deny', 0.1)) return;
        this.tone(220, 0.1, 'square', 0.06);
        this.tone(180, 0.12, 'square', 0.06, undefined, 0.09);
    }

    jingle(): void {
        if (!this.ctx || this.muted) return;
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
        [
            [392, 370],
            [370, 349],
            [349, 262],
        ].forEach(([a, b], i) => this.tone(a, i === 2 ? 0.7 : 0.28, 'sawtooth', 0.06, b, i * 0.3));
    }

    // ------------------------------------------------------------ synth helpers (from Stone Refinery)

    // ------------------------------------------------------------ themed machines & UI

    /** Gear clicked on: antennas boing, wings flap, cloak swish, armour clank, crown sparkle. */
    gear(kind: 'antenna' | 'wings' | 'cloak' | 'armour' | 'crown' | string): void {
        if (!this.ok('gear', 0.08)) return;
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
        this.tone(500, 0.06, 'square', 0.05);
        this.tone(420, 0.08, 'square', 0.05, undefined, 0.08);
    }

    /** Spooky / robotic transformation. */
    form(kind: string | undefined): void {
        if (!this.ok('form', 0.1)) return;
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
        this.tone(110, 0.25, 'sawtooth', 0.05, 220);
        this.tone(1400, 0.08, 'square', 0.04, 900, 0.18);
    }

    /** Little wing flutters over water. */
    flutter(): void {
        if (!this.ok('flutter', 0.05)) return;
        for (let i = 0; i < 3; i++) this.noise(0.04, 0.12, 2200, i * 0.06);
    }

    /** Contented purr (cats tucked into bed). */
    purr(): void {
        if (!this.ok('purr', 0.5)) return;
        const ctx = this.ctx!;
        const t = ctx.currentTime;
        const o = ctx.createOscillator();
        const lfo = ctx.createOscillator();
        const lg = ctx.createGain();
        const g = ctx.createGain();
        o.type = 'sawtooth';
        o.frequency.value = 52;
        lfo.frequency.value = 24;
        lg.gain.value = 0.5;
        const f = ctx.createBiquadFilter();
        f.type = 'lowpass';
        f.frequency.value = 380;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.12, t + 0.15);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 1.2);
        const am = ctx.createGain();
        am.gain.value = 0.5;
        lfo.connect(lg).connect(am.gain);
        o.connect(f).connect(am).connect(g).connect(this.master!);
        o.start(t);
        lfo.start(t);
        o.stop(t + 1.25);
        lfo.stop(t + 1.25);
    }

    /** A world opens: rising arpeggio with a shimmering tail. */
    unlockFanfare(): void {
        if (!this.ctx || this.muted) return;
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
