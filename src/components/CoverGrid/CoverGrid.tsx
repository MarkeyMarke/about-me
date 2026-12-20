import { useRef, useState, type KeyboardEvent } from 'react';
import { CoverCard, type CoverCardProps } from './CoverCard';
import styles from './__styles__/CoverGrid.module.scss';

export interface Cover extends CoverCardProps {
    id: string;
}

interface CoverGridProps {
    covers: readonly Cover[];
    /** Names the list for screen readers */
    label: string;
    /** Where the cards link to, named in each card's accessible name */
    siteName: string;
    /** Covers per row on phones */
    phoneColumns?: 2 | 3;
}

// How many cards are in the first row, found from where they sit on screen.
const countColumns = (cards: HTMLElement[]) => {
    const firstTop = cards[0]?.offsetTop;
    const firstRow = cards.filter((card) => card.offsetTop === firstTop);
    return Math.max(1, firstRow.length);
};

/**
 * A grid of cover cards that takes one Tab stop. The arrow keys move between
 * cards (up and down move a whole row), Home and End jump to the first and
 * last card, and Tab leaves the grid. Coming back with Tab returns to the
 * card that was focused last.
 */
export function CoverGrid({
    covers,
    label,
    siteName,
    phoneColumns = 3,
}: CoverGridProps) {
    const [activeIndex, setActiveIndex] = useState(0);
    const listRef = useRef<HTMLUListElement>(null);

    const handleKeyDown = (event: KeyboardEvent<HTMLAnchorElement>) => {
        const items = Array.from(listRef.current?.children ?? []).filter(
            (item) => item instanceof HTMLElement,
        );
        const columns = countColumns(items);
        const lastIndex = covers.length - 1;
        const target = {
            ArrowRight: activeIndex + 1,
            ArrowLeft: activeIndex - 1,
            ArrowDown: activeIndex + columns,
            ArrowUp: activeIndex - columns,
            Home: 0,
            End: lastIndex,
        }[event.key];
        if (target === undefined) {
            return;
        }

        // Stop the page from scrolling, even at the edges of the grid.
        event.preventDefault();
        if (target < 0 || target > lastIndex) {
            return;
        }
        setActiveIndex(target);
        items[target]?.querySelector('a')?.focus();
    };

    return (
        <ul
            className={
                phoneColumns === 2
                    ? `${styles.coverGrid} ${styles.twoPhoneColumns}`
                    : styles.coverGrid
            }
            aria-label={label}
            ref={listRef}
        >
            {covers.map(({ id, title, href, imageSrc, imageSrcSet }, index) => (
                <li key={id}>
                    <CoverCard
                        title={title}
                        href={href}
                        imageSrc={imageSrc}
                        imageSrcSet={imageSrcSet}
                        siteName={siteName}
                        tabIndex={index === activeIndex ? 0 : -1}
                        onKeyDown={handleKeyDown}
                        onFocus={() => {
                            setActiveIndex(index);
                        }}
                    />
                </li>
            ))}
        </ul>
    );
}
