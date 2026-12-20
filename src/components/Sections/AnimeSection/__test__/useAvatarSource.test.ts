import { act, renderHook } from '@testing-library/react';
import { useAvatarSource } from '../useAvatarSource';

const saved = {
    src: '/assets/anilistAvatar.png',
    sourceUrl: 'https://s4.anilist.co/avatar/old.png',
};
const NEW_AVATAR = 'https://s4.anilist.co/avatar/new.png';

const renderSource = (liveUrl: string | null) =>
    renderHook(() => useAvatarSource(liveUrl, saved));

describe('useAvatarSource', () => {
    test('load a new avatar, then show it once it has loaded', () => {
        const { result } = renderSource(NEW_AVATAR);

        expect(result.current.src).toBe(NEW_AVATAR);
        expect(result.current.status).toBe('loading');

        act(() => {
            result.current.onLoad();
        });
        expect(result.current.status).toBe('ready');
    });

    test('use the saved copy when AniList has the same avatar', () => {
        const { result } = renderSource(saved.sourceUrl);

        expect(result.current.src).toBe(saved.src);
    });

    test('use the saved copy when AniList fails', () => {
        const { result } = renderSource(null);

        expect(result.current.src).toBe(saved.src);
    });

    test('fall back to the saved copy when the new avatar fails to load', () => {
        const { result } = renderSource(NEW_AVATAR);

        act(() => {
            result.current.onError();
        });
        expect(result.current.src).toBe(saved.src);
        expect(result.current.status).toBe('loading');

        act(() => {
            result.current.onLoad();
        });
        expect(result.current.status).toBe('ready');
    });

    test('show a plain disc when the saved copy fails too', () => {
        const { result } = renderSource(null);

        act(() => {
            result.current.onError();
        });

        expect(result.current.src).toBeUndefined();
        expect(result.current.status).toBe('missing');
    });

    test('show a plain disc when the new avatar and the saved copy both fail', () => {
        const { result } = renderSource(NEW_AVATAR);

        act(() => {
            result.current.onError();
        });
        act(() => {
            result.current.onError();
        });

        expect(result.current.src).toBeUndefined();
        expect(result.current.status).toBe('missing');
    });

    test('give up on a new avatar that takes over 3 seconds to load', () => {
        vi.useFakeTimers();
        const { result } = renderSource(NEW_AVATAR);

        act(() => {
            vi.advanceTimersByTime(2999);
        });
        expect(result.current.src).toBe(NEW_AVATAR);

        act(() => {
            vi.advanceTimersByTime(1);
        });
        expect(result.current.src).toBe(saved.src);
        vi.useRealTimers();
    });

    test('keep a new avatar that loaded in time', () => {
        vi.useFakeTimers();
        const { result } = renderSource(NEW_AVATAR);

        act(() => {
            result.current.onLoad();
        });
        act(() => {
            vi.advanceTimersByTime(5000);
        });

        expect(result.current.src).toBe(NEW_AVATAR);
        expect(result.current.status).toBe('ready');
        vi.useRealTimers();
    });
});
