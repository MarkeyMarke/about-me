import { useEffect, useRef, useState, type RefObject } from 'react';
import cn from 'classnames';
import { getRandomColor } from './utils/getRandomColor';
import { getRandomRadius } from './utils/getRandomRadius';
import { getRandomCoords } from './utils/getRandomCoords';
import { MovingCircle } from './MovingCircle';
import styles from './__styles__/AnimatedWallpaper.module.scss';

const CIRCLE_COUNT = 20;
// How long a circle's drift takes, matching the animation in the styles
const DRIFT_SECONDS = 20;

/**
 * Spreads the circles over the drift, so all of them already show.
 * @param index Which circle it is, counting from 0.
 * @returns A negative animation delay in seconds, which starts the circle
 * partway through its drift.
 */
const getMidDriftDelay = (index: number): number =>
    (-DRIFT_SECONDS * (index + 1)) / (CIRCLE_COUNT + 1);

/**
 * Sends a circle on a new random drift once its last one ends.
 * @param event The circle's `animationend` event.
 */
const changePosition = (event: AnimationEvent) => {
    const circle = event.target;
    if (!(circle instanceof HTMLElement)) {
        return;
    }

    const coords = getRandomCoords();
    Object.entries(coords).forEach(([key, value]) => {
        circle.style.setProperty(key, value);
    });
    circle.style.backgroundColor = getRandomColor();
    circle.style.height = getRandomRadius();
    // A circle that started partway through does its next drift in full
    if (parseFloat(circle.style.animationDelay) < 0) {
        circle.style.animationDelay = '0s';
    }

    // A trick learned from https://kirupa.com/animations/restarting_css_animations.htm
    circle.style.animationName = 'none';
    window.requestAnimationFrame(() => {
        setTimeout(() => {
            circle.style.animationName = '';
        }, 0);
    });
};

/**
 * Keeps the circles moving, by starting a new drift whenever one ends.
 * @param containerRef The element that holds the circles.
 */
function useMovingCircles(containerRef: RefObject<HTMLElement | null>) {
    useEffect(() => {
        const container = containerRef.current;
        if (!container) {
            return undefined;
        }
        container.addEventListener('animationend', changePosition, true);
        return () => {
            container.removeEventListener('animationend', changePosition, true);
        };
    }, [containerRef]);
}

/** Props for {@link AnimatedWallpaper} */
interface AnimatedWallpaperProps {
    /** Holds every circle still where it is */
    isPaused: boolean;
}

/** The circles that drift behind the page. Hidden from screen readers. */
export function AnimatedWallpaper({ isPaused }: AnimatedWallpaperProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    // Circles normally appear one by one. Paused from the start, they never
    // would, leaving the wallpaper empty.
    const [hasStartedPaused] = useState(isPaused);
    useMovingCircles(containerRef);
    return (
        // With no role or name to find it by, tests use the test ids
        <div
            className={cn(styles.wallpaper, isPaused && styles.paused)}
            ref={containerRef}
            aria-hidden="true"
            data-testid="wallpaper"
        >
            {[...Array(CIRCLE_COUNT).keys()].map((key) => (
                <MovingCircle
                    spawnDelay={hasStartedPaused ? getMidDriftDelay(key) : key}
                    key={key}
                />
            ))}
        </div>
    );
}
