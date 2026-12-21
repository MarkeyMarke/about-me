import { getSteamStoreUrl } from '../getSteamStoreUrl';

describe('getSteamStoreUrl', () => {
    test('build the store page URL from an app ID', () => {
        expect(getSteamStoreUrl(1245620)).toBe(
            'https://store.steampowered.com/app/1245620/',
        );
    });
});
