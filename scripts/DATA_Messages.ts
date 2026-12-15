/**
 * DATA_Messages
 * -------------
 * Short, silly feedback lines. Several variants per situation; the game rotates through them.
 */
import { FailKind } from './SIM_Run';

export const FAIL_MESSAGES: Record<FailKind, string[]> = {
    color: ['Wrong colour. Still adorable.', 'Customer ordered a different paint job.', 'Lovely fur. Wrong fur.'],
    tooSmall: ['Customer requested more chonk.', 'Too smol for this order!', 'Customer wanted a bigger unit.'],
    fluff: ['Wrong amount of floof.', 'Customer specified the fluff level.', 'Floof mismatch!'],
    form: ['Wrong kind of cat entirely.', 'Customer ordered a different spooky.', 'Not enough vampurr.'],
    gear: ['Missing an accessory!', 'Customer asked for the full outfit.', 'Something is missing from this look.'],
    tooBig: ['Too much chonk for this box!', 'This box was not rated for that chonk.', 'Over the chonk limit.'],
    colorSize: ['Wrong cat. Still adorable.', 'Close... but this parcel is incorrect.', 'That is a cat. Just not THE cat.'],
    overfull: ['Too many cats in one box!', 'The box is already full of cat.', 'This box has reached maximum cat.'],
    wrongBox: ['Right cat, wrong box!', 'Delivered to the neighbours. Oops.', 'Wrong address, great cat.'],
    bonk: ['Bonk. Kitty needs a better route.', 'Kitty met a crate. The crate won.', 'Bonk! Seeing little stars.'],
    wet: ['Kitty refuses to get wet.', 'Absolutely not. That is water.', 'Puddle detected. Cat declined.'],
    lost: ['That cat went somewhere creative.', 'Kitty has left the building.', 'Off on an unscheduled adventure.'],
    loop: ['Kitty is going in circles...', 'Round and round the cat goes.', 'Dizzy kitty. Break the loop!'],
    missing: ['Close... but this parcel is incomplete.', 'The box is still waiting for a cat.', 'Order not complete. More cats!'],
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
    /** The spot of the last hint is filled. */
    didIt: ['You already used my last hint. Clever kitty!'],
    /** The board works already. */
    works: ['Hmm, I like this one. Press the paw!'],
    /** Every hint of this level is used. */
    none: ['I am all out of hints. I believe in you, though!', 'No hints left. I could offer you a hairball?', 'My hint jar is empty. Your turn, genius!', 'That was everything I know. I am just a cat.'],
};

/** "a Slide", "an Antenna Machine". */
const a = (name: string) => `${/^[aeiou]/i.test(name) ? 'an' : 'a'} ${name}`;

/** The hints themselves. Names are machine names or delivery spots ("box A"); never call the player's idea wrong. */
export const HINT_LINES = {
    // 1. what went wrong
    noPaint: (m: string) => `The ${m} had no colour picked, so nothing happened. Tap it!`,
    noSpell: (m: string) => `The ${m} had no spell picked, so nothing happened. Tap it!`,
    bonk: (over: boolean) => `Kitty got stuck on this crate. Turn it sooner${over ? ', or find a way over' : ''}!`,
    wet: (over: boolean) => `Kitty will not swim. Turn it before this puddle${over ? ', or find a way over' : ''}!`,
    lost: 'Kitty wandered off the board here. Something should stop it sooner!',
    loop: 'Kitty keeps going round in circles here. It needs a way out!',
    overfull: (box: string) => `One cat too many went to ${box}. Send the extra one somewhere else!`,
    tooFew: (want: number, got: number) => `The orders want ${want} cats, but I only counted ${got}. Can you make more?`,
    waiting: (box: string) => `Good start! But ${box} still wants more cats.`,
    nobody: (box: string) => `Nobody came to ${box}. It looks so lonely!`,
    wrongBox: (box: string) => `Lovely cat, wrong address. That one belongs in ${box}!`,
    looks: (box: string, want: string, got: string, more: boolean) => `The cat for ${box} should be ${want}, not ${got}.${more ? ' And that is just for a start!' : ''}`,
    // 2. which machine
    extra: 'Everything you need is there. One machine is just in the way!',
    turn: (m: string) => `So close! Try turning ${m}.`,
    recolour: (m: string) => `So close! Try another colour on ${m}.`,
    respell: (m: string) => `So close! Try another spell on ${m}.`,
    move: (m: string) => `Nearly! Try ${m} on a different tile.`,
    swap: (m: string, other: string) => `Nearly! What if ${m} was ${a(other)} instead?`,
    addOne: (m: string) => `I like it! Just one thing missing: ${a(m)}.`,
    addMore: (m: string, n: number) => `I like where this is going! ${n} more to add, and one is ${a(m)}.`,
    tryMachine: (m: string) => `I would try ${a(m)} next.`,
    elsewhere: (m: string) => `In my version, ${a(m)} sits somewhere else.`,
    // 3. where
    row: (m: string) => `Try ${a(m)} somewhere in this row.`,
    spot: (m: string) => `In my version, ${a(m)} goes on the glowing spot.`,
    spotTaken: (m: string, there: string) => `In my version, ${a(m)} goes where the ${there} is.`,
    spotSame: (m: string) => `In my version, the ${m} here is set another way.`,
    /** A hint repeated after the board changed. */
    again: (hint: string) => `Last time I said: ${hint}`,
    /** Out of hints, but it did watch the new try. */
    outBut: (why: string) => `No hints left, but I did see this: ${why[0].toLowerCase()}${why.slice(1)}`,
};
