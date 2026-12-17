import { useRef } from 'react';
import useMovingCircles from './useMovingCircles';
import MovingCircle from './MovingCircle';
import styles from './__styles__/AnimatedWallpaper.module.scss';

function AnimatedWallpaper() {
    const containerRef = useRef<HTMLDivElement>(null);
    useMovingCircles(containerRef);
    return (
        <div className={styles.wallpaper} ref={containerRef}>
            {[...Array(20).keys()].map((key) => (
                <MovingCircle spawnDelay={key} key={key} />
            ))}
        </div>
    );
}

export default AnimatedWallpaper;
