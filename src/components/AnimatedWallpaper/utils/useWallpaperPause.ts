import { useState, useSyncExternalStore } from 'react';
import { REDUCED_MOTION_QUERY } from '@/constants/reducedMotionQuery';

/**
 * Watches the device's reduced motion setting.
 * @param onChange Called each time the setting changes.
 * @returns A function that stops watching.
 */
const subscribe = (onChange: () => void) => {
    const query = window.matchMedia(REDUCED_MOTION_QUERY);
    query.addEventListener('change', onChange);
    return () => {
        query.removeEventListener('change', onChange);
    };
};

const hasReducedMotion = () => window.matchMedia(REDUCED_MOTION_QUERY).matches;

/** What {@link useWallpaperPause} returns */
export interface WallpaperPause {
    /** Whether the circles should hold still */
    isPaused: boolean;
    /** Pauses or resumes, and stops following the device's setting */
    togglePause: () => void;
}

/**
 * Tracks whether the wallpaper is paused. It starts paused for visitors whose
 * device asks for reduced motion, until they choose themselves.
 * @returns The current state and a way to flip it.
 */
export function useWallpaperPause(): WallpaperPause {
    const isMotionReduced = useSyncExternalStore(subscribe, hasReducedMotion);
    const [isPausedByVisitor, setIsPausedByVisitor] = useState<
        boolean | undefined
    >(undefined);
    const isPaused = isPausedByVisitor ?? isMotionReduced;

    const togglePause = () => {
        setIsPausedByVisitor(!isPaused);
    };

    return { isPaused, togglePause };
}
