/*
    What the DM says after each roll of the D&D section's d20, in bands
    from natural 1 to natural 20. A line from the roll's band is picked at
    random, never the same line twice in a row.
    To add a line, put it in its band and keep it within
    MAX_ROLL_RESPONSE_LENGTH characters.
*/

// Shown in the bubble before the first roll
export const ROLL_PROMPT = 'Roll for initiative!';

/*
    Agreed so the longest line fits in the bubble's fixed space under the
    die: three lines of text at every screen width. Raising it means making
    that space bigger too ($bubble-lines in DiceRoller.module.scss).
    Checked with sentence-case lines: capital letters are wider, so a line
    written mostly in capitals may need a fourth line and spill out.
*/
export const MAX_ROLL_RESPONSE_LENGTH = 60;

export const DICE_ROLL_RESPONSES = [
    {
        lowest: 1,
        highest: 1,
        lines: [
            'Natural 1. The dice gods are laughing.',
            'You trip over your own cloak. Everyone saw.',
            'Your sword is stuck in its sheath. Again.',
            'The goblins act first. And second.',
            'Even the mimic feels sorry for you.',
        ],
    },
    {
        lowest: 2,
        highest: 5,
        lines: [
            'Oof. Maybe let the rogue go first.',
            'You were still finding your dice.',
            'The goblins look unimpressed.',
        ],
    },
    {
        lowest: 6,
        highest: 10,
        lines: [
            'Not bad, not great. Very adventurer.',
            'You act... eventually.',
            'Middle of the pack. The bard is behind you.',
        ],
    },
    {
        lowest: 11,
        highest: 15,
        lines: [
            'Solid roll! The party nods.',
            'Quick on your feet!',
            'You draw steel before the orc does.',
        ],
    },
    {
        lowest: 16,
        highest: 19,
        lines: [
            'Lightning reflexes!',
            'You move before the dragon blinks.',
            'The wizard wishes they rolled like that.',
        ],
    },
    {
        lowest: 20,
        highest: 20,
        lines: [
            'NATURAL 20! The bards will sing of this.',
            'Critical success! Roll it again, I dare you.',
            'Twenty! You act before the DM finishes talking.',
            'The dice gods smile on you today.',
            'A natural 20. Somebody screenshot that.',
        ],
    },
] as const;
