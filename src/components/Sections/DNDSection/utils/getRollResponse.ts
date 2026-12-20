import { DICE_ROLL_RESPONSES } from '../../../../constants/data/diceRollResponses';
import { getRandomNumber } from '../../../../services/random';

/**
 * Picks what the DM says about a d20 roll: a random line from the roll's
 * band, never the one shown last.
 * @param roll The number rolled, 1 to 20.
 * @param previous The line shown after the last roll, if any.
 * @returns A line from the roll's band.
 */
export const getRollResponse = (roll: number, previous?: string): string => {
    const band = DICE_ROLL_RESPONSES.find(
        ({ lowest, highest }) => roll >= lowest && roll <= highest,
    );
    const candidates = band?.lines.filter((line) => line !== previous) ?? [];
    const line = candidates[getRandomNumber(0, candidates.length - 1)];
    // Only a roll outside 1 to 20 gets here: every band has several lines
    if (line === undefined) {
        throw new RangeError(`No dice roll responses for a roll of ${roll}`);
    }
    return line;
};
