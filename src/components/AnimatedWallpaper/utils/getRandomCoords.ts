import { getRandomNumber } from '../../../services/getRandomNumber';

/** Where a circle starts and ends its drift, as CSS variables. */
export type CircleCoords = Record<
    '--startX' | '--startY' | '--endX' | '--endY',
    string
>;

/** A random start and end point anywhere on the screen. */
export const getRandomCoords = (): CircleCoords => {
    return {
        '--startX': `${getRandomNumber()}vw`,
        '--startY': `${getRandomNumber()}vh`,
        '--endX': `${getRandomNumber()}vw`,
        '--endY': `${getRandomNumber()}vh`,
    };
};
