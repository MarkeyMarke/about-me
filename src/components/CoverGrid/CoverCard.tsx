import {
    useState,
    type FocusEventHandler,
    type KeyboardEventHandler,
} from 'react';
import cn from 'classnames';
import type { CoverCardProps } from './types';
import styles from './__styles__/CoverCard.module.scss';

// Covers that have loaded since the page opened. Switching genres makes new
// cards, and this keeps a cover the browser already has from shimmering again.
const loadedCoverSrcs = new Set<string>();

/** Props for {@link CoverCard}: the card's content, plus its focus handling */
interface CoverCardLinkProps extends CoverCardProps {
    /** Set by CoverGrid, which lets only one card be a Tab stop */
    tabIndex?: number;
    /** Lets CoverGrid move focus between cards with the arrow keys */
    onKeyDown?: KeyboardEventHandler<HTMLAnchorElement>;
    /** Lets CoverGrid remember which card was focused last */
    onFocus?: FocusEventHandler<HTMLAnchorElement>;
}

/**
 * A cover image that links to its page, with its title shown on hover. It
 * shimmers until the cover loads, and stays a plain card if the cover fails.
 */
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
    const [status, setStatus] = useState<
        'loading' | 'justLoaded' | 'alreadyLoaded' | 'failed'
    >(() => (loadedCoverSrcs.has(imageSrc) ? 'alreadyLoaded' : 'loading'));

    const handleLoad = () => {
        loadedCoverSrcs.add(imageSrc);
        if (status === 'loading') {
            setStatus('justLoaded');
        }
    };

    return (
        <a
            className={cn(
                styles.coverCard,
                status === 'loading' && styles.loading,
            )}
            href={href}
            rel="noopener noreferrer"
            target="_blank"
            aria-label={`${title} on ${siteName} (opens in a new tab)`}
            tabIndex={tabIndex}
            onKeyDown={onKeyDown}
            onFocus={onFocus}
        >
            <img
                className={cn(
                    styles.coverCardImage,
                    status === 'justLoaded' && styles.fadeIn,
                )}
                src={imageSrc}
                srcSet={imageSrcSet}
                alt=""
                loading="lazy"
                onLoad={handleLoad}
                onError={() => {
                    setStatus('failed');
                }}
            />
            <span className={styles.coverCardOverlay} aria-hidden="true">
                <span className={styles.coverCardTitle}>{title}</span>
            </span>
        </a>
    );
}
