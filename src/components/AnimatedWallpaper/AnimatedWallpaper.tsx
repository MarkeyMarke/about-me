import { useRef } from 'react';
import { useMovingCircles } from './useMovingCircles';
import { MovingCircle } from './MovingCircle';
import styles from './__styles__/AnimatedWallpaper.module.scss';

export function AnimatedWallpaper() {
    const containerRef = useRef<HTMLDivElement>(null);
    useMovingCircles(containerRef);
    return (
        // Decoration only, so screen readers skip it.
        <div className={styles.wallpaper} ref={containerRef} aria-hidden="true">
            {[...Array(20).keys()].map((key) => (
                <MovingCircle spawnDelay={key} key={key} />
            ))}
        </div>
    );
}
