import { useRef, useState, type KeyboardEvent } from 'react';
import { GameCard, type GameCardProps } from './GameCard';
import styles from './__styles__/GameGrid.module.scss';

export interface Game extends GameCardProps {
    id: string;
}

interface GameGridProps {
    games: readonly Game[];
    /** Names the list for screen readers */
    label: string;
}

// How many cards are in the first row, found from where they sit on screen.
const countColumns = (cards: HTMLElement[]) => {
    const firstTop = cards[0]?.offsetTop;
    const firstRow = cards.filter((card) => card.offsetTop === firstTop);
    return Math.max(1, firstRow.length);
};

/**
 * A grid of game cards that takes one Tab stop. The arrow keys move between
 * cards (up and down move a whole row), Home and End jump to the first and
 * last card, and Tab leaves the grid. Coming back with Tab returns to the
 * card that was focused last.
 */
export function GameGrid({ games, label }: GameGridProps) {
    const [activeIndex, setActiveIndex] = useState(0);
    const listRef = useRef<HTMLUListElement>(null);

    const handleKeyDown = (event: KeyboardEvent<HTMLAnchorElement>) => {
        const items = Array.from(listRef.current?.children ?? []).filter(
            (item) => item instanceof HTMLElement,
        );
        const columns = countColumns(items);
        const lastIndex = games.length - 1;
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
        <ul className={styles.gameGrid} aria-label={label} ref={listRef}>
            {games.map(({ id, title, href, imageSrc, imageSrcSet }, index) => (
                <li key={id}>
                    <GameCard
                        title={title}
                        href={href}
                        imageSrc={imageSrc}
                        imageSrcSet={imageSrcSet}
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
