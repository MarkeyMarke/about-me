import { getLocalDayNumber } from './getLocalDayNumber';
import { getPassOrder } from './getPassOrder';

export interface QuoteRotation {
    /** The quote indices in the order this pass shows them */
    order: readonly number[];
    /** Where the date falls in that order: order[start] is its quote */
    start: number;
}

/**
 * Where a date falls in the quote rotation. Each pass through the list has
 * its own shuffle, so every quote shows once before any repeats. Changing the
 * number of quotes reshuffles the order.
 */
export function getQuoteRotation(count: number, date: Date): QuoteRotation {
    const day = getLocalDayNumber(date);
    const pass = Math.floor(day / count);
    // Stays positive for dates before 1970, where day is negative
    const start = ((day % count) + count) % count;

    return { order: getPassOrder(count, pass), start };
}
