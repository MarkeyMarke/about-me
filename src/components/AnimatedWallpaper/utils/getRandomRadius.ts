import { getRandomNumber } from '@/utils/getRandomNumber';

/**
 * Picks a random circle size.
 * @returns A CSS length from `10vh` to `35vh`.
 */
export const getRandomRadius = (): string => {
    return `${getRandomNumber(10, 35)}vh`;
};
