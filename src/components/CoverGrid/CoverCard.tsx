import type { FocusEventHandler, KeyboardEventHandler } from 'react';
import type { CoverCardProps } from './types';
import styles from './__styles__/CoverCard.module.scss';

/** Props for {@link CoverCard}: the card's content, plus its focus handling */
interface CoverCardLinkProps extends CoverCardProps {
    /** Set by CoverGrid, which lets only one card be a Tab stop */
    tabIndex?: number;
    /** Lets CoverGrid move focus between cards with the arrow keys */
    onKeyDown?: KeyboardEventHandler<HTMLAnchorElement>;
    /** Lets CoverGrid remember which card was focused last */
    onFocus?: FocusEventHandler<HTMLAnchorElement>;
}

/** A cover image that links to its page, with its title shown on hover. */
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
