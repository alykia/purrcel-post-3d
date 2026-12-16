/**
 * DATA_Lessons
 * ------------
 * How the adventure teaches. A puzzle game rule of thumb, kept the same in every world:
 *
 *   piece A once -> two of A -> piece B once -> two of B -> A and B together, twice
 *   -> piece C once -> two of C -> everything together, twice -> ...
 *
 * ("two of B" may wait one level, when B with one Slide is the easier next step: the Copycat does)
 * so there is never more than one new thing on screen, and a new piece always comes alone (or
 * with the Slide, the first piece everybody knows).
 *
 * A level that does without the newest piece belongs before that piece arrives: players finish
 * playing with what they have, then meet something new, then use it in every lesson until the next
 * one. (`play` levels, after the lessons, mix whatever they like.)
 *
 * A machine a world dresses up under its own name (the Paw Launcher is a Catapult in the medieval
 * world) looks new to the player, so its first level there is a small one too.
 *
 * Each entry is one level: `use` lists exactly the machines in its tray (a teleporter is a pair).
 * Entries with a hand-made level in DATA_WorldLevels.ts only describe it; the rest are built by
 * tools/build-worlds.ts. GEN_Teaching.ts checks the finished levels against these rules.
 */
import { ComponentType } from './DATA_Components';
import { levelIn as at } from './DATA_Worlds';

export interface Lesson {
    id: number;
    use: ComponentType[];
    name: string;
    hint: string;
    /** Cats coming in from two doors (makeover machines need a second cat to need a second one). */
    starts?: 1 | 2;
    /** Difficulty score to aim for. */
    target?: number;
    /** Not teaching any more: free play with everything learned so far. */
    play?: boolean;
}

const S: ComponentType = 'redirector';

export const LESSONS: Lesson[] = [
    // ------------------------------------------------ World 1: Slide, Copycat, Paw Launcher
    { id: at('workshop', 1), use: [S], name: 'Special Delivery', hint: 'Drag the Slide in front of kitty, then tap it to turn it to the box!' },
    { id: at('workshop', 2), use: [S, S], name: 'Round the Corner', hint: 'Two Slides this time. Tap one to turn it.', target: 2.6 },
    { id: at('workshop', 3), use: ['copycat'], name: 'Double Trouble', hint: 'New machine! The Copycat: one cat in, two cats out.' },
    { id: at('workshop', 4), use: [S, 'copycat'], name: 'Copy That', hint: 'Make two cats, then show one of them the way.', target: 3.6 },
    { id: at('workshop', 5), use: ['copycat', 'copycat'], name: 'Triple Trouble', hint: 'Three boxes, one cat. Copy a copy!', target: 6 },
    { id: at('workshop', 6), use: [S, S, 'copycat'], name: 'Scenic Route', hint: 'One cat takes the short way. The other one does not.', target: 5 },
    { id: at('workshop', 7), use: ['launcher'], name: 'Handle With Paws', hint: 'Too wet to walk? The Paw Launcher throws cats 3 tiles!' },
    { id: at('workshop', 8), use: ['launcher', 'launcher'], name: 'Hop, Hop', hint: 'One throw is not enough. Use two!', target: 3 },
    { id: at('workshop', 9), use: [S, 'copycat', 'launcher'], name: 'Air Mail', hint: 'A bit of everything: turn, copy and throw.', target: 5.2 },
    { id: at('workshop', 10), use: [S, S, 'copycat', 'launcher'], name: 'Some Assembly Required', hint: 'Turn, turn, copy and throw. You know all of these!', target: 6.4 },
    // ...and five more to play with them: crowds, sharing, long routes, two cats at once
    { id: at('workshop', 11), use: [S, 'copycat', 'launcher'], name: 'Copy Machine Overload', hint: 'Three cats in a row! One set of machines is enough for all of them.', play: true },
    { id: at('workshop', 12), use: [S, S, 'launcher'], name: 'Room for Two', hint: 'Two cats, but only one Paw Launcher. Bring them together!', play: true },
    { id: at('workshop', 13), use: [S, 'launcher', 'copycat'], name: 'Both, Please', hint: 'Both boxes want both cats. One Copycat can do it!', play: true },
    { id: at('workshop', 14), use: [S, 'launcher', 'launcher', 'copycat'], name: 'Copy Overboard', hint: 'Hop to the island first. Where does the Copycat fit?', play: true },
    { id: at('workshop', 15), use: [S, S, 'launcher', 'copycat', 'copycat'], name: 'Grand Contraption', hint: 'The workshop finale: every machine, and cats everywhere.', play: true },

    // ------------------------------------------------ World 2: Paint Booth, Fluffifier
    { id: at('garden', 1), use: ['paint'], name: 'Orange Is the New Cat', hint: 'The basket wants an orange cat. Tap the Paint Booth to pick a colour!' },
    { id: at('garden', 2), use: ['paint', 'paint'], name: 'Two Coats, Please', hint: 'Two cats, two colours. One booth each!', starts: 2, target: 4.5 },
    { id: at('garden', 3), use: [S, 'paint'], name: 'Fresh Coat', hint: 'Paint the cat, then show it the way.', target: 3.4 },
    { id: at('garden', 4), use: ['copycat', 'paint'], name: 'Same Same, but Orange', hint: 'Paint one, or paint both? Check the baskets.', target: 5 },
    { id: at('garden', 5), use: [S, 'paint', 'launcher'], name: 'Priority Purr', hint: 'Turn, paint and throw. Mind the pond.', target: 5 },
    { id: at('garden', 6), use: ['fluff'], name: 'Maximum Floof', hint: 'New machine! The Fluffifier makes cats fluffy.' },
    { id: at('garden', 7), use: ['fluff', 'fluff'], name: 'Dandelion Season', hint: 'Two cats, and both want to be fluffy.', starts: 2, target: 4 },
    { id: at('garden', 8), use: ['paint', 'fluff'], name: 'Marigold', hint: 'Fluffy AND a new colour, please.', starts: 1, target: 3.6 },
    { id: at('garden', 9), use: [S, 'launcher', 'fluff'], name: 'Fluff on the Wind', hint: 'Fluff the cat up, then throw it over the pond.' },
    { id: at('garden', 10), use: [S, 'copycat', 'paint', 'fluff'], name: 'Flower Power', hint: 'Copies, colours and fluff, all together.', target: 7 },
    // ...and five more to play with everything so far
    { id: at('garden', 11), use: [S, 'paint', 'launcher'], name: 'Cat Rush Hour', hint: 'Three cats in a row! One set of machines is enough for all of them.', play: true },
    { id: at('garden', 12), use: [S, S, 'paint', 'fluff'], name: 'Sharing Is Caring', hint: 'Two cats, but only one of each machine. Bring them together!', play: true },
    { id: at('garden', 13), use: [S, 'launcher', 'launcher', 'paint'], name: 'Island Hopping', hint: 'Hop to the island, then hop again. Where does the paint fit?', play: true },
    { id: at('garden', 14), use: [S, 'launcher', 'launcher', 'paint', 'fluff'], name: 'Opposite Directions', hint: 'They both need to cross. One wants paint, the other wants fluff.', play: true },
    { id: at('garden', 15), use: [S, S, 'launcher', 'copycat', 'paint', 'fluff'], name: 'The Great Cat Picnic', hint: 'The garden finale: every machine, and four cats for lunch.', play: true },

    // ------------------------------------------------ World 3: Chonk Machine, Dream Portal
    { id: at('bedtime', 1), use: ['chonk'], name: 'Midnight Snack', hint: 'New machine! The Chonk Machine makes a cat one size bigger.' },
    { id: at('bedtime', 2), use: [S, 'chonk', 'chonk'], name: 'Second Helping', hint: 'From small to LARGE takes two.', target: 4.4 },
    { id: at('bedtime', 3), use: ['fluff', 'chonk'], name: 'Big Soft Blanket', hint: 'Bigger and fluffier, please.', starts: 1, target: 3.4 },
    { id: at('bedtime', 4), use: [S, S, 'fluff', 'chonk'], name: 'Duvet Day', hint: 'A snack, some fluff, and two turns on the way to bed.', target: 6 },
    { id: at('bedtime', 5), use: ['copycat', 'chonk'], name: 'Counting Cats', hint: 'Two beds, one cat. Who gets the snack?', target: 5 },
    { id: at('bedtime', 6), use: ['teleporter'], name: 'Dream Delivery', hint: 'New machine! In one Dream Portal, out of the other.' },
    { id: at('bedtime', 7), use: ['teleporter', 'teleporter'], name: 'A Dream Within a Dream', hint: 'Two pairs of portals. The colours show which belong together.', target: 5.5 },
    { id: at('bedtime', 8), use: [S, 'teleporter', 'chonk'], name: 'Moon Door', hint: 'A snack, a portal, and straight to bed.', target: 5.5 },
    { id: at('bedtime', 9), use: [S, 'teleporter', 'fluff', 'chonk'], name: 'Midnight Express', hint: 'Fluff, snacks and portals, all together.', target: 6.8 },
    { id: at('bedtime', 10), use: [S, 'copycat', 'teleporter'], name: 'Same Dream Twice', hint: 'Two cats, but only one portal. Who needs it?', target: 6 },

    // ------------------------------------------------ World 4: Antennas, Anti-Gravity Beam (+ Star Gate)
    { id: at('space', 1), use: ['antenna'], name: 'Houston, We Have a Cat', hint: 'New machine! It gives cats little antennas.' },
    { id: at('space', 2), use: ['antenna', 'antenna'], name: 'Signal Boost', hint: 'Two space cadets, two pairs of antennas.', starts: 2, target: 4 },
    { id: at('space', 3), use: ['copycat', 'antenna'], name: 'Clone Wars-ish', hint: 'The Copycat came along! Antennas for one, or for both?', target: 5.5 },
    { id: at('space', 4), use: ['fan'], name: 'Zero-G Delivery', hint: 'New machine! The beam floats cats up to 4 tiles, over goo too.' },
    { id: at('space', 5), use: ['fan', 'fan'], name: 'Zero Gravi-kitty', hint: 'Float, then float again.', target: 3 },
    { id: at('space', 6), use: ['antenna', 'fan'], name: 'Good Reception', hint: 'Antennas on, then up, up and away.', target: 3.4 },
    { id: at('space', 7), use: [S, S, 'antenna', 'fan'], name: 'Tractor Beam', hint: 'Antennas, a float, and two turns on the way.', target: 6 },
    { id: at('space', 8), use: ['copycat', 'fan'], name: 'Twin Engines', hint: 'Two cats, two UFOs, one beam.', target: 4.6 },
    { id: at('space', 9), use: [S, 'copycat', 'fan'], name: 'Parallel Universe', hint: 'One floats, one walks. Or is it the other way round?', target: 5.6 },
    { id: at('space', 10), use: [S, 'copycat', 'antenna', 'fan'], name: 'Mothership', hint: 'One cat, two UFOs. Copy it, dress it up and float it over!', target: 8 },
    { id: at('space', 11), use: [S, 'teleporter'], name: 'Wormhole', hint: 'A Star Gate works just like a Dream Portal.', target: 4.2 },

    // ------------------------------------------------ World 5: Supernatural Converter, Bat Wings, Cloak
    { id: at('gothic', 1), use: ['converter'], name: 'Not Enough Vampurr', hint: 'New machine! Tap the Converter and pick a spooky look.' },
    { id: at('gothic', 2), use: ['converter', 'converter'], name: 'Spooky Siblings', hint: 'Two cats, two different frights.', starts: 2, target: 4.2 },
    { id: at('gothic', 3), use: ['wings'], name: 'Flap Happy', hint: 'New machine! Cats with bat wings cross water.' },
    { id: at('gothic', 4), use: ['wings', 'wings'], name: 'Bat Brigade', hint: 'Nobody swims tonight. Wings for both!', starts: 2, target: 4 },
    { id: at('gothic', 5), use: ['converter', 'wings'], name: 'Belfry Business', hint: 'Spooky, and ready to fly.', target: 3.6 },
    { id: at('gothic', 6), use: [S, S, 'converter', 'wings'], name: 'Night Flight', hint: 'A spooky look, wings, and two turns on the way.', target: 6 },
    { id: at('gothic', 7), use: [S, 'cloak'], name: 'Dramatic Entrance', hint: 'New machine! Every vampire needs a cloak. Swish!' },
    { id: at('gothic', 8), use: ['cloak', 'cloak'], name: 'Cape Expectations', hint: 'Two cats, two capes.', starts: 2, target: 4 },
    { id: at('gothic', 9), use: [S, 'cloak', 'wings'], name: 'Cloak and Dagger', hint: 'A cloak AND wings. Very dramatic.', target: 5 },
    { id: at('gothic', 10), use: [S, 'converter', 'cloak', 'wings'], name: 'Full Moon Frenzy', hint: 'A spooky look, a cloak and wings. Check the bubble!', target: 6.6 },

    // ------------------------------------------------ World 6: Robot Converter, Magnetic Launcher, Smol Machine (+ Warp Pad)
    { id: at('robots', 1), use: ['robot'], name: 'Have You Tried Rebooting?', hint: 'New machine! It turns any cat into a robot cat.' },
    { id: at('robots', 2), use: ['robot', 'robot'], name: 'Robo Twins', hint: 'Two cats to upgrade.', starts: 2, target: 4 },
    { id: at('robots', 3), use: ['magnet'], name: 'Magnetic Purrsonality', hint: 'New machine! The magnet flings ROBOT cats 3 tiles.' },
    { id: at('robots', 4), use: ['magnet', 'magnet'], name: 'Opposites Attract', hint: 'From one magnet to the next.', target: 3 },
    { id: at('robots', 5), use: ['robot', 'magnet'], name: 'Assembly Line', hint: 'Ordinary cats are not magnetic. Yet.' },
    { id: at('robots', 6), use: [S, S, 'robot', 'magnet'], name: 'Animal Magnetism', hint: 'Robot first, magnet second, and mind the corners.', target: 6 },
    { id: at('robots', 7), use: [S, 'smol'], name: 'Zip File', hint: 'New machine! The Smol Machine makes a cat one size smaller.' },
    { id: at('robots', 8), use: [S, 'smol', 'smol'], name: 'Extra Compressed', hint: 'From large to small takes two.', target: 4.4 },
    { id: at('robots', 9), use: [S, 'smol', 'robot'], name: 'Nuts and Bolts', hint: 'A small robot, coming right up.', target: 5 },
    { id: at('robots', 10), use: [S, 'robot', 'magnet', 'smol'], name: 'System Overlord', hint: 'Smaller, and a robot before it meets the magnet!', target: 6.6 },
    { id: at('robots', 11), use: [S, 'teleporter'], name: 'Wireless Transfer', hint: 'Warp Pads: in one, out of the other. You know this one!', target: 4.2 },

    // ------------------------------------------------ World 7: Armour, Crown (+ Catapult, Royal Bellows, Magic Mirror)
    { id: at('medieval', 1), use: [S, 'armour'], name: 'Arise, Sir Meow', hint: 'New machine! Suit up at the Armour Forge.' },
    { id: at('medieval', 2), use: ['armour', 'armour'], name: 'Suit Yourself', hint: 'Two brave knights, two suits.', starts: 2, target: 4 },
    { id: at('medieval', 3), use: ['crown'], name: 'Coronation Day', hint: 'New machine! Crown the cat. All hail.' },
    { id: at('medieval', 4), use: ['crown', 'crown'], name: 'Two Kingdoms', hint: 'One crown each, or there will be a war.', starts: 2, target: 4 },
    { id: at('medieval', 5), use: ['armour', 'crown'], name: 'Knight School', hint: 'Armour and a crown. Very royal.', target: 3.6 },
    { id: at('medieval', 6), use: [S, S, 'armour', 'crown'], name: 'Heir Mail', hint: 'Armour, a crown, and two turns on the way.', target: 6 },
    { id: at('medieval', 7), use: [S, 'launcher'], name: 'Siege Engine', hint: 'The Catapult throws cats 3 tiles, just like a Paw Launcher.', target: 3.2 },
    { id: at('medieval', 8), use: ['crown', 'launcher'], name: 'Royal Airmail', hint: 'Crown it, then catapult it over the moat.' },
    { id: at('medieval', 9), use: [S, 'armour', 'crown', 'launcher'], name: 'Castle Siege', hint: 'Armour, a crown, and a throw with the Catapult.', target: 6.8 },
    { id: at('medieval', 10), use: [S, 'fan'], name: 'Hot Air', hint: 'The Royal Bellows float cats up to 4 tiles, like the beam in space.', target: 3.2 },
    { id: at('medieval', 11), use: [S, 'teleporter'], name: 'Through the Looking Glass', hint: 'Magic Mirrors: step into one, out of the other.', target: 4.2 },
];

export const LESSON_BY_ID = new Map(LESSONS.map((l) => [l.id, l]));
