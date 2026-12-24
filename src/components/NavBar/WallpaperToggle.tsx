import cn from 'classnames';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPause } from '@fortawesome/free-solid-svg-icons/faPause';
import { faPlay } from '@fortawesome/free-solid-svg-icons/faPlay';
import styles from './__styles__/WallpaperToggle.module.scss';

/** Props for {@link WallpaperToggle} */
interface WallpaperToggleProps {
    /** Whether the circles are holding still, which turns the switch off */
    isPaused: boolean;
    /** Called when the visitor flips the switch */
    onToggle: () => void;
    /** Places the switch in the nav that shows it */
    className?: string;
}

/** A switch that's on while the circles behind the page move. */
export function WallpaperToggle({
    isPaused,
    onToggle,
    className,
}: WallpaperToggleProps) {
    return (
        <button
            type="button"
            role="switch"
            aria-checked={!isPaused}
            className={cn(styles.wallpaperToggle, className)}
            onClick={onToggle}
        >
            <span>Moving background</span>
            <span className={styles.track}>
                {/* Shows what the background does now, as a switch does */}
                <span className={styles.knob}>
                    <FontAwesomeIcon icon={isPaused ? faPause : faPlay} />
                </span>
            </span>
        </button>
    );
}
