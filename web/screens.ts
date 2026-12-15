/**
 * Screens: the main menu, the world map, each world's level path, and the shared pause,
 * settings, credits and world-complete cards. The 3D stage (MenuStage) draws the dioramas behind
 * the menus; the game screen draws the board. Everything here is DOM over the 3D canvas.
 */
import { WorldDef, WORLDS } from '../scripts/DATA_Worlds';
import { WORLD_LEVELS, WORLD_START } from '../scripts/DATA_WorldLevels';
import { Sfx } from './audio';
import { ICONS } from './icons';
import { Music } from './music';
import { Progress, worldFor } from './progress';
import { MenuStage } from './view3d/dioramas';

export type ScreenId = 'menu' | 'map' | 'world' | 'game';

export interface ScreenHost {
    prog: Progress;
    sfx: Sfx;
    music: Music;
    stage: MenuStage | null;
    /** Open level n in the game screen. */
    playLevel(n: number): void;
    /** Settings changed (volumes, effects). */
    applySettings(): void;
    /** Leave the level (game screen hidden). */
    leaveLevel(): void;
    restartLevel(): void;
    currentLevel(): number;
}

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;

export class Screens {
    screen: ScreenId = 'menu';
    private world: WorldDef = WORLDS[0];
    private settingsFrom: 'menu' | 'pause' = 'menu';
    private pendingReveal: number | null = null;

    constructor(private host: ScreenHost) {
        this.bind();
    }

    private bind(): void {
        const h = this.host;
        const tap = () => {
            h.sfx.unlock();
            h.music.unlock();
            h.sfx.tap();
        };
        $('btnMenuWorlds').querySelector('.ic')!.innerHTML = ICONS.map;
        $('btnMenuSettings').innerHTML = ICONS.gear;
        $('btnMenuCredits').innerHTML = ICONS.heart;
        $('btnMapHome').innerHTML = ICONS.home;
        $('btnMapSettings').innerHTML = ICONS.gear;
        $('btnWorldBack').innerHTML = ICONS.back;
        $('btnWorldSettings').innerHTML = ICONS.gear;
        $('btnWinMap').innerHTML = ICONS.map;
        for (const [id, icon] of [['btnPauseWorld', ICONS.paw], ['btnPauseMap', ICONS.map], ['btnPauseMenu', ICONS.home], ['btnPauseSettings', ICONS.gear]]) $(id).querySelector('.ic')!.innerHTML = icon;

        $('btnMenuPlay').addEventListener('click', () => {
            h.sfx.unlock();
            h.music.unlock();
            h.sfx.boop();
            if (h.prog.fresh()) h.playLevel(1);
            else h.playLevel(h.prog.continueLevel());
        });
        $('btnMenuWorlds').addEventListener('click', () => {
            tap();
            this.showMap();
        });
        $('btnMenuSettings').addEventListener('click', () => {
            tap();
            this.openSettings('menu');
        });
        $('btnMapSettings').addEventListener('click', () => {
            tap();
            this.openSettings('menu');
        });
        $('btnWorldSettings').addEventListener('click', () => {
            tap();
            this.openSettings('menu');
        });
        $('btnMenuCredits').addEventListener('click', () => {
            tap();
            $('credits').classList.remove('hidden');
        });
        $('btnCloseCredits').addEventListener('click', () => {
            tap();
            $('credits').classList.add('hidden');
        });
        $('btnMapHome').addEventListener('click', () => {
            tap();
            this.showMenu();
        });
        $('btnWorldBack').addEventListener('click', () => {
            tap();
            this.showMap();
        });
        // pause
        $('btnResume').addEventListener('click', () => {
            tap();
            $('pause').classList.add('hidden');
        });
        $('btnRestart').addEventListener('click', () => {
            tap();
            $('pause').classList.add('hidden');
            h.restartLevel();
        });
        $('btnPauseWorld').addEventListener('click', () => {
            tap();
            $('pause').classList.add('hidden');
            h.leaveLevel();
            this.showWorld(worldFor(h.currentLevel()));
        });
        $('btnPauseMap').addEventListener('click', () => {
            tap();
            $('pause').classList.add('hidden');
            h.leaveLevel();
            this.showMap();
        });
        $('btnPauseMenu').addEventListener('click', () => {
            tap();
            $('pause').classList.add('hidden');
            h.leaveLevel();
            this.showMenu();
        });
        $('btnPauseSettings').addEventListener('click', () => {
            tap();
            $('pause').classList.add('hidden');
            this.openSettings('pause');
        });
        // settings
        const music = $<HTMLInputElement>('setMusic');
        const sfx = $<HTMLInputElement>('setSfx');
        music.addEventListener('input', () => {
            h.prog.settings.music = Number(music.value) / 100;
            music.style.setProperty('--v', `${music.value}%`);
            h.applySettings();
        });
        sfx.addEventListener('input', () => {
            h.prog.settings.sfx = Number(sfx.value) / 100;
            sfx.style.setProperty('--v', `${sfx.value}%`);
            h.applySettings();
        });
        sfx.addEventListener('change', () => h.sfx.meow(1, 'happy'));
        $('setFxFull').addEventListener('click', () => {
            tap();
            h.prog.settings.effects = 'full';
            this.syncSettings();
            h.applySettings();
        });
        $('setFxReduced').addEventListener('click', () => {
            tap();
            h.prog.settings.effects = 'reduced';
            this.syncSettings();
            h.applySettings();
        });
        let resetArmed = 0;
        $('btnResetProgress').addEventListener('click', () => {
            const now = performance.now();
            if (now - resetArmed > 3000) {
                resetArmed = now;
                $('btnResetProgress').textContent = 'Tap again to erase all progress';
                h.sfx.deny();
                return;
            }
            resetArmed = 0;
            h.prog.reset();
            $('btnResetProgress').textContent = 'Progress erased';
            h.sfx.pop();
        });
        $('btnCloseSettings').addEventListener('click', () => {
            tap();
            h.prog.save();
            $('settings').classList.add('hidden');
            $('btnResetProgress').textContent = 'Reset progress';
            if (this.settingsFrom === 'pause') $('pause').classList.remove('hidden');
        });
        // world complete
        $('btnWdMap').addEventListener('click', () => {
            tap();
            $('worldDone').classList.add('hidden');
            h.leaveLevel();
            this.showMap();
        });
        $('btnWdGo').addEventListener('click', () => {
            tap();
            $('worldDone').classList.add('hidden');
            h.leaveLevel();
            this.showMap();
        });
        // tap the menu diorama (not a button): the cats jump and meow
        $('menuScreen').addEventListener('pointerdown', (e) => {
            if ((e.target as HTMLElement).closest('button')) return;
            h.sfx.unlock();
            h.music.unlock();
            h.stage?.poke();
            h.sfx.meow(Math.floor(Math.random() * 3), 'happy');
        });
        window.addEventListener('resize', () => this.layout());
        // the phone's Back button or gesture goes up one screen instead of leaving the game
        window.addEventListener('popstate', () => {
            this.guarded = false;
            this.back();
            if (this.screen !== 'menu') this.guard();
        });
    }

    /** A spare history entry for Back to use up (see popstate above). */
    private guarded = false;
    private guard(): void {
        if (this.guarded) return;
        this.guarded = true;
        history.pushState({ purrcel: 1 }, '');
    }

    /** One step back: close what is open, else level -> pause -> levels -> map -> main menu. */
    back(): void {
        const open = (id: string) => !$(id).classList.contains('hidden');
        if (open('settings')) $('btnCloseSettings').click();
        else if (open('credits')) $('btnCloseCredits').click();
        else if (open('worldDone')) $('btnWdMap').click();
        else if (open('pause')) $('btnPauseWorld').click();
        else if (this.screen === 'game') $('btnLevels').click();
        else if (this.screen === 'world') this.showMap();
        else if (this.screen === 'map') this.showMenu();
    }

    private set(id: ScreenId): void {
        const same = this.screen === id;
        this.screen = id;
        document.body.dataset.screen = id;
        $('menuScreen').classList.toggle('hidden', id !== 'menu');
        $('mapScreen').classList.toggle('hidden', id !== 'map');
        $('worldScreen').classList.toggle('hidden', id !== 'world');
        if (id !== 'menu') this.guard();
        if (!same) flash();
    }

    showMenu(): void {
        this.set('menu');
        this.host.stage?.showMenu();
        this.host.music.play('menu');
        applyTheme(WORLDS[0]);
        const p = this.host.prog;
        $('menuPlayLbl').textContent = p.fresh() ? 'Play' : 'Continue';
        if (!p.fresh()) {
            const n = p.continueLevel();
            const w = worldFor(n);
            $('menuContinueSub').textContent = `World ${w.number} · Level ${n - WORLD_START[w.id] + 1}: ${WORLD_LEVELS[n - 1]?.name ?? ''}`;
        } else $('menuContinueSub').textContent = '';
        this.layout();
    }

    showMap(): void {
        this.set('map');
        const p = this.host.prog;
        applyTheme(WORLDS[0]);
        this.host.music.play('map');
        // a world that just opened gets its cloud puffed away once
        const toReveal = WORLDS.findIndex((w) => p.worldUnlocked(w) && !p.revealed.has(w.id));
        this.host.stage?.showMap((w) => !p.worldUnlocked(w) || (toReveal >= 0 && w === WORLDS[toReveal]));
        this.pendingReveal = toReveal >= 0 ? toReveal : null;
        this.buildMapLabels();
        // open on the world to play (or the one about to open)
        this.scrollMapTo(this.pendingReveal ?? worldFor(p.continueLevel()).number - 1, false);
        if (this.pendingReveal !== null) {
            const i = this.pendingReveal;
            setTimeout(() => {
                if (this.screen !== 'map') return;
                this.host.stage?.reveal(i);
                p.revealed.add(WORLDS[i].id);
                p.save();
                this.host.sfx.unlockFanfare();
                this.buildMapLabels(i);
            }, 650);
        }
    }

    private scrollMapTo(i: number, smooth: boolean): void {
        const st = this.host.stage;
        if (!st) return;
        const box = $('mapScroll');
        box.scrollTo({ top: st.islandAt(i).y - box.clientHeight * 0.48, behavior: smooth ? 'smooth' : 'auto' });
        st.setScroll(box.scrollTop);
    }

    private buildMapLabels(unlocking = -1): void {
        const box = $('mapLabels');
        box.innerHTML = '';
        const st = this.host.stage;
        if (!st) return;
        box.style.height = `${st.mapHeight}px`;
        const p = this.host.prog;
        const cont = p.continueLevel();
        WORLDS.forEach((w, i) => {
            const pos = st.islandAt(i);
            const open = p.worldUnlocked(w) && (p.revealed.has(w.id) || i === unlocking);
            const el = document.createElement('button');
            el.className = 'island';
            el.style.left = `${pos.x}px`;
            el.style.top = `${pos.y}px`;
            el.style.setProperty('--wc', w.theme.accent === '#ffd36b' || w.theme.accent === '#ffcf6b' || w.theme.accent === '#ffcf4a' ? w.theme.frame : w.theme.accent);
            el.classList.toggle('locked', !open);
            el.classList.toggle('current', open && cont >= WORLD_START[w.id] && cont < WORLD_START[w.id] + p.levelsOf(w).length);
            el.classList.toggle('unlocking', i === unlocking);
            el.setAttribute('aria-label', `World ${w.number}: ${w.name}${open ? '' : ' (locked)'}`);
            const tag = document.createElement('div');
            tag.className = 'islandTag';
            const n = p.doneCount(w);
            const total = p.levelsOf(w).length;
            tag.innerHTML = `<small>World ${w.number}</small><b>${open ? w.name : '???'}</b><div class="meter"><i style="--p:${(n / total) * 100}%"></i>${open ? `${n}/${total}` : ICONS.lock}</div>`;
            const meterSvg = tag.querySelector('.meter svg') as SVGElement | null;
            if (meterSvg) {
                meterSvg.setAttribute('width', '14');
                meterSvg.setAttribute('height', '14');
            }
            el.appendChild(tag);
            if (!open) {
                const lock = document.createElement('i');
                lock.className = 'lockBadge';
                lock.innerHTML = ICONS.lock;
                el.appendChild(lock);
            } else if (p.worldDone(w)) {
                const d = document.createElement('i');
                d.className = 'doneBadge';
                d.innerHTML = ICONS.check;
                el.appendChild(d);
            }
            el.addEventListener('click', () => {
                this.host.sfx.unlock();
                this.host.music.unlock();
                if (!open) {
                    this.host.sfx.deny();
                    el.animate([{ transform: 'translate(-50%,-50%)' }, { transform: 'translate(-54%,-50%)' }, { transform: 'translate(-46%,-50%)' }, { transform: 'translate(-50%,-50%)' }], { duration: 280 });
                    return;
                }
                this.host.sfx.tap();
                this.showWorld(w);
            });
            box.appendChild(el);
        });
    }

    showWorld(w: WorldDef): void {
        this.world = w;
        this.set('world');
        applyTheme(w);
        this.host.stage?.showWorld(w);
        this.host.music.play(w.id);
        const p = this.host.prog;
        $('worldNum').textContent = `World ${w.number}`;
        $('worldName').textContent = w.name;
        $('worldTag').textContent = w.tagline;
        const n = p.doneCount(w);
        const total = p.levelsOf(w).length;
        $('worldProgress').querySelector('i')!.style.setProperty('--p', `${(n / total) * 100}%`);
        $('worldProgress').querySelector('span')!.textContent = `${n} / ${total}`;
        this.buildPath(w);
    }

    /** The winding path of numbered level nodes. */
    private buildPath(w: WorldDef): void {
        const box = $('levelPath');
        box.innerHTML = '';
        const p = this.host.prog;
        const levels = p.levelsOf(w);
        const W = box.clientWidth || 340;
        const rowH = 96;
        const H = levels.length * rowH + 40;
        const pts = levels.map((_, i) => ({ x: W / 2 + Math.sin(i * 1.15) * Math.min(W * 0.3, W / 2 - 64), y: 46 + i * rowH }));
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.classList.add('path');
        svg.setAttribute('width', String(W));
        svg.setAttribute('height', String(H));
        let d = `M${pts[0].x},${pts[0].y}`;
        for (let i = 1; i < pts.length; i++) {
            const a = pts[i - 1];
            const b = pts[i];
            d += ` C${a.x},${a.y + rowH * 0.5} ${b.x},${b.y - rowH * 0.5} ${b.x},${b.y}`;
        }
        const accent = getComputedStyle(document.documentElement).getPropertyValue('--accent') || '#ff8fae';
        svg.innerHTML = `<path d="${d}" fill="none" stroke="#efdcc8" stroke-width="14" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${accent}" stroke-width="5" stroke-dasharray="2 14" stroke-linecap="round" opacity="0.8"/>`;
        box.appendChild(svg);
        const inner = document.createElement('div');
        inner.style.position = 'relative';
        inner.style.height = `${H}px`;
        box.appendChild(inner);
        inner.appendChild(svg);
        let currentEl: HTMLElement | null = null;
        const cont = p.continueLevel();
        levels.forEach((n, i) => {
            const lv = WORLD_LEVELS[n - 1];
            const b = document.createElement('button');
            const done = p.done.has(n);
            const open = p.levelUnlocked(n);
            // landmarks on the long paths: a mini-boss every tenth level, and the finale
            const mark = i === levels.length - 1 ? ' boss finale' : (i + 1) % 10 === 0 ? ' boss' : '';
            b.className = `lvlNode${mark}${done ? ' done' : ''}${!open ? ' locked' : ''}${n === cont ? ' current' : ''}`;
            b.style.left = `${pts[i].x}px`;
            b.style.top = `${pts[i].y}px`;
            b.style.animationDelay = `${Math.min(0.4, Math.abs(n - cont) * 0.04)}s`;
            b.innerHTML = open ? `${i + 1}${done ? `<i class="paw">${ICONS.paw}</i>` : ''}` : ICONS.lock;
            const nm = document.createElement('span');
            nm.className = 'nm';
            nm.textContent = open ? lv.name : '';
            b.appendChild(nm);
            b.setAttribute('aria-label', `Level ${i + 1}: ${lv.name}${done ? ' (done)' : open ? '' : ' (locked)'}`);
            b.addEventListener('click', () => {
                this.host.sfx.unlock();
                this.host.music.unlock();
                if (!open) {
                    this.host.sfx.deny();
                    return;
                }
                this.host.sfx.boop();
                this.host.playLevel(n);
            });
            inner.appendChild(b);
            if (n === cont) currentEl = b;
        });
        const cur = currentEl as HTMLElement | null;
        if (cur) requestAnimationFrame(() => (box.scrollTop = Math.max(0, parseFloat(cur.style.top) - box.clientHeight / 2)));
    }

    showGame(): void {
        this.set('game');
    }

    /** The menu card (or the settings opened from it) is up over a level: the level waits. */
    get paused(): boolean {
        return ['pause', 'settings'].some((id) => !$(id).classList.contains('hidden'));
    }

    openPause(levelLabel: string): void {
        $('pauseWhere').textContent = levelLabel;
        $('pause').classList.remove('hidden');
    }

    openSettings(from: 'menu' | 'pause'): void {
        this.settingsFrom = from;
        this.syncSettings();
        $('settings').classList.remove('hidden');
    }

    private syncSettings(): void {
        const s = this.host.prog.settings;
        for (const [id, v] of [['setMusic', s.music], ['setSfx', s.sfx]] as const) {
            const el = $<HTMLInputElement>(id);
            el.value = String(Math.round(v * 100));
            el.style.setProperty('--v', `${v * 100}%`);
        }
        $('setFxFull').classList.toggle('on', s.effects === 'full');
        $('setFxReduced').classList.toggle('on', s.effects === 'reduced');
    }

    /** The last level of a world was just solved for the first time. */
    worldComplete(w: WorldDef): void {
        this.world = w;
        const next = WORLDS[w.number] as WorldDef | undefined;
        $('wdKicker').textContent = `World ${w.number} complete!`;
        $('wdTitle').textContent = next ? 'World delivered!' : 'Every parcel delivered!';
        $('wdSub').textContent = w.outro;
        $('wdNext').classList.toggle('hidden', !next);
        if (next) {
            $('wdNextName').textContent = `World ${next.number}: ${next.name}`;
            $('wdNext').style.setProperty('--wc', next.theme.bg);
        }
        $('btnWdGo').textContent = next ? 'Show me!' : 'World map';
        $('worldDone').classList.remove('hidden');
        this.host.sfx.unlockFanfare();
    }

    layout(): void {
        this.host.stage?.layout(window.innerWidth, window.innerHeight);
        if (this.screen === 'map') this.buildMapLabels();
        if (this.screen === 'world') this.buildPath(this.world);
    }

    render(time: number, dt: number): void {
        if (this.screen === 'map') this.host.stage?.setScroll($('mapScroll').scrollTop);
        this.host.stage?.render(time, dt);
    }
}

/** World accent colours for the HUD (layout never changes between worlds). */
export function applyTheme(w: WorldDef): void {
    const r = document.documentElement.style;
    const t = w.theme;
    r.setProperty('--ink', t.ink);
    r.setProperty('--paper', t.panel);
    r.setProperty('--edge', t.panelEdge);
    r.setProperty('--edge-dark', darken(t.panelEdge, 0.12));
    r.setProperty('--bg', t.bg);
    r.setProperty('--accent', t.accent);
    document.documentElement.dataset.world = w.id;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', t.bg);
}

function darken(hex: string, k: number): string {
    const n = parseInt(hex.slice(1), 16);
    const c = (s: number) => Math.max(0, Math.round(((n >> s) & 255) * (1 - k)));
    return `#${((c(16) << 16) | (c(8) << 8) | c(0)).toString(16).padStart(6, '0')}`;
}

function flash(): void {
    const f = document.getElementById('fade');
    if (!f) return;
    f.classList.remove('hidden');
    f.style.animation = 'none';
    void f.offsetWidth;
    f.style.animation = '';
}
