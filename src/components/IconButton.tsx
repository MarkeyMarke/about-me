import type { MouseEventHandler } from 'react';
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import styles from './__styles__/IconButton.module.scss';

interface IconButtonProps {
    icon: IconDefinition;
    href?: string;
    onClick?: MouseEventHandler<HTMLAnchorElement | HTMLButtonElement>;
    ariaLabel: string;
}

function IconButton({ icon, href = '', onClick, ariaLabel }: IconButtonProps) {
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

export default IconButton;
