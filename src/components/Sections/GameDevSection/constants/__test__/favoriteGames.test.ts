import { getSteamStoreUrl } from '@/utils/getSteamStoreUrl';
import { FAVORITE_GAMES } from '../favoriteGames';
import { getSteamCoverSrcSet } from '../../utils/getSteamCoverSrcSet';
import { getSteamCoverUrl } from '../../utils/getSteamCoverUrl';

const steamGames = FAVORITE_GAMES.filter(
    ({ siteName }) => siteName === 'Steam',
);
const nintendoGames = FAVORITE_GAMES.filter(
    ({ siteName }) => siteName === 'Nintendo',
);

describe('favoriteGames', () => {
    test('show exactly 20 games, mirroring the Discord profile', () => {
        expect(FAVORITE_GAMES).toHaveLength(20);
    });

    test('every game has a unique id and link', () => {
        const ids = FAVORITE_GAMES.map(({ id }) => id);
        const hrefs = FAVORITE_GAMES.map(({ href }) => href);
        expect(new Set(ids).size).toBe(FAVORITE_GAMES.length);
        expect(new Set(hrefs).size).toBe(FAVORITE_GAMES.length);
    });

    test('every game links to Steam or the Nintendo store', () => {
        expect(steamGames.length + nintendoGames.length).toBe(
            FAVORITE_GAMES.length,
        );
    });

    test('a Steam game links to its store page and shows its own cover', () => {
        steamGames.forEach(({ href, imageSrc, imageSrcSet }) => {
            const steamAppId = Number(/\/app\/(\d+)\/$/.exec(href)?.[1]);
            expect(href).toBe(getSteamStoreUrl(steamAppId));
            expect(imageSrc).toBe(getSteamCoverUrl(steamAppId));
            expect(imageSrcSet).toBe(getSteamCoverSrcSet(steamAppId));
        });
    });

    test('a Nintendo game links to the Nintendo store and has a 2x cover', () => {
        expect(nintendoGames.map(({ title }) => title)).toEqual([
            'Unicorn Overlord',
            'Fire Emblem: Three Houses',
        ]);
        nintendoGames.forEach(({ href, imageSrc, imageSrcSet }) => {
            expect(href).toMatch(
                /^https:\/\/www\.nintendo\.com\/us\/store\/products\/[\w-]+\/$/,
            );
            const [oneX, twoX] = imageSrcSet.split(', ');
            expect(oneX).toBe(`${imageSrc} 1x`);
            expect(twoX).toMatch(/\S 2x$/);
            expect(twoX).not.toBe(`${imageSrc} 2x`);
        });
    });
});
