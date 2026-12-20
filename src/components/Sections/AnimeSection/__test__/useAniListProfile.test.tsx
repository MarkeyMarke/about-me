import { act, render, screen } from '@testing-library/react';
import { useAniListProfile } from '../useAniListProfile';

const fallback = { count: 820, episodesWatched: 9715, minutesWatched: 238023 };
const live = { count: 900, episodesWatched: 10000, minutesWatched: 250000 };

function Probe() {
    const { loading, stats, avatarUrl } = useAniListProfile(fallback);
    return (
        <p>{`${loading ? 'loading' : 'done'} ${stats.count} ${avatarUrl ?? 'none'}`}</p>
    );
}

const answerWith = (stats: typeof live) =>
    vi.fn().mockResolvedValue({
        ok: true,
        status: 200,
        json: () =>
            Promise.resolve({
                data: {
                    User: {
                        avatar: { large: 'https://s4.anilist.co/new.png' },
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

describe('useAniListProfile', () => {
    afterEach(() => {
        vi.useRealTimers();
    });

    test('load, then show the live statistics', async () => {
        vi.stubGlobal('fetch', answerWith(live));
        render(<Probe />);

        expect(screen.getByText('loading 820 none')).toBeInTheDocument();
        expect(
            await screen.findByText('done 900 https://s4.anilist.co/new.png'),
        ).toBeInTheDocument();
    });

    test('settle on the fallback when the request fails', async () => {
        render(<Probe />);

        expect(await screen.findByText('done 820 none')).toBeInTheDocument();
    });

    test('give up after 3 seconds and settle on the fallback', async () => {
        vi.useFakeTimers();
        const signals = stall();
        render(<Probe />);

        await act(() => vi.advanceTimersByTimeAsync(2999));
        expect(screen.getByText('loading 820 none')).toBeInTheDocument();

        await act(() => vi.advanceTimersByTimeAsync(1));
        expect(signals[0]?.aborted).toBe(true);
        expect(screen.getByText('done 820 none')).toBeInTheDocument();
    });

    test('cancel the request when unmounted', () => {
        const signals = stall();
        const { unmount } = render(<Probe />);

        unmount();

        expect(signals[0]?.aborted).toBe(true);
    });
});
