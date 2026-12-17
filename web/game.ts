/**
 * Game: the level loop (edit -> run -> result), input (drag & drop, tap to place, select,
 * rotate, recolour, remove, undo, reset), the HUD and playback effects / sounds.
 */
import { CatAttrs, CatColor, COLOR_LABEL, describeCat, SIZES } from '../scripts/DATA_Cats';
import { COMPONENTS, ComponentType, isConfigurable, Placement, TIMING } from '../scripts/DATA_Components';
import { LevelDef, TrayItem } from '../scripts/DATA_Levels';
import { CAMPAIGN_SIZE, usesSizes, WORLD_LEVELS, WORLD_START } from '../scripts/DATA_WorldLevels';
import { machineName, WorldDef, WorldId, WORLDS } from '../scripts/DATA_Worlds';
import { sceneryFile } from './view3d/backdrops';
import { View3D } from './view3d/scene';
import type { OrderRow } from './view3d/orderView';
import { loadModel, onModelLoaded } from './view3d/assets';
import { MenuStage } from './view3d/dioramas';
import { blit, FLUFF_ROOM, PEEK, Thumbs } from './view3d/thumbs';
import { BOX_TOP, loadUi, paintPaw, paintShelf, paintToolbox } from './view3d/uiArt';
import { Petting } from './petting';
import { Avoid, bubbleArt, coverCost, placeWishes, Rect } from './wishes';
import { Progress, worldFor } from './progress';
import { Area, nextTask, Task, Tour, TourSpot } from './tour';
import { applyTheme, Screens } from './screens';
import { Music } from './music';
import { CLASSIC_COLORS, FORM_LABEL, SPOOKY_FORMS, CatForm } from '../scripts/DATA_Cats';
import { BULB_LINE, FAIL_MESSAGES, Guide, GUIDES, HINT_CHAT, HINT_LINES, SUCCESS_MESSAGES, SUCCESS_SUBTITLES } from '../scripts/DATA_Messages';
import { Board } from '../scripts/SIM_Board';
import { Mood, SimEvent, SimResult, simulate } from '../scripts/SIM_Run';
import { Dir, hash, opposite, rotCW, DX, DY } from '../scripts/SIM_Types';
import { Sfx } from './audio';
import { generateLevel, TEMPLATES, TemplateId, Tier } from '../scripts/GEN_Generator';
import { validateLevel } from '../scripts/GEN_Validate';
import { analyzeDifficulty, curveFor } from '../scripts/GEN_Difficulty';
import { catPreviewCanvas } from './catArt';
import { boardKey, Hint, hintCount, HintScene, matches, nextHint, runKey, whatHappens } from './hints';
import { ICONS } from './icons';
import { BOX_TAG_COLORS, drawMachine, PAINT_SWATCH, PAD_COLORS } from './machineArt';
import { BoardView, Mode, Preview } from './render';
import { probeRoute } from './route';

/** Seconds per tick at 1x speed (one tile of walking). */
const TICK_SECONDS = 0.5;

interface Piece {
    type: ComponentType;
    dir: Dir;
    color?: CatColor;
    form?: CatForm;
    pair?: number;
}

interface Drag {
    piece: Piece;
    /** Machine being moved (null = new piece from the tray). */
    from: Placement | null;
    /** Tray entry the piece came from (new pieces). */
    item?: TrayItem;
    sx: number;
    sy: number;
    active: boolean;
    pointerId: number;
    touch: boolean;
    /** Pressed on the bin: a tap removes the machine, a drag still moves it. */
    bin?: boolean;
}

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;

export class Game {
    private sfx = new Sfx();
    private view: BoardView;
    /** Current level number (1-195, counted across the worlds). */
    private levelNo = 1;
    readonly prog = new Progress();
    private world: WorldDef = WORLDS[0];
    readonly music = new Music();
    private screens!: Screens;
    private petting: Petting;
    /** The helper cat showing how a level works, while it does. */
    private tour: Tour | null = null;
    /** The bulb has repeated the level's opening line since the board last changed. */
    private openingSaid = false;
    /** The cats of the win close-up, in the order they sit. */
    private winCats: CatAttrs[] = [];
    private stage: MenuStage | null = null;
    private thumbs: Thumbs | null = null;
    /** The last failed try, which is what earns a hint. `same`: it went like one that already did. */
    private lastTry: { level: number; sim: SimResult; run: string; same: boolean } | null = null;
    /** The bulb was just answered: pressing it again gets a joke, then the same hint again. */
    private hintSaid = false;
    /** The failed try the cat commented on with no hints left. */
    private outSaid = '';
    private chatAt = 0;
    private hintGhost: Placement | null = null;
    private dev = new URLSearchParams(location.search).has('dev');
    private level!: LevelDef;
    private board!: Board;
    private placements: Placement[] = [];
    private undoStack: Placement[][] = [];
    private mode: Mode = 'edit';
    private sim: SimResult | null = null;
    private runT = 0;
    private speed = 1;
    private evIdx = 0;
    private later: { t: number; fn: () => void }[] = [];
    private selected: Placement | null = null;
    private armed: TrayItem | null = null;
    private drag: Drag | null = null;
    /** Where the dragged piece would land (snapped tile), valid or not. */
    private hover: { x: number; y: number; ok: boolean; reason: string | null } | null = null;
    /** Trajectory probe for the selected / dragged directional machine (cached by key). */
    private traj: { key: string; sims: SimResult[] } | null = null;
    private time = 0;
    private doorPoke: number[] = [];
    private attempts = 0;
    private done = this.prog.done;
    private memory = new Map<number, Placement[]>();
    private resultShownAt = 0;

    private wrap = $<HTMLElement>('boardWrap');
    private canvas = $<HTMLCanvasElement>('board');
    private ghost = $<HTMLCanvasElement>('ghost');
    private toolbar = $<HTMLElement>('toolbar');
    private bin = $<HTMLButtonElement>('btnBin');
    /** The thought bubbles: one per delivery spot (its size, and where it floats now). */
    private wishes: { box: string; el: HTMLElement; bar: number; tip: number; plain: boolean; w: number; h: number; at?: Rect; art?: string }[] = [];
    private wishS = 0;
    /** Spots whose bubble hangs under them. */
    private bubbleBelow = new Set<string>();
    /** Where the pointing helper cat, its words and its sign are (a bubble under them goes see-through). */
    private peekRects: Rect[] = [];
    /** The helper cat: what it points at (null = just talking), and whether it waits for the first move. */
    private peek: { cell: { x: number; y: number } | null; opening: boolean } | null = null;

    constructor() {
        this.view = new BoardView(this.canvas);
        try {
            this.view.three = new View3D($<HTMLCanvasElement>('scene3d'));
        } catch (err) {
            console.warn('3D unavailable, using the 2D board', err);
            this.view.three = null;
        }
        void loadModel('mochi-cat');
        void loadModel('spooky-cats');
        void loadModel('slide-v2');
        void loadModel('moments');
        void loadModel('workshop-kit').then(() => {
            // then the other finished world kits, quietly, for the map islands, icons and accessories
            void loadModel('visitors');
            const later = () => [...KITS_READY.map((k) => `${k}-kit`), ...KITS_READY.flatMap((k) => sceneryFile(k) ?? [])].forEach((m, i) => setTimeout(() => void loadModel(m), 400 * i));
            if ('requestIdleCallback' in window) (window as unknown as { requestIdleCallback: (f: () => void) => void }).requestIdleCallback(later);
            else setTimeout(later, 800);
        });
        if (this.view.three) {
            this.stage = new MenuStage(this.view.three.renderer);
            try {
                this.thumbs = new Thumbs();
            } catch {
                this.thumbs = null;
            }
        }
        this.screens = new Screens({
            prog: this.prog,
            sfx: this.sfx,
            music: this.music,
            stage: this.stage,
            thumbs: this.thumbs,
            playLevel: (n) => this.playLevel(n),
            applySettings: () => this.applySettings(),
            leaveLevel: () => this.leaveLevel(),
            restartLevel: () => this.loadLevel(this.levelNo),
            currentLevel: () => this.levelNo,
            howToPlay: () => {
                // every lesson again: the Slide now, the other machines when their level comes
                for (const g of GUIDES) this.memory.delete(g.level);
                this.prog.guides.clear();
                this.playLevel(1);
            },
        });
        this.petting = new Petting({
            layer: $('win'),
            hint: $('petHint'),
            catAt: (x, y) => this.winCatAt(x, y),
            stroke: (i, x) => {
                this.view.three?.closeUp?.stroke(i, x);
                const fig = this.winFigures()[i];
                if (fig) {
                    fig.classList.add('petted');
                    clearTimeout(Number(fig.dataset.off));
                    fig.dataset.off = String(setTimeout(() => fig.classList.remove('petted'), 300));
                }
            },
            joy: (i) => {
                this.view.three?.closeUp?.joy(i);
                // (sleepers only purr)
                if (this.world.dest !== 'bed') this.sfx.meow(SIZES.indexOf(this.winCats[i].size), 'happy');
            },
            purr: (i) => this.sfx.purring(SIZES.indexOf(this.winCats[i].size)),
            buzz: (ms) => this.buzz(ms),
            found: () => {
                this.prog.petted = true;
                this.prog.save();
            },
            fewHearts: () => this.prog.settings.effects === 'reduced',
        });
        this.applySettings();
        this.buildStaticUi();
        this.bindInput();
        this.loadLevel(this.prog.continueLevel());
        if (this.dev) this.buildDevPanel();
        const q = new URLSearchParams(location.search);
        if (q.has('level')) this.playLevel(Number(q.get('level')) || 1);
        else if (this.dev) this.playLevel(this.prog.continueLevel());
        else this.screens.showMenu();
        onModelLoaded(() => {
            // a model just arrived: rebuild the menu scene / thumbnails with it
            this.thumbs?.invalidate();
            if (this.level) {
                this.buildShelf();
                this.buildWishes();
                this.buildTray();
                this.refreshUi();
                if (this.peek) this.paintPeek();
                this.tour?.repaint();
            }
            this.screens.paintPause();
            if (this.screens.screen === 'menu') this.stage?.showMenu();
            else if (this.screens.screen === 'map') this.screens.showMap();
            else if (this.screens.screen === 'world') this.screens.layout();
            else if (this.screens.screen === 'credits') {
                this.stage?.showCredits();
                this.screens.layout();
            }
        });
        new ResizeObserver(() => this.relayout()).observe(this.wrap);
        let last = performance.now();
        let clock = 0;
        const frame = (now: number) => {
            const dt = Math.min(0.05, (now - last) / 1000);
            this.view.three?.watchSpeed(now - last);
            last = now;
            clock += dt;
            // the menu card really pauses: the picture stays, time stands still
            if (this.screens.screen === 'game') this.update(this.screens.paused ? 0 : dt);
            else this.screens.render(clock, dt);
            requestAnimationFrame(frame);
        };
        requestAnimationFrame(frame);
    }

    // ------------------------------------------------------------------ levels

    /** Open level n on the game screen. */
    private playLevel(n: number): void {
        if (!this.prog.levelUnlocked(n)) n = this.prog.continueLevel();
        this.prog.last = n;
        this.prog.save();
        this.screens.showGame();
        this.loadLevel(n);
        const guide = GUIDES.find((g) => g.level === n);
        if (guide && !this.prog.guides.has(guide.id)) this.startTour(guide);
    }

    /** Back to the menus (placements on this level are kept in memory). */
    private leaveLevel(): void {
        this.endTour();
        if (this.mode !== 'edit') this.backToEdit();
        this.hideModals();
        this.hideTip();
        this.selected = null;
        this.refreshUi();
    }

    /** A tiny haptic tap (phones that support it; off with reduced effects or muted sound). */
    private buzz(p: number | number[]): void {
        if (this.prog.settings.effects !== 'full' || this.prog.settings.sfx <= 0) return;
        try {
            navigator.vibrate?.(p);
        } catch {
            /* not supported */
        }
    }

    /** The sound button: music and sound effects off together, whatever the sliders say. */
    private muted = false;
    private volumes = '';

    private applySettings(): void {
        const s = this.prog.settings;
        // moving a slider means wanting to hear it
        const volumes = `${s.music} ${s.sfx}`;
        if (volumes !== this.volumes) this.muted = false;
        this.volumes = volumes;
        this.sfx.setVolume(this.muted ? 0 : s.sfx);
        this.music.setVolume(this.muted ? 0 : s.music);
        this.view.fx.reduced = s.effects === 'reduced';
        this.view.reducedMotion = s.effects === 'reduced';
        if (this.view.three) this.view.three.reducedMotion = s.effects === 'reduced';
        this.updateSoundIcon();
    }

    /** "World 2 · Level 3". */
    private levelLabel(n: number): string {
        const w = worldFor(n);
        return `World ${w.number} · Level ${n - WORLD_START[w.id] + 1}`;
    }

    private loadLevel(n: number, def?: LevelDef): void {
        // (Restart keeps it: it works out what to say from the board)
        if (n !== this.levelNo) this.endTour();
        document.body.classList.toggle('firstLevel', n === 1);
        this.openingSaid = false;
        this.levelNo = n;
        this.level = def ?? WORLD_LEVELS[n - 1];
        if (def) this.prog.setHints(def.id, null); // a generated level: always a new one
        this.hintSaid = false;
        this.hintGhost = null;
        this.hideTip();
        this.wishes = []; // the last level's bubbles
        this.board = new Board(this.level);
        const world = worldFor(n);
        this.world = world;
        applyTheme(world);
        // the same song all through a world; the level loaded behind the title screen has no say
        if (this.screens.screen === 'game') this.music.play(world.id);
        if (this.view.three) {
            loadUi(world);
            void loadModel(`${world.id}-kit`);
            const scenery = sceneryFile(world.id);
            if (scenery) void loadModel(scenery);
            this.view.three.setWorld(world);
            this.view.three.setBoard(this.board);
        }
        const fixed = (this.level.fixed ?? []).map((p) => ({ ...p, fixed: true }));
        const mine = (this.memory.get(this.level.id) ?? []).map((p) => ({ ...p }));
        this.placements = [...fixed, ...mine];
        this.undoStack = [];
        this.mode = 'edit';
        this.sim = null;
        this.selected = null;
        this.armed = null;
        this.attempts = 0;
        this.doorPoke = this.board.doors.map(() => 99);
        this.view.fx.clear();
        $('levelNum').textContent = this.levelLabel(n);
        $('levelName').textContent = this.level.name;
        this.buildShelf();
        this.buildTray();
        this.hideModals();
        this.relayout();
        this.refreshUi();
        // the helper cat says the level's opening line until the first machine is picked up
        if (this.level.hint && !mine.length && !this.tour) this.say(this.level.hint, { opening: true });
    }

    /** Where the canvas sits relative to the board area (it bleeds out a little). */
    private canvasOff = { x: 0, y: 0 };

    /** Shrink long names onto one line so the header (and the board) never changes height. */
    private fitTitle(): void {
        const el = $('levelName');
        el.style.fontSize = '';
        requestAnimationFrame(() => {
            let fs = parseFloat(getComputedStyle(el).fontSize);
            while (el.scrollWidth > el.parentElement!.clientWidth && fs > 12) {
                fs -= 1;
                el.style.fontSize = `${fs}px`;
            }
        });
    }

    /** `roomTop`: how far the board moves down so a top-row goal's bubble fits above it. */
    private relayout(roomTop = 0): void {
        this.fitTitle();
        const r = this.wrap.getBoundingClientRect();
        // The canvas bleeds into the page's side padding so cats at the doors are never cut off.
        // It also reaches up over the shelf, so tall cats waiting at a top door keep their ears.
        const bleed = Math.max(0, Math.min(10, (window.innerWidth - r.width) / 2));
        const bleedTop = Math.max(0, Math.min(36, r.top - $('shelf').getBoundingClientRect().top));
        this.canvasOff = { x: bleed, y: bleedTop };
        this.canvas.style.left = `${-bleed}px`;
        this.canvas.style.top = `${-bleedTop}px`;
        this.canvas.style.width = `${r.width + bleed * 2}px`;
        this.canvas.style.height = `${r.height + bleedTop}px`;
        this.view.layout(this.board, r.width + bleed * 2, r.height + bleedTop, bleed, bleedTop, roomTop);
        const cr = this.canvas.getBoundingClientRect();
        this.view.pageX = cr.left;
        this.view.pageY = cr.top;
        this.view.three?.layout(window.innerWidth, window.innerHeight, { ox: cr.left + this.view.ox, oy: cr.top + this.view.oy, Sx: this.view.Sx, Sy: this.view.Sy, low: $('controls').getBoundingClientRect().top + 20 });
        if (document.body.classList.contains('won')) this.view.three?.moveCloseUp(this.winSpot());
        if (this.orderOf) this.view.three?.moveOrder(this.orderRows(this.orderOf));
        this.paintBox();
        const short = !this.wishes.length || this.wishS !== this.view.S ? this.buildWishes() : this.placeWishBubbles();
        if (short > 1 && roomTop < 80) return this.relayout(roomTop + short);
        this.placeToolbar();
        this.placePeek();
        this.placeRailMsg();
    }

    /** Save finished levels and settings. */
    private saveProgress(): void {
        this.prog.save();
    }

    // ------------------------------------------------------------------ static UI

    private buildStaticUi(): void {
        $('btnLevels').innerHTML = `${ICONS.burger}<small>Menu</small>`;
        $('btnHint').innerHTML = `${ICONS.bulb}<i class="hintsLeft"></i>`;
        $('btnUndo').querySelector('span')!.innerHTML = ICONS.undo;
        $('btnReset').querySelector('span')!.innerHTML = ICONS.reset;
        this.bin.innerHTML = ICONS.trash;
        this.updateSoundIcon();
    }

    private updateSoundIcon(): void {
        const { music, sfx } = this.prog.settings;
        const off = this.muted || (music <= 0 && sfx <= 0);
        const b = $<HTMLButtonElement>('btnSound');
        b.innerHTML = off ? ICONS.soundOff : ICONS.soundOn;
        b.title = off ? 'Sound is off' : 'Sound is on';
        b.setAttribute('aria-label', b.title);
    }

    /** Cats are drawn at their real proportions: size is half of what an order is about. */
    private static readonly CAT_PX = { small: 0.74, medium: 1, large: 1.26 };

    /** S / M / L mean nothing without a machine that changes sizes. */
    private showsSizes(): boolean {
        return usesSizes(this.level);
    }

    private catFigure(c: CatAttrs, px: number, mood: Mood | null): HTMLElement {
        const fig = document.createElement('figure');
        fig.appendChild(this.catIcon(c, Math.round(px * Game.CAT_PX[c.size]), mood));
        fig.setAttribute('role', 'img');
        fig.setAttribute('aria-label', describeCat(c, this.showsSizes()));
        if (this.showsSizes()) {
            const s = document.createElement('i');
            s.className = 'sizeTag';
            s.textContent = c.size[0].toUpperCase();
            fig.appendChild(s);
        }
        return fig;
    }

    /** The shelf above the board: every cat that will come in, in order, grouped by start spot. */
    private buildShelf(): void {
        const row = $('shelfCats');
        row.innerHTML = '';
        const multi = this.board.doors.length > 1;
        const px = this.short() ? 50 : 64;
        this.board.doors.forEach((d, di) => {
            const group = document.createElement('div');
            group.className = 'shelfGroup';
            d.cats.forEach((c, i) => {
                const fig = this.catFigure(c, px, null);
                fig.dataset.door = String(di);
                fig.dataset.nth = String(i);
                group.appendChild(fig);
            });
            if (multi) {
                const tag = document.createElement('i');
                tag.className = 'startTag';
                tag.style.setProperty('--c', d.isPad ? PAD_COLORS[di % PAD_COLORS.length] : '#ffcf8a');
                tag.title = d.isPad ? 'starts on a cushion' : 'comes in through a door';
                group.appendChild(tag);
            }
            row.appendChild(group);
        });
        const art = $<HTMLCanvasElement>('shelfArt');
        const w = Math.min($('shelf').clientWidth, Math.max(170, row.offsetWidth + 60));
        art.classList.toggle('plain', !this.thumbs);
        if (this.thumbs) paintShelf(art, this.thumbs, this.world, w);
        else art.style.width = `${w}px`;
    }

    private short(): boolean {
        return window.innerHeight <= 700;
    }

    /** Goal cats exaggerate their sizes a little more than the real ones. */
    private static readonly PEEK_SIZE = { small: 0.7, medium: 1, large: 1.34 };

    /** One goal cat behind the letter bar: `body` is how wide a medium cat is, in px. */
    private peeker(c: CatAttrs, body: number, bar: number): HTMLElement {
        const fig = document.createElement('figure');
        const k = Game.PEEK_SIZE[c.size];
        const unit = (body / PEEK.body) * k; // px per cat-unit
        const shot = this.thumbs?.peek(c);
        const add = (cv: HTMLCanvasElement, size: number, under: number, cls: string) => {
            // `under`: how far the picture reaches below the top of the bar
            cv.className = cls;
            cv.style.bottom = `${bar - under}px`;
            cv.style.marginLeft = `${-size / 2}px`;
            if (cls === 'cat') cv.style.clipPath = `inset(0 0 ${Math.max(0, under - bar * 0.6)}px 0)`;
            fig.appendChild(cv);
        };
        if (shot) {
            const size = Math.round(PEEK.frame * unit);
            const under = size / 2 - PEEK.ledge * unit;
            for (const [cls, src] of [['cat', shot.cat], ['paws', shot.paws]] as const) {
                const cv = document.createElement('canvas');
                blit(cv, src, size);
                add(cv, size, under, cls);
            }
        } else {
            const size = Math.round(body * 1.25 * k);
            add(catPreviewCanvas(c, size, 'happy'), size, size * 0.12, 'cat');
        }
        fig.style.width = `${Math.round(body * k * (c.fluffy ? 1.14 : 1.02))}px`;
        // up to its ears, or to what it wears on its head
        const g = c.gear ?? [];
        const hat = g.includes('crown') ? 0.24 : g.includes('antenna') ? 0.26 : c.form === 'robot' ? 0.2 : g.includes('armour') ? 0.1 : 0;
        fig.style.height = `${Math.round(bar + unit * (0.5 + (c.fluffy ? 0.04 : 0) + hat) + 6)}px`;
        return fig;
    }

    /** What each delivery spot wants: its cats popping out over a plate with their size letters (no plate when there is nothing to write). Returns what `placeWishBubbles` does. */
    private buildWishes(): number {
        const layer = $('wishes');
        layer.innerHTML = '';
        this.wishes = [];
        this.wishS = this.view.S;
        for (const b of this.board.boxes) {
            const el = document.createElement('div');
            el.className = 'wish';
            el.dataset.box = b.id;
            el.style.setProperty('--c', BOX_TAG_COLORS[b.index % BOX_TAG_COLORS.length]);
            // every cat it waits for, also when some look the same
            const all = b.wants.flatMap((w) => Array.from({ length: w.count }, () => w));
            const body = Math.max(26, Math.min(38, this.view.S * 0.56)) * (all.length > 3 ? 0.7 : all.length > 2 ? 0.84 : all.length > 1 ? 0.92 : 1);
            const sizes = this.showsSizes();
            // no sizes and nobody fluffy: no plate, the paws hold the bubble's edge
            const plain = !sizes && b.wants.every((w) => !w.fluffy);
            const tip = Math.round(Math.max(17, body * 0.56));
            const bar = plain ? 5 : tip;
            el.style.setProperty('--bar', `${bar}px`);
            const row = document.createElement('div');
            row.className = 'wishCats';
            if (all.length > 3) row.classList.add('crowd');
            all.forEach((w, i) => {
                const fig = this.peeker({ color: w.color, size: w.size, fluffy: w.fluffy, form: w.form, gear: w.gear }, body, bar);
                const label = document.createElement('b');
                label.textContent = sizes ? w.size[0].toUpperCase() : '';
                if (w.fluffy) {
                    label.appendChild(this.fluffMark(sizes ? w.size : null, bar, all.length > 1 ? 0 : parseFloat(fig.style.width)));
                    // the small cat's column is narrow: the letters after it move over a little
                    if (sizes && i > 0) label.style.translate = `${Math.round(bar * 0.17)}px`;
                }
                fig.appendChild(label);
                if (sizes && w.fluffy && all.length > 1) fig.style.minWidth = `${Math.round(bar * (w.size === 'medium' ? 1.95 : 1.65))}px`;
                row.appendChild(fig);
            });
            const tag = document.createElement('span');
            tag.className = 'tag';
            tag.textContent = b.id;
            el.append(row, tag);
            el.setAttribute('role', 'img');
            el.setAttribute('aria-label', `${this.world.destName} ${b.id} wants ${b.wants.map((w) => `${w.count} ${describeCat(w, sizes)}`).join(', ')}`);
            layer.appendChild(el);
            const w = Math.max(Math.round(tip * 1.8), Math.round(row.offsetWidth + 8));
            const h = Math.round(row.offsetHeight);
            el.style.width = `${w}px`;
            el.style.height = `${h}px`;
            this.wishes.push({ box: b.id, el, bar, tip, plain, w, h });
        }
        return this.placeWishBubbles();
    }

    /** "Make this one fluffy": a tiny Fluffifier beside the size letter, fitted to the room the plate has. */
    private fluffMark(size: CatAttrs['size'] | null, bar: number, room: number): HTMLCanvasElement {
        const c = document.createElement('canvas');
        c.className = 'fluffMark';
        const letter = size ? bar * { small: 0.56, medium: 0.8, large: 0.5 }[size] : 0;
        const px = Math.round(Math.max(bar * 0.86, Math.min(bar * 1.12, room - letter - 4)));
        this.paintMachineIcon(c, { type: 'fluff', dir: 0 }, px, true);
        return c;
    }

    /** A tile's rectangle in board-area coordinates. */
    private tileRect(x: number, y: number): Rect {
        const c = this.view.cellCenter(x, y);
        return { x: c.x - this.canvasOff.x - this.view.Sx / 2, y: c.y - this.canvasOff.y - this.view.Sy / 2, w: this.view.Sx, h: this.view.Sy };
    }

    /** What a floating bubble should stay off. */
    private boardAvoid(): Avoid[] {
        const b = this.board;
        const out: Avoid[] = [];
        const add = (x: number, y: number, cost: number) => b.inside(x, y) && out.push({ ...this.tileRect(x, y), cost });
        for (let y = 0; y < b.h; y++) {
            for (let x = 0; x < b.w; x++) {
                if (b.tiles[y][x] === 'crate') add(x, y, 2.5);
                else if (b.tiles[y][x] === 'puddle') add(x, y, 1.6);
            }
        }
        for (const d of b.doors) {
            add(d.x, d.y, 16);
            if (d.isPad) add(d.ox, d.oy, 16);
            else add(d.x + DX[d.dir], d.y + DY[d.dir], 6); // the start arrow
        }
        for (const q of b.boxes) add(q.x, q.y, 8);
        return out;
    }

    /**
     * A bubble keeps its place for the whole level (one that jumps aside looks like a blocked
     * tile). When something is under it, it goes see-through instead.
     */
    private fadeWishes(): void {
        const under: Rect[] = [...this.peekRects];
        const tile = (p: { x: number; y: number }) => under.push(this.tileRect(p.x, p.y));
        if (this.mode === 'edit') {
            this.placements.filter((p) => p !== this.drag?.from || !this.drag?.active).forEach(tile);
            if (this.hintGhost) tile(this.hintGhost);
        } else (this.sim?.outcome.fails ?? []).filter((q) => q.cat !== undefined && !this.board.boxes.some((b) => b.x === q.x && b.y === q.y)).forEach(tile);
        const aim = this.mode === 'edit' && this.hover ? this.tileRect(this.hover.x, this.hover.y) : null;
        const covers = (r: Rect, q: Rect, part: number) => {
            const w = Math.min(r.x + r.w, q.x + q.w) - Math.max(r.x, q.x);
            const h = Math.min(r.y + r.h, q.y + q.h) - Math.max(r.y, q.y);
            return w > 0 && h > 0 && w * h > Math.min(r.w * r.h, q.w * q.h) * part;
        };
        for (const w of this.wishes) {
            if (!w.at) continue;
            const at = w.at;
            const over = under.some((q) => covers(at, q, 0.14));
            const aimed = !!aim && covers(at, aim, 0.14);
            w.el.classList.toggle('over', over);
            w.el.classList.toggle('aimed', aimed);
        }
    }

    /** Puts every bubble at its spot. Returns how many px the highest one is short of room at the top. */
    private placeWishBubbles(): number {
        if (!this.wishes.length) return 0;
        const spots = this.wishes.map((w) => {
            const b = this.board.boxes.find((q) => q.id === w.box)!;
            return { spot: this.tileRect(b.x, b.y), w: w.w, h: w.h, reach: Math.max(0, w.w / 2 - w.tip * 0.7) };
        });
        // (its top edge stays clear of the shelf's IN sign)
        const area = { x: 3, y: 3, w: this.wrap.clientWidth - 6, h: this.wrap.clientHeight - 7 };
        // a bubble stays all level, so hiding an obstacle or a puddle (the cheap ones) counts double
        const avoid = this.boardAvoid().map((q) => (q.cost < 3 ? { ...q, cost: q.cost * 2 } : q));
        const at = placeWishes(spots, avoid, area);
        let short = 0;
        this.bubbleBelow = new Set(this.wishes.filter((_, i) => at[i].below).map((w) => w.box));
        this.wishes.forEach((w, i) => {
            const { r, below } = at[i];
            const s = spots[i].spot;
            w.at = r;
            short = Math.max(short, area.y - r.y);
            w.el.style.transform = `translate(${r.x}px, ${r.y}px)`;
            // the tail ends in the middle of the spot
            const mid = s.y + s.h * (below ? 0.53 : 0.47);
            const art = bubbleArt(w.w, w.h, w.bar, w.tip, s.x + s.w / 2 - r.x, below ? r.y - mid : mid - r.y - r.h, below, w.plain);
            if (art.back + art.front !== w.art) {
                w.art = art.back + art.front;
                w.el.querySelectorAll(':scope > svg').forEach((e) => e.remove());
                w.el.insertAdjacentHTML('afterbegin', w.art);
            }
        });
        this.fadeWishes();
        return Math.ceil(short);
    }

    /** The toolbox picture behind the tray. */
    private paintBox(): void {
        const art = $<HTMLCanvasElement>('boxArt');
        art.classList.toggle('plain', !this.thumbs);
        if (!this.thumbs) return;
        const tray = $('tray').offsetHeight;
        const w = $('bottom').offsetWidth + 12;
        const n = Math.max(1, this.level.tray.length);
        paintToolbox(art, this.thumbs, this.world, w, tray, n);
        art.style.top = `${$('tray').offsetTop - BOX_TOP}px`;
    }

    private buildTray(): void {
        const tray = $('tray');
        tray.innerHTML = '';
        tray.style.setProperty('--n', String(Math.max(1, this.level.tray.length)));
        // Many machine types: narrower cards so they all fit on a phone (the tray's height never
        // changes). From 7 types the names go and the distinct machine shapes speak for themselves.
        const n = this.level.tray.length;
        tray.classList.toggle('five', n === 5);
        tray.classList.toggle('many', n >= 6);
        tray.classList.toggle('lots', n >= 7);
        for (const item of this.level.tray) {
            const def = COMPONENTS[item.type];
            const b = document.createElement('button');
            b.className = 'trayCard';
            b.dataset.item = String(this.level.tray.indexOf(item));
            b.style.setProperty('--accent', def.accent);
            const label = machineName(this.world, item.type, def.name);
            b.title = def.blurb;
            b.setAttribute('aria-label', `${label}: ${def.blurb}`);
            const icon = document.createElement('canvas');
            this.paintMachineIcon(icon, { ...this.pieceFor(item), dir: ICON_DIR }, this.short() ? 40 : 50);
            b.appendChild(icon);
            const name = document.createElement('span');
            name.className = 'name';
            name.textContent = label;
            b.appendChild(name);
            const count = document.createElement('span');
            count.className = 'count';
            b.appendChild(count);
            b.addEventListener('pointerdown', (e) => this.onTrayDown(e, item));
            tray.appendChild(b);
        }
        this.paintBox();
    }

    private paintMachineIcon(c: HTMLCanvasElement, piece: Piece, px: number, tiny = false): void {
        const dpr = Math.min(3, window.devicePixelRatio || 1);
        c.width = Math.round(px * dpr);
        c.height = Math.round(px * dpr);
        c.style.width = `${px}px`;
        c.style.height = `${px}px`;
        const shot = this.thumbs?.machine(piece, this.world, this.world.theme.accent, tiny);
        if (shot) {
            blit(c, shot, px);
            return;
        }
        const ctx = c.getContext('2d')!;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, px, px);
        const S = px * 0.78;
        drawMachine(ctx, px / 2, px / 2 + px * 0.08, S, { type: piece.type, dir: piece.dir, color: piece.color, t: 0.3, pair: piece.pair });
    }

    /** A cat icon: a render of the real 3D cat once it has loaded, else the 2D drawing. */
    private catIcon(a: CatAttrs, px: number, mood: Mood | null = null): HTMLCanvasElement {
        const shot = this.thumbs?.cat(a, mood);
        if (!shot) return catPreviewCanvas(a, px, mood);
        const c = document.createElement('canvas');
        if (a.fluffy) {
            // the fur sticks out past the usual frame: same cat size, same room in the row
            const big = Math.round(px * FLUFF_ROOM);
            blit(c, shot, big);
            c.style.margin = `${px - big}px ${(px - big) / 2}px 0`;
        } else blit(c, shot, px);
        return c;
    }

    /** A fresh piece as it comes out of a tray slot. */
    private pieceFor(item: TrayItem): Piece {
        return {
            type: item.type,
            // fresh pieces face right (east): a Slide pointing down at the paw button read as "press here"
            dir: item.dir ?? 0,
            color: undefined, // Paint Booths start unset: the player picks the colour
            pair: item.type === 'teleporter' ? item.pair ?? 0 : undefined,
        };
    }

    /** Pieces left in a tray slot (teleporters count per pair). */
    private remaining(item: TrayItem): number {
        const same = (p: Placement) => !p.fixed && p.type === item.type && (item.type !== 'teleporter' || (p.pair ?? 0) === (item.pair ?? 0));
        return item.count - this.placements.filter(same).length;
    }

    /** Sync buttons, tray counts, toolbar and banners with the current state. */
    private refreshUi(): void {
        const editing = this.mode === 'edit';
        const mine = this.placements.filter((p) => !p.fixed).length;
        document.querySelectorAll<HTMLButtonElement>('.trayCard').forEach((b) => {
            const item = this.level.tray[Number(b.dataset.item)];
            const n = this.remaining(item);
            b.querySelector('.count')!.textContent = `×${n}`;
            b.classList.toggle('empty', n <= 0);
            b.classList.toggle('armed', this.armed === item);
            b.classList.toggle('nudge', editing && mine === 0 && n > 0);
            b.disabled = !editing;
        });
        const play = $<HTMLButtonElement>('btnPlay');
        const pawState = editing ? 'play' : this.mode === 'run' ? 'stop' : 'retry';
        play.title = editing ? 'Play (Space)' : this.mode === 'run' ? 'Stop (Space)' : 'Back to building (Space)';
        play.setAttribute('aria-label', editing ? 'Play' : this.mode === 'run' ? 'Stop' : 'Retry');
        play.classList.toggle('stop', pawState === 'stop');
        play.classList.toggle('retry', pawState === 'retry');
        const bulb = $<HTMLButtonElement>('btnHint');
        const hints = this.hintsLeft();
        bulb.disabled = !editing;
        bulb.classList.toggle('none', hints === 0);
        bulb.querySelector('.hintsLeft')!.textContent = String(hints);
        bulb.title = hints === 1 ? 'Hint (1 left)' : `Hint (${hints} left)`;
        bulb.setAttribute('aria-label', bulb.title);
        const allPlaced = this.level.tray.every((t) => this.remaining(t) === 0);
        play.classList.toggle('ready', editing && allPlaced);
        $<HTMLButtonElement>('btnUndo').disabled = !editing || this.undoStack.length === 0;
        $<HTMLButtonElement>('btnReset').disabled = !editing || mine === 0;
        $('btnSpeed').querySelector('.speedLbl')!.textContent = `${this.speed}×`;
        document.body.classList.toggle('running', !editing);
        const failed = this.mode === 'result' && !!this.sim && !this.sim.outcome.success;
        document.body.classList.toggle('failed', failed);
        $('railMsg').classList.toggle('hidden', !failed);
        $('pawLabel').classList.toggle('hidden', !failed);
        const w = $('wishes').classList;
        w.toggle('away', this.mode === 'run' || (this.mode === 'result' && !failed));
        w.toggle('faint', editing && (!!this.drag?.active || !!this.armed));
        this.fadeWishes();
        this.updateOrderChecks();
        this.renderToolbar();
    }

    /** Shelf cats leave as they set off; after a failed run the unhappy spots say so. */
    private updateOrderChecks(): void {
        const running = !!this.sim && this.mode !== 'edit';
        document.querySelectorAll<HTMLElement>('#shelfCats figure').forEach((fig) => {
            let gone = false;
            // (a failed run brings them back for another go)
            if (running && !(this.mode === 'result' && !this.sim!.outcome.success)) {
                const d = this.board.doors[Number(fig.dataset.door)];
                const mine = this.sim!.cats.filter((c) => c.parent === null && c.moves[0]?.fx === d.ox && c.moves[0]?.fy === d.oy).sort((a, b) => a.t0 - b.t0);
                const c = mine[Number(fig.dataset.nth)];
                gone = !!c && c.t0 <= this.runT;
            }
            fig.classList.toggle('gone', gone);
        });
        for (const w of this.wishes) {
            let ok = false;
            let bad = false;
            if (running && this.mode === 'result') {
                const box = this.board.boxes.find((b) => b.id === w.box)!;
                const got = this.sim!.events.filter((e) => e.type === 'deliver' && e.box === w.box).length;
                const wrong = this.sim!.events.some((e) => e.type === 'wrong' && e.box === w.box);
                ok = !wrong && got >= box.wants.reduce((n, q) => n + q.count, 0);
                bad = !ok;
            }
            w.el.classList.toggle('ok', ok);
            w.el.classList.toggle('bad', bad);
        }
    }

    // ------------------------------------------------------------------ toolbar (selected machine)

    private renderToolbar(): void {
        const tb = this.toolbar;
        const p = this.selected;
        if (!p || this.mode !== 'edit' || p.fixed || this.drag?.active) {
            tb.classList.add('hidden');
            this.bin.classList.add('hidden');
            return;
        }
        const def = COMPONENTS[p.type];
        tb.innerHTML = '';
        const btn = (html: string, title: string, fn: () => void, cls = '') => {
            const b = document.createElement('button');
            b.className = `tbBtn ${cls}`;
            b.innerHTML = html;
            b.title = title;
            b.addEventListener('pointerdown', (e) => e.stopPropagation());
            b.addEventListener('click', (e) => {
                e.stopPropagation();
                fn();
            });
            tb.appendChild(b);
            return b;
        };
        if (def.rotations) btn(ICONS.rotate, 'Rotate (R)', () => this.rotate(p));
        if (def.rotations === 4) btn(ICONS.flip, 'Flip (F)', () => this.flip(p), 'flip');
        if (def.colorable) {
            // The palette: this world's colours, the chosen one ticked. Nothing is pre-picked or suggested.
            const pal = document.createElement('div');
            pal.className = 'palette';
            if (!p.color) pal.classList.add('unset');
            for (const c of this.paintColors()) {
                const b = btn(p.color === c ? ICONS.check : '', `Paint ${COLOR_LABEL[c].toLowerCase()}`, () => this.setColor(p, c), `swatch sw-${c}`);
                b.style.setProperty('--sw', PAINT_SWATCH[c]);
                b.classList.toggle('on', p.color === c);
                b.setAttribute('aria-pressed', String(p.color === c));
                pal.appendChild(b);
            }
            tb.appendChild(pal);
        }
        if (def.formable) {
            // Spell picker: vampire / ghost / skeleton, nothing chosen until the player taps one.
            const pal = document.createElement('div');
            pal.className = 'palette spells';
            if (!p.form) pal.classList.add('unset');
            for (const f of SPOOKY_FORMS) {
                // the cat it makes, the chosen one ticked
                const b = btn(`${this.thumbs?.ready ? '' : `<i class="spellFace">${SPELL_FACE[f]}</i>`}${p.form === f ? `<i class="spellOn">${ICONS.check}</i>` : ''}`, `Make a ${FORM_LABEL[f].toLowerCase()} cat`, () => this.setForm(p, f), `swatch spell sp-${f}`);
                if (this.thumbs?.ready) b.prepend(this.catIcon({ color: 'white', size: 'medium', form: f }, 40));
                b.style.setProperty('--sw', SPELL_HEX[f]);
                b.classList.toggle('on', p.form === f);
                b.setAttribute('aria-pressed', String(p.form === f));
                pal.appendChild(b);
            }
            tb.appendChild(pal);
        }
        // removing sits on the machine itself, away from the choices
        this.bin.classList.remove('hidden');
        tb.classList.toggle('hidden', !tb.childElementCount);
        this.placeToolbar();
    }

    private placeToolbar(): void {
        const p = this.selected;
        if (!p || this.bin.classList.contains('hidden')) return;
        // canvas coordinates -> board-area (wrap) coordinates
        const cc = this.view.cellCenter(p.x, p.y);
        const c = { x: cc.x - this.canvasOff.x, y: cc.y - this.canvasOff.y };
        const S = this.view.S;
        const W = this.wrap.clientWidth;
        this.bin.style.left = `${Math.min(W - 16, c.x + S * 0.42)}px`;
        this.bin.style.top = `${c.y + S * 0.4}px`;
        if (this.toolbar.classList.contains('hidden')) return;
        const w = this.toolbar.offsetWidth;
        const h = this.toolbar.offsetHeight;
        let top = c.y - S * 0.62 - h - 10;
        const below = top < -8;
        if (below) top = c.y + S * 0.78 + 10;
        const left = Math.max(2, Math.min(W - w - 2, c.x - w / 2));
        this.toolbar.style.left = `${left}px`;
        this.toolbar.style.top = `${top}px`;
        // the tail always points at the machine
        this.toolbar.classList.toggle('below', below);
        this.toolbar.style.setProperty('--tail', `${Math.max(22, Math.min(w - 22, c.x - left))}px`);
    }

    // ------------------------------------------------------------------ editing actions

    private snapshot(): void {
        this.undoStack.push(this.placements.filter((p) => !p.fixed).map((p) => ({ ...p })));
        if (this.undoStack.length > 60) this.undoStack.shift();
    }

    private changed(): void {
        // The board changed: old hint bubbles are stale. The outline stays until something is put on it.
        this.hideTip();
        this.calmTray();
        this.hintSaid = false;
        this.openingSaid = false;
        const ghost = this.hintGhost;
        if (ghost && this.placements.some((p) => p.x === ghost.x && p.y === ghost.y)) this.hintGhost = null;
        this.memory.set(
            this.level.id,
            this.placements.filter((p) => !p.fixed).map((p) => ({ ...p })),
        );
        this.refreshUi();
    }

    private canPlace(x: number, y: number, ignore: Placement | null): boolean {
        return this.board.buildable(x, y) && !this.placements.some((p) => p !== ignore && p.x === x && p.y === y);
    }

    private placeNew(piece: Piece, x: number, y: number): void {
        this.snapshot();
        const p: Placement = { type: piece.type, x, y, dir: piece.dir, color: piece.color };
        if (piece.form) p.form = piece.form;
        if (piece.pair !== undefined) p.pair = piece.pair;
        this.placements.push(p);
        this.selected = p;
        this.sfx.place();
        this.buzz(8);
        const c = this.view.cellCenter(x, y);
        this.view.fx.dust(c.x, c.y + this.view.S * 0.3, this.view.S);
        if (this.armed && this.remaining(this.armed) <= 0) this.armed = null;
        this.changed();
        // First Paint Booth of the game: a tiny nudge to open the palette (no colour suggested).
        if (p.type === 'paint' && !p.color && !this.paintTipShown && !this.level.hint?.toLowerCase().includes('pick a colour')) {
            this.paintTipShown = true;
            this.say('Pick a colour for your kitty!');
        }
        if (p.type === 'converter' && !p.form && !this.spellTipShown && !this.level.hint?.toLowerCase().includes('pick')) {
            this.spellTipShown = true;
            this.say('Tap the brew and pick a spell!');
        }
    }

    private spellTipShown = false;

    /** Colours the Paint Booth offers on this level (the world's palette). */
    private paintColors(): CatColor[] {
        return this.level.palette ?? this.world.palette ?? CLASSIC_COLORS;
    }

    private setForm(p: Placement, f: CatForm): void {
        if (p.form === f) return;
        this.snapshot();
        p.form = f;
        this.sfx.form(f);
        const cc = this.view.cellCenter(p.x, p.y);
        this.view.fx.puff(cc.x, cc.y - this.view.S * 0.2, SPELL_HEX[f], this.view.S, 6);
        this.changed();
    }

    /** The "pick a colour" tip shows once per game session. */
    private paintTipShown = false;

    private rotate(p: Placement): void {
        const def = COMPONENTS[p.type];
        if (!def.rotations || p.fixed) return;
        this.snapshot();
        p.dir = def.rotations === 2 ? (((p.dir + 1) % 2) as Dir) : rotCW(p.dir);
        this.sfx.rotate();
        this.changed();
    }

    /** Turn a directional machine around (arrows point the other way). */
    private flip(p: Placement): void {
        const def = COMPONENTS[p.type];
        if (def.rotations !== 4 || p.fixed) return;
        this.snapshot();
        p.dir = opposite(p.dir);
        this.sfx.rotate();
        this.changed();
    }

    private setColor(p: Placement, c: CatColor): void {
        if (p.color === c) return;
        this.snapshot();
        p.color = c;
        this.sfx.rotate();
        const cc = this.view.cellCenter(p.x, p.y);
        this.view.fx.puff(cc.x, cc.y - this.view.S * 0.2, PAINT_SWATCH[c], this.view.S, 6);
        this.changed();
    }

    private cycleColor(p: Placement): void {
        if (COMPONENTS[p.type].formable) {
            const i = p.form ? SPOOKY_FORMS.indexOf(p.form) : -1;
            this.setForm(p, SPOOKY_FORMS[(i + 1) % SPOOKY_FORMS.length]);
            return;
        }
        const cols = this.paintColors();
        const i = p.color ? cols.indexOf(p.color) : -1;
        this.setColor(p, cols[(i + 1) % cols.length]);
    }

    private removePlacement(p: Placement): void {
        if (p.fixed) return;
        this.snapshot();
        this.placements = this.placements.filter((q) => q !== p);
        if (this.selected === p) this.selected = null;
        this.sfx.remove();
        const c = this.view.cellCenter(p.x, p.y);
        this.view.fx.puff(c.x, c.y, '#ffffff', this.view.S, 6);
        this.changed();
    }

    private undo(): void {
        if (this.mode !== 'edit') return;
        const prev = this.undoStack.pop();
        if (!prev) return;
        this.placements = [...this.placements.filter((p) => p.fixed), ...prev];
        this.selected = null;
        this.sfx.remove();
        this.changed();
    }

    private resetBoard(): void {
        if (this.mode !== 'edit') return;
        if (!this.placements.some((p) => !p.fixed)) return;
        this.snapshot();
        this.placements = this.placements.filter((p) => p.fixed);
        this.selected = null;
        this.armed = null;
        this.sfx.remove();
        this.view.fx.puff(this.view.ox + (this.board.w * this.view.Sx) / 2, this.view.oy + (this.board.h * this.view.Sy) / 2, '#ffffff', this.view.S, 14);
        this.changed();
    }

    // ------------------------------------------------------------------ input

    private bindInput(): void {
        // The paw: squash on press, spring back on release, boop.
        const paw = $<HTMLButtonElement>('btnPlay');
        paw.addEventListener('pointerdown', () => {
            paw.classList.remove('boing');
            paw.classList.add('pressed');
        });
        const release = () => {
            if (!paw.classList.contains('pressed')) return;
            paw.classList.remove('pressed');
            void paw.offsetWidth; // restart the spring animation
            paw.classList.add('boing');
        };
        paw.addEventListener('pointerup', release);
        paw.addEventListener('pointerleave', release);
        paw.addEventListener('pointercancel', release);
        paw.addEventListener('animationend', () => paw.classList.remove('boing'));
        paw.addEventListener('click', () => {
            this.sfx.unlock();
            if (this.mode === 'edit') this.play();
            else {
                this.sfx.boop();
                this.backToEdit();
            }
        });
        $('btnHint').addEventListener('click', () => this.giveHint());
        $('btnUndo').addEventListener('click', () => this.undo());
        $('btnReset').addEventListener('click', () => this.resetBoard());
        $('btnSpeed').addEventListener('click', () => {
            this.speed = this.speed === 1 ? 2 : this.speed === 2 ? 3 : 1;
            this.sfx.tap();
            this.refreshUi();
        });
        $('btnSound').addEventListener('click', () => {
            this.sfx.unlock();
            this.muted = !this.muted;
            this.applySettings();
            this.sfx.tap();
        });
        // the bin sits on the machine, so dragging from it must drag the machine, not grab the bin
        this.bin.addEventListener('pointerdown', (e) => {
            e.preventDefault();
            e.stopPropagation();
            const p = this.selected;
            if (!p || p.fixed || this.mode !== 'edit') return;
            this.drag = { piece: { type: p.type, dir: p.dir, color: p.color, pair: p.pair }, from: p, sx: e.clientX, sy: e.clientY, active: false, pointerId: e.pointerId, touch: e.pointerType !== 'mouse', bin: true };
        });
        this.bin.addEventListener('click', () => {
            if (this.selected) this.removePlacement(this.selected);
        });
        $('btnLevels').addEventListener('click', () => {
            this.sfx.tap();
            this.screens.openPause();
        });
        $('btnNext').addEventListener('click', () => {
            this.sfx.boop();
            const n = this.levelNo + 1;
            if (this.worldJustDone) {
                this.worldJustDone = false;
                this.leaveLevel();
                this.screens.worldComplete(this.world);
                return;
            }
            // the end of a world (played again) goes back to the map
            if (n > CAMPAIGN_SIZE || worldFor(n) !== worldFor(this.levelNo)) {
                this.leaveLevel();
                this.screens.showMap();
                return;
            }
            this.playLevel(n);
        });

        this.canvas.addEventListener('pointerdown', (e) => this.onBoardDown(e));
        $('order').addEventListener('close', () => this.closeOrder());
        $('order').addEventListener('pointerdown', (e) => {
            e.preventDefault();
            // (not the second tap of a double tap)
            if (performance.now() - this.orderAt > 250) this.closeOrder();
        });
        window.addEventListener('pointermove', (e) => this.onMove(e));
        window.addEventListener('pointerup', (e) => this.onUp(e));
        window.addEventListener('pointercancel', () => this.cancelDrag());
        window.addEventListener('keydown', (e) => this.onKey(e));
        document.addEventListener('pointerdown', () => this.sfx.unlock(), { capture: true });
    }

    private onKey(e: KeyboardEvent): void {
        // menus and open cards: only Escape (one step back); the game shortcuts are for the board
        if (this.screens.screen !== 'game' || document.querySelector('.modal.fixed:not(.hidden)')) {
            if (e.key !== 'Escape') return;
            if (!$('pause').classList.contains('hidden')) $('btnResume').click();
            else this.screens.back();
            return;
        }
        if (this.orderOf) {
            if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') {
                this.closeOrder();
                e.preventDefault();
            }
            return;
        }
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
            this.undo();
            e.preventDefault();
            return;
        }
        if (e.key === ' ' || e.key === 'Enter') {
            if (!$('win').classList.contains('hidden')) {
                $('btnNext').click();
            } else if (this.mode === 'edit') this.play();
            else this.backToEdit();
            e.preventDefault();
            return;
        }
        if (e.key === 'Escape') {
            if (this.mode === 'edit' && !this.selected && !this.armed) return this.screens.back();
            if (this.mode !== 'edit') this.backToEdit();
            this.selected = null;
            this.armed = null;
            this.refreshUi();
            return;
        }
        if (this.mode !== 'edit' || !this.selected) return;
        if (e.key === 'r' || e.key === 'R') this.rotate(this.selected);
        if (e.key === 'f' || e.key === 'F') this.flip(this.selected);
        if (e.key === 'c' || e.key === 'C') if (isConfigurable(this.selected.type)) this.cycleColor(this.selected);
        if (e.key === 'Delete' || e.key === 'Backspace') this.removePlacement(this.selected);
    }

    private localPoint(e: PointerEvent): { x: number; y: number } {
        const r = this.canvas.getBoundingClientRect();
        return { x: e.clientX - r.left, y: e.clientY - r.top };
    }

    private onTrayDown(e: PointerEvent, item: TrayItem): void {
        e.preventDefault();
        if (this.mode !== 'edit') return;
        if (this.remaining(item) <= 0) {
            this.sfx.deny();
            return;
        }
        this.drag = {
            piece: this.pieceFor(item),
            from: null,
            sx: e.clientX,
            sy: e.clientY,
            active: false,
            pointerId: e.pointerId,
            touch: e.pointerType !== 'mouse',
            item,
        };
    }

    private onBoardDown(e: PointerEvent): void {
        e.preventDefault();
        if (this.mode === 'result') {
            if (this.sim && !this.sim.outcome.success && performance.now() - this.resultShownAt > 350) this.backToEdit();
            return;
        }
        if (this.mode !== 'edit') return;
        const pt = this.localPoint(e);
        // Tap the waiting cat for a meow.
        const di = this.board.doors.findIndex((d) =>
            d.cats.some((_, i) => {
                const g = this.view.startSpot(d, i);
                return Math.hypot(pt.x - g.x, pt.y - (g.y - this.view.S * 0.35)) < this.view.S * 0.5;
            }),
        );
        if (di >= 0) {
            this.doorPoke[di] = 0;
            const sz = SIZES.indexOf(this.board.doors[di].cats[0].size);
            this.sfx.meow(2 - sz, 'happy');
            return;
        }
        const cell = this.view.cellAt(pt.x, pt.y, this.board);
        // Tap a delivery spot, or its bubble where no machine is (or is about to be put) under it.
        const goal = this.goalAt(pt, cell);
        if (goal) return this.openOrder(goal);
        if (!cell) {
            this.selected = null;
            this.armed = null;
            this.refreshUi();
            return;
        }
        const p = this.placements.find((q) => q.x === cell.x && q.y === cell.y);
        if (p && p.fixed) {
            this.sfx.deny();
            this.view.fx.text(this.view.cellCenter(p.x, p.y).x, this.view.cellCenter(p.x, p.y).y - this.view.S * 0.5, 'bolted down!', '#8a7a70', this.view.S * 0.8);
            return;
        }
        if (p) {
            this.drag = { piece: { type: p.type, dir: p.dir, color: p.color, pair: p.pair }, from: p, sx: e.clientX, sy: e.clientY, active: false, pointerId: e.pointerId, touch: e.pointerType !== 'mouse' };
            return;
        }
        if (this.armed && this.canPlace(cell.x, cell.y, null)) {
            this.placeNew(this.pieceFor(this.armed), cell.x, cell.y);
            return;
        }
        if (this.armed) this.denyAt(cell.x, cell.y);
        this.selected = null;
        this.refreshUi();
    }

    /** The delivery spot being pointed at: its own tile, or its bubble. */
    private goalAt(pt: { x: number; y: number }, cell: { x: number; y: number } | null): Board['boxes'][number] | null {
        const at = cell && this.board.boxes.find((b) => b.x === cell.x && b.y === cell.y);
        if (at) return at;
        if (cell && (this.placements.some((p) => p.x === cell.x && p.y === cell.y) || (this.armed && this.canPlace(cell.x, cell.y, null)))) return null;
        const x = pt.x - this.canvasOff.x;
        const y = pt.y - this.canvasOff.y;
        const w = this.wishes.find(({ at: r }) => r && x > r.x - 4 && x < r.x + r.w + 4 && y > r.y - 4 && y < r.y + r.h + 4);
        return (w && this.board.boxes.find((b) => b.id === w.box)) ?? null;
    }

    /** The delivery spot whose cats are shown large (null = none). */
    private orderOf: Board['boxes'][number] | null = null;
    private orderAt = 0;

    /** Shows the cats a delivery spot waits for, large, one row per kind, with their names. */
    private openOrder(b: Board['boxes'][number]): void {
        const el = $('order');
        const sizes = this.showsSizes();
        this.selected = null;
        this.armed = null;
        this.refreshUi();
        this.orderOf = b;
        this.orderAt = performance.now();
        const name = this.world.destName;
        $('orderTitle').textContent = this.board.boxes.length > 1 ? `${name[0].toUpperCase()}${name.slice(1)} ${b.id} wants` : `This ${name} wants`;
        const rows = $('orderRows');
        rows.innerHTML = '';
        for (const w of b.wants) {
            const row = document.createElement('div');
            row.className = 'orderRow';
            const stage = document.createElement('div');
            stage.className = 'stage';
            if (!this.view.three) for (let i = 0; i < w.count; i++) stage.appendChild(this.catFigure(w, 96, null));
            const words = document.createElement('b');
            words.textContent = nameCats(w, w.count, sizes);
            row.append(stage, words);
            rows.appendChild(row);
        }
        el.classList.remove('hidden');
        document.body.classList.add('ordering');
        el.focus({ preventScroll: true });
        this.view.three?.showOrder({ world: this.world, tag: BOX_TAG_COLORS[b.index % BOX_TAG_COLORS.length], rows: this.orderRows(b) });
        this.sfx.mrrp(2 - SIZES.indexOf(b.wants[0].size));
    }

    private orderRows(b: Board['boxes'][number]): OrderRow[] {
        const stages = [...$('orderRows').querySelectorAll('.stage')].map((e) => e.getBoundingClientRect());
        return b.wants.map((w, i) => ({ cat: { color: w.color, size: w.size, fluffy: w.fluffy, form: w.form, gear: w.gear }, count: w.count, x: stages[i].left, y: stages[i].top, w: stages[i].width, h: stages[i].height }));
    }

    private closeOrder(): void {
        if (!this.orderOf) return;
        this.orderOf = null;
        $('order').classList.add('hidden');
        document.body.classList.remove('ordering');
        this.view.three?.showOrder(null);
    }

    /** Buzz + a short reason floating over a tile where a machine cannot go. */
    private denyAt(x: number, y: number): void {
        this.sfx.deny();
        const why = this.board.blockedReason(x, y) ?? (this.placements.some((p) => p.x === x && p.y === y) ? 'already taken' : null);
        if (!why) return;
        const c = this.view.cellCenter(x, y);
        this.view.fx.text(c.x, c.y - this.view.S * 0.3, why, '#c8443a', this.view.S * 0.75);
    }

    /**
     * Snap a free pointer position to a tile, forgivingly: the tile under the point if a machine
     * can go there, else the nearest free tile within ~0.8 tile, else the (invalid) tile under it.
     */
    private snap(px: number, py: number, ignore: Placement | null): { x: number; y: number; ok: boolean; reason: string | null } | null {
        const fx = (px - this.view.ox) / this.view.Sx - 0.5;
        const fy = (py - this.view.oy) / this.view.Sy - 0.5;
        const ux = Math.round(fx);
        const uy = Math.round(fy);
        const okAt = (x: number, y: number) => this.canPlace(x, y, ignore);
        if (okAt(ux, uy)) return { x: ux, y: uy, ok: true, reason: null };
        let best: { x: number; y: number } | null = null;
        let bestD = 0.8;
        for (let dy = -1; dy <= 1; dy++) {
            for (let dx = -1; dx <= 1; dx++) {
                const x = ux + dx;
                const y = uy + dy;
                const d = Math.hypot(fx - x, fy - y);
                if (d < bestD && okAt(x, y)) {
                    best = { x, y };
                    bestD = d;
                }
            }
        }
        if (best) return { ...best, ok: true, reason: null };
        if (!this.board.inside(ux, uy)) return null;
        const reason = this.board.blockedReason(ux, uy) ?? 'already taken';
        return { x: ux, y: uy, ok: false, reason };
    }

    private onMove(e: PointerEvent): void {
        const d = this.drag;
        if (!d || e.pointerId !== d.pointerId) return;
        if (!d.active) {
            // A small dead zone so taps never nudge a machine by accident.
            if (Math.hypot(e.clientX - d.sx, e.clientY - d.sy) < (d.touch ? 12 : 7)) return;
            d.active = true;
            this.armed = null;
            this.selected = null;
            if (this.peek?.opening) this.hideTip();
            this.sfx.pick();
            this.showGhost(d.piece);
            this.refreshUi();
        }
        const S = this.view.S;
        // Touch: the piece floats well above the finger so it stays visible.
        const lift = d.touch ? Math.max(S * 0.95, 56) : 0;
        this.ghost.style.transform = `translate(${e.clientX - this.ghost.offsetWidth / 2}px, ${e.clientY - lift - this.ghost.offsetHeight / 2}px) scale(0.92)`;
        const pt = this.localPoint(e);
        this.hover = this.snap(pt.x, pt.y - lift, d.from);
        this.fadeWishes();
    }

    private onUp(e: PointerEvent): void {
        const d = this.drag;
        if (!d || e.pointerId !== d.pointerId) return;
        this.drag = null;
        this.ghost.style.display = 'none';
        const hover = this.hover;
        this.hover = null;
        if (d.active) {
            if (hover?.ok) {
                if (d.from) {
                    this.snapshot();
                    d.from.x = hover.x;
                    d.from.y = hover.y;
                    this.selected = d.from;
                    this.sfx.place();
                    const c = this.view.cellCenter(hover.x, hover.y);
                    this.view.fx.dust(c.x, c.y + this.view.S * 0.3, this.view.S);
                    this.changed();
                } else {
                    this.placeNew(d.piece, hover.x, hover.y);
                }
            } else if (d.from && !hover) {
                // Dragged off the board: back to the tray.
                this.removePlacement(d.from);
            } else if (hover) {
                this.denyAt(hover.x, hover.y);
            } else {
                this.sfx.deny();
            }
            this.refreshUi();
            return;
        }
        // A tap.
        if (d.bin) return; // the bin's own click removes it
        if (d.from) {
            if (this.selected === d.from) {
                if (isConfigurable(d.from.type)) this.cycleColor(d.from);
                else if (COMPONENTS[d.from.type].rotations) this.rotate(d.from);
            } else {
                this.selected = d.from;
                this.sfx.tap();
            }
            this.armed = null;
        } else {
            const item = d.item!;
            this.armed = this.armed === item ? null : item;
            this.selected = null;
            this.sfx.tap();
        }
        this.refreshUi();
    }

    private cancelDrag(): void {
        this.drag = null;
        this.hover = null;
        this.ghost.style.display = 'none';
        this.refreshUi();
    }

    private showGhost(piece: Piece): void {
        const px = Math.round(this.view.S * 1.15);
        this.paintMachineIcon(this.ghost, piece, px);
        this.ghost.style.display = 'block';
    }

    // ------------------------------------------------------------------ run

    private play(): void {
        if (this.mode !== 'edit' || (this.tour && !this.tour.ready)) return;
        this.sfx.unlock();
        this.sim = simulate(this.board, this.placements);
        this.mode = 'run';
        this.runT = -0.35;
        this.evIdx = 0;
        this.later = [];
        this.selected = null;
        this.armed = null;
        this.attempts++;
        this.view.fx.clear();
        this.hideTip();
        this.sfx.boop();
        this.refreshUi();
    }

    /** A failed run with something of the player's on the board counts as a try. */
    private noteTry(sim: SimResult): void {
        if (!this.placements.some((p) => !p.fixed)) return;
        const run = runKey(sim);
        this.lastTry = { level: this.level.id, sim, run, same: this.prog.hintsOf(this.level.id).spent.includes(run) };
        this.hintSaid = false;
    }

    private backToEdit(): void {
        const failed = this.mode === 'result' && !!this.sim && !this.sim.outcome.success;
        // stopped early, but after seeing it go wrong
        const fail = this.mode === 'run' ? this.sim?.outcome.fail : undefined;
        if (fail && this.runT >= fail.t) this.noteTry(this.sim!);
        this.mode = 'edit';
        this.sim = null;
        this.later = [];
        this.view.fx.clear();
        this.hideModals();
        this.refreshUi();
        // (no bulb on the first level yet: just say again what to do)
        if (failed && !this.tour && this.levelNo === 1) this.say(this.level.hint!);
        else if (failed && !this.tour && !this.prog.bulbKnown) {
            this.prog.bulbKnown = true;
            this.prog.save();
            this.say(BULB_LINE);
        }
    }

    private finishRun(): void {
        const sim = this.sim!;
        this.mode = 'result';
        this.sfx.speed = 1;
        this.resultShownAt = performance.now();
        const S = this.view.S;
        if (sim.outcome.success) {
            this.tour?.finish();
            this.sfx.jingle();
            this.buzz([20, 60, 20, 60, 40]);
            for (const b of this.board.boxes) {
                const c = this.view.cellCenter(b.x, b.y);
                this.view.fx.confetti(c.x, c.y - S * 0.3, S, 50);
            }
            const wasWorldDone = this.prog.worldDone(this.world);
            this.done.add(this.levelNo);
            this.lastTry = null;
            this.hintGhost = null;
            this.prog.setHints(this.level.id, null); // solved: a replay starts with all its hints
            this.worldJustDone = !wasWorldDone && this.prog.worldDone(this.world);
            this.saveProgress();
            const h = hash(this.level.id * 31 + this.attempts);
            $('winTitle').textContent = SUCCESS_MESSAGES[h % SUCCESS_MESSAGES.length];
            $('winSub').textContent = SUCCESS_SUBTITLES[(h >>> 3) % SUCCESS_SUBTITLES.length];
            const themed = WIN_LINES[this.world.dest];
            if (themed) {
                $('winTitle').textContent = themed[0][h % themed[0].length];
                $('winSub').textContent = themed[1][(h >>> 3) % themed[1].length];
            }
            const n = this.levelNo + 1;
            $('nextLabel').textContent = this.worldJustDone ? (n > CAMPAIGN_SIZE ? 'The end!' : 'Next world') : n > CAMPAIGN_SIZE || worldFor(n) !== this.world ? 'World map' : 'Next level';
            setTimeout(() => {
                if (this.mode === 'result' && this.sim === sim && this.screens.screen === 'game') {
                    this.showWin();
                    this.sfx.meow(1, 'happy');
                }
            }, 1300); // the parcels land first
        } else {
            this.sfx.fail();
            this.noteTry(sim);
            const f = sim.outcome.fail!;
            const list = FAIL_MESSAGES[f.kind];
            $('railMsg').textContent = list[hash(this.level.id * 7 + this.attempts) % list.length].replace(/{box}/g, this.world.destName).replace(/{crate}/g, this.world.crateName);
            this.placeRailMsg();
        }
        this.refreshUi();
    }

    private update(dt: number): void {
        this.time += dt;
        this.sfx.speed = this.mode === 'run' ? this.speed : 1;
        this.doorPoke = this.doorPoke.map((v) => v + dt);
        this.petting.update(dt);
        this.tour?.update(dt);
        this.lockPaw();
        if (this.mode === 'run' && this.sim) {
            this.runT += (dt / TICK_SECONDS) * this.speed;
            const evs = this.sim.events;
            while (this.evIdx < evs.length && evs[this.evIdx].t <= this.runT) this.onEvent(evs[this.evIdx++]);
            this.later = this.later.filter((l) => {
                if (l.t > this.runT) return true;
                l.fn();
                return false;
            });
            if (this.runT >= this.sim.tEnd + 0.35) this.finishRun();
            else if (this.board.boxes.length) this.updateOrderChecks();
        } else if (this.mode === 'result' && this.sim) {
            // Let the last animations settle (box bumps, moods) while the result shows.
            this.runT += dt / TICK_SECONDS;
        }
        this.view.draw(
            {
                board: this.board,
                placements: this.placements,
                mode: this.mode,
                sim: this.sim,
                runT: this.runT,
                time: this.time,
                selected: this.selected,
                dragging: this.drag?.active ? this.drag.from : null,
                preview: this.previewState(),
                hintGhost: this.mode === 'edit' ? this.hintGhost : null,
                trajectory: this.mode === 'edit' ? this.trajectory() : null,
                fails: this.sim?.outcome.fails ?? null,
                alarm: this.mode === 'result' && !!this.sim && !this.sim.outcome.success,
                doorPoke: this.doorPoke,
                bubbleBelow: this.bubbleBelow,
            },
            dt,
        );
        if (this.selected) this.placeToolbar();
    }

    /** Translucent machine where the dragged piece would land. */
    private previewState(): Preview | null {
        const d = this.drag;
        if (!d?.active || !this.hover || this.mode !== 'edit') return null;
        return { ...d.piece, x: this.hover.x, y: this.hover.y, ok: this.hover.ok };
    }

    /**
     * Trajectory preview for the directional machine being dragged or edited: a virtual cat
     * runs through the real simulation from that machine (SIM_Run probe), so the preview is
     * exactly what will happen from there. The view only draws the start of it (route.ts).
     */
    private trajectory(): { x: number; y: number; sims: SimResult[] } | null {
        let src: Placement | null = null;
        let others = this.placements;
        const d = this.drag;
        if (d?.active) {
            if (!this.hover?.ok) return null;
            src = { ...d.piece, x: this.hover.x, y: this.hover.y };
            others = this.placements.filter((p) => p !== d.from);
        } else if (this.selected) {
            src = this.selected;
            others = this.placements.filter((p) => p !== src);
        }
        if (!src || !COMPONENTS[src.type].rotations) return null;
        const key = JSON.stringify([src, others]);
        if (this.traj?.key !== key) {
            const sim = probeRoute(this.board, others, src);
            this.traj = { key, sims: sim ? [sim] : [] };
        }
        return { x: src.x, y: src.y, sims: this.traj.sims };
    }

    /** Effects + sounds for one simulation event as playback reaches it. */
    private onEvent(e: SimEvent): void {
        const v = this.view;
        const S = v.S;
        const c = v.cellCenter(e.x, e.y);
        const cat = this.sim!.cats.find((k) => k.id === e.cat);
        const sizeIdx = cat ? 2 - SIZES.indexOf(cat.attrs.size) : 1;
        const at = (dt: number, fn: () => void) => this.later.push({ t: e.t + dt, fn });
        switch (e.type) {
            case 'door':
                this.sfx.mrrp(sizeIdx);
                break;
            case 'slide':
                this.sfx.slide();
                v.fx.dust(c.x, c.y + S * 0.3, S, 4);
                break;
            case 'windup':
                this.sfx.windup();
                break;
            case 'bop':
                this.sfx.bop();
                this.buzz(18);
                v.shake = 6;
                v.fx.stars(c.x, c.y - S * 0.2, S, 5);
                v.fx.text(c.x, c.y - S * 0.7, 'BOP!', '#e0607e', S, true);
                at(0.3, () => this.sfx.meow(sizeIdx, 'annoyed'));
                break;
            case 'land':
                this.sfx.land();
                v.fx.dust(c.x, c.y + S * 0.3, S, 8);
                break;
            case 'paint': {
                if (!e.color) {
                    // booth with no colour picked: a dry wheeze, kitty unchanged
                    this.sfx.boop();
                    at(TIMING.paint * 0.2, () => v.fx.puffRing(c.x, c.y - S * 0.1, '#e9e2d8', S, 5));
                    at(TIMING.paint * 0.4, () => v.fx.text(c.x, c.y - S * 0.75, 'no paint?', '#9a8a7a', S));
                    break;
                }
                this.sfx.paint();
                const col = PAINT_SWATCH[e.color];
                // puffs ring the cat (never a cloud on top of it)
                at(TIMING.paint * 0.3, () => v.fx.puffRing(c.x, c.y - S * 0.1, col, S, 7));
                at(TIMING.paint, () => {
                    v.fx.puffRing(c.x, c.y - S * 0.05, col, S, 5);
                    v.fx.text(c.x, c.y - S * 0.75, e.color === 'white' ? 'fresh!' : e.color === 'black' ? 'spooky!' : 'zesty!', '#c07a2a', S);
                });
                break;
            }
            case 'chonk':
                this.sfx.chonk();
                at(TIMING.chonk * 0.8, () => {
                    this.sfx.pop(0, 'cork');
                    v.fx.ring(c.x, c.y - S * 0.2, '#b9a6ff', S);
                    v.fx.text(c.x, c.y - S * 1.05, 'CHONK!', '#8f6bff', S, true);
                    v.shake = 3;
                });
                at(TIMING.chonk + 0.2, () => this.sfx.meow(Math.max(0, sizeIdx), 'annoyed'));
                break;
            case 'chonkmax':
                this.sfx.chonk(true);
                at(TIMING.chonk * 0.6, () => v.fx.text(c.x, c.y - S * 0.8, 'MAX CHONK', '#8f6bff', S));
                break;
            case 'copy':
                this.sfx.copy();
                at(TIMING.copy * 0.5, () => {
                    this.sfx.pop();
                    v.fx.ring(c.x, c.y - S * 0.2, '#8ec5ff', S);
                    v.fx.text(c.x, c.y - S * 1.05, '?!', '#3d78b8', S, true);
                });
                at(TIMING.copy + 0.3, () => this.sfx.mrrp(sizeIdx));
                break;
            case 'smol':
            case 'smolmin':
                this.sfx.smol(e.type === 'smolmin');
                if (e.type === 'smol')
                    at(TIMING.smol * 0.7, () => {
                        this.sfx.squeeze();
                        v.fx.ring(c.x, c.y - S * 0.15, '#7fdc95', S);
                        v.fx.text(c.x, c.y - S * 0.95, 'smol!', '#2f9a52', S, true);
                    });
                else at(TIMING.smol * 0.5, () => v.fx.text(c.x, c.y - S * 0.8, 'already smol', '#2f9a52', S));
                break;
            case 'fluff':
                this.sfx.fluff();
                at(TIMING.fluff * 0.55, () => {
                    this.sfx.floof();
                    v.fx.puffRing(c.x, c.y - S * 0.15, '#ffd6ea', S, 8);
                    v.fx.text(c.x, c.y - S * 1.05, 'FLOOF!', '#e0609e', S, true);
                });
                break;
            case 'fan':
                this.sfx.fan();
                at(TIMING.fanSpin, () => v.fx.text(c.x, c.y - S * 0.8, 'wheee!', '#3d8fd0', S));
                break;
            case 'warp':
                this.sfx.warp();
                v.fx.ring(c.x, c.y, '#c49bff', S);
                break;
            case 'warpout':
                this.sfx.warp(true);
                v.fx.ring(c.x, c.y, '#c49bff', S);
                v.fx.stars(c.x, c.y - S * 0.2, S, 4);
                break;
            case 'jam':
                this.sfx.jam();
                v.fx.text(c.x, c.y - S * 0.8, 'out of paper', '#3d78b8', S);
                break;
            case 'gear': {
                const g = e.gear ?? '';
                this.sfx.machine();
                const word: Record<string, [string, string]> = {
                    antenna: ['beep boop!', '#7a4fd0'],
                    wings: ['flap flap!', '#7a2a5a'],
                    cloak: ['dramatic!', '#a02a4a'],
                    armour: ['CLANK!', '#6a7a90'],
                    crown: ['royal!', '#d0a020'],
                };
                const [txt, col] = word[g] ?? ['ta-da!', '#c07a2a'];
                at(TIMING.gear * 0.5, () => {
                    this.sfx.gear(g);
                    v.fx.ring(c.x, c.y - S * 0.2, col, S);
                    v.fx.stars(c.x, c.y - S * 0.4, S, 4);
                    v.fx.text(c.x, c.y - S * 1.0, txt, col, S, true);
                });
                at(TIMING.gear + 0.15, () => this.sfx.mrrp(sizeIdx));
                break;
            }
            case 'gearmax':
                this.sfx.gearMax();
                at(TIMING.gear * 0.4, () => v.fx.text(c.x, c.y - S * 0.8, 'already got one', '#9a6a48', S));
                break;
            case 'form': {
                const f = e.form;
                if (!f) {
                    this.sfx.form(f);
                    at(TIMING.form * 0.3, () => v.fx.puffRing(c.x, c.y - S * 0.1, '#d9d2e0', S, 5));
                    at(TIMING.form * 0.45, () => v.fx.text(c.x, c.y - S * 0.75, 'pick a spell?', '#8a7aa8', S));
                    break;
                }
                const col = f === 'robot' ? '#6fd8ff' : f === 'vampire' ? '#e8455f' : f === 'ghost' ? '#cfc4ff' : '#fff6e6';
                this.sfx.machine();
                at(TIMING.form * 0.5, () => {
                    this.sfx.form(f);
                    v.fx.puffRing(c.x, c.y - S * 0.1, col, S, 8);
                    v.fx.ring(c.x, c.y - S * 0.2, col, S);
                    v.fx.text(c.x, c.y - S * 1.05, f === 'robot' ? 'BOOT UP!' : f === 'vampire' ? 'BLEH!' : f === 'ghost' ? 'boo!' : 'rattle!', f === 'skeleton' ? '#6a5a72' : col, S, true);
                    v.shake = 2;
                });
                at(TIMING.form + 0.2, () => this.sfx.meow(sizeIdx, f === 'robot' ? 'normal' : 'annoyed'));
                break;
            }
            case 'magnet':
                this.sfx.magnet();
                v.fx.text(c.x, c.y - S * 0.8, 'not metal enough', '#6a7a90', S);
                break;
            case 'flutter':
                this.sfx.flutter();
                v.fx.dust(c.x, c.y + S * 0.1, S, 4);
                break;
            case 'hop':
                break;
            case 'deliver': {
                this.sfx.home(this.world.dest);
                this.buzz(12);
                v.fx.hearts(c.x, c.y - S * 0.6, S, 3);
                const cheer: Record<string, string> = { box: '✓', basket: 'yum!', bed: 'zzz', ufo: 'beep!', coffin: 'bleh!', charger: '100%', cushion: 'huzzah!' };
                v.fx.text(c.x, c.y - S * 0.9, cheer[this.world.dest] ?? '✓', '#2fae5c', S, true);
                setTimeout(() => this.sfx.mrrp(sizeIdx), 120);
                if (this.world.dest === 'bed') setTimeout(() => this.sfx.purr(), 420);
                else setTimeout(() => this.sfx.meow(sizeIdx, 'happy'), 450);
                break;
            }
            case 'wrong':
                this.sfx.home(this.world.dest, false);
                v.fx.text(c.x, c.y - S * 0.9, '✗', '#e04050', S, true);
                setTimeout(() => this.sfx.meow(sizeIdx, 'sad'), 120);
                break;
            case 'bonk':
                this.sfx.bonk();
                v.shake = 4;
                v.fx.stars(c.x, c.y - S * 0.3, S, 6);
                v.fx.text(c.x, c.y - S * 0.8, 'bonk', '#a0623a', S);
                break;
            case 'splash':
                this.sfx.splash();
                v.fx.splash(c.x, c.y, S);
                at(0.3, () => this.sfx.meow(sizeIdx, 'annoyed'));
                break;
            case 'lost':
                this.sfx.whoosh();
                v.fx.text(Math.max(S, Math.min(this.canvas.clientWidth - S, c.x)), Math.max(S, Math.min(this.canvas.clientHeight - S, c.y)) - S * 0.4, 'bye!', '#a0623a', S);
                break;
            case 'loop':
                this.sfx.dizzy();
                v.fx.text(c.x, c.y - S * 0.8, 'dizzy...', '#8f6bff', S);
                break;
        }
    }

    // ------------------------------------------------------------------ modals

    private worldJustDone = false;

    /** The win: the fullest delivery spot grows out of the board, its cats looking very pleased. */
    private showWin(): void {
        const win = $('win');
        win.classList.remove('hidden');
        document.body.classList.add('won');
        const count = (b: Board['boxes'][number]) => b.wants.reduce((s, w) => s + w.count, 0);
        const best = [...this.board.boxes].sort((a, b) => count(b) - count(a))[0];
        const cats: CatAttrs[] = best.wants.flatMap((w) => Array.from({ length: w.count }, () => ({ color: w.color, size: w.size, fluffy: w.fluffy, form: w.form, gear: w.gear })));
        const room = $('winCats');
        room.innerHTML = '';
        if (this.view.three) {
            const c = this.view.cellCenter(best.x, best.y);
            const r = this.canvas.getBoundingClientRect();
            this.view.three.showCloseUp({
                world: this.world,
                cats,
                tag: BOX_TAG_COLORS[best.index % BOX_TAG_COLORS.length],
                from: { x: r.left + c.x, y: r.top + c.y, px: this.view.Sx },
                to: this.winSpot(),
            });
        } else for (const c of cats.slice(0, 4)) room.appendChild(this.catFigure(c, 110, 'happy'));
        // a few bits floating round the cats: z's over sleepers, confetti for everyone else
        const asleep = this.world.dest === 'bed';
        const bits = this.prog.settings.effects === 'reduced' ? 4 : 11;
        for (let i = 0; i < bits; i++) {
            const e = document.createElement('i');
            const z = asleep && i < 3;
            e.className = z ? 'zz' : i % 3 === 0 ? 'bit star' : 'bit';
            if (z) e.textContent = 'z';
            e.style.left = z ? `${34 + i * 15}%` : `${i % 2 ? 80 + ((i * 7) % 17) : 2 + ((i * 11) % 17)}%`;
            e.style.top = z ? `${24 - i * 8}%` : `${(i * 37) % 92}%`;
            e.style.setProperty('--c', ['#ff8fae', '#ffd23f', '#b9a8ff', '#7fe0c8'][i % 4]);
            e.style.animationDelay = `${-i * 0.37}s`;
            room.appendChild(e);
        }
        this.winCats = this.view.three?.closeUp?.cats ?? cats.slice(0, 4);
        const one = this.winCats.length === 1;
        this.petting.start(this.winCats.length, this.prog.petted ? null : one ? 'Pet the cat!' : 'Pet the cats!');
    }

    /** Without 3D: the win cats' pictures. */
    private winFigures(): HTMLElement[] {
        return [...$('winCats').querySelectorAll<HTMLElement>('figure')];
    }

    private winCatAt(x: number, y: number): number | null {
        const c = this.view.three?.closeUp;
        if (c) return c.catAt(x, y);
        const i = this.winFigures().findIndex((f) => {
            const r = f.getBoundingClientRect();
            return x > r.left && x < r.right && y > r.top && y < r.bottom;
        });
        return i < 0 ? null : i;
    }

    /** The space between the words and the paw, for the close-up. */
    private winSpot(): { x: number; y: number; px: number } {
        const r = $('winCats').getBoundingClientRect();
        return { x: r.left + r.width / 2, y: r.top + r.height * 0.54, px: Math.min(r.width * 0.8, r.height * 0.86) };
    }

    private hideModals(): void {
        this.closeOrder();
        $('win').classList.add('hidden');
        document.body.classList.remove('won');
        this.view.three?.showCloseUp(null);
        this.petting.stop();
        this.sfx.hush();
    }


    // ------------------------------------------------------------------ hints

    private hintsLeft(): number {
        return Math.max(0, hintCount(this.level) - this.prog.hintsOf(this.level.id).used);
    }

    /** The next line of a list, so the cat never says the same joke twice in a row. */
    private chat(list: string[]): string {
        return list[this.chatAt++ % list.length];
    }

    /**
     * The bulb. A new hint (see hints.ts) costs one of the level's hints and needs a new failed
     * try; without one, the cat only jokes or repeats its last hint.
     */
    private giveHint(): void {
        if (this.mode !== 'edit') return;
        this.sfx.tap();
        this.prog.bulbKnown = true;
        if (this.tour) return this.tour.again();
        const rec = this.prog.hintsOf(this.level.id);
        const now = this.lastTry?.level === this.level.id ? this.lastTry : null;
        if (now && !rec.spent.includes(now.run)) {
            const scene: HintScene = { level: this.level, board: this.board, world: this.world, placements: this.placements };
            if (this.hintsLeft() > 0) {
                const h = nextHint(scene, rec.used, rec.last);
                if (!h) return this.say(this.chat(HINT_CHAT.works));
                // the same hint as last time is not worth paying for
                const old = rec.last;
                const news = h.text !== old?.text || h.cell?.x !== old.cell?.x || h.cell?.y !== old.cell?.y;
                this.prog.setHints(this.level.id, { used: rec.used + (news ? 1 : 0), spent: [...rec.spent, now.run], last: { ...h, board: boardKey(this.placements) } });
                this.hintSaid = true;
                this.showHint(h);
                this.refreshUi();
                return;
            }
            if (this.outSaid !== now.run) {
                this.outSaid = now.run;
                this.hintSaid = true;
                const why = whatHappens(scene);
                return why ? this.say(HINT_LINES.outBut(why.text), { cell: why.cell }) : this.say(this.chat(HINT_CHAT.works));
            }
        }
        if (now?.same) {
            now.same = false;
            return this.say(this.chat(HINT_CHAT.sameAgain));
        }
        if (rec.last && !this.hintSaid) {
            this.hintSaid = true;
            const { spot, board } = rec.last;
            if (spot && this.placements.some((p) => matches(spot, p))) return this.say(this.chat(HINT_CHAT.didIt));
            const stale = board !== boardKey(this.placements);
            // (a hint about a board that has changed since may not fit any more)
            return stale && !spot ? this.say(this.chat(HINT_CHAT.changed)) : this.showHint(rec.last);
        }
        this.hintSaid = false;
        // nothing tried yet: what the level is about, once more
        if (!rec.last && !now && this.level.hint && !this.openingSaid) {
            this.openingSaid = true;
            return this.say(this.level.hint);
        }
        this.say(this.chat(this.hintsLeft() === 0 ? HINT_CHAT.none : rec.last ? HINT_CHAT.tryAgain : HINT_CHAT.tryFirst));
    }

    /** The helper cat shows how this level's machines work (tour.ts). */
    private startTour(guide: Guide): void {
        this.hideTip();
        this.endTour();
        const goals = this.level.solution;
        const white = { color: 'white', size: 'medium' } as CatAttrs;
        const mine = () => this.placements.filter((p) => !p.fixed);
        const slot = (part: number) => this.level.tray.findIndex((t) => t.type === goals[part].type && (t.pair ?? 0) === (goals[part].pair ?? 0));
        // (asked several times a frame: only worked out again when the board has changed)
        let seen = '';
        let task: Task | null = null;
        const now = (): Task => {
            const key = JSON.stringify([this.placements, this.selected && this.placements.indexOf(this.selected)]);
            if (!task || key !== seen) task = nextTask(this.board, goals, mine(), this.selected);
            seen = key;
            return task;
        };
        const tile = (x: number, y: number): Area => {
            const w = this.wrap.getBoundingClientRect();
            const r = this.tileRect(x, y);
            return { ...r, x: r.x + w.left, y: r.y + w.top };
        };
        const of = (el: Element | null | undefined, grow = 0): Area | null => {
            const r = el?.getBoundingClientRect();
            return r && r.width ? { x: r.left - grow, y: r.top - grow, w: r.width + grow * 2, h: r.height + grow * 2 } : null;
        };
        const door = this.board.doors[0];
        const cat = (): Area => {
            const S = this.view.S;
            const c = this.view.startSpot(door);
            const r = this.canvas.getBoundingClientRect();
            return { x: r.left + c.x - S * 0.5, y: r.top + c.y - S * 0.74, w: S, h: S };
        };
        const area = (spot: TourSpot, { part, tile: to, machine }: Task): Area | null => {
            switch (spot) {
                case 'cat':
                    return cat();
                case 'tray': {
                    // the machine, with its name and how many there are
                    const parts = [...document.querySelectorAll(`.trayCard[data-item="${slot(part)}"] :is(canvas, .name, .count)`)].flatMap((el) => of(el, 5) ?? []);
                    if (!parts.length) return null;
                    const x = Math.min(...parts.map((r) => r.x));
                    const y = Math.min(...parts.map((r) => r.y));
                    return { x, y, w: Math.max(...parts.map((r) => r.x + r.w)) - x, h: Math.max(...parts.map((r) => r.y + r.h)) - y };
                }
                case 'tile':
                    return to ? tile(to.x, to.y) : null;
                case 'machine':
                    return machine ? tile(machine.x, machine.y) : null;
                case 'rotate':
                    return this.toolbar.classList.contains('hidden') ? null : of(this.toolbar);
                case 'pick':
                    return this.toolbar.classList.contains('hidden') ? null : of(this.toolbar.querySelector(goals[part].color ? `.sw-${goals[part].color}` : `.sp-${goals[part].form}`), 3);
                case 'paw':
                    return of($('btnPlay'), 2);
            }
        };
        document.body.classList.add('guided');
        this.tour = new Tour(
            {
                task: now,
                area,
                scenery: () => [
                    cat(),
                    tile(door.x + DX[door.dir], door.y + DY[door.dir]),
                    ...this.board.boxes.map((b) => tile(b.x, b.y)),
                    ...mine().flatMap((p) => (p === now().machine ? [] : tile(p.x, p.y))),
                    ...this.wishes.flatMap((w) => of(w.el) ?? []),
                ],
                untouched: () => !mine().length,
                name: (part) => machineName(this.world, goals[part].type, COMPONENTS[goals[part].type].name),
                turns: (part) => COMPONENTS[goals[part].type].rotations > 0,
                dragging: () => !!this.drag?.active,
                editing: () => this.mode === 'edit' && this.screens.screen === 'game' && !this.screens.paused,
                hello: () => {
                    this.sfx.unlock();
                    this.sfx.meow(1, 'happy');
                    this.buzz(8);
                    this.doorPoke[0] = 0;
                },
                picture: (px) => {
                    const c = this.catIcon(white, px, 'happy');
                    const shot = this.thumbs?.cat(white, 'happy', -0.55);
                    if (shot) blit(c, shot, px);
                    return c;
                },
                paw: () => {
                    const c = document.createElement('canvas');
                    return this.thumbs && paintPaw(c, this.thumbs, this.world) ? c : null;
                },
                piece: (dst, px, part) => this.paintMachineIcon(dst, this.pieceFor(this.level.tray[slot(part)]), px),
                whoosh: () => this.sfx.whoosh(),
                calm: () => this.prog.settings.effects === 'reduced',
                done: (skipped) => {
                    this.endTour();
                    this.prog.guides.add(guide.id);
                    this.prog.save();
                    if (skipped && this.level.hint) this.say(this.level.hint, { opening: true });
                },
            },
            guide,
        );
    }

    /** While the helper cat is still explaining, the paw waits its turn. */
    private lockPaw(): void {
        $<HTMLButtonElement>('btnPlay').disabled = this.mode === 'edit' && !!this.tour && !this.tour.ready;
    }

    private endTour(): void {
        this.tour?.remove();
        this.tour = null;
        this.lockPaw();
        document.body.classList.remove('guided');
        this.placeToolbar(); // the flip button is back
    }

    private calmTray(): void {
        document.querySelectorAll('.trayCard.hinted').forEach((c) => c.classList.remove('hinted'));
    }

    private showHint(h: Hint): void {
        if (h.spot) this.hintGhost = { ...h.spot };
        this.say(h.text, { cell: h.cell });
        this.fadeWishes();
        // the machine it names wiggles in the tray
        const slot = this.level.tray.findIndex((t) => t.type === h.machine && this.remaining(t) > 0);
        const card = document.querySelector<HTMLElement>(`.trayCard[data-item="${slot}"]`);
        this.calmTray();
        void card?.offsetWidth;
        card?.classList.add('hinted');
    }

    /** Developer panel only: place the whole reference solution (undoable). */
    private showSolution(): void {
        if (this.mode !== 'edit') return;
        this.snapshot();
        this.placements = [...this.placements.filter((p) => p.fixed), ...this.level.solution.map((p) => ({ ...p }))];
        this.selected = null;
        this.hintGhost = null;
        this.hideTip();
        this.sfx.place();
        this.view.fx.puff(this.view.ox + (this.board.w * this.view.Sx) / 2, this.view.oy + (this.board.h * this.view.Sy) / 2, '#fff3a0', this.view.S, 14);
        this.changed();
    }

    private tipTimer = 0;

    /**
     * The helper cat leans in from the edge of the board and says something; with a `cell` it
     * points at that tile. An opening line stays until the first machine is picked up; anything
     * else goes after a few seconds (a bit longer for longer lines).
     */
    private say(text: string, o: { cell?: { x: number; y: number }; opening?: boolean } = {}): void {
        const el = $('peek');
        $('peekText').textContent = text;
        this.peek = { cell: o.cell ? { x: o.cell.x, y: o.cell.y } : null, opening: !!o.opening };
        this.paintPeek();
        el.classList.remove('hidden');
        this.placePeek();
        el.style.animation = 'none';
        void el.offsetWidth; // lean in again
        el.style.animation = '';
        clearTimeout(this.tipTimer);
        if (!o.opening) this.tipTimer = window.setTimeout(() => this.hideTip(), Math.max(5200, 2400 + text.length * 75));
    }

    /** The helper cat's pictures (again when the 3D cat arrives after it started talking). */
    private paintPeek(): void {
        const cat = this.catIcon({ color: 'white', size: 'medium' } as CatAttrs, 66);
        const shot = this.thumbs?.cat({ color: 'white', size: 'medium' } as CatAttrs, null, -0.55);
        if (shot) blit(cat, shot, 66);
        $('peekCat').replaceChildren(cat);
        const paw = $<HTMLCanvasElement>('peekPaw');
        paw.classList.toggle('hidden', !this.peek?.cell || !this.thumbs || !paintPaw(paw, this.thumbs, this.world));
    }

    /** Beside the tile it points at; otherwise wherever it covers the least. */
    private placePeek(): void {
        const el = $('peek');
        if (!this.peek || el.classList.contains('hidden')) return;
        const W = this.wrap.clientWidth;
        const H = this.wrap.clientHeight;
        const text = $('peekText');
        const tw = text.offsetWidth;
        const th = text.offsetHeight;
        const cat = 66;
        const cell = this.peek.cell;
        const avoid = [...this.boardAvoid(), ...this.placements.map((p) => ({ ...this.tileRect(p.x, p.y), cost: 4 })), ...this.wishes.filter((w) => w.at).map((w) => ({ ...w.at!, cost: 14 }))];
        const tile = this.view.Sx * this.view.Sy;
        const rects = (cy: number, left: boolean, above: boolean): Rect[] => [
            { x: left ? -10 : W - cat + 10, y: cy - cat / 2, w: cat, h: cat },
            { x: left ? 4 : W - tw - 4, y: above ? cy - cat / 2 - th - 4 : cy + cat / 2 + 4, w: tw, h: th },
        ];
        let best = { cost: Infinity, cy: H / 2, left: false, above: true };
        const rows = cell ? [this.tileRect(cell.x, cell.y).y + this.view.Sy / 2] : Array.from({ length: 16 }, (_, i) => cat / 2 + ((H - cat) * i) / 15);
        for (const cy of rows) {
            for (const left of [false, true]) {
                // it never stands on the tile it is pointing at
                if (cell && this.board.w > 3 && (left ? cell.x < 1 : cell.x > this.board.w - 2)) continue;
                for (const above of [true, false]) {
                    const r = rects(cy, left, above);
                    if (r[1].y < -20 || r[1].y + th > H + 8) continue;
                    const cost = r.reduce((n, q) => n + coverCost(q, avoid, tile), 0) + (left ? 0.3 : 0) + (above ? 0 : 0.1);
                    if (cost < best.cost) best = { cost, cy, left, above };
                }
            }
        }
        el.classList.toggle('left', best.left);
        el.classList.toggle('under', !best.above);
        el.style.top = `${best.cy - cat / 2}px`;
        this.peekRects = [];
        if (cell) {
            this.peekRects = rects(best.cy, best.left, best.above);
            this.fadeWishes();
        }
    }

    private hideTip(): void {
        this.peek = null;
        this.peekRects = [];
        this.fadeWishes();
        $('peek')?.classList.add('hidden');
    }

    /** The fail line sits on the board's bottom rail (on the top one when a door is in the way). */
    private placeRailMsg(): void {
        const top = this.railMsgOnTop();
        const v = this.view;
        const y = top ? v.oy - v.S * 0.17 : v.oy + this.board.h * v.Sy + v.S * 0.16;
        $('railMsg').style.top = `${y - this.canvasOff.y}px`;
    }

    private railMsgOnTop(): boolean {
        const at = (dir: Dir) => this.board.doors.some((d) => !d.isPad && d.dir === dir);
        return at(3) && !at(1);
    }

    // ------------------------------------------------------------------ dev tools (?dev only)

    private buildDevPanel(): void {
        const panel = document.createElement('div');
        panel.id = 'dev';
        panel.innerHTML = `
            <b>DEV</b>
            <label>Level <input id="devLevel" type="number" min="1" value="${this.levelNo}" style="width:4em"></label>
            <button id="devGo">Go</button>
            <button id="devRef">Place ref</button>
            <button id="devRun">Run</button>
            <button id="devScore">Difficulty</button>
            <br>
            <label>Seed <input id="devSeed" type="number" value="1" style="width:6em"></label>
            <select id="devTier"><option>easy</option><option selected>medium</option><option>challenging</option></select>
            <select id="devTpl"><option value="">any</option>${TEMPLATES.map((t) => `<option>${t}</option>`).join('')}</select>
            <button id="devGen">Generate</button>
            <button id="devBatch">Validate 50</button>
            <div id="devOut"></div>`;
        document.body.appendChild(panel);
        const val = (id: string) => (document.getElementById(id) as HTMLInputElement).value;
        const out = (t: string) => (document.getElementById('devOut')!.textContent = t);
        $('devGo').addEventListener('click', () => this.loadLevel(Math.max(1, Number(val('devLevel')))));
        $('devRef').addEventListener('click', () => this.showSolution());
        $('devRun').addEventListener('click', () => {
            if (this.mode !== 'edit') this.backToEdit();
            this.play();
            out(this.sim!.outcome.success ? 'reference: SUCCESS' : `fail: ${this.sim!.outcome.fail?.kind}`);
        });
        $('devScore').addEventListener('click', () => {
            const d = analyzeDifficulty(this.level);
            const c = curveFor(this.levelNo);
            out(
                `score ${d.score} (curve ${c.score[0]}-${c.score[1]}), ${d.pieces} ref pieces, ${d.transforms} makeovers, ${d.copies} copies, ${d.startCats} cats / ${d.startSpots} starts -> ${d.deliveredCats} / ${d.boxes} boxes, ` +
                    (d.shortcut ? `SHORTCUT: ${d.searchMin} pieces` : `no shortcut found (${d.sims} setups searched${d.searchCapped ? ', budget hit' : ''})`),
            );
        });
        $('devGen').addEventListener('click', () => {
            const res = generateLevel(Number(val('devSeed')), { tier: val('devTier') as Tier, template: (val('devTpl') || undefined) as TemplateId | undefined, id: 999 });
            if (!res.level) return out(`gave up after ${res.stats.attempts} attempts`);
            out(`${res.template} "${res.level.name}" in ${res.stats.ms} ms, ${res.stats.attempts} attempts`);
            this.loadLevel(999, res.level);
        });
        $('devBatch').addEventListener('click', () => {
            let ok = 0;
            let ms = 0;
            const fails: Record<string, number> = {};
            for (let i = 0; i < 50; i++) {
                const res = generateLevel(Number(val('devSeed')) + i, { tier: val('devTier') as Tier, template: (val('devTpl') || undefined) as TemplateId | undefined });
                ms += res.stats.ms;
                const errs = res.level ? validateLevel(res.level, { strict: true }) : ['gave up'];
                if (!errs.length) ok++;
                else fails[errs[0]] = (fails[errs[0]] ?? 0) + 1;
            }
            out(`${ok}/50 valid, ${(ms / 50).toFixed(1)} ms avg. ${JSON.stringify(fails)}`);
        });
    }
}

/**
 * Tray icons always face right, whichever way the level's piece starts, so a machine has one
 * picture to learn. (Facing down, a Slide pointed at the paw button and read as "press here".)
 */
const ICON_DIR: Dir = 0;

/** "Grey ghost with wings", "3 fluffy white cats": how an order is read out. */
function nameCats(w: CatAttrs, count: number, withSize: boolean): string {
    const s = describeCat(w, withSize);
    const [head, tail] = s.includes(' with ') ? [s.slice(0, s.indexOf(' with ')), s.slice(s.indexOf(' with '))] : [s, ''];
    const noun = w.form ? head : `${head} cat`;
    return count > 1 ? `${count} ${noun.toLowerCase()}s${tail}` : noun + tail;
}

const SPELL_HEX: Record<CatForm, string> = { vampire: '#c8324a', ghost: '#b9a8f0', skeleton: '#6d5488', robot: '#6fb8e8' };
const SPELL_FACE: Record<CatForm, string> = { vampire: '🦇', ghost: '👻', skeleton: '💀', robot: '🤖' };

/** Win card lines in each world's voice (the Workshop uses the classic parcel lines). */
export const WIN_LINES: Partial<Record<string, [string[], string[]]>> = {
    basket: [
        ['Picnic time!', 'Delivered fresh!', 'A lovely day out!', 'Basket case closed!'],
        ['Please do not eat the parcel.', 'Grass-stained and very happy.', 'The butterflies are impressed.'],
    ],
    bed: [
        ['Sweet dreams!', 'Tucked in!', 'Nap delivered!', 'Lights out!'],
        ['Purring at a very low volume.', 'Do not disturb. Seriously.', 'Zero cats are awake. Success.'],
    ],
    ufo: [
        ['Liftoff!', 'Beam me up!', 'Mission accomplished!', 'Out of this world!'],
        ['The aliens rate this delivery 5 stars.', 'Houston, we have a happy cat.', 'Next stop: the moon. Probably.'],
    ],
    coffin: [
        ['Fang-tastic!', 'Bleh! Delivered!', 'Spook-tacular!', 'Rest in purrs!'],
        ['Dramatically satisfied.', 'Not scary. Just very stylish.', 'The bats are applauding.'],
    ],
    charger: [
        ['Fully charged!', '100% delivered!', 'System: happy!', 'Beep boop, success!'],
        ['Battery and heart both full.', 'Firmware updated to "content".', 'Charging complete. Purring enabled.'],
    ],
    cushion: [
        ['Huzzah!', 'Long live the cats!', 'Royally delivered!', 'A noble delivery!'],
        ['The court is very impressed.', 'Arise, Sir Meow.', 'A feast in your honour. Fish, mostly.'],
    ],
};

/** World kits that exist in public/models (add a world here when its Astra kit lands). */
const KITS_READY: WorldId[] = ['garden', 'bedtime', 'space', 'gothic', 'robots', 'medieval'];
