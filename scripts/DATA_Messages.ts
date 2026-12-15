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
