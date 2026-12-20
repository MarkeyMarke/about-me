import { FavoriteAnimeError } from '../../types.ts';
import { downloadAvatar } from '../downloadAvatar.ts';

const AVATAR_URL =
    'https://s4.anilist.co/file/anilistcdn/user/avatar/large/b1-abc.png';

const stubFetch = (status: number, contentType: string) => {
    vi.stubGlobal(
        'fetch',
        vi.fn().mockResolvedValue({
            ok: status >= 200 && status < 300,
            status,
            headers: new Headers({ 'Content-Type': contentType }),
            arrayBuffer: () =>
                Promise.resolve(new Uint8Array([1, 2, 3]).buffer),
        }),
    );
};

describe('downloadAvatar', () => {
    test("return the image's bytes and file type", async () => {
        stubFetch(200, 'image/png');

        const { bytes, extension } = await downloadAvatar(AVATAR_URL);

        expect(Array.from(bytes)).toEqual([1, 2, 3]);
        expect(extension).toBe('png');
    });

    test('keep the file type AniList uses', async () => {
        stubFetch(200, 'image/gif');

        const { extension } = await downloadAvatar(
            AVATAR_URL.replace('.png', '.GIF'),
        );

        expect(extension).toBe('gif');
    });

    test.each([
        [404, 'image/png', AVATAR_URL, /404/],
        [200, 'text/html', AVATAR_URL, /not an image/],
        [200, 'image/png', AVATAR_URL.replace('.png', ''), /file type/],
    ])(
        'refuse a %i %s answer for %s',
        async (status, contentType, url, message) => {
            stubFetch(status, contentType);

            const download = downloadAvatar(url);
            await expect(download).rejects.toThrow(FavoriteAnimeError);
            await expect(download).rejects.toThrow(message);
        },
    );
});
