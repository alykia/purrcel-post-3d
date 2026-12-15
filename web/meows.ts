/**
 * Real cat meows. All the clips sit in one file, public/sounds/meows.wav; CLIPS says where each
 * one starts and how long it is, MEOWS which ones suit a cat's size and mood, and how fast to play
 * them (slower = deeper = a bigger cat).
 *
 * Recordings (all CC0, from freesound.org): kit = "Kitten meows" by Luke100000 (476918),
 * yng = "Animal - Cat Meow" by Vrymaa (756236), big = "ANMLCat_Domestic Cat Meows 01" by KVV_Audio (728095).
 */
export type MeowMood = 'normal' | 'happy' | 'sad' | 'annoyed';

const CLIPS = {
    kit5: [0, 0.44], kit11: [0.49, 0.38], kit26: [0.92, 0.53], kit33: [1.5, 0.61], kit46: [2.16, 0.47], kit49: [2.68, 0.54],
    kit38: [3.27, 0.56], kit43: [3.88, 0.39], kit48: [4.32, 0.37],
    kit16: [4.74, 0.72], kit34: [5.51, 0.84], kit35: [6.4, 0.78],
    yng1: [7.23, 0.73], yng3: [8.01, 0.73], yng5: [8.79, 0.78],
    big1: [9.62, 0.58], big2: [10.25, 0.52], big3: [10.82, 0.64],
} satisfies Record<string, [start: number, length: number]>;

type Pick = [clip: keyof typeof CLIPS, rate: number];
type Moods = Record<Exclude<MeowMood, 'normal'>, Pick[]>;

/** Small, medium, large. */
const MEOWS: Moods[] = [
    {
        happy: [['kit5', 1.06], ['kit26', 1.06], ['kit33', 1.04], ['kit49', 1.06], ['kit11', 1.1]],
        annoyed: [['kit43', 1.05], ['kit48', 1.08], ['kit38', 1.08]],
        sad: [['kit34', 1.04], ['kit35', 1.04]],
    },
    {
        happy: [['kit26', 0.82], ['kit46', 0.88], ['yng1', 1.06], ['yng3', 0.74], ['big2', 1.12]],
        annoyed: [['kit38', 0.82], ['kit48', 0.84], ['big1', 1.14]],
        sad: [['kit16', 0.86], ['kit35', 0.8]],
    },
    {
        happy: [['big3', 0.88], ['big2', 0.86], ['yng1', 0.86]],
        annoyed: [['big1', 0.86], ['yng5', 0.82], ['kit38', 0.64]],
        sad: [['big3', 0.76], ['kit16', 0.66]],
    },
];

let last = '';

/** A meow for this cat: never the same clip twice in a row, and never at exactly the same pitch. */
export function pickMeow(size: number, mood: MeowMood): { start: number; length: number; rate: number } {
    const m = MEOWS[size] ?? MEOWS[1];
    const all = mood === 'normal' ? [...m.happy, ...m.annoyed] : m[mood];
    const fresh = all.filter(([c]) => c !== last);
    const [clip, rate] = fresh[Math.floor(Math.random() * fresh.length)];
    last = clip;
    const [start, length] = CLIPS[clip];
    return { start, length, rate: rate * (0.97 + Math.random() * 0.06) };
}
