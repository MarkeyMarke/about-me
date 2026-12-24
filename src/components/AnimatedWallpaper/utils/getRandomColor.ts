import { getRandomNumber } from '@/utils/getRandomNumber';
import { CIRCLE_HEX_COLORS } from '../constants/circleHexColors';

/**
 * Picks one of the circle colors at random.
 * @returns A hex color from `CIRCLE_HEX_COLORS`.
 */
export const getRandomColor = (): string => {
    const index = getRandomNumber(0, CIRCLE_HEX_COLORS.length - 1);
    // The index is always in range; the fallback only satisfies the types.
    return CIRCLE_HEX_COLORS[index] ?? CIRCLE_HEX_COLORS[0];
};
