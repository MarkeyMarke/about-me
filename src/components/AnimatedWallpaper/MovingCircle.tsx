import { getRandomColor } from './utils/getRandomColor';
import { getRandomRadius } from './utils/getRandomRadius';
import { getRandomCoords } from './utils/getRandomCoords';
import styles from './__styles__/AnimatedWallpaper.module.scss';

interface MovingCircleProps {
    spawnDelay?: number;
}

export function MovingCircle({ spawnDelay = 0 }: MovingCircleProps) {
    return (
        <div
            className={styles.wallpaperCircle}
            data-testid="wallpaper-circle"
            style={{
                backgroundColor: getRandomColor(),
                height: getRandomRadius(),
                animationDelay: `${spawnDelay}s`,
                ...getRandomCoords(),
            }}
        />
    );
}
