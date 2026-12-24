import { useLayoutEffect, useRef, useState } from 'react';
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
 * changeCount is how many times it has been called.
 */
function useQuoteRotation(count: number) {
    // Picked once on load, so the quote doesn't change while the page is open
    const [rotation] = useState(() => getQuoteRotation(count, new Date()));
    const [changeCount, setChangeCount] = useState(0);

    return {
        index: rotation.order[(rotation.start + changeCount) % count] ?? 0,
        changeCount,
        showNext: () => {
            setChangeCount((current) => current + 1);
        },
    };
}

/**
 * Flips the card over to the next quote, spinning the button's icon, and
 * slides the content below to its new place as the card lands. With reduced
 * motion, only calls showNext.
 */
function useFlip(changeCount: number, showNext: () => void) {
    const containerRef = useRef<HTMLDivElement>(null);
    const cardRef = useRef<HTMLElement>(null);
    const iconRef = useRef<SVGSVGElement>(null);
    const turnRef = useRef<Animation>(undefined);
    const slideRef = useRef<Animation>(undefined);
    const isNextPendingRef = useRef(false);
    // The box as it was just before the quote changed, and the finished
    // tip-away that is holding the card edge-on, if there is one
    const oldBoxRef = useRef<{ height: number; tipAway?: Animation }>(
        undefined,
    );

    const showNextAndSlide = (container: HTMLElement, tipAway?: Animation) => {
        isNextPendingRef.current = false;
        oldBoxRef.current = {
            // Mid-slide too, so a new slide carries on from there
            height: container.getBoundingClientRect().height,
            tipAway,
        };
        showNext();
    };

    // Runs once the new quote is on the page but before the browser paints,
    // so the box can be measured without showing at its full height first
    useLayoutEffect(() => {
        const container = containerRef.current;
        const card = cardRef.current;
        const oldBox = oldBoxRef.current;
        oldBoxRef.current = undefined;
        if (!container || !card || !oldBox) {
            return;
        }

        slideRef.current?.cancel();
        const newHeight = container.getBoundingClientRect().height;
        slideRef.current = container.animate(
            { height: [`${oldBox.height}px`, `${newHeight}px`] },
            { duration: LANDING_MS, easing: 'ease-out' },
        );

        // Not when another press has already started the next flip
        if (oldBox.tipAway && turnRef.current === oldBox.tipAway) {
            oldBox.tipAway.cancel();
            turnRef.current = card.animate(LANDING_FRAMES, {
                duration: LANDING_MS,
                easing: 'ease-out',
            });
        }
    }, [changeCount]);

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
            if (turnRef.current === tipAway) {
                showNextAndSlide(container, tipAway);
            }
        });
    };

    return { containerRef, cardRef, iconRef, flip };
}

interface QuoteOfTheDayProps {
    quotes: readonly FavoriteQuote[];
}

export function QuoteOfTheDay({ quotes }: QuoteOfTheDayProps) {
    const { index, changeCount, showNext } = useQuoteRotation(quotes.length);
    const { containerRef, cardRef, iconRef, flip } = useFlip(
        changeCount,
        showNext,
    );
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
