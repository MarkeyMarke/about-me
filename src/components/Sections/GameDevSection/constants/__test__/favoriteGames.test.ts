import { FAVORITE_GAMES } from '../favoriteGames';
import { getSteamCoverSrcSet } from '../../utils/getSteamCoverSrcSet';
import { getSteamCoverUrl } from '../../utils/getSteamCoverUrl';
import { getSteamStoreUrl } from '../../../../../utils/getSteamStoreUrl';

describe('favoriteGames', () => {
    test('show exactly 20 games, mirroring the Discord profile', () => {
        expect(FAVORITE_GAMES).toHaveLength(20);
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
