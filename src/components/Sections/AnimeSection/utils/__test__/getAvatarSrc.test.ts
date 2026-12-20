import {
    SAVED_AVATAR_SOURCE_URL,
    SAVED_AVATAR_SRC,
} from '../../../../../constants/data/favoriteAnime';
import type { AniListProfile } from '../../../../../services/anilist';
import { getAvatarSrc } from '../getAvatarSrc';
import { loadImage } from '../../../../../services/image';

vi.mock('../../../../../services/image');

const NEW_AVATAR = 'https://s4.anilist.co/avatar/new.png';
const stats = { count: 900, episodesWatched: 10000, minutesWatched: 250000 };

const answer = (avatarUrl: string): Promise<AniListProfile | null> =>
    Promise.resolve({ stats, avatarUrl });

// Pictures in this list fail to load; every other one loads
const failToLoad = (...srcs: string[]) => {
    vi.mocked(loadImage).mockImplementation((src) =>
        Promise.resolve(!srcs.includes(src)),
    );
};

describe('getAvatarSrc', () => {
    beforeEach(() => {
        failToLoad();
    });

    test('show a new avatar from AniList once it has loaded', async () => {
        await expect(getAvatarSrc(answer(NEW_AVATAR))).resolves.toBe(
            NEW_AVATAR,
        );
    });

    test('use the saved copy when AniList has the same avatar', async () => {
        await expect(
            getAvatarSrc(answer(SAVED_AVATAR_SOURCE_URL)),
        ).resolves.toBe(SAVED_AVATAR_SRC);
        expect(loadImage).not.toHaveBeenCalledWith(SAVED_AVATAR_SOURCE_URL);
    });

    test('use the saved copy when AniList fails', async () => {
        await expect(getAvatarSrc(Promise.resolve(null))).resolves.toBe(
            SAVED_AVATAR_SRC,
        );
    });

    test("fall back to the saved copy when the new avatar doesn't load", async () => {
        failToLoad(NEW_AVATAR);

        await expect(getAvatarSrc(answer(NEW_AVATAR))).resolves.toBe(
            SAVED_AVATAR_SRC,
        );
    });

    test('give up when neither picture loads', async () => {
        failToLoad(NEW_AVATAR, SAVED_AVATAR_SRC);

        await expect(getAvatarSrc(answer(NEW_AVATAR))).resolves.toBeNull();
    });

    test('give the same promise for the same AniList request', () => {
        const profile = answer(NEW_AVATAR);

        expect(getAvatarSrc(profile)).toBe(getAvatarSrc(profile));
    });
});
