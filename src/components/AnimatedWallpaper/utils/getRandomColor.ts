import { getRandomNumber } from '../../../services/getRandomNumber';
import { CIRCLE_HEX_COLORS } from './circleHexColors';

/** Picks one of the circle colors at random. */
export const getRandomColor = (): string => {
    const index = getRandomNumber(0, CIRCLE_HEX_COLORS.length - 1);
    // The index is always in range; the fallback only satisfies the types.
    return CIRCLE_HEX_COLORS[index] ?? CIRCLE_HEX_COLORS[0];
};
