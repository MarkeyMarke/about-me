import { useSyncExternalStore } from 'react';

/**
 * Watches the window's size.
 * @param onChange Called each time the window is resized.
 * @returns A function that stops watching.
 */
const subscribe = (onChange: () => void) => {
    window.addEventListener('resize', onChange);
    return () => {
        window.removeEventListener('resize', onChange);
    };
};

/**
 * Measures the viewport the way CSS media queries do, scrollbar included.
 * `innerWidth` counts the scrollbar and `clientWidth` doesn't, so the larger
 * one is right.
 * @returns The width in pixels.
 */
const getViewportWidth = () =>
    Math.max(document.documentElement.clientWidth || 0, window.innerWidth || 0);

/**
 * Checks the viewport's width, and again whenever it changes. The answer is
 * right from the first render, so nothing flashes in the wrong layout.
 * @param widthInPX The widest viewport that still counts as narrower.
 * @returns True when the viewport is at most `widthInPX` wide.
 */
export function useIsDeviceNarrower(widthInPX: number): boolean {
    return useSyncExternalStore(
        subscribe,
        () => getViewportWidth() <= widthInPX,
    );
}
