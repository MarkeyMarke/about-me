import { act, renderHook } from '@testing-library/react';
import { useIsDeviceNarrower } from '../useIsDeviceNarrower';

const setViewportWidth = (width: number) => {
    Object.defineProperty(window, 'innerWidth', {
        configurable: true,
        value: width,
    });
    Object.defineProperty(document.documentElement, 'clientWidth', {
        configurable: true,
        value: width,
    });
};

describe('useIsDeviceNarrower', () => {
    test('be true at or below the width, false above it', () => {
        setViewportWidth(1180);
        expect(renderHook(() => useIsDeviceNarrower(1180)).result.current).toBe(
            true,
        );

        setViewportWidth(1181);
        expect(renderHook(() => useIsDeviceNarrower(1180)).result.current).toBe(
            false,
        );
    });

    test('answer correctly from the first render', () => {
        setViewportWidth(1400);
        const answers: boolean[] = [];

        renderHook(() => {
            answers.push(useIsDeviceNarrower(1180));
        });

        expect(answers).not.toContain(true);
    });

    test('update when the window is resized', () => {
        setViewportWidth(1400);
        const { result } = renderHook(() => useIsDeviceNarrower(1180));
        expect(result.current).toBe(false);

        act(() => {
            setViewportWidth(800);
            window.dispatchEvent(new Event('resize'));
        });
        expect(result.current).toBe(true);
    });
});
