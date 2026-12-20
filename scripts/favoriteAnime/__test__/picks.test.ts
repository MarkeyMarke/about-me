import { ANIME_PICKS } from '../picks.ts';

describe('ANIME_PICKS', () => {
    test('have six tabs of exactly 10 picks', () => {
        expect(ANIME_PICKS).toHaveLength(6);
        ANIME_PICKS.forEach(({ picks }) => {
            expect(picks).toHaveLength(10);
        });
    });

    test('pick each show once', () => {
        const ids = ANIME_PICKS.flatMap(({ picks }) =>
            picks.map(({ anilistId }) => anilistId),
        );

        expect(new Set(ids).size).toBe(60);
    });

    test('give every tab an anime- id', () => {
        ANIME_PICKS.forEach(({ id }) => {
            expect(id).toMatch(/^anime-/);
        });
    });
});
