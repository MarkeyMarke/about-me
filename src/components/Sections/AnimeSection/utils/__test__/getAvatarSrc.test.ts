import {
    SAVED_AVATAR_SOURCE_URL,
    SAVED_AVATAR_SRC,
} from '../../constants/favoriteAnime';
import type { AniListProfile } from '../../../../../services/anilist/types';
import { loadFirstImage } from '../../../../../utils/loadFirstImage';
import { getAvatarSrc } from '../getAvatarSrc';

vi.mock('../../../../../utils/loadFirstImage');

const NEW_AVATAR = 'https://s4.anilist.co/avatar/new.png';
const stats = { count: 900, episodesWatched: 10000, minutesWatched: 250000 };

const answer = (avatarUrl: string): Promise<AniListProfile | null> =>
    Promise.resolve({ stats, avatarUrl });

describe('getAvatarSrc', () => {
    beforeEach(() => {
        vi.mocked(loadFirstImage).mockImplementation((srcs) =>
            Promise.resolve(srcs[0] ?? null),
        );
    });

    test('try a new avatar from AniList before the saved copy', async () => {
        await expect(getAvatarSrc(answer(NEW_AVATAR))).resolves.toBe(
            NEW_AVATAR,
        );
        expect(loadFirstImage).toHaveBeenCalledWith([
            NEW_AVATAR,
            SAVED_AVATAR_SRC,
        ]);
    });

    test('use only the saved copy when AniList has the same avatar', async () => {
        await expect(
            getAvatarSrc(answer(SAVED_AVATAR_SOURCE_URL)),
        ).resolves.toBe(SAVED_AVATAR_SRC);
        expect(loadFirstImage).toHaveBeenCalledWith([SAVED_AVATAR_SRC]);
    });

    test('use only the saved copy when AniList fails', async () => {
        await expect(getAvatarSrc(Promise.resolve(null))).resolves.toBe(
            SAVED_AVATAR_SRC,
        );
        expect(loadFirstImage).toHaveBeenCalledWith([SAVED_AVATAR_SRC]);
    });

    test('give up when no picture loads', async () => {
        vi.mocked(loadFirstImage).mockResolvedValue(null);

        await expect(getAvatarSrc(answer(NEW_AVATAR))).resolves.toBeNull();
    });

    test('give the same promise for the same AniList request', () => {
        const profile = answer(NEW_AVATAR);

        expect(getAvatarSrc(profile)).toBe(getAvatarSrc(profile));
    });
});
