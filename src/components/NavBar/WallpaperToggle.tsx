import cn from 'classnames';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPause } from '@fortawesome/free-solid-svg-icons/faPause';
import { faPlay } from '@fortawesome/free-solid-svg-icons/faPlay';
import styles from './__styles__/WallpaperToggle.module.scss';

interface WallpaperToggleProps {
    isPaused: boolean;
    onToggle: () => void;
    /** Places the button in the nav that shows it */
    className?: string;
}

/** Pauses or plays the moving circles behind the page. */
export function WallpaperToggle({
    isPaused,
    onToggle,
    className,
}: WallpaperToggleProps) {
    return (
        <button
            type="button"
            className={cn(styles.wallpaperToggle, className)}
            onClick={onToggle}
        >
            <FontAwesomeIcon icon={isPaused ? faPlay : faPause} />
            <span>{isPaused ? 'Play background' : 'Pause background'}</span>
        </button>
    );
}
