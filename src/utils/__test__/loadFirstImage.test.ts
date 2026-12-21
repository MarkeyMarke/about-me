import { loadFirstImage } from '../loadFirstImage';
import { loadImage } from '../loadImage';

vi.mock('../loadImage');

// Pictures in this list fail to load; every other one loads
const failToLoad = (...srcs: string[]) => {
    vi.mocked(loadImage).mockImplementation((src) =>
        Promise.resolve(!srcs.includes(src)),
    );
};

describe('loadFirstImage', () => {
    beforeEach(() => {
        failToLoad();
    });

    test('resolve to the first picture that loads', async () => {
        await expect(loadFirstImage(['live.png', 'saved.png'])).resolves.toBe(
            'live.png',
        );
        expect(loadImage).not.toHaveBeenCalledWith('saved.png');
    });

    test('skip pictures that fail to load', async () => {
        failToLoad('live.png');

        await expect(loadFirstImage(['live.png', 'saved.png'])).resolves.toBe(
            'saved.png',
        );
    });

    test('resolve to null when none loads', async () => {
        failToLoad('live.png', 'saved.png');

        await expect(
            loadFirstImage(['live.png', 'saved.png']),
        ).resolves.toBeNull();
    });

    test('resolve to null with no pictures', async () => {
        await expect(loadFirstImage([])).resolves.toBeNull();
    });
});
