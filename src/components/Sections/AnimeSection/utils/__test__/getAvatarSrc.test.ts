import { loadImage } from '@/utils/loadImage';
import { LAST_KNOWN_AVATAR_URL } from '../../constants/favoriteAnime';
import type { AniListProfile } from '../../types';
import { getAvatarSrc } from '../getAvatarSrc';

vi.mock('@/utils/loadImage');

const NEW_AVATAR = 'https://s4.anilist.co/avatar/new.png';
const stats = { count: 900, episodesWatched: 10000, minutesWatched: 250000 };

const createProfileAnswer = (
    avatarUrl: string,
): Promise<AniListProfile | null> => Promise.resolve({ stats, avatarUrl });

describe('getAvatarSrc', () => {
    beforeEach(() => {
        vi.mocked(loadImage).mockReset();
        vi.mocked(loadImage).mockResolvedValue(true);
    });

    test('show the avatar AniList gives', async () => {
        await expect(
            getAvatarSrc(createProfileAnswer(NEW_AVATAR)),
        ).resolves.toBe(NEW_AVATAR);
        expect(loadImage).toHaveBeenCalledWith(NEW_AVATAR);
    });

    test('show the last known avatar when AniList fails', async () => {
        await expect(getAvatarSrc(Promise.resolve(null))).resolves.toBe(
            LAST_KNOWN_AVATAR_URL,
        );
        expect(loadImage).toHaveBeenCalledWith(LAST_KNOWN_AVATAR_URL);
    });

    test('give up when the picture does not load', async () => {
        vi.mocked(loadImage).mockResolvedValue(false);

        await expect(
            getAvatarSrc(createProfileAnswer(NEW_AVATAR)),
        ).resolves.toBeNull();
    });

    test('give the same promise for the same AniList request', () => {
        const profile = createProfileAnswer(NEW_AVATAR);

        expect(getAvatarSrc(profile)).toBe(getAvatarSrc(profile));
    });
});
