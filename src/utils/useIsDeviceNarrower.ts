import { useSyncExternalStore } from 'react';

const subscribe = (onChange: () => void) => {
    window.addEventListener('resize', onChange);
    return () => {
        window.removeEventListener('resize', onChange);
    };
};

const getViewportWidth = () =>
    Math.max(document.documentElement.clientWidth || 0, window.innerWidth || 0);

/**
 * Whether the viewport is at most `widthInPX` wide. React reads the width
 * straight from the window, so the answer is right from the first render.
 */
export function useIsDeviceNarrower(widthInPX: number): boolean {
    return useSyncExternalStore(
        subscribe,
        () => getViewportWidth() <= widthInPX,
    );
}
