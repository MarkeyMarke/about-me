import { DICE_ROLL_RESPONSES } from '../../../../../constants/data/diceRollResponses';
import { getRollResponse } from '../getRollResponse';

const linesFor = (roll: number) =>
    DICE_ROLL_RESPONSES.find(
        ({ lowest, highest }) => roll >= lowest && roll <= highest,
    )?.lines ?? [];

describe('getRollResponse', () => {
    afterEach(() => {
        vi.restoreAllMocks();
    });

    test.each([1, 2, 5, 6, 10, 11, 15, 16, 19, 20])(
        'pick a line from the band of a %i',
        (roll) => {
            expect(linesFor(roll)).toContain(getRollResponse(roll));
        },
    );

    test('never pick the line shown last', () => {
        const [first] = linesFor(1);
        // A draw of 0 would pick the first line if it weren't left out
        vi.spyOn(Math, 'random').mockReturnValue(0);

        expect(getRollResponse(1, first)).not.toBe(first);
    });

    test('can pick any line in the band', () => {
        const lines = linesFor(20);
        vi.spyOn(Math, 'random')
            .mockReturnValueOnce(0)
            .mockReturnValueOnce(0.9999);

        expect(getRollResponse(20)).toBe(lines.at(0));
        expect(getRollResponse(20)).toBe(lines.at(-1));
    });

    test('reject a roll outside 1 to 20', () => {
        expect(() => getRollResponse(0)).toThrow(RangeError);
        expect(() => getRollResponse(21)).toThrow(RangeError);
    });
});
