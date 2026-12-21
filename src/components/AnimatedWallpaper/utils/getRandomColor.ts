import { getRandomNumber } from '../../../utils/getRandomNumber';

/** The colors a wallpaper circle can be. */
export const CIRCLE_HEX_COLORS = [
    '#c6e3fd',
    '#a6cbec',
    '#cfdce7',
    '#7e95a9',
    '#95ceff',
    '#cce7ff',
] as const;

/** Picks one of the circle colors at random. */
export const getRandomColor = (): string => {
    const index = getRandomNumber(0, CIRCLE_HEX_COLORS.length - 1);
    // The index is always in range; the fallback only satisfies the types.
    return CIRCLE_HEX_COLORS[index] ?? CIRCLE_HEX_COLORS[0];
};
