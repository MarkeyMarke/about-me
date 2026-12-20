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

const signal = () => new AbortController().signal;

describe('fetchAniListProfile', () => {
    test("return Mark's anime statistics", async () => {
        stubFetch(200, { data: { User: { statistics: { anime: stats } } } });

        await expect(fetchAniListProfile(signal())).resolves.toEqual(stats);
    });

    test("ask AniList for FiNalStaR's statistics", async () => {
        const fetchMock = stubFetch(200, {
            data: { User: { statistics: { anime: stats } } },
        });
        const abortSignal = signal();

        await fetchAniListProfile(abortSignal);

        const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
        expect(url).toBe('https://graphql.anilist.co');
        expect(init.method).toBe('POST');
        expect(init.signal).toBe(abortSignal);
        expect(init.body).toContain('FiNalStaR');
    });

    test('fail on an error status', async () => {
        stubFetch(500, {});

        await expect(fetchAniListProfile(signal())).rejects.toThrow(/500/);
    });

    test('fail when AniList answers with errors', async () => {
        stubFetch(200, { errors: [{ message: 'Too Many Requests' }] });

        await expect(fetchAniListProfile(signal())).rejects.toThrow(
            /Too Many Requests/,
        );
    });

    test('fail when the user is missing', async () => {
        stubFetch(200, { data: { User: null } });

        await expect(fetchAniListProfile(signal())).rejects.toThrow();
    });

    test('fail when a number is missing or not a number', async () => {
        stubFetch(200, {
            data: {
                User: {
                    statistics: {
                        anime: { ...stats, minutesWatched: 'many' },
                    },
                },
            },
        });

        await expect(fetchAniListProfile(signal())).rejects.toThrow();
    });
});
