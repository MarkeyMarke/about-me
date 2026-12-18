import type { FocusEventHandler, KeyboardEventHandler } from 'react';
import styles from './__styles__/GameCard.module.scss';

export interface GameCardProps {
    title: string;
    href: string;
    imageSrc: string;
    imageSrcSet: string;
}

interface GameCardLinkProps extends GameCardProps {
    /** Set by GameGrid, which lets only one card be a Tab stop */
    tabIndex?: number;
    onKeyDown?: KeyboardEventHandler<HTMLAnchorElement>;
    onFocus?: FocusEventHandler<HTMLAnchorElement>;
}

export function GameCard({
    title,
    href,
    imageSrc,
    imageSrcSet,
    tabIndex,
    onKeyDown,
    onFocus,
}: GameCardLinkProps) {
    return (
        <a
            className={styles.gameCard}
            href={href}
            rel="noopener noreferrer"
            target="_blank"
            aria-label={`${title} on Steam (opens in a new tab)`}
            tabIndex={tabIndex}
            onKeyDown={onKeyDown}
            onFocus={onFocus}
        >
            <img
                className={styles.gameCardImage}
                src={imageSrc}
                srcSet={imageSrcSet}
                alt=""
                loading="lazy"
            />
            <span className={styles.gameCardOverlay} aria-hidden="true">
                <span className={styles.gameCardTitle}>{title}</span>
            </span>
        </a>
    );
}
