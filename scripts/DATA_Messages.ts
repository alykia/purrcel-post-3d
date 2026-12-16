/**
 * DATA_Messages
 * -------------
 * Short, silly feedback lines. Several variants per situation; the game rotates through them.
 */
import { levelIn as at } from './DATA_Worlds';
import { FailKind } from './SIM_Run';

export const FAIL_MESSAGES: Record<FailKind, string[]> = {
    color: ['Wrong colour. Still adorable.', 'Customer ordered a different paint job.', 'Lovely fur. Wrong fur.'],
    tooSmall: ['Customer requested more chonk.', 'Too smol for this order!', 'Customer wanted a bigger unit.'],
    fluff: ['Wrong amount of floof.', 'Customer specified the fluff level.', 'Floof mismatch!'],
    form: ['Wrong kind of cat entirely.', 'Customer ordered a different kind of cat.', 'Great costume. Wrong costume.'],
    gear: ['Missing an accessory!', 'Customer asked for the full outfit.', 'Something is missing from this look.'],
    tooBig: ['Too much chonk for this {box}!', 'This {box} was not rated for that chonk.', 'Over the chonk limit.'],
    colorSize: ['Wrong cat. Still adorable.', 'Close... but this parcel is incorrect.', 'That is a cat. Just not THE cat.'],
    overfull: ['Too many cats in one {box}!', 'This {box} is already full of cat.', 'This {box} has reached maximum cat.'],
    wrongBox: ['Right cat, wrong {box}!', 'Delivered to the neighbours. Oops.', 'Wrong address, great cat.'],
    bonk: ['Bonk. Kitty needs a better route.', 'Kitty met a {crate}. The {crate} won.', 'Bonk! Seeing little stars.'],
    wet: ['Kitty refuses to get wet.', 'Absolutely not. That is a paw hazard.', 'Wet paws detected. Cat declined.'],
    lost: ['That cat went somewhere creative.', 'Kitty has left the building.', 'Off on an unscheduled adventure.'],
    loop: ['Kitty is going in circles...', 'Round and round the cat goes.', 'Dizzy kitty. Break the loop!'],
    missing: ['Close... but this parcel is incomplete.', 'This {box} is still waiting for a cat.', 'Order not complete. More cats!'],
};

export const SUCCESS_MESSAGES = ['Delivered!', 'Purrfect delivery!', 'Signed, sealed, delivered!', 'Parcel accepted!', 'Customer is purring!'];

export const SUCCESS_SUBTITLES = ['5 stars from a very happy customer.', 'Not a single whisker out of place.', 'The cat seems pleased. Mostly.', 'Another satisfied customer.'];

/** The helper cat when it has nothing (new) to give: each list rotates. */
export const HINT_CHAT = {
    /** No try yet on this level. */
    tryFirst: ['You go first! Drop a machine, press the paw, and I will watch.', 'I only help brave kitties. Give it a try first!', 'No idea yet? Put something down and see what happens!'],
    /** Asked again without a new try. */
    tryAgain: ['That is all you get for now. Try something, then ask me again!', 'Poking me will not help. Press the paw!', 'Tap tap tap. I am a cat, not a doorbell.', 'New try first, new hint after. Cat rules.'],
    /** The last try went exactly like one that already earned a hint. */
    sameAgain: ['Kitty did exactly the same thing as before. Try another change!', 'I have seen this one already. Surprise me!'],
    /** Asked again after changing the board, before trying it. */
    changed: ['Ooh, you changed something! Press the paw and let me watch.'],
    /** The spot of the last hint is filled. */
    didIt: ['You already used my last hint. Clever kitty!'],
    /** The board works already. */
    works: ['Hmm, I like this one. Press the paw!'],
    /** Every hint of this level is used. */
    none: ['I am all out of hints. I believe in you, though!', 'No hints left. I could offer you a hairball?', 'My hint jar is empty. Your turn, genius!', 'That was everything I know. I am just a cat.'],
};

/**
 * The hints themselves (web/hints.ts picks them). Short, plain words, one idea at a time; every name
 * is the one the player sees in this world. Box names come in ready ("box A", "the picnic basket").
 */
export const HINT_LINES = {
    noPaint: (m: string) => `The ${m} has no colour yet. Tap it and pick one!`,
    noSpell: (m: string) => `The ${m} has no look yet. Tap it and pick one!`,
    // 1. what goes wrong...
    bonk: (crate: string) => `The cat bumps into this ${crate}.`,
    wet: (puddle: string) => `The cat can't walk through the ${puddle}.`,
    splash: (puddle: string) => `The cat lands in the ${puddle}.`,
    lost: 'The cat walks off the edge here.',
    flewOff: 'The cat flies off the board here.',
    loop: 'The cat goes round and round here.',
    overfull: (box: string) => `${box} gets one cat too many.`,
    wrongBox: (home: string, here: string) => `This cat belongs in ${home}, not in ${here}.`,
    tooFew: (want: number, got: number) => `${want} cats are wanted, but there ${got === 1 ? 'is only 1' : `are only ${got}`}.`,
    waiting: (box: string) => `${box} is still waiting for a cat.`,
    looks: (box: string, want: string, got: string) => `${box} wants ${want}${got === 'not' ? '' : got ? `, but this one is ${got}` : ''}.`,
    // ...and what the cat needs
    needSooner: 'Make it turn before it gets there!',
    needRoute: 'Make it turn somewhere on the way!',
    needOver: 'Find a way to get it over!',
    needThrow: 'Try sending it through the air!',
    needPortal: 'It needs a shortcut!',
    needCopy: 'Make a copy on the way!',
    needSplit: 'Split it into two cats before that!',
    needPaint: 'Give it a new colour on the way!',
    needBig: 'Make it bigger on the way!',
    needSmall: 'Make it smaller on the way!',
    needFluff: 'Make it fluffy on the way!',
    needForm: 'Change it on the way!',
    needDress: 'Dress it up on the way!',
    needRobot: 'Magnets only throw robot cats!',
    needWings: 'With wings, it could fly across!',
    needTurn: (m: string) => `Check which way your ${m} points!`,
    needColour: (m: string) => `Check the colour on your ${m}!`,
    needLook: (m: string) => `Check the look you picked on your ${m}!`,
    needMove: (m: string) => `Try your ${m} on another tile!`,
    needRemove: (m: string) => `Do you really need that ${m}?`,
    // 2. which machine, and what for
    use: (m: string, purpose: string) => `Use ${m} ${purpose}.`,
    move: (m: string, purpose: string) => `Move ${m} to another tile ${purpose}.`,
    turn: (m: string, way: string) => `So close! Turn ${m} so it points ${way}.`,
    turnCopy: (m: string, ways: string) => `So close! Turn ${m} so the cats leave ${ways}.`,
    set: (m: string, what: string) => `So close! Set ${m} to ${what}.`,
    swap: (m: string, other: string, purpose: string) => `Swap this ${m} for ${other} ${purpose}.`,
    remove: (m: string, mover: boolean) => `Take ${m} off this tile. ${mover ? 'It sends the cat the wrong way' : 'The cat does not need it here'}.`,
    portals: (m: string, who: string) => `Use the ${m}s as a shortcut: ${who} walks into one and comes out of the other.`,
    portalMove: (m: string) => `Try ${m} on another tile. The cat has to reach one and come out near its goal.`,
    // 3. where
    here: (m: string, purpose: string) => `Put ${m} here ${purpose}.`,
    portalIn: (m: string) => `Put one ${m} here, so the cat walks in.`,
    portalOut: (m: string) => `The other ${m} goes here: this is where the cat comes out.`,
    /** Out of hints, but it can still say what it sees. */
    outBut: (why: string) => `No hints left, but look: ${why[0].toLowerCase()}${why.slice(1)}`,
};

/** What the helper cat says about one machine of a guided level (web/tour.ts). */
export interface TourPart {
    drag: string;
    /** It stands on the wrong tile. */
    move?: string;
    /** It has to be tapped before it can be turned or set. */
    select?: string;
    /** Turn it the right way, or tap the colour / the look the order asks for. */
    set?: string;
}

/** A guided level: one short line per thing to do. Its machines are those of the level's solution, in order. */
export interface Guide {
    /** Remembered in the save once it has been shown. */
    id: string;
    level: number;
    /** Meet the cat first (only on the very first level). */
    cat?: string;
    parts: TourPart[];
    go: string;
}

export const TOUR_SKIP = 'Skip';

/** For the parts that have no line of their own. */
export const TOUR_LINES = {
    move: (m: string) => `Almost! Drag the ${m} onto this tile.`,
    turn: (m: string) => `Tap your ${m} to turn it.`,
    choose: (m: string) => `Tap your ${m} to choose.`,
    rotate: 'Tap this button until it points the right way!',
    pick: 'Check the bubble: tap this one!',
};

/**
 * Machines that need more than "put it in kitty's way": where they stand matters, they come in twos,
 * they have something to choose, or they need each other. The others get by with the level's hint.
 */
export const GUIDES: Guide[] = [
    {
        id: 'slide',
        level: at('workshop', 1),
        cat: 'This kitty comes in here. Tap it to say hi!',
        parts: [{ drag: 'Drag the Slide here to show kitty the way!', set: 'Tap this button to turn it down, to the box!' }],
        go: 'All ready! Press the paw and off kitty goes!',
    },
    {
        id: 'copycat',
        level: at('workshop', 3),
        parts: [{ drag: 'New machine! The Copycat turns one cat into two. Drag it here!', set: 'Tap this button to turn it, so a cat goes to each box!' }],
        go: 'Two boxes, two cats! Press the paw!',
    },
    {
        id: 'paint',
        level: at('garden', 1),
        parts: [{ drag: "New machine! The Paint Booth changes a cat's colour. Put it in kitty's way!", set: 'The basket wants an orange cat. Tap orange!' }],
        go: 'In goes a white cat, out comes an orange one. Press the paw!',
    },
    {
        id: 'portal',
        level: at('bedtime', 6),
        parts: [
            { drag: "New machine! Dream Portals work in twos. Put the first one in kitty's way!" },
            { drag: 'And the second one here: kitty comes out of it, still walking the same way!' },
        ],
        go: 'In one, out of the other! Press the paw!',
    },
    {
        id: 'beam',
        level: at('space', 4),
        parts: [{ drag: 'New machine! The beam floats a cat up to 4 tiles, over goo too. Drag it here!' }],
        go: 'Ready for take-off! Press the paw!',
    },
    {
        id: 'converter',
        level: at('gothic', 1),
        parts: [{ drag: "New machine! The Converter brews three spooky looks. Put it in kitty's way!", set: 'The coffin wants a vampire cat. Tap the vampire!' }],
        go: 'One vampire, coming right up! Press the paw!',
    },
    {
        id: 'magnet',
        level: at('robots', 3),
        parts: [{ drag: 'New machine! The magnet throws cats 3 tiles, but only ROBOT cats. Drag it here!' }],
        go: 'This kitty is a robot already, so off it flies. Press the paw!',
    },
    {
        id: 'robotMagnet',
        level: at('robots', 5),
        parts: [
            { drag: 'This kitty is no robot, so the magnet would ignore it. First, the Robot Converter!' },
            { drag: 'Then the magnet, right after it. Now it has a robot to throw!' },
        ],
        go: 'Robot first, magnet second. Press the paw!',
    },
];

/** After the first try that goes wrong: who to ask. */
export const BULB_LINE = 'Stuck? Change something and try again, or tap the light bulb for a hint!';
