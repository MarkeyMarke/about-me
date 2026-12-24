/**
 * Picks a random whole number.
 * @param low The smallest number it can pick.
 * @param high The largest number it can pick.
 * @returns A whole number from `low` to `high`, both included.
 */
export const getRandomNumber = (low = 0, high = 100): number => {
    const r = Math.floor(Math.random() * (high - low + 1)) + low;
    return r;
};
