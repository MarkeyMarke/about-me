import type { MouseEventHandler } from 'react';
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import styles from './__styles__/IconButton.module.scss';

/** Props for {@link IconButton} */
interface IconButtonProps {
    /** The Font Awesome icon to show */
    icon: IconDefinition;
    /** Makes it a link that opens this address in a new tab */
    href?: string;
    /** Called on click, whether it's a link or a button */
    onClick?: MouseEventHandler<HTMLAnchorElement | HTMLButtonElement>;
    /** Its accessible name, since an icon has no text */
    ariaLabel: string;
}

/** A round icon: a link when it has an `href`, otherwise a button. */
export function IconButton({
    icon,
    href = '',
    onClick,
    ariaLabel,
}: IconButtonProps) {
    const className = styles.iconButton;

    if (href) {
        return (
            <a
                href={href}
                aria-label={ariaLabel}
                onClick={onClick}
                className={className}
                rel="noopener noreferrer"
                target="_blank"
            >
                <FontAwesomeIcon icon={icon} />
            </a>
        );
    }

    return (
        <button
            type="button"
            aria-label={ariaLabel}
            className={className}
            onClick={onClick}
        >
            <FontAwesomeIcon icon={icon} />
        </button>
    );
}
