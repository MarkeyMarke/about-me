import savedAvatar from '../../images/githubAvatar.png';
import { loadFirstImage } from '../../../../../utils/loadFirstImage';

vi.mock('../../../../../utils/loadFirstImage');

const LIVE_AVATAR =
    'https://avatars.githubusercontent.com/u/32396474?v=4&s=400';

// Each test gets a fresh page load, with nothing asked yet
const freshGetProfilePictureSrc = async () => {
    vi.resetModules();
    const module = await import('../getProfilePictureSrc');
    return module.getProfilePictureSrc;
};

describe('getProfilePictureSrc', () => {
    beforeEach(() => {
        vi.mocked(loadFirstImage).mockReset();
        vi.mocked(loadFirstImage).mockResolvedValue(LIVE_AVATAR);
    });

    test('try the live GitHub avatar, then the saved copy', async () => {
        const getProfilePictureSrc = await freshGetProfilePictureSrc();

        await getProfilePictureSrc();

        expect(loadFirstImage).toHaveBeenCalledWith([LIVE_AVATAR, savedAvatar]);
    });

    test('resolve to the picture that loaded', async () => {
        vi.mocked(loadFirstImage).mockResolvedValue(savedAvatar);
        const getProfilePictureSrc = await freshGetProfilePictureSrc();

        await expect(getProfilePictureSrc()).resolves.toBe(savedAvatar);
    });

    test('ask once per page load', async () => {
        const getProfilePictureSrc = await freshGetProfilePictureSrc();

        expect(getProfilePictureSrc()).toBe(getProfilePictureSrc());
        expect(loadFirstImage).toHaveBeenCalledTimes(1);
    });
});
