import {
    getRandomColor,
    getRandomRadius,
    getRandomCoords,
} from './circleUtils';
import styles from './__styles__/AnimatedWallpaper.module.scss';

interface MovingCircleProps {
    spawnDelay?: number;
}

export function MovingCircle({ spawnDelay = 0 }: MovingCircleProps) {
    return (
        <div
            className={styles.wallpaperCircle}
            style={{
                backgroundColor: getRandomColor(),
                height: getRandomRadius(),
                animationDelay: `${spawnDelay}s`,
                ...getRandomCoords(),
            }}
        />
    );
}
