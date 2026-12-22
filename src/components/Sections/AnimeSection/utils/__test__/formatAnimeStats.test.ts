import { formatAnimeStats } from '../formatAnimeStats';

const today = { count: 820, episodesWatched: 9715, minutesWatched: 238023 };

describe('formatAnimeStats', () => {
    test("word today's numbers the way the paragraph reads", () => {
        expect(formatAnimeStats(today)).toEqual({
            shows: 'more than 800',
            episodes: 'over 9,700',
            days: 'more than 165',
        });
    });

    test.each([
        [900, '900'],
        [85, '85'],
        [1234, 'more than 1,200'],
    ])('word %i shows as %s', (count, shows) => {
        expect(formatAnimeStats({ ...today, count }).shows).toBe(shows);
    });

    test.each([
        [9650, 'over 9,600'],
        [9700, '9,700'],
    ])('round %i episodes down to %s', (episodesWatched, episodes) => {
        expect(formatAnimeStats({ ...today, episodesWatched }).episodes).toBe(
            episodes,
        );
    });

    test.each([
        [144719, 'more than 100'],
        [144000, '100'],
    ])('round %i minutes down to %s days', (minutesWatched, days) => {
        expect(formatAnimeStats({ ...today, minutesWatched }).days).toBe(days);
    });
});
