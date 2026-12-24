import type { AnimeStats } from '../types';

const MINUTES_PER_DAY = 1440;

const formatWithCommas = (value: number) => value.toLocaleString('en-US');

/**
 * Words a total as a lower bound, like "more than 800", so it stays true as
 * the total grows, even when the saved numbers are out of date.
 * @param value The exact total.
 * @param step Rounds the total down to a multiple of this.
 * @param prefix The words before the number, like "more than".
 * @returns The wording, or just the exact number when it's already round or
 * under one step.
 */
const formatLowerBound = (value: number, step: number, prefix: string) => {
    const roundedDown = Math.floor(value / step) * step;
    return roundedDown === 0 || roundedDown === value
        ? formatWithCommas(value)
        : `${prefix} ${formatWithCommas(roundedDown)}`;
};

/**
 * Words the statistics for the Anime paragraph.
 * @param stats The exact totals.
 * @returns Each total's wording, like "more than 800", with the minutes
 * turned into days.
 */
export const formatAnimeStats = ({
    count,
    episodesWatched,
    minutesWatched,
}: AnimeStats): { shows: string; episodes: string; days: string } => ({
    shows: formatLowerBound(count, 100, 'more than'),
    episodes: formatLowerBound(episodesWatched, 100, 'over'),
    days: formatLowerBound(minutesWatched / MINUTES_PER_DAY, 1, 'more than'),
});
