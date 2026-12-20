import {
    ANIME_STATS_FALLBACK,
    FAVORITE_ANIME_TABS,
    SAVED_AVATAR_SOURCE_URL,
    SAVED_AVATAR_SRC,
} from '../favoriteAnime';

const ANILIST_CDN = 'https://s4.anilist.co/';

describe('favoriteAnime', () => {
    test('have six tabs of 10 shows', () => {
        expect(FAVORITE_ANIME_TABS).toHaveLength(6);
        FAVORITE_ANIME_TABS.forEach(({ anime }) => {
            expect(anime).toHaveLength(10);
        });
    });

    test('show each anime once', () => {
        const ids = FAVORITE_ANIME_TABS.flatMap(({ anime }) =>
            anime.map(({ anilistId }) => anilistId),
        );

        expect(new Set(ids).size).toBe(ids.length);
    });

    test("load every image from AniList's CDN", () => {
        expect(SAVED_AVATAR_SOURCE_URL.startsWith(ANILIST_CDN)).toBe(true);
        FAVORITE_ANIME_TABS.forEach(({ anime }) => {
            anime.forEach(({ coverUrl, coverUrl2x }) => {
                expect(coverUrl.startsWith(ANILIST_CDN)).toBe(true);
                expect(coverUrl2x.startsWith(ANILIST_CDN)).toBe(true);
            });
        });
    });

    test('bundle a saved copy of the avatar', () => {
        expect(SAVED_AVATAR_SRC).toMatch(/anilistAvatar\.\w+$/);
    });

    test('give every tab a unique anime- id', () => {
        const ids = FAVORITE_ANIME_TABS.map(({ id }) => id);

        expect(new Set(ids).size).toBe(ids.length);
        ids.forEach((id) => {
            expect(id).toMatch(/^anime-/);
        });
    });

    test('keep whole, positive statistics as the fallback', () => {
        Object.values(ANIME_STATS_FALLBACK).forEach((value) => {
            expect(Number.isInteger(value)).toBe(true);
            expect(value).toBeGreaterThan(0);
        });
        expect(Object.keys(ANIME_STATS_FALLBACK).sort()).toEqual([
            'count',
            'episodesWatched',
            'minutesWatched',
        ]);
    });
});
