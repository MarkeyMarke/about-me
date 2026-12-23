import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPause } from '@fortawesome/free-solid-svg-icons/faPause';
import { faPlay } from '@fortawesome/free-solid-svg-icons/faPlay';

interface WallpaperToggleProps {
    isPaused: boolean;
    onToggle: () => void;
    /** Styles come from the nav that shows the button */
    className?: string;
    /** Shows only the icon, and keeps the label for screen readers */
    isIconOnly?: boolean;
}

/** Pauses or plays the moving circles behind the page. */
export function WallpaperToggle({
    isPaused,
    onToggle,
    className,
    isIconOnly = false,
}: WallpaperToggleProps) {
    const label = isPaused ? 'Play background' : 'Pause background';

    return (
        <button
            type="button"
            className={className}
            aria-label={isIconOnly ? label : undefined}
            onClick={onToggle}
        >
            <FontAwesomeIcon icon={isPaused ? faPlay : faPause} />
            {!isIconOnly && <span>{label}</span>}
        </button>
    );
}
