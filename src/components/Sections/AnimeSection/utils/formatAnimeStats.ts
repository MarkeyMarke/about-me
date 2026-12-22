import type { AnimeStats } from '../types';

const MINUTES_PER_DAY = 1440;

const formatWithCommas = (value: number) => value.toLocaleString('en-US');

/**
 * Words a total as a lower bound, like "more than 800": rounded down to a
 * multiple of `step`, so it stays true as the total grows, even when the
 * saved numbers are out of date. A total that's already round, or under one
 * step, reads best as the exact number.
 */
const formatLowerBound = (value: number, step: number, prefix: string) => {
    const roundedDown = Math.floor(value / step) * step;
    return roundedDown === 0 || roundedDown === value
        ? formatWithCommas(value)
        : `${prefix} ${formatWithCommas(roundedDown)}`;
};

/** Words the statistics for the Anime paragraph. */
export const formatAnimeStats = ({
    count,
    episodesWatched,
    minutesWatched,
}: AnimeStats): { shows: string; episodes: string; days: string } => ({
    shows: formatLowerBound(count, 100, 'more than'),
    episodes: formatLowerBound(episodesWatched, 100, 'over'),
    days: formatLowerBound(minutesWatched / MINUTES_PER_DAY, 1, 'more than'),
});
