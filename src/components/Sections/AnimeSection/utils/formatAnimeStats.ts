import type { AnimeStats } from '../../../../types/anime';

const MINUTES_PER_DAY = 1440;

const withCommas = (value: number) => value.toLocaleString('en-US');

/**
 * Words the statistics for the Anime paragraph, rounded so they read
 * naturally and stay true as the numbers grow.
 */
export const formatAnimeStats = ({
    count,
    episodesWatched,
    minutesWatched,
}: AnimeStats): { shows: string; episodes: string; days: string } => {
    const showsHundreds = Math.floor(count / 100) * 100;
    // Under 100, or a round hundred, the exact number reads best
    const shows =
        showsHundreds === 0 || showsHundreds === count
            ? withCommas(count)
            : `more than ${withCommas(showsHundreds)}`;

    return {
        shows,
        episodes: `about ${withCommas(Math.round(episodesWatched / 100) * 100)}`,
        days: `roughly ${withCommas(Math.round(minutesWatched / MINUTES_PER_DAY))}`,
    };
};
