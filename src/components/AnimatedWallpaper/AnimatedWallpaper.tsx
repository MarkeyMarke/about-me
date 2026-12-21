import { useEffect, useRef, type RefObject } from 'react';
import { getRandomColor } from './utils/getRandomColor';
import { getRandomRadius } from './utils/getRandomRadius';
import { getRandomCoords } from './utils/getRandomCoords';
import { MovingCircle } from './MovingCircle';
import styles from './__styles__/AnimatedWallpaper.module.scss';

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

    // A trick learned from https://kirupa.com/animations/restarting_css_animations.htm
    circle.style.animationName = 'none';
    window.requestAnimationFrame(() => {
        setTimeout(() => {
            circle.style.animationName = '';
        }, 0);
    });
};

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

export function AnimatedWallpaper() {
    const containerRef = useRef<HTMLDivElement>(null);
    useMovingCircles(containerRef);
    return (
        // Decoration only, so screen readers skip it. With no role or name to
        // find it by, tests use the test ids.
        <div
            className={styles.wallpaper}
            ref={containerRef}
            aria-hidden="true"
            data-testid="wallpaper"
        >
            {[...Array(20).keys()].map((key) => (
                <MovingCircle spawnDelay={key} key={key} />
            ))}
        </div>
    );
}
