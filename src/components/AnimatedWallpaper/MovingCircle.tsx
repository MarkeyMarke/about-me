import { useState } from 'react';
import { getRandomColor } from './utils/getRandomColor';
import { getRandomRadius } from './utils/getRandomRadius';
import { getRandomCoords } from './utils/getRandomCoords';
import styles from './__styles__/AnimatedWallpaper.module.scss';

/** Props for {@link MovingCircle} */
interface MovingCircleProps {
    /** Seconds before it appears, or below 0 to start partway through */
    spawnDelay?: number;
}

/** One wallpaper circle, with a random color, size and first drift. */
export function MovingCircle({ spawnDelay = 0 }: MovingCircleProps) {
    // Picked once, so the circle doesn't jump when the page renders again
    const [style] = useState(() => ({
        backgroundColor: getRandomColor(),
        height: getRandomRadius(),
        animationDelay: `${spawnDelay}s`,
        ...getRandomCoords(),
    }));

    return (
        <div
            className={styles.wallpaperCircle}
            data-testid="wallpaper-circle"
            style={style}
        />
    );
}
