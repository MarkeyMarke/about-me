import type { FocusEventHandler, KeyboardEventHandler } from 'react';
import styles from './__styles__/CoverCard.module.scss';

export interface CoverCardProps {
    title: string;
    href: string;
    imageSrc: string;
    imageSrcSet: string;
}

interface CoverCardLinkProps extends CoverCardProps {
    /** Where the link goes, as said in its accessible name */
    siteName: string;
    /** Set by CoverGrid, which lets only one card be a Tab stop */
    tabIndex?: number;
    onKeyDown?: KeyboardEventHandler<HTMLAnchorElement>;
    onFocus?: FocusEventHandler<HTMLAnchorElement>;
}

export function CoverCard({
    title,
    href,
    imageSrc,
    imageSrcSet,
    siteName,
    tabIndex,
    onKeyDown,
    onFocus,
}: CoverCardLinkProps) {
    return (
        <a
            className={styles.coverCard}
            href={href}
            rel="noopener noreferrer"
            target="_blank"
            aria-label={`${title} on ${siteName} (opens in a new tab)`}
            tabIndex={tabIndex}
            onKeyDown={onKeyDown}
            onFocus={onFocus}
        >
            <img
                className={styles.coverCardImage}
                src={imageSrc}
                srcSet={imageSrcSet}
                alt=""
                loading="lazy"
            />
            <span className={styles.coverCardOverlay} aria-hidden="true">
                <span className={styles.coverCardTitle}>{title}</span>
            </span>
        </a>
    );
}
