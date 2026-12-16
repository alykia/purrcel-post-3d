/**
 * Screens: the main menu, the world map, each world's level grid, the new-world moment, the
 * credits, and the shared pause and settings cards. The 3D stage (MenuStage) draws the dioramas behind
 * the menus; the game screen draws the board. Everything here is DOM over the 3D canvas.
 */
import { COMING_SOON, WorldDef, WORLDS } from '../scripts/DATA_Worlds';
import { WORLD_LEVELS, WORLD_START } from '../scripts/DATA_WorldLevels';
import { Sfx } from './audio';
import { ICONS } from './icons';
import { Music } from './music';
import { Progress, worldFor } from './progress';
import { MenuStage } from './view3d/dioramas';
import type { Thumbs } from './view3d/thumbs';
import { loadUi, paintNapCat, paintPillow, paintToolbox } from './view3d/uiArt';

export type ScreenId = 'menu' | 'map' | 'world' | 'arrive' | 'credits' | 'game';

/** The credits, line by line; a cat under balloons sails by between some of them. */
const CREDITS: ([small: string, big: string] | 'cat')[] = [
    ['a cat parcel adventure', 'Purrcel Post'],
    ['Creator', 'Constance B. (Alykia)'],
    'cat',
    ['Game design & direction', 'The Purrcel Post team'],
    ['Code', 'Claude (Anthropic)'],
    'cat',
    ['3D art', 'Astra 6.3 in Blender'],
    ['Built with', 'three.js, Vite, TypeScript'],
    'cat',
    ['Sounds', 'Made in code, live'],
    ['No cats were harmed.', 'Several were mildly offended.'],
    'cat',
];

export interface ScreenHost {
    prog: Progress;
    sfx: Sfx;
    music: Music;
    stage: MenuStage | null;
    /** Draws the 3D pieces used as pictures (null without WebGL). */
    thumbs: Thumbs | null;
    /** Open level n in the game screen. */
    playLevel(n: number): void;
    /** Settings changed (volumes, effects). */
    applySettings(): void;
    /** Leave the level (game screen hidden). */
    leaveLevel(): void;
    restartLevel(): void;
    /** The guided first level, again. */
    howToPlay(): void;
    currentLevel(): number;
}

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;

/** Map without 3D: px between two names. */
const FLAT_STEP = 84;

export class Screens {
    screen: ScreenId = 'menu';
    private world: WorldDef = WORLDS[0];
    private settingsFrom: 'menu' | 'pause' = 'menu';
    private pendingReveal: number | null = null;
    /** Map: the island the courier stands at. */
    private mapPick = 0;
    /** Level grid: the level the Play button opens. */
    private levelPick = 1;
    /** New world: the one that just opened (null = the whole adventure is done). */
    private arriving: WorldDef | null = null;
    /** Credits: the screen to go back to, how far they rolled, and when they may roll on by themselves. */
    private creditsFrom: ScreenId = 'menu';
    private roll = 0;
    private rollFrom = 0;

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
        $('btnMenuSettings').querySelector('.ic')!.innerHTML = ICONS.gear;
        $('btnCloseCredits').innerHTML = ICONS.back;
        $('mapCard').querySelector('.goDisc')!.innerHTML = ICONS.arrow;
        $('wdTick').innerHTML = ICONS.check;
        document.querySelectorAll<HTMLElement>('.setIcon').forEach((e) => (e.innerHTML = ICONS[e.dataset.icon as keyof typeof ICONS]));
        $('btnMapHome').innerHTML = ICONS.home;
        $('btnMapSettings').innerHTML = ICONS.gear;
        $('btnWorldBack').innerHTML = ICONS.back;
        $('btnWorldSettings').innerHTML = ICONS.gear;
        for (const [id, icon] of [['btnRestart', ICONS.reset], ['btnPauseWorld', ICONS.paw], ['btnPauseMap', ICONS.map], ['btnPauseSettings', ICONS.gear], ['btnPauseTitle', ICONS.home]]) $(id).querySelector('.ic')!.innerHTML = icon;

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
        $('btnCredits').addEventListener('click', () => {
            tap();
            h.prog.save();
            $('settings').classList.add('hidden');
            this.showCredits();
        });
        $('btnHowTo').addEventListener('click', () => {
            tap();
            h.prog.save();
            $('settings').classList.add('hidden');
            h.howToPlay();
        });
        $('btnCloseCredits').addEventListener('click', () => {
            tap();
            this.leaveCredits();
        });
        $('creditsRoll').addEventListener('pointerdown', () => (this.rollFrom = performance.now() + 2500));
        $('creditsRoll').addEventListener('wheel', () => (this.rollFrom = performance.now() + 1500), { passive: true });
        $('mapScroll').addEventListener('scroll', () => this.followMap(), { passive: true });
        $('mapCard').addEventListener('click', () => {
            tap();
            this.showWorld(WORLDS[this.mapPick]);
        });
        $('btnLevelPlay').addEventListener('click', () => {
            h.sfx.unlock();
            h.music.unlock();
            h.sfx.boop();
            h.playLevel(this.levelPick);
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
        $('btnPauseTitle').addEventListener('click', () => {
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
            showVolume(music);
            h.applySettings();
        });
        sfx.addEventListener('input', () => {
            h.prog.settings.sfx = Number(sfx.value) / 100;
            showVolume(sfx);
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
        $('btnWdGo').addEventListener('click', () => {
            tap();
            const w = this.arriving;
            if (!w) return this.showMap();
            // it has had its big entrance: no second one on the map
            h.prog.revealed.add(w.id);
            h.prog.save();
            this.showWorld(w);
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
        else if (open('order')) $('order').dispatchEvent(new Event('close'));
        else if (open('pause')) $('btnPauseWorld').click();
        else if (this.screen === 'game') $('btnLevels').click();
        else if (this.screen === 'credits') this.leaveCredits();
        else if (this.screen === 'world' || this.screen === 'arrive') this.showMap();
        else if (this.screen === 'map') this.showMenu();
    }

    private set(id: ScreenId): void {
        const same = this.screen === id;
        this.screen = id;
        document.body.dataset.screen = id;
        $('menuScreen').classList.toggle('hidden', id !== 'menu');
        $('mapScreen').classList.toggle('hidden', id !== 'map');
        $('worldScreen').classList.toggle('hidden', id !== 'world');
        $('arriveScreen').classList.toggle('hidden', id !== 'arrive');
        $('creditsScreen').classList.toggle('hidden', id !== 'credits');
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
            $('menuContinueSub').textContent = `World ${w.number} · Level ${n - WORLD_START[w.id] + 1}`;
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
        this.pendingReveal = toReveal >= 0 ? toReveal : null;
        this.mapPick = this.pendingReveal ?? worldFor(p.continueLevel()).number - 1;
        this.host.stage?.showMap((w) => !p.worldUnlocked(w) || (toReveal >= 0 && w === WORLDS[toReveal]), this.mapPick);
        this.sizeMap(0);
        // a chosen world above the page: scroll up to it
        const top = this.host.stage?.islandAt(this.mapPick).y ?? 90 + (5 - this.mapPick) * FLAT_STEP;
        if (top < 0) this.sizeMap(window.innerHeight * 0.4 - top);
        this.buildMap();
        if (this.pendingReveal !== null) {
            const i = this.pendingReveal;
            setTimeout(() => {
                if (this.screen !== 'map') return;
                this.host.stage?.reveal(i);
                p.revealed.add(WORLDS[i].id);
                p.save();
                this.host.sfx.unlockFanfare();
                this.buildMap();
            }, 650);
        }
    }

    /** Map: px it is scrolled up, towards the worlds to come. */
    private mapUp = 0;

    /** The map's scroll room; `up`: where to scroll it. */
    private sizeMap(up: number): void {
        const box = $('mapScroll');
        const above = this.host.stage?.mapAbove ?? (WORLDS.length + COMING_SOON - 6) * FLAT_STEP;
        $('mapSpace').style.height = `${box.clientHeight + above}px`;
        $('mapPage').style.height = `${box.clientHeight}px`;
        box.scrollTop = above - up;
        this.followMap();
    }

    /** The islands and their labels follow the scrolling. */
    private followMap(): void {
        const box = $('mapScroll');
        if (this.screen !== 'map' || !box.clientHeight) return;
        this.mapUp = Math.max(0, box.scrollHeight - box.clientHeight - box.scrollTop);
        this.host.stage?.scrollMap(this.mapUp);
        $('mapLabels').style.transform = `translateY(${this.mapUp}px)`;
    }

    /** The islands' tap areas with their lock or tick, and the card about the chosen world. */
    private buildMap(): void {
        const box = $('mapLabels');
        box.innerHTML = '';
        const st = this.host.stage;
        const p = this.host.prog;
        // without 3D there are no islands: a plain column of names
        const place = (el: HTMLElement, i: number) => {
            const pos = st ? st.islandAt(i) : { x: window.innerWidth / 2, y: 90 + (5 - i) * FLAT_STEP + this.mapUp, d: 150 };
            el.style.left = `${pos.x}px`;
            el.style.top = `${pos.y - this.mapUp}px`;
            el.style.width = `${pos.d}px`;
            el.style.height = `${pos.d * 0.86}px`;
            if (!st) {
                el.classList.add('flat');
                el.style.width = '250px';
                el.style.height = '58px';
            }
            // reached with the keyboard: bring it into view
            el.addEventListener('focus', () => {
                const y = pos.y - this.mapUp;
                if (el.matches(':focus-visible')) this.sizeMap(y < 90 ? 90 - y : 0);
            });
        };
        const shut = (el: HTMLElement) => {
            this.host.sfx.deny();
            el.animate([{ translate: '0' }, { translate: '-5px' }, { translate: '5px' }, { translate: '0' }], { duration: 280 });
        };
        WORLDS.forEach((w, i) => {
            const open = p.worldUnlocked(w) && p.revealed.has(w.id);
            const el = document.createElement('button');
            el.className = `island${open ? '' : ' locked'}${i === this.mapPick ? ' current' : ''}`;
            place(el, i);
            el.setAttribute('aria-label', `World ${w.number}: ${w.name}${open ? '' : ' (locked)'}`);
            if (!st) el.textContent = open ? w.name : '???';
            if (!open || p.worldDone(w)) {
                const b = document.createElement('i');
                b.className = open ? 'doneBadge' : 'lockBadge';
                b.innerHTML = open ? ICONS.check : ICONS.lock;
                el.appendChild(b);
            }
            el.addEventListener('click', () => {
                this.host.sfx.unlock();
                this.host.music.unlock();
                if (!open) return shut(el);
                this.host.sfx.tap();
                // a first tap sends the courier there, a second one goes in
                if (i === this.mapPick) {
                    this.host.sfx.swish();
                    return this.showWorld(w);
                }
                this.mapPick = i;
                st?.choose(i);
                this.buildMap();
            });
            box.appendChild(el);
        });
        for (let k = 0; k < COMING_SOON; k++) {
            const i = WORLDS.length + k;
            const el = document.createElement('button');
            el.className = 'island locked soon';
            el.setAttribute('aria-label', `World ${i + 1}: coming soon`);
            el.innerHTML = `<i class="lockBadge">${ICONS.lock}</i><span class="soonSign">Coming soon</span>`;
            place(el, i);
            el.addEventListener('click', () => {
                this.host.sfx.unlock();
                shut(el);
            });
            box.appendChild(el);
        }
        const w = WORLDS[this.mapPick];
        const n = p.doneCount(w);
        const total = p.levelsOf(w).length;
        $('mapName').textContent = w.name;
        $('mapCount').textContent = `${n}/${total}`;
        const card = $('mapCard');
        card.style.setProperty('--wc', w.theme.frame);
        card.style.setProperty('--p', `${(n / total) * 100}%`);
        card.setAttribute('aria-label', `Open World ${w.number}: ${w.name}, ${n} of ${total} levels done`);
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
        const n = p.doneCount(w);
        const total = p.levelsOf(w).length;
        $('worldProgress').style.setProperty('--p', `${(n / total) * 100}%`);
        $('worldProgress').querySelector('em')!.textContent = `${n}/${total}`;
        const levels = p.levelsOf(w);
        const cont = p.continueLevel();
        this.levelPick = levels.includes(cont) ? cont : (levels.find((l) => p.levelUnlocked(l) && !p.done.has(l)) ?? levels[0]);
        if (this.host.thumbs) loadUi(w);
        this.buildGrid(w);
        $('levelPath').querySelector('.current')?.scrollIntoView({ block: 'center' });
        this.placeWorld();
    }

    /** Every level of the world as a numbered key; the Play button opens the lit one. */
    private buildGrid(w: WorldDef): void {
        const box = $('levelPath');
        const at = box.scrollTop;
        box.innerHTML = '';
        const p = this.host.prog;
        const levels = p.levelsOf(w);
        levels.forEach((n, i) => {
            const b = document.createElement('button');
            const done = p.done.has(n);
            const open = p.levelUnlocked(n);
            // landmarks: every tenth level and the finale wear gold
            const gold = i === levels.length - 1 || (i + 1) % 10 === 0;
            b.className = `lvlKey${done ? ' done' : ''}${open ? '' : ' locked'}${gold ? ' gold' : ''}${n === this.levelPick ? ' current' : ''}`;
            b.innerHTML = `${i + 1}${done ? `<i>${ICONS.paw}</i>` : open ? '' : ICONS.lock}`;
            b.setAttribute('aria-label', `Level ${i + 1}: ${WORLD_LEVELS[n - 1].name}${done ? ' (done)' : open ? '' : ' (locked)'}`);
            b.addEventListener('click', () => {
                this.host.sfx.unlock();
                this.host.music.unlock();
                if (!open) {
                    this.host.sfx.deny();
                    b.animate([{ translate: '0' }, { translate: '-4px' }, { translate: '4px' }, { translate: '0' }], { duration: 260 });
                    return;
                }
                if (n === this.levelPick) return $('btnLevelPlay').click();
                this.host.sfx.tap();
                this.levelPick = n;
                this.buildGrid(w);
            });
            box.appendChild(b);
        });
        box.scrollTop = at;
        $('levelPick').textContent = WORLD_LEVELS[this.levelPick - 1].name;
    }

    /** Paint the grid's frame, and centre the island in what is left above it. */
    private placeWorld(): void {
        const panel = $('worldPanel');
        const art = $<HTMLCanvasElement>('gridArt');
        art.classList.toggle('hidden', !this.host.thumbs);
        if (this.host.thumbs) paintToolbox(art, this.host.thumbs, this.world, panel.offsetWidth, panel.offsetHeight, 1, true);
        this.host.stage?.setRoom(58, panel.offsetTop - 22);
    }

    /** The credits roll by themselves; a finger can hold or push them. */
    private showCredits(): void {
        this.creditsFrom = this.screen === 'credits' ? 'menu' : this.screen;
        this.set('credits');
        applyTheme(WORLDS[0]);
        this.host.stage?.showCredits();
        this.host.music.play('menu');
        const box = $('creditsText');
        box.innerHTML = '';
        for (const c of CREDITS) {
            const el = document.createElement('div');
            if (c === 'cat') el.className = 'creditCat';
            else {
                el.className = 'creditLine';
                for (const [i, t] of c.entries()) {
                    const line = document.createElement(i ? 'b' : 'small');
                    line.className = 'candy';
                    line.textContent = t;
                    el.appendChild(line);
                }
            }
            box.appendChild(el);
        }
        this.roll = 0;
        this.rollFrom = performance.now() + 900;
        $('creditsRoll').scrollTop = 0;
        this.placeCreditCats();
    }

    private placeCreditCats(): void {
        const W = window.innerWidth;
        const side = Math.min(W, 480) * 0.17;
        this.host.stage?.placeRiders([...document.querySelectorAll<HTMLElement>('.creditCat')].map((e, i) => ({ x: W / 2 + (i % 2 ? side : -side), y: e.offsetTop + e.offsetHeight * 0.82 })));
    }

    private leaveCredits(): void {
        if (this.creditsFrom === 'map') this.showMap();
        else if (this.creditsFrom === 'world') this.showWorld(this.world);
        else this.showMenu();
    }

    showGame(): void {
        this.set('game');
    }

    /** The menu card (or the settings opened from it) is up over a level: the level waits. */
    get paused(): boolean {
        return ['pause', 'settings'].some((id) => !$(id).classList.contains('hidden'));
    }

    openPause(): void {
        $('pause').classList.remove('hidden');
        this.paintPause();
    }

    /** The pillow and the cat asleep on it, in this world's colours. */
    paintPause(): void {
        const card = $('pause').firstElementChild as HTMLElement;
        card.classList.toggle('flat', !this.host.thumbs);
        if ($('pause').classList.contains('hidden') || !this.host.thumbs) return;
        const w = worldFor(this.host.currentLevel());
        paintPillow($('pillowArt'), this.host.thumbs, w, card.clientWidth, card.clientHeight);
        const [tail, body, head] = [...$('napCat').children] as HTMLCanvasElement[];
        $('napCat').classList.toggle('hidden', !paintNapCat({ tail, body, head }, this.host.thumbs, w, card.clientWidth * 0.72));
    }

    openSettings(from: 'menu' | 'pause'): void {
        this.settingsFrom = from;
        this.syncSettings();
        // the credits need the whole screen: not from the middle of a level
        for (const id of ['btnCredits', 'btnHowTo']) $(id).classList.toggle('hidden', from === 'pause');
        $('settings').classList.remove('hidden');
    }

    private syncSettings(): void {
        const s = this.host.prog.settings;
        for (const [id, v] of [['setMusic', s.music], ['setSfx', s.sfx]] as const) {
            const el = $<HTMLInputElement>(id);
            el.value = String(Math.round(v * 100));
            showVolume(el);
        }
        $('setFxFull').classList.toggle('on', s.effects === 'full');
        $('setFxReduced').classList.toggle('on', s.effects === 'reduced');
    }

    /** The last level of a world was just solved for the first time: the next world arrives. */
    worldComplete(w: WorldDef): void {
        const next = (WORLDS[w.number] as WorldDef | undefined) ?? null;
        this.arriving = next;
        this.set('arrive');
        applyTheme(next ?? w);
        this.host.stage?.showArrival(w, next);
        this.host.music.play('map');
        $('wdKicker').textContent = next ? 'Now open' : `World ${w.number} complete!`;
        $('wdTitle').textContent = next ? next.name : 'Every parcel delivered!';
        $('wdSub').textContent = next ? '' : w.outro;
        $('btnWdGo').textContent = next ? 'Show me!' : 'World map';
        this.placeTick();
        setTimeout(() => this.screen === 'arrive' && this.host.sfx.unlockFanfare(), 350);
    }

    /** A tick on the world that was just finished. */
    private placeTick(): void {
        const st = this.host.stage;
        $('wdTick').classList.toggle('hidden', !st);
        if (!st) return;
        const p = st.islandAt(this.arriving ? 1 : 0);
        $('wdTick').style.left = `${p.x + p.d * 0.43}px`;
        $('wdTick').style.top = `${p.y - p.d * 0.3}px`;
    }

    layout(): void {
        this.host.stage?.layout(window.innerWidth, window.innerHeight);
        if (this.screen === 'map') {
            this.sizeMap(this.mapUp);
            this.buildMap();
        }
        if (this.screen === 'world') this.placeWorld();
        if (this.screen === 'arrive') this.placeTick();
        if (this.screen === 'credits') this.placeCreditCats();
        this.paintPause();
    }

    render(time: number, dt: number): void {
        if (this.screen === 'credits') {
            const box = $('creditsRoll');
            if (performance.now() < this.rollFrom) this.roll = box.scrollTop;
            else {
                this.roll += dt * 46;
                // round again from the top
                if (this.roll > box.scrollHeight - box.clientHeight) this.roll = 0;
                box.scrollTop = this.roll;
            }
            this.host.stage?.setScroll(this.roll);
        }
        this.host.stage?.render(time, dt);
    }
}

/** A volume slider's filled part and its number. */
function showVolume(el: HTMLInputElement): void {
    el.style.setProperty('--v', `${el.value}%`);
    el.nextElementSibling!.textContent = el.value;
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
