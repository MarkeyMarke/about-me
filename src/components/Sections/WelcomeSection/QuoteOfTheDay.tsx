import { faArrowRotateRight } from '@fortawesome/free-solid-svg-icons/faArrowRotateRight';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import type { FavoriteQuote } from '../../../types';
import { InlineLink } from '../../InlineLink';
import { useQuoteRotation } from './useQuoteRotation';
import styles from './__styles__/QuoteOfTheDay.module.scss';

interface QuoteOfTheDayProps {
    quotes: readonly FavoriteQuote[];
}

export function QuoteOfTheDay({ quotes }: QuoteOfTheDayProps) {
    const { index, isToday, showNext } = useQuoteRotation(quotes.length);
    const quote = quotes[index];

    if (!quote) {
        return null;
    }

    const { text, character, work, href } = quote;

    // The badge and the button sit outside the figure, since a figcaption
    // must be the figure's first or last child
    return (
        <div className={styles.quoteOfTheDay}>
            <span className={styles.badge}>
                {isToday ? "Today's quote" : 'Bonus quote'}
            </span>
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
            <button
                type="button"
                className={styles.newQuoteButton}
                aria-label="New quote"
                title="New quote"
                onClick={showNext}
            >
                <FontAwesomeIcon icon={faArrowRotateRight} />
            </button>
        </div>
    );
}
