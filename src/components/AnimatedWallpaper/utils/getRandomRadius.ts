import { getRandomNumber } from '../../../services/getRandomNumber';

/** A random circle size, from 10vh to 35vh. */
export const getRandomRadius = (): string => {
    return `${getRandomNumber(10, 35)}vh`;
};
