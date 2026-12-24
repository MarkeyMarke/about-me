import { useState, useSyncExternalStore } from 'react';
import { REDUCED_MOTION_QUERY } from '@/constants/reducedMotionQuery';

const subscribe = (onChange: () => void) => {
    const query = window.matchMedia(REDUCED_MOTION_QUERY);
    query.addEventListener('change', onChange);
    return () => {
        query.removeEventListener('change', onChange);
    };
};

const hasReducedMotion = () => window.matchMedia(REDUCED_MOTION_QUERY).matches;

interface WallpaperPause {
    isPaused: boolean;
    togglePause: () => void;
}

/**
 * Whether the wallpaper is paused, and a way to change it. It starts paused
 * for visitors whose device asks for reduced motion, until they choose
 * themselves.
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
