import { getSteamCoverSrcSet } from '../getSteamCoverSrcSet';

describe('getSteamCoverSrcSet', () => {
    test('offer the 1x cover and the full-size 2x cover', () => {
        expect(getSteamCoverSrcSet(1245620)).toBe(
            'https://cdn.cloudflare.steamstatic.com/steam/apps/1245620/library_600x900.jpg 1x, https://cdn.cloudflare.steamstatic.com/steam/apps/1245620/library_600x900_2x.jpg 2x',
        );
    });
});
