const stats = { count: 900, episodesWatched: 10000, minutesWatched: 250000 };
const AVATAR = 'https://s4.anilist.co/avatar/new.png';

const answerWithProfile = () =>
    vi.fn().mockResolvedValue({
        ok: true,
        status: 200,
        json: () =>
            Promise.resolve({
                data: {
                    User: {
                        avatar: { large: AVATAR },
                        statistics: { anime: stats },
                    },
                },
            }),
    });

// A request that never answers, like a stalled connection
const stall = () => {
    const signals: AbortSignal[] = [];
    vi.stubGlobal(
        'fetch',
        vi.fn((_url: string, init: RequestInit) => {
            if (init.signal) {
                signals.push(init.signal);
            }
            return new Promise(() => {
                // Never answers
            });
        }),
    );
    return signals;
};

// The profile is requested once per page load, so each test loads the module
// fresh to get a page load of its own
const loadGetAniListProfile = async () => {
    vi.resetModules();
    const module = await import('../getAniListProfile');
    return module.getAniListProfile;
};

describe('getAniListProfile', () => {
    afterEach(() => {
        vi.useRealTimers();
    });

    test("resolve to Mark's live statistics and avatar", async () => {
        vi.stubGlobal('fetch', answerWithProfile());
        const getAniListProfile = await loadGetAniListProfile();

        await expect(getAniListProfile()).resolves.toEqual({
            stats,
            avatarUrl: AVATAR,
        });
    });

    test('resolve to nothing when the request fails', async () => {
        const getAniListProfile = await loadGetAniListProfile();

        await expect(getAniListProfile()).resolves.toBeNull();
    });

    test('give up after 3 seconds and resolve to nothing', async () => {
        vi.useFakeTimers();
        const signals = stall();
        const getAniListProfile = await loadGetAniListProfile();
        let settled = false;
        const profile = getAniListProfile().then((value) => {
            settled = true;
            return value;
        });

        await vi.advanceTimersByTimeAsync(2999);
        expect(settled).toBe(false);

        await vi.advanceTimersByTimeAsync(1);
        expect(signals[0]?.aborted).toBe(true);
        await expect(profile).resolves.toBeNull();
    });

    test('ask AniList only once per page load', async () => {
        const fetchMock = answerWithProfile();
        vi.stubGlobal('fetch', fetchMock);
        const getAniListProfile = await loadGetAniListProfile();

        const first = getAniListProfile();
        const second = getAniListProfile();

        expect(second).toBe(first);
        await first;
        expect(fetchMock).toHaveBeenCalledTimes(1);
    });
});
