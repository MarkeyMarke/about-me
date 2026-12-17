import { getRandomNumber } from '../../services/getRandomNumber';

const CIRCLE_HEX_COLORS = [
    '#c6e3fd',
    '#a6cbec',
    '#cfdce7',
    '#7e95a9',
    '#95ceff',
    '#cce7ff',
] as const;

export type CircleCoords = Record<
    '--startX' | '--startY' | '--endX' | '--endY',
    string
>;

export const getRandomColor = (): string => {
    const index = getRandomNumber(0, CIRCLE_HEX_COLORS.length - 1);
    // The index is always in range; the fallback only satisfies the types.
    return CIRCLE_HEX_COLORS[index] ?? CIRCLE_HEX_COLORS[0];
};

export const getRandomRadius = (): string => {
    return `${getRandomNumber(10, 35)}vh`;
};

export const getRandomCoords = (): CircleCoords => {
    return {
        '--startX': `${getRandomNumber()}vw`,
        '--startY': `${getRandomNumber()}vh`,
        '--endX': `${getRandomNumber()}vw`,
        '--endY': `${getRandomNumber()}vh`,
    };
};
