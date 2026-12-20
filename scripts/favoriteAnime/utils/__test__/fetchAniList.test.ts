import { fetchAniList } from '../fetchAniList.ts';
import { entry } from './fixtures.ts';

const stats = { count: 820, episodesWatched: 9715, minutesWatched: 238023 };

const answer = (status: number, body: unknown) => ({
    ok: status >= 200 && status < 300,
    status,
    json: () =>
        body === undefined
            ? Promise.reject(new Error('Not JSON'))
            : Promise.resolve(body),
});

const stubFetch = (status: number, body?: unknown) => {
    const fetchMock = vi.fn().mockResolvedValue(answer(status, body));
    vi.stubGlobal('fetch', fetchMock);
    return fetchMock;
};

describe('fetchAniList', () => {
    afterEach(() => {
        vi.unstubAllGlobals();
    });

    test('return every list entry, the avatar and the statistics', async () => {
        stubFetch(200, {
            data: {
                MediaListCollection: {
                    lists: [
                        { entries: [entry(1, 90)] },
                        { entries: [entry(2, 80), entry(3, 70)] },
                    ],
                },
                User: {
                    avatar: { large: 'https://s4.anilist.co/avatar.png' },
                    statistics: { anime: stats },
                },
            },
        });

        const result = await fetchAniList('FiNalStaR');

        expect(result.entries.map(({ media }) => media.id)).toEqual([1, 2, 3]);
        expect(result.avatarUrl).toBe('https://s4.anilist.co/avatar.png');
        expect(result.stats).toEqual(stats);
    });

    test("ask AniList for the user's list", async () => {
        const fetchMock = stubFetch(200, {
            data: {
                MediaListCollection: { lists: [] },
                User: {
                    avatar: { large: 'a.png' },
                    statistics: { anime: stats },
                },
            },
        });

        await fetchAniList('FiNalStaR');

        const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
        expect(url).toBe('https://graphql.anilist.co');
        expect(init.method).toBe('POST');
        const body = JSON.parse(init.body as string) as {
            variables: { userName: string };
        };
        expect(body.variables.userName).toBe('FiNalStaR');
    });

    test('stop on an error status', async () => {
        stubFetch(500);

        await expect(fetchAniList('FiNalStaR')).rejects.toThrow(/500/);
    });

    test("stop with AniList's message when it answers with errors", async () => {
        stubFetch(200, { errors: [{ message: 'User not found' }] });

        await expect(fetchAniList('FiNalStaR')).rejects.toThrow(
            /User not found/,
        );
    });

    test('stop when the answer has no data', async () => {
        stubFetch(200, { data: null });

        await expect(fetchAniList('FiNalStaR')).rejects.toThrow(/no data/);
    });
});
