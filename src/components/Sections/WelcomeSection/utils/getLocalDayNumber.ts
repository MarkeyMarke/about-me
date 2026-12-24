const MS_PER_DAY = 86_400_000;

/**
 * Numbers a date's calendar day, going by the visitor's own time zone. Built
 * from the local year, month and day, so daylight saving doesn't shift it.
 * @param date Any time on that day.
 * @returns Whole days since 1 January 1970, negative before it.
 */
export function getLocalDayNumber(date: Date): number {
    const localMidnightAsUtc = Date.UTC(
        date.getFullYear(),
        date.getMonth(),
        date.getDate(),
    );
    return Math.floor(localMidnightAsUtc / MS_PER_DAY);
}
