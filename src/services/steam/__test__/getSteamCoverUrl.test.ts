import { getSteamCoverUrl } from '../getSteamCoverUrl';

describe('getSteamCoverUrl', () => {
    test('build the library cover URL from an app ID', () => {
        expect(getSteamCoverUrl(1245620)).toBe(
            'https://cdn.cloudflare.steamstatic.com/steam/apps/1245620/library_600x900.jpg',
        );
    });
});
