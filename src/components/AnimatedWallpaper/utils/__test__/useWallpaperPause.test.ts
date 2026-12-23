import { act, renderHook } from '@testing-library/react';
import { useWallpaperPause } from '../useWallpaperPause';

/** Stands in for the device's reduced motion setting. */
const stubReducedMotion = (isInitiallyReduced: boolean) => {
    const query = Object.assign(new EventTarget(), {
        matches: isInitiallyReduced,
    });
    vi.stubGlobal('matchMedia', () => query);
    return (isReduced: boolean) => {
        act(() => {
            query.matches = isReduced;
            query.dispatchEvent(new Event('change'));
        });
    };
};

describe('useWallpaperPause', () => {
    test('play until toggled', () => {
        stubReducedMotion(false);
        const { result } = renderHook(() => useWallpaperPause());
        expect(result.current.isPaused).toBe(false);

        act(() => {
            result.current.togglePause();
        });
        expect(result.current.isPaused).toBe(true);

        act(() => {
            result.current.togglePause();
        });
        expect(result.current.isPaused).toBe(false);
    });

    test('follow the reduced motion setting until the visitor chooses', () => {
        const setReducedMotion = stubReducedMotion(true);
        const { result } = renderHook(() => useWallpaperPause());
        expect(result.current.isPaused).toBe(true);

        setReducedMotion(false);
        expect(result.current.isPaused).toBe(false);

        act(() => {
            result.current.togglePause();
        });
        act(() => {
            result.current.togglePause();
        });
        setReducedMotion(true);
        expect(result.current.isPaused).toBe(false);
    });
});
