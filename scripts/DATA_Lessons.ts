/**
 * DATA_Lessons
 * ------------
 * How the adventure teaches. A puzzle game rule of thumb, kept the same in every world:
 *
 *   piece A once -> two of A -> piece B once -> two of B -> A and B together, twice
 *   -> piece C once -> two of C -> everything together, twice -> ...
 *
 * so there is never more than one new thing on screen, and a new piece always comes alone (or
 * with the Slide, the first piece everybody knows).
 *
 * A machine a world dresses up under its own name (the Paw Launcher is a Catapult in the medieval
 * world) looks new to the player, so its first level there is a small one too.
 *
 * Each entry is one level: `use` lists exactly the machines in its tray (a teleporter is a pair).
 * Entries with a hand-made level in DATA_WorldLevels.ts only describe it; the rest are built by
 * tools/build-worlds.ts. GEN_Teaching.ts checks the finished levels against these rules.
 */
import { ComponentType } from './DATA_Components';

export interface Lesson {
    id: number;
    use: ComponentType[];
    name: string;
    hint: string;
    /** Cats coming in from two doors (makeover machines need a second cat to need a second one). */
    starts?: 1 | 2;
    /** Difficulty score to aim for. */
    target?: number;
}

const S: ComponentType = 'redirector';

export const LESSONS: Lesson[] = [
    // ------------------------------------------------ World 1: Slide, Paint Booth, Paw Launcher
    { id: 1, use: [S], name: 'Special Delivery', hint: 'Get kitty to the box! Drag the Slide onto the floor.' },
    { id: 2, use: [S, S], name: 'Round the Corner', hint: 'Two Slides this time. Tap one to turn it.', target: 2.6 },
    { id: 3, use: ['paint'], name: 'Orange Is the New Cat', hint: 'The box wants an orange cat. Tap the Paint Booth to pick a colour!' },
    { id: 4, use: ['paint', 'paint'], name: 'Two Coats, Please', hint: 'Two cats, two colours. One booth each!', starts: 2, target: 4.5 },
    { id: 5, use: [S, 'paint'], name: 'Fresh Coat', hint: 'Paint the cat, then show it the way.', target: 3.4 },
    { id: 6, use: [S, S, 'paint'], name: 'Scenic Route', hint: 'The long way round, with a stop for paint.', target: 4.6 },
    { id: 7, use: ['launcher'], name: 'Handle With Paws', hint: 'Too wet to walk? The Paw Launcher throws cats 3 tiles!' },
    { id: 8, use: ['launcher', 'launcher'], name: 'Hop, Hop', hint: 'One throw is not enough. Use two!', target: 3 },
    { id: 9, use: [S, 'paint', 'launcher'], name: 'Priority Purr', hint: 'A bit of everything: turn, paint and throw.', target: 5 },
    { id: 10, use: [S, S, 'paint', 'launcher'], name: 'Some Assembly Required', hint: 'Turn, turn, paint and throw. You know all of these!', target: 6.2 },
    // ...and five more to play with them: crowds, sharing, long routes, two cats at once
    { id: 11, use: [S, 'paint', 'launcher'], name: 'Cat Rush Hour', hint: 'Three cats in a row! One set of machines is enough for all of them.' },
    { id: 12, use: [S, S, 'paint'], name: 'Sharing Is Caring', hint: 'Two cats, but only one Paint Booth. Bring them together!' },
    { id: 13, use: [S, 'launcher', 'launcher', 'paint'], name: 'Island Hopping', hint: 'Hop to the island, then hop again. Where does the paint fit?' },
    { id: 14, use: [S, 'launcher', 'launcher', 'paint'], name: 'Opposite Directions', hint: 'They both need to cross, but only one needs paint.' },
    { id: 15, use: [S, S, 'launcher', 'paint', 'paint'], name: 'Grand Contraption', hint: 'The workshop finale: two cats, every machine, one box.' },

    // ------------------------------------------------ World 2: Fluffifier, Chonk Machine, Dream Portal
    { id: 16, use: ['fluff'], name: 'Maximum Floof', hint: 'New machine! The Fluffifier makes cats fluffy.' },
    { id: 17, use: ['fluff', 'fluff'], name: 'Pillow Fight', hint: 'Two sleepy cats, and both want to be fluffy.', starts: 2, target: 4 },
    { id: 18, use: ['chonk'], name: 'Midnight Snack', hint: 'New machine! The Chonk Machine makes a cat one size bigger.' },
    { id: 19, use: [S, 'chonk', 'chonk'], name: 'Second Helping', hint: 'From small to LARGE takes two.', target: 4.4 },
    { id: 20, use: ['fluff', 'chonk'], name: 'Big Soft Blanket', hint: 'Bigger and fluffier, please.', starts: 1, target: 3.4 },
    { id: 21, use: [S, S, 'fluff', 'chonk'], name: 'Duvet Day', hint: 'Same two machines, longer way to bed.', target: 6 },
    { id: 22, use: ['teleporter'], name: 'Dream Delivery', hint: 'New machine! In one Dream Portal, out of the other.' },
    { id: 23, use: ['teleporter', 'teleporter'], name: 'A Dream Within a Dream', hint: 'Two pairs of portals. The colours show which belong together.', target: 5.5 },
    { id: 24, use: [S, 'teleporter', 'chonk'], name: 'Moon Door', hint: 'A snack, a portal, and straight to bed.', target: 5.5 },
    { id: 25, use: [S, 'teleporter', 'fluff', 'chonk'], name: 'Midnight Express', hint: 'Everything from this world, all together.', target: 6.8 },

    // ------------------------------------------------ World 3: Antennas, Anti-Gravity Beam, Copycat (+ Star Gate)
    { id: 36, use: ['antenna'], name: 'Houston, We Have a Cat', hint: 'New machine! It gives cats little antennas.' },
    { id: 37, use: ['antenna', 'antenna'], name: 'Signal Boost', hint: 'Two space cadets, two pairs of antennas.', starts: 2, target: 4 },
    { id: 38, use: ['fan'], name: 'Zero-G Delivery', hint: 'New machine! The beam floats cats up to 4 tiles, over goo too.' },
    { id: 39, use: ['fan', 'fan'], name: 'Zero Gravi-kitty', hint: 'Float, then float again.', target: 3 },
    { id: 40, use: ['antenna', 'fan'], name: 'Good Reception', hint: 'Antennas on, then up, up and away.', target: 3.4 },
    { id: 41, use: [S, S, 'antenna', 'fan'], name: 'Tractor Beam', hint: 'Same two machines, with a few turns on the way.', target: 6 },
    { id: 42, use: ['copycat'], name: 'Double Trouble', hint: 'New machine! One cat in, two cats out.' },
    { id: 43, use: ['copycat', 'copycat'], name: 'Triple Trouble', hint: 'Three UFOs, one cat. Copy a copy!', target: 6.5 },
    { id: 44, use: ['copycat', 'antenna'], name: 'Clone Wars-ish', hint: 'Antennas for one, or for both? Check the orders.', target: 5.5 },
    { id: 45, use: [S, 'copycat', 'antenna', 'fan'], name: 'Mothership', hint: 'Everything from this world, all together.', target: 8 },
    { id: 46, use: [S, 'teleporter'], name: 'Wormhole', hint: 'A Star Gate works just like a Dream Portal.', target: 4.2 },

    // ------------------------------------------------ World 4: Supernatural Converter, Bat Wings, Cloak
    { id: 61, use: ['converter'], name: 'Not Enough Vampurr', hint: 'New machine! Tap the Converter and pick a spooky look.' },
    { id: 62, use: ['converter', 'converter'], name: 'Spooky Siblings', hint: 'Two cats, two different frights.', starts: 2, target: 4.2 },
    { id: 63, use: ['wings'], name: 'Flap Happy', hint: 'New machine! Cats with bat wings cross water.' },
    { id: 64, use: ['wings', 'wings'], name: 'Bat Brigade', hint: 'Nobody swims tonight. Wings for both!', starts: 2, target: 4 },
    { id: 65, use: ['converter', 'wings'], name: 'Belfry Business', hint: 'Spooky, and ready to fly.', target: 3.6 },
    { id: 66, use: [S, S, 'converter', 'wings'], name: 'Night Flight', hint: 'Same two machines, longer flight.', target: 6 },
    { id: 67, use: [S, 'cloak'], name: 'Dramatic Entrance', hint: 'New machine! Every vampire needs a cloak. Swish!' },
    { id: 68, use: ['cloak', 'cloak'], name: 'Cape Expectations', hint: 'Two cats, two capes.', starts: 2, target: 4 },
    { id: 69, use: [S, 'cloak', 'wings'], name: 'Cloak and Dagger', hint: 'A cloak AND wings. Very dramatic.', target: 5 },
    { id: 70, use: [S, 'converter', 'cloak', 'wings'], name: 'Full Moon Frenzy', hint: 'Everything from this world, all together.', target: 6.6 },

    // ------------------------------------------------ World 5: Robot Converter, Magnetic Launcher, Smol Machine (+ Warp Pad)
    { id: 91, use: ['robot'], name: 'Have You Tried Rebooting?', hint: 'New machine! It turns any cat into a robot cat.' },
    { id: 92, use: ['robot', 'robot'], name: 'Robo Twins', hint: 'Two cats to upgrade.', starts: 2, target: 4 },
    { id: 93, use: ['magnet'], name: 'Magnetic Purrsonality', hint: 'New machine! The magnet flings ROBOT cats 3 tiles.' },
    { id: 94, use: ['magnet', 'magnet'], name: 'Opposites Attract', hint: 'From one magnet to the next.', target: 3 },
    { id: 95, use: ['robot', 'magnet'], name: 'Assembly Line', hint: 'Ordinary cats are not magnetic. Yet.' },
    { id: 96, use: [S, S, 'robot', 'magnet'], name: 'Animal Magnetism', hint: 'Robot first, magnet second, and mind the corners.', target: 6 },
    { id: 97, use: [S, 'smol'], name: 'Zip File', hint: 'New machine! The Smol Machine makes a cat one size smaller.' },
    { id: 98, use: [S, 'smol', 'smol'], name: 'Extra Compressed', hint: 'From large to small takes two.', target: 4.4 },
    { id: 99, use: [S, 'smol', 'robot'], name: 'Nuts and Bolts', hint: 'A small robot, coming right up.', target: 5 },
    { id: 100, use: [S, 'robot', 'magnet', 'smol'], name: 'System Overlord', hint: 'Everything from this world, all together.', target: 6.6 },
    { id: 101, use: [S, 'teleporter'], name: 'Wireless Transfer', hint: 'Warp Pads: in one, out of the other. You know this one!', target: 4.2 },

    // ------------------------------------------------ World 6: Armour, Crown (+ Catapult, Royal Bellows, Magic Mirror)
    { id: 131, use: [S, 'armour'], name: 'Arise, Sir Meow', hint: 'New machine! Suit up at the Armour Forge.' },
    { id: 132, use: ['armour', 'armour'], name: 'Suit Yourself', hint: 'Two brave knights, two suits.', starts: 2, target: 4 },
    { id: 133, use: ['crown'], name: 'Coronation Day', hint: 'New machine! Crown the cat. All hail.' },
    { id: 134, use: ['crown', 'crown'], name: 'Two Kingdoms', hint: 'One crown each, or there will be a war.', starts: 2, target: 4 },
    { id: 135, use: ['armour', 'crown'], name: 'Knight School', hint: 'Armour and a crown. Very royal.', target: 3.6 },
    { id: 136, use: [S, S, 'armour', 'crown'], name: 'Heir Mail', hint: 'Same two machines, longer road.', target: 6 },
    { id: 137, use: [S, 'launcher'], name: 'Siege Engine', hint: 'The Catapult throws cats 3 tiles, just like a Paw Launcher.', target: 3.2 },
    { id: 138, use: ['crown', 'launcher'], name: 'Royal Airmail', hint: 'Crown it, then catapult it over the moat.' },
    { id: 139, use: [S, 'fan'], name: 'Hot Air', hint: 'The Royal Bellows float cats up to 4 tiles, like the beam in space.', target: 3.2 },
    { id: 140, use: [S, 'armour', 'crown', 'launcher'], name: 'Castle Siege', hint: 'The whole kingdom, all together.', target: 6.8 },
    { id: 141, use: [S, 'teleporter'], name: 'Through the Looking Glass', hint: 'Magic Mirrors: step into one, out of the other.', target: 4.2 },
];

export const LESSON_BY_ID = new Map(LESSONS.map((l) => [l.id, l]));
