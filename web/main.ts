import { Game } from './game';

// Stop the page itself from scrolling / zooming while dragging machines on phones.
// No page panning / rubber-banding, except inside the scrolling screens (level list, map, credits).
document.addEventListener(
    'touchmove',
    (e) => {
        if ((e.target as Element | null)?.closest?.('#levelPath, #creditsRoll, #mapScroll, input')) return;
        e.preventDefault();
    },
    { passive: false },
);
document.addEventListener('gesturestart', (e) => e.preventDefault());

const game = new Game();
// Dev builds only: handy for poking at the game from the browser console.
if (import.meta.env.DEV) (window as unknown as { game: Game }).game = game;
