import { getRandomNumber } from '@/utils/getRandomNumber';

/** Where a circle starts and ends its drift, as CSS variables. */
export type CircleCoords = Record<
    '--start-x' | '--start-y' | '--end-x' | '--end-y',
    string
>;

/**
 * Picks a random start and end point anywhere on the screen.
 * @returns The CSS variables the drift animation reads, in `vw` and `vh`.
 */
export const getRandomCoords = (): CircleCoords => {
    return {
        '--start-x': `${getRandomNumber()}vw`,
        '--start-y': `${getRandomNumber()}vh`,
        '--end-x': `${getRandomNumber()}vw`,
        '--end-y': `${getRandomNumber()}vh`,
    };
};
