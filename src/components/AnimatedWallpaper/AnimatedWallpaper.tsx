import { useRef } from 'react';
import { useMovingCircles } from './useMovingCircles';
import { MovingCircle } from './MovingCircle';
import styles from './__styles__/AnimatedWallpaper.module.scss';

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
