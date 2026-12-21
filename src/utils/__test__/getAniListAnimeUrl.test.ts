import { getAniListAnimeUrl } from '../getAniListAnimeUrl';

describe('getAniListAnimeUrl', () => {
    test("build the anime's AniList page URL from its ID", () => {
        expect(getAniListAnimeUrl(154587)).toBe(
            'https://anilist.co/anime/154587',
        );
    });
});
