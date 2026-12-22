import { useState } from 'react';
import { faArrowRotateRight } from '@fortawesome/free-solid-svg-icons/faArrowRotateRight';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { InlineLink } from '@/components/InlineLink';
import type { FavoriteQuote } from './types';
import { getQuoteRotation } from './utils/getQuoteRotation';
import styles from './__styles__/QuoteOfTheDay.module.scss';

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

interface QuoteOfTheDayProps {
    quotes: readonly FavoriteQuote[];
}

export function QuoteOfTheDay({ quotes }: QuoteOfTheDayProps) {
    const { index, showNext } = useQuoteRotation(quotes.length);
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
        <div className={styles.quoteOfTheDay}>
            <span className={styles.badge}>Quote of the day</span>
            <button
                type="button"
                className={styles.newQuoteButton}
                aria-label="New quote"
                title="New quote"
                onClick={showNext}
            >
                <FontAwesomeIcon icon={faArrowRotateRight} />
            </button>
            <figure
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
