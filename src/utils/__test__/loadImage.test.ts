import { loadImage } from '../loadImage';

// Stands in for the browser's Image, which the test environment never loads
class FakeImage extends EventTarget {
    static last: FakeImage | undefined;

    src = '';

    constructor() {
        super();
        FakeImage.last = this;
    }
}

const getLastImage = () => {
    if (!FakeImage.last) {
        throw new Error('No image was created');
    }
    return FakeImage.last;
};

describe('loadImage', () => {
    beforeEach(() => {
        FakeImage.last = undefined;
        vi.stubGlobal('Image', FakeImage);
    });

    afterEach(() => {
        vi.useRealTimers();
    });

    test('resolve to true once the picture has loaded', async () => {
        const loaded = loadImage('https://s4.anilist.co/avatar.png');
        expect(getLastImage().src).toBe('https://s4.anilist.co/avatar.png');

        getLastImage().dispatchEvent(new Event('load'));

        await expect(loaded).resolves.toBe(true);
    });

    test('resolve to false when the picture fails to load', async () => {
        const loaded = loadImage('https://s4.anilist.co/broken.png');

        getLastImage().dispatchEvent(new Event('error'));

        await expect(loaded).resolves.toBe(false);
    });

    test('give up after 3 seconds', async () => {
        vi.useFakeTimers();
        let settled = false;
        const loaded = loadImage('https://s4.anilist.co/slow.png').then(
            (value) => {
                settled = true;
                return value;
            },
        );

        await vi.advanceTimersByTimeAsync(2999);
        expect(settled).toBe(false);

        await vi.advanceTimersByTimeAsync(1);
        await expect(loaded).resolves.toBe(false);
    });
});
