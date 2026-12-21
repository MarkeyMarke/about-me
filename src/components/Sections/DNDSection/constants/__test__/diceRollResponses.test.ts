import { DICE_ROLL_RESPONSES } from '../diceRollResponses';

/*
    Agreed so the longest line fits in the bubble's fixed space under the
    die: three lines of text at every screen width. Raising it means making
    that space bigger too ($bubble-lines in
    ../../__styles__/DiceRoller.module.scss).
    Checked with sentence-case lines: capital letters are wider, so a line
    written mostly in capitals may need a fourth line and spill out.
*/
const MAX_ROLL_RESPONSE_LENGTH = 60;

const allLines = DICE_ROLL_RESPONSES.flatMap(({ lines }) => lines);

describe('dice roll responses', () => {
    test('every roll from 1 to 20 falls in exactly one band', () => {
        for (let roll = 1; roll <= 20; roll += 1) {
            const bands = DICE_ROLL_RESPONSES.filter(
                ({ lowest, highest }) => roll >= lowest && roll <= highest,
            );
            expect(bands).toHaveLength(1);
        }
    });

    test('natural 1 and natural 20 have bands of their own', () => {
        expect(DICE_ROLL_RESPONSES.at(0)).toMatchObject({
            lowest: 1,
            highest: 1,
        });
        expect(DICE_ROLL_RESPONSES.at(-1)).toMatchObject({
            lowest: 20,
            highest: 20,
        });
    });

    test('every band has enough lines, more for natural 1 and 20', () => {
        DICE_ROLL_RESPONSES.forEach(({ lowest, highest, lines }) => {
            const isNatural = lowest === highest;
            expect(lines.length).toBeGreaterThanOrEqual(isNatural ? 5 : 3);
        });
    });

    test.each(allLines)('"%s" is not empty and fits the bubble', (line) => {
        expect(line.trim()).not.toBe('');
        expect(line.length).toBeLessThanOrEqual(MAX_ROLL_RESPONSE_LENGTH);
    });

    test('no line is used twice', () => {
        expect(new Set(allLines).size).toBe(allLines.length);
    });
});
