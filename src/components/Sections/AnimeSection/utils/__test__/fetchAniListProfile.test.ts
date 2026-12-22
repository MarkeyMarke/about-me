import { fetchAniListProfile } from '../fetchAniListProfile';

const stats = { count: 820, episodesWatched: 9715, minutesWatched: 238023 };

const stubFetch = (status: number, body: unknown) => {
    const fetchMock = vi.fn().mockResolvedValue({
        ok: status >= 200 && status < 300,
        status,
        json: () => Promise.resolve(body),
    });
    vi.stubGlobal('fetch', fetchMock);
    return fetchMock;
};

const AVATAR = 'https://s4.anilist.co/avatar/b1-new.png';

const createSignal = () => new AbortController().signal;

describe('fetchAniListProfile', () => {
    test("return Mark's anime statistics and avatar", async () => {
        stubFetch(200, {
            data: {
                User: {
                    avatar: { large: AVATAR },
                    statistics: { anime: stats },
                },
            },
        });

        await expect(fetchAniListProfile(createSignal())).resolves.toEqual({
            stats,
            avatarUrl: AVATAR,
        });
    });

    test("ask AniList for FiNalStaR's statistics", async () => {
        const fetchMock = stubFetch(200, {
            data: {
                User: {
                    avatar: { large: AVATAR },
                    statistics: { anime: stats },
                },
            },
        });
        const abortSignal = createSignal();

        await fetchAniListProfile(abortSignal);

        const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
        expect(url).toBe('https://graphql.anilist.co');
        expect(init.method).toBe('POST');
        expect(init.signal).toBe(abortSignal);
        expect(init.body).toContain('FiNalStaR');
    });

    test('fail on an error status', async () => {
        stubFetch(500, {});

        await expect(fetchAniListProfile(createSignal())).rejects.toThrow(
            /500/,
        );
    });

    test('fail when AniList answers with errors', async () => {
        stubFetch(200, { errors: [{ message: 'Too Many Requests' }] });

        await expect(fetchAniListProfile(createSignal())).rejects.toThrow(
            /Too Many Requests/,
        );
    });

    test('fail when the user is missing', async () => {
        stubFetch(200, { data: { User: null } });

        await expect(fetchAniListProfile(createSignal())).rejects.toThrow();
    });

    test('fail when a number is missing or not a number', async () => {
        stubFetch(200, {
            data: {
                User: {
                    avatar: { large: AVATAR },
                    statistics: {
                        anime: { ...stats, minutesWatched: 'many' },
                    },
                },
            },
        });

        await expect(fetchAniListProfile(createSignal())).rejects.toThrow();
    });

    test.each([
        ['missing', undefined],
        ['not a secure web address', 'http://s4.anilist.co/avatar.png'],
    ])('fail when the avatar is %s', async (_name, large) => {
        stubFetch(200, {
            data: { User: { avatar: { large }, statistics: { anime: stats } } },
        });

        await expect(fetchAniListProfile(createSignal())).rejects.toThrow();
    });
});
