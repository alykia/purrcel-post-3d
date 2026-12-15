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
import { WorldDef, WorldId, WORLDS } from '../scripts/DATA_Worlds';
import { CAMPAIGN_SIZE, WORLD_SIZE, WORLD_START } from '../scripts/DATA_WorldLevels';
import type { HintRecord } from './hints';

const KEY = 'purrcel-post-3d.v2';
const OLD_KEY = 'purrcel-post.v2';
/** Old 2D level -> adventure level, for levels that came over with the same puzzle. */
const OLD_TO_NEW: Record<number, number> = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 26: 9, 38: 10, 10: 11, 11: 13, 12: 15 };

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
    /** Last level played (Continue goes to the next unfinished one in its world). */
    last = 1;
    /** Hints used per level (by level id), kept until the level is solved, so leaving never refills them. */
    private hints: Record<number, HintRecord> = {};
    unlockAll = new URLSearchParams(location.search).has('all');

    constructor() {
        this.load();
    }

    load(): void {
        try {
            const raw = localStorage.getItem(KEY);
            if (raw) {
                const d = JSON.parse(raw) as { done?: number[]; settings?: Partial<Settings>; revealed?: WorldId[]; last?: number; hints?: Record<number, HintRecord> };
                for (const n of d.done ?? []) this.done.add(n);
                Object.assign(this.settings, d.settings ?? {});
                for (const w of d.revealed ?? []) this.revealed.add(w);
                this.last = d.last ?? 1;
                this.hints = d.hints ?? {};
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

    save(): void {
        try {
            localStorage.setItem(KEY, JSON.stringify({ v: 2, done: [...this.done], settings: this.settings, revealed: [...this.revealed], last: this.last, hints: this.hints }));
        } catch {
            /* ignore */
        }
    }

    reset(): void {
        this.done.clear();
        this.revealed = new Set(['workshop']);
        this.last = 1;
        this.hints = {};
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
        if (this.unlockAll || w.number === 1) return true;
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
