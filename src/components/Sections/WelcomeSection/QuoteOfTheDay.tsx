import { useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { faArrowRotateRight } from '@fortawesome/free-solid-svg-icons/faArrowRotateRight';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { InlineLink } from '@/components/InlineLink';
import { REDUCED_MOTION_QUERY } from '@/constants/reducedMotionQuery';
import type { FavoriteQuote } from './types';
import { getQuoteRotation } from './utils/getQuoteRotation';
import styles from './__styles__/QuoteOfTheDay.module.scss';

const LANDING_MS = 420;

// The old quote tips away until the box is edge-on and can't be seen
const TIP_AWAY_FRAMES = { transform: ['rotateX(0)', 'rotateX(-90deg)'] };
const TIP_AWAY_TIMING: KeyframeAnimationOptions = {
    duration: 180,
    easing: 'ease-in',
    fill: 'forwards',
};

// The new quote swings in from the other side and settles with a small bounce
const LANDING_FRAMES: Keyframe[] = [
    { transform: 'rotateX(90deg)' },
    { transform: 'rotateX(-14deg)', offset: 0.55 },
    { transform: 'rotateX(5deg)', offset: 0.8 },
    { transform: 'rotateX(0)' },
];

const SPIN_FRAMES = { transform: ['rotate(0)', 'rotate(360deg)'] };
const SPIN_TIMING: KeyframeAnimationOptions = {
    duration: 600,
    easing: 'cubic-bezier(0.3, 1.4, 0.5, 1)',
};

/**
 * Which quote to show: the day's quote at first, then the next one in the
 * rotation each time showNext is called, wrapping round to the day's quote.
 */
function useQuoteRotation(count: number) {
    // Picked once on load, so the quote doesn't change while the page is open
    const [rotation] = useState(() => getQuoteRotation(count, new Date()));
    const [position, setPosition] = useState(rotation.start);

    return {
        index: rotation.order[position] ?? 0,
        showNext: () => {
            setPosition((current) => (current + 1) % count);
        },
    };
}

/**
 * Flips the card over, calling showNext while it's edge-on, and slides the
 * content below to its new place as the card lands. With reduced motion, only
 * calls showNext.
 */
function useFlip(showNext: () => void) {
    const containerRef = useRef<HTMLDivElement>(null);
    const cardRef = useRef<HTMLElement>(null);
    const iconRef = useRef<SVGSVGElement>(null);
    const turnRef = useRef<Animation>(undefined);
    const slideRef = useRef<Animation>(undefined);
    const isNextPendingRef = useRef(false);

    const showNextAndSlide = (container: HTMLElement) => {
        isNextPendingRef.current = false;
        // Measured mid-slide too, so a new slide carries on from there
        const oldHeight = container.getBoundingClientRect().height;
        slideRef.current?.cancel();
        // Updates the page right away, so the new height can be measured
        // eslint-disable-next-line @eslint-react/dom-no-flush-sync -- one small update per press
        flushSync(showNext);
        const newHeight = container.getBoundingClientRect().height;
        slideRef.current = container.animate(
            { height: [`${oldHeight}px`, `${newHeight}px`] },
            { duration: LANDING_MS, easing: 'ease-out' },
        );
    };

    const flip = () => {
        const container = containerRef.current;
        const card = cardRef.current;
        if (
            !container ||
            !card ||
            window.matchMedia(REDUCED_MOTION_QUERY).matches
        ) {
            showNext();
            return;
        }

        // A press during the last flip cuts it off, but still counts
        if (isNextPendingRef.current) {
            showNextAndSlide(container);
        }
        turnRef.current?.cancel();
        isNextPendingRef.current = true;
        iconRef.current?.animate(SPIN_FRAMES, SPIN_TIMING);

        const tipAway = card.animate(TIP_AWAY_FRAMES, TIP_AWAY_TIMING);
        turnRef.current = tipAway;
        tipAway.addEventListener('finish', () => {
            // Finished just as another press cut it off
            if (turnRef.current !== tipAway) {
                return;
            }
            showNextAndSlide(container);
            tipAway.cancel();
            turnRef.current = card.animate(LANDING_FRAMES, {
                duration: LANDING_MS,
                easing: 'ease-out',
            });
        });
    };

    return { containerRef, cardRef, iconRef, flip };
}

interface QuoteOfTheDayProps {
    quotes: readonly FavoriteQuote[];
}

export function QuoteOfTheDay({ quotes }: QuoteOfTheDayProps) {
    const { index, showNext } = useQuoteRotation(quotes.length);
    const { containerRef, cardRef, iconRef, flip } = useFlip(showNext);
    const quote = quotes[index];

    if (!quote) {
        return null;
    }

    const { text, character, work, href } = quote;

    // The badge and the button sit outside the figure, since a figcaption
    // must be the figure's first or last child. The button comes before the
    // figure so Tab reaches it before the quote's link, as it sits above the
    // quote on screen.
    return (
        <div ref={containerRef} className={styles.quoteOfTheDay}>
            <span className={styles.badge}>Quote of the day</span>
            <button
                type="button"
                className={styles.newQuoteButton}
                aria-label="New quote"
                title="New quote"
                onClick={flip}
            >
                <FontAwesomeIcon icon={faArrowRotateRight} ref={iconRef} />
            </button>
            <figure
                ref={cardRef}
                className={styles.quote}
                aria-live="polite"
                aria-atomic="true"
            >
                <blockquote>{text}</blockquote>
                <figcaption>
                    &mdash; {character},{' '}
                    {href ? (
                        <InlineLink href={href} linkText={work} />
                    ) : (
                        <i>{work}</i>
                    )}
                </figcaption>
            </figure>
        </div>
    );
}
