import { getLocalDayNumber } from './getLocalDayNumber';
import { getPassOrder } from './getPassOrder';

/** One pass through the quotes, and a date's place in it */
export interface QuoteRotation {
    /** The quote indices in the order this pass shows them */
    order: readonly number[];
    /** Where the date falls in that order: order[start] is its quote */
    start: number;
}

/**
 * Finds where a date falls in the quote rotation. Each pass through the list
 * takes one day per quote and has its own shuffle, so every quote shows once
 * before any repeats. The shuffle depends only on the date and the count, so
 * every visitor gets the same order with nothing stored.
 * @param count How many quotes there are, at least 3.
 * @param date The visitor's current date.
 * @returns The pass the date falls in, and the date's place in it.
 */
export function getQuoteRotation(count: number, date: Date): QuoteRotation {
    const day = getLocalDayNumber(date);
    const pass = Math.floor(day / count);
    // Stays positive for dates before 1970, where day is negative
    const start = ((day % count) + count) % count;

    return { order: getPassOrder(count, pass), start };
}
