import { formatAnimeStats } from '../formatAnimeStats';

const today = { count: 820, episodesWatched: 9715, minutesWatched: 238023 };

describe('formatAnimeStats', () => {
    test("word today's numbers the way the paragraph reads", () => {
        expect(formatAnimeStats(today)).toEqual({
            shows: 'more than 800',
            episodes: 'about 9,700',
            days: 'roughly 165',
        });
    });

    test.each([
        [900, '900'],
        [85, '85'],
        [1234, 'more than 1,200'],
    ])('word %i shows as %s', (count, shows) => {
        expect(formatAnimeStats({ ...today, count }).shows).toBe(shows);
    });

    test('round episodes to the nearest hundred', () => {
        expect(
            formatAnimeStats({ ...today, episodesWatched: 9650 }).episodes,
        ).toBe('about 9,700');
    });

    test('round minutes to whole days', () => {
        expect(
            formatAnimeStats({ ...today, minutesWatched: 144719 }).days,
        ).toBe('roughly 100');
    });
});
