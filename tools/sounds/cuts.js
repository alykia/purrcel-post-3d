// Which part of each recording the game uses: name: [file, from, to, fade-out] in seconds.
// Run in a page by lab.mjs (see README.md): writes public/sounds/effects.aac and web/effectClips.ts.
(async () => {
    const CUTS = {
        tap: ['tap-1', 0, 0.08, 0.02], confirm: ['confirm', 0.05, 0.75, 0.25], place: ['place-1', 0.022, 0.16, 0.04], pick: ['pick-1', 0, 0.22, 0.1],
        remove: ['remove', 0.01, 0.35, 0.12], click: ['rotate', 0, 0.22, 0.08], deny: ['deny', 0, 0.34, 0.12], page: ['screen-1', 0.15, 0.62, 0.15],
        slide: ['slide-1', 0.22, 0.58, 0.12], windup: ['windup', 0.11, 0.5, 0.05], boing: ['bop-1', 0.025, 0.95, 0.45], thwack: ['bop-2', 0.035, 0.22, 0.08],
        rise: ['flight', 0.85, 1.82, 0.12], fall: ['flight', 3.56, 4.95, 0.3], land: ['land', 0, 0.62, 0.1], spray: ['paint', 0.03, 0.6, 0.2],
        stretch: ['chonk-1', 0.34, 0.84, 0.06], squeak: ['chonk-2', 0.2, 0.85, 0.12], cork: ['chonk-3', 0.005, 0.3, 0.1],
        glissDown: ['smol-1', 0, 1.1, 0.3], toy: ['smol-2', 0.05, 0.48, 0.06], toyLow: ['smol-2', 0.78, 1.17, 0.08],
        dryer: ['fluff-1', 0.3, 0.95, 0.2], fwoomp: ['fluff-2', 1.735, 2.2, 0.2], blanket: ['fluff-2', 0.22, 0.75, 0.25], gust: ['fan', 0.38, 1.45, 0.45],
        warp: ['warp-1', 0.08, 0.85, 0.25], printer: ['copy-1', 0, 0.48, 0.08], printerStuck: ['copy-1', 0.55, 1.12, 0.1], blip: ['copy-2', 0.025, 0.3, 0.1],
        antenna: ['antenna', 0.01, 0.75, 0.3], wing: ['wings', 0.1, 0.42, 0.1], cloak: ['cloak', 0.03, 0.44, 0.12], clank: ['armour', 0.61, 1.2, 0.25], harp: ['crown', 0.05, 1.6, 0.8],
        robot: ['robot-2', 0.02, 0.95, 0.25], ghost: ['ghost', 1.62, 2.55, 0.3], bones: ['skeleton', 0.01, 0.6, 0.06], magnet: ['magnet', 0.155, 0.75, 0.35],
        cardboard: ['home-box', 0.01, 0.62, 0.12], creak: ['home-coffin', 0.06, 0.8, 0.2], ufo: ['home-ufo', 0.02, 1.05, 0.35], charger: ['home-charger', 0.01, 0.85, 0.25],
        bonk: ['bonk', 0.135, 0.5, 0.1], splash: ['splash', 0, 1.0, 0.3], whistleDown: ['lost', 0.05, 2.5, 0.3],
        xylo: ['win-1', 0.1, 1.2, 0.5], chime: ['win-2', 0, 1.9, 0.8], lose: ['fail', 0, 1.4, 0.4], party: ['party', 0.085, 1.06, 0.1], bigHarp: ['newworld', 0.2, 4.2, 2],
    };
    const sr = 44100, out = 44100, LEAD = 2205, GAP = 4410, clips = [], table = {}, src = {}, warn = [];
    let at = 0;
    for (const [n, [f, a, b, fade]] of Object.entries(CUTS)) {
        src[f] ??= await new OfflineAudioContext(1, 1, sr).decodeAudioData(await (await fetch(`/src/${f}.wav`)).arrayBuffer());
        const d = Math.min(b, src[f].duration) - a, ac = new OfflineAudioContext(1, Math.ceil(d * out), out), s = ac.createBufferSource(), g = ac.createGain();
        s.buffer = src[f];
        const hp = new BiquadFilterNode(ac, { type: 'highpass', frequency: 70 }), soft = new BiquadFilterNode(ac, { type: 'highshelf', frequency: 6500, gain: -4 });
        g.gain.setValueAtTime(a > 0.005 ? 0 : 1, 0);
        g.gain.linearRampToValueAtTime(1, 0.004);
        g.gain.setValueAtTime(1, Math.max(0.005, d - fade));
        g.gain.linearRampToValueAtTime(0, d - 0.001);
        s.connect(hp).connect(soft).connect(g).connect(ac.destination);
        s.start(0, a, d);
        const y = (await ac.startRendering()).getChannelData(0);
        // every clip to the same loudness (its loudest 60 ms), peaks rounded off; the game sets the mix
        const W = 2646;
        let m = 0;
        for (let i = 0; i < Math.max(1, y.length - W); i += 160) {
            let e = 0;
            for (let j = i; j < i + W; j++) e += (y[j] ?? 0) ** 2;
            m = Math.max(m, Math.sqrt(e / W));
        }
        let pk = 0;
        for (let i = 0; i < y.length; i++) {
            y[i] = 0.92 * Math.tanh((y[i] * 0.2) / m / 0.92);
            pk = Math.max(pk, Math.abs(y[i]));
        }
        if (pk > 0.9) warn.push(`${n} peak ${pk.toFixed(2)}`);
        clips.push(y);
        table[n] = [at / out, y.length / out];
        at += y.length + 960;
    }
    // AAC (Chrome's own encoder). Decoders add a little silence in front, each its own amount, so the
    // file opens with a click: the game finds it and counts from there.
    const pcm = new Float32Array(at + out);
    pcm.fill(0.8, LEAD, LEAD + 32);
    let o = LEAD + GAP;
    for (const y of clips) { pcm.set(y, o); o += y.length + 960; }
    const parts = [];
    const enc = new AudioEncoder({ output: (c) => { const u = new Uint8Array(c.byteLength); c.copyTo(u); parts.push(u); }, error: (e) => warn.push(String(e)) });
    enc.configure({ codec: 'mp4a.40.2', sampleRate: out, numberOfChannels: 1, bitrate: 96000, aac: { format: 'adts' } });
    for (let i = 0; i < pcm.length; i += 1024) { const d = new Float32Array(1024); d.set(pcm.subarray(i, i + 1024)); enc.encode(new AudioData({ format: 'f32-planar', sampleRate: out, numberOfFrames: 1024, numberOfChannels: 1, timestamp: Math.round((i / out) * 1e6), data: d })); }
    await enc.flush();
    const aac = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
    parts.reduce((n, p) => (aac.set(p, n), n + p.length), 0);
    // check: decode it again and compare every clip with the original
    const back = (await new OfflineAudioContext(1, 1, out).decodeAudioData(aac.buffer.slice(0))).getChannelData(0), mark = back.findIndex((x) => Math.abs(x) > 0.3);
    let worst = 1, lag = 0;
    clips.forEach((y, k) => {
        const p = mark + GAP + Math.round(table[Object.keys(table)[k]][0] * out);
        let best = -1, bl = 0;
        for (let l = -40; l <= 40; l++) { let a = 0, b = 0, c = 0; for (let i = 0; i < y.length; i += 3) { const u = y[i], w = back[p + i + l] ?? 0; a += u * u; b += w * w; c += u * w; } c /= Math.sqrt(a * b) + 1e-9; if (c > best) { best = c; bl = l; } }
        if (best < worst) worst = best;
        lag = Math.max(lag, Math.abs(bl));
        if (best < 0.9) warn.push(`${Object.keys(table)[k]} match ${best.toFixed(2)}`);
    });
    const b64 = (u) => { let s = ''; for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode(...u.subarray(i, i + 8192)); return btoa(s); };
    const ts = `// Made by tools/sounds (cuts.js): where each clip sits in public/sounds/effects.aac, [start, length] in seconds,\n// counted from CLICK_TO_FIRST after the click that opens the file.\nexport const CLICK_TO_FIRST = ${GAP / out};\nexport const CLIPS = {\n${Object.entries(table).map(([n, [a, d]]) => `    ${n}: [${a.toFixed(4)}, ${d.toFixed(3)}],`).join('\n')}\n} satisfies Record<string, [start: number, length: number]>;\n`;
    return { files: { 'public/sounds/effects.aac': b64(aac), 'web/effectClips.ts': b64(new TextEncoder().encode(ts)) }, clips: clips.length, seconds: +(at / out).toFixed(1), kb: Math.round(aac.length / 1024), worstMatch: +worst.toFixed(3), lagSamples: lag, frontSilence: mark - LEAD, warn };
})();
