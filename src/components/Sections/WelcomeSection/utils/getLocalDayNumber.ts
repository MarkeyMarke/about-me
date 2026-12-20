const MS_PER_DAY = 86_400_000;

/**
 * Days since 1 January 1970 for the date's local calendar day. Built from the
 * local year, month and day, so time zones and daylight saving don't shift it.
 */
export function getLocalDayNumber(date: Date): number {
    const localMidnightAsUtc = Date.UTC(
        date.getFullYear(),
        date.getMonth(),
        date.getDate(),
    );
    return Math.floor(localMidnightAsUtc / MS_PER_DAY);
}
