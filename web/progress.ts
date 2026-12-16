/**
 * Progress: what the player has finished and their settings, saved in localStorage.
 *
 * Rules: World 1 is open; a world opens when every level of the world before it is finished.
 * Inside a world, a level opens when the one before it is finished (the first one is open).
 *
 * Migration: players of the 2D prototype (same site, key "purrcel-post.v2") keep the levels
 * that came over unchanged into the adventure (only their hint text changed). Redesigned or
 * new puzzles are never marked as finished.
 */
import { levelIn, WorldDef, WorldId, WORLDS } from '../scripts/DATA_Worlds';
import { GUIDES } from '../scripts/DATA_Messages';
import { CAMPAIGN_SIZE, WORLD_SIZE, WORLD_START } from '../scripts/DATA_WorldLevels';
import type { HintRecord } from './hints';

const KEY = 'purrcel-post-3d.v2';
const OLD_KEY = 'purrcel-post.v2';
/** Old 2D level -> adventure level, for levels that came over with the same puzzle. */
const OLD_TO_NEW: Record<number, number> = { 1: 1, 6: 3, 2: 7, 3: levelIn('garden', 1), 11: levelIn('garden', 6), 4: levelIn('bedtime', 1), 10: levelIn('bedtime', 6) };
/**
 * Save version. 3: the levels were re-ordered to teach one machine at a time. Players keep the
 * level numbers they had finished (nobody loses a world they opened), but hints already used were
 * about other puzzles, so those start over.
 * 4: World 1 grew from 10 to 15 levels and World 2 from 15 to 20, so later levels got new numbers.
 * Finished levels move with their world, and worlds that were open stay open even with the new
 * levels still to play.
 * 5: the garden world came in after World 1. Same rules: levels move with their world, open worlds
 * stay open.
 * 6: some lessons changed places inside their world (SWAPS), so that a world never goes back to
 * levels without its newest machine. A finished puzzle stays finished, wherever it is now.
 * 7: World 1's levels 4 and 5 changed places (SWAPS_7), the same way.
 */
const VERSION = 7;
/** Version 6: the levels of a world that moved, old place -> new place. */
const SWAPS: Partial<Record<WorldId, Record<number, number>>> = {
    workshop: { 13: 14, 14: 13 },
    garden: { 5: 6, 6: 7, 7: 8, 8: 9, 9: 5 },
    bedtime: { 5: 6, 6: 7, 7: 8, 8: 9, 9: 5 },
    space: { 3: 4, 4: 5, 5: 6, 6: 7, 7: 8, 8: 9, 9: 3 },
    medieval: { 9: 10, 10: 9 },
};
/** Version 7, on top of the places version 6 gave. */
const SWAPS_7: Record<number, number> = { 4: 5, 5: 4 };
/** The worlds, in order, and their sizes when a save of an older version was made. */
function oldWorlds(v: number): [WorldId, number][] {
    if (v >= 5) return WORLDS.map((w) => [w.id, WORLD_SIZE[w.id]]);
    const [first, second] = v < 4 ? [10, 15] : [15, 20];
    return [['workshop', first], ['bedtime', second], ['space', 25], ['gothic', 30], ['robots', 40], ['medieval', 50]];
}
/** The number a level of an older version has now. */
function movedLevel(n: number, v: number): number {
    const at = v < 6 ? movedTo6(n, v) : n;
    return SWAPS_7[at] ?? at; // World 1 starts at level 1
}
function movedTo6(n: number, v: number): number {
    let start = 1;
    for (const [id, size] of oldWorlds(v)) {
        if (n < start + size) return levelIn(id, SWAPS[id]?.[n - start + 1] ?? n - start + 1);
        start += size;
    }
    return n;
}

export interface Settings {
    /** 0..1 */
    music: number;
    sfx: number;
    /** Reduced: fewer particles, no screen shake. */
    effects: 'full' | 'reduced';
}

export class Progress {
    done = new Set<number>();
    settings: Settings = { music: 0.7, sfx: 0.9, effects: 'full' };
    /** Worlds whose unlock has been celebrated on the map. */
    revealed = new Set<WorldId>(['workshop']);
    /** Worlds that stay open whatever is unfinished before them (earned before a world grew). */
    private kept = new Set<WorldId>();
    /** Last level played (Continue goes to the next unfinished one in its world). */
    last = 1;
    /** Hints used per level (by level id), kept until the level is solved, so leaving never refills them. */
    private hints: Record<number, HintRecord> = {};
    /** Has petted a cat on the win screen: no need to say it can be done. */
    petted = false;
    /** Guided levels that have been shown or skipped (ids of GUIDES), and whether the bulb is known. */
    guides = new Set<string>();
    bulbKnown = false;
    unlockAll = new URLSearchParams(location.search).has('all');

    constructor() {
        this.load();
    }

    load(): void {
        try {
            const raw = localStorage.getItem(KEY);
            if (raw) {
                const d = JSON.parse(raw) as { v?: number; done?: number[]; settings?: Partial<Settings>; revealed?: WorldId[]; last?: number; kept?: WorldId[]; hints?: Record<number, HintRecord>; petted?: boolean; toured?: boolean; copycatShown?: boolean; guides?: string[]; bulbKnown?: boolean };
                const v = d.v ?? 0;
                const old = v < VERSION;
                const moved = (n: number) => (old ? movedLevel(n, v) : n);
                for (const n of d.done ?? []) this.done.add(moved(n));
                for (const w of d.kept ?? []) this.kept.add(w);
                if (old) this.keepWorlds(new Set(d.done ?? []), v);
                // no closed garden in the middle of worlds that are already open
                if (v < 5 && this.kept.size) this.kept.add('garden');
                Object.assign(this.settings, d.settings ?? {});
                for (const w of d.revealed ?? []) this.revealed.add(w);
                this.last = moved(d.last ?? 1);
                // about to start the night world: the garden comes first now
                if (v < 5 && this.last === levelIn('bedtime', 1) && !this.done.has(this.last)) this.last = levelIn('garden', 1);
                this.petted = !!d.petted;
                for (const id of d.guides ?? []) this.guides.add(id);
                if (!d.guides) {
                    // an older save: no lessons about levels it has already solved
                    for (const g of GUIDES) if (this.done.has(g.level)) this.guides.add(g.id);
                    if (d.toured ?? this.done.size > 0) this.guides.add('slide');
                    if (d.copycatShown) this.guides.add('copycat');
                }
                this.bulbKnown = d.bulbKnown ?? this.done.size > 3;
                // hints used stay with their puzzle (before version 6 the puzzles themselves were others)
                this.hints = v < 6 ? {} : Object.fromEntries(Object.entries(d.hints ?? {}).map(([n, r]) => [moved(Number(n)), r]));
                return;
            }
            // first run of the 3D version: bring over matching levels from the 2D prototype
            const old = localStorage.getItem(OLD_KEY);
            if (old) {
                const d = JSON.parse(old) as { done?: number[] };
                for (const n of d.done ?? []) if (OLD_TO_NEW[n]) this.done.add(OLD_TO_NEW[n]);
                for (const w of WORLDS) if (this.worldUnlocked(w)) this.revealed.add(w.id);
                this.save();
            }
        } catch {
            /* private mode etc. */
        }
    }

    /** Worlds an older save had opened, judged by the world sizes of that time. */
    private keepWorlds(done: Set<number>, v: number): void {
        const worlds = oldWorlds(v);
        let n = 1;
        for (let i = 0; i + 1 < worlds.length; i++) {
            for (let k = 0; k < worlds[i][1]; k++) if (!done.has(n++)) return;
            this.kept.add(worlds[i + 1][0]);
        }
    }

    save(): void {
        try {
            localStorage.setItem(KEY, JSON.stringify({ v: VERSION, done: [...this.done], settings: this.settings, revealed: [...this.revealed], last: this.last, kept: [...this.kept], hints: this.hints, petted: this.petted, guides: [...this.guides], bulbKnown: this.bulbKnown }));
        } catch {
            /* ignore */
        }
    }

    reset(): void {
        this.done.clear();
        this.revealed = new Set(['workshop']);
        this.last = 1;
        this.kept.clear();
        this.hints = {};
        this.guides.clear();
        this.bulbKnown = false;
        this.save();
    }

    /** The hints used on a level. After changing it, put it back with setHints. */
    hintsOf(level: number): HintRecord {
        return this.hints[level] ?? { used: 0, spent: [] };
    }

    /** Remember (or, with null, forget) the hints used on a level. */
    setHints(level: number, r: HintRecord | null): void {
        if (r) this.hints[level] = r;
        else delete this.hints[level];
        this.save();
    }

    levelsOf(w: WorldDef): number[] {
        const s = WORLD_START[w.id];
        return Array.from({ length: WORLD_SIZE[w.id] }, (_, i) => s + i);
    }

    doneCount(w: WorldDef): number {
        return this.levelsOf(w).filter((n) => this.done.has(n)).length;
    }

    worldDone(w: WorldDef): boolean {
        return this.doneCount(w) === WORLD_SIZE[w.id];
    }

    worldUnlocked(w: WorldDef): boolean {
        if (this.unlockAll || w.number === 1 || this.kept.has(w.id)) return true;
        return this.worldDone(WORLDS[w.number - 2]);
    }

    levelUnlocked(n: number): boolean {
        if (this.unlockAll || this.done.has(n)) return true;
        if (n < 1 || n > CAMPAIGN_SIZE) return false;
        const w = worldFor(n);
        if (!this.worldUnlocked(w)) return false;
        return n === WORLD_START[w.id] || this.done.has(n - 1);
    }

    /** The level Continue opens: the next unfinished one in the latest open world (all done: replay the last one played). */
    continueLevel(): number {
        const here = this.levelsOf(worldFor(this.last)).find((n) => !this.done.has(n));
        if (here) return here;
        for (const w of WORLDS) {
            if (!this.worldUnlocked(w)) break;
            const next = this.levelsOf(w).find((n) => !this.done.has(n));
            if (next) return next;
        }
        return Math.min(this.last, CAMPAIGN_SIZE);
    }

    /** True for a brand-new player. */
    fresh(): boolean {
        return this.done.size === 0;
    }
}

export function worldFor(n: number): WorldDef {
    let w = WORLDS[0];
    for (const x of WORLDS) if (n >= WORLD_START[x.id]) w = x;
    return w;
}
