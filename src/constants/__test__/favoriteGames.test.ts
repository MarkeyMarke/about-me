import {
    FAVORITE_GAMES,
    getSteamCoverSrcSet,
    getSteamCoverUrl,
    getSteamStoreUrl,
} from '../favoriteGames';

describe('favoriteGames', () => {
    test('build Steam URLs from an app ID', () => {
        expect(getSteamStoreUrl(1245620)).toBe(
            'https://store.steampowered.com/app/1245620/',
        );
        expect(getSteamCoverUrl(1245620)).toBe(
            'https://cdn.cloudflare.steamstatic.com/steam/apps/1245620/library_600x900.jpg',
        );
        expect(getSteamCoverSrcSet(1245620)).toBe(
            'https://cdn.cloudflare.steamstatic.com/steam/apps/1245620/library_600x900.jpg 1x, https://cdn.cloudflare.steamstatic.com/steam/apps/1245620/library_600x900_2x.jpg 2x',
        );
    });

    test('every game has a unique id and app ID', () => {
        const ids = FAVORITE_GAMES.map(({ id }) => id);
        const appIds = FAVORITE_GAMES.map(({ steamAppId }) => steamAppId);
        expect(new Set(ids).size).toBe(FAVORITE_GAMES.length);
        expect(new Set(appIds).size).toBe(FAVORITE_GAMES.length);
    });

    test('every game links to its own store page and cover', () => {
        FAVORITE_GAMES.forEach(
            ({ steamAppId, href, imageSrc, imageSrcSet }) => {
                expect(href).toBe(getSteamStoreUrl(steamAppId));
                expect(imageSrc).toBe(getSteamCoverUrl(steamAppId));
                expect(imageSrcSet).toBe(getSteamCoverSrcSet(steamAppId));
            },
        );
    });
});
