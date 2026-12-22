import { loadImage } from '@/utils/loadImage';

vi.mock('@/utils/loadImage');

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
        vi.mocked(loadImage).mockReset();
        vi.mocked(loadImage).mockResolvedValue(true);
    });

    test('resolve to the live GitHub avatar once it loads', async () => {
        const getProfilePictureSrc = await freshGetProfilePictureSrc();

        await expect(getProfilePictureSrc()).resolves.toBe(LIVE_AVATAR);
        expect(loadImage).toHaveBeenCalledWith(LIVE_AVATAR);
    });

    test('resolve to null when the avatar does not load', async () => {
        vi.mocked(loadImage).mockResolvedValue(false);
        const getProfilePictureSrc = await freshGetProfilePictureSrc();

        await expect(getProfilePictureSrc()).resolves.toBeNull();
    });

    test('ask once per page load', async () => {
        const getProfilePictureSrc = await freshGetProfilePictureSrc();

        expect(getProfilePictureSrc()).toBe(getProfilePictureSrc());
        expect(loadImage).toHaveBeenCalledTimes(1);
    });
});
