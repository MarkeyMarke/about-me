import { useRef, useState, type KeyboardEvent } from 'react';
import { NARROW_VIEWPORT_MIN_WIDTH_PX } from '@/constants/deviceDimensions';
import { useIsDeviceNarrower } from '@/utils/useIsDeviceNarrower';
import { CoverCard } from './CoverCard';
import type { Cover } from './types';
import styles from './__styles__/CoverGrid.module.scss';

// Matches $phone-viewport-max-width in CoverGrid.module.scss
const PHONE_VIEWPORT_MAX_WIDTH_PX = 600;

interface CoverGridProps {
    covers: readonly Cover[];
    /** Names the grid for screen readers */
    label: string;
    /** Covers per row on phones */
    phoneColumns?: 2 | 3;
}

// The rows are real elements, so the column count the stylesheet uses at
// each width has to be known here too.
const useColumnCount = (phoneColumns: number) => {
    const isPhone = useIsDeviceNarrower(PHONE_VIEWPORT_MAX_WIDTH_PX);
    const isNarrow = useIsDeviceNarrower(NARROW_VIEWPORT_MIN_WIDTH_PX);
    if (isPhone) {
        return phoneColumns;
    }
    return isNarrow ? 4 : 5;
};

const splitIntoRows = <T,>(items: readonly T[], columns: number): T[][] =>
    Array.from({ length: Math.ceil(items.length / columns) }, (_, row) =>
        items.slice(row * columns, (row + 1) * columns),
    );

// Where a key moves focus, following the APG grid pattern. Left and right
// carry on into the row before or after.
const getTargetIndex = (
    event: KeyboardEvent,
    index: number,
    columns: number,
    lastIndex: number,
) => {
    const rowStart = index - (index % columns);
    if (event.ctrlKey) {
        return { Home: 0, End: lastIndex }[event.key];
    }
    return {
        ArrowRight: index + 1,
        ArrowLeft: index - 1,
        ArrowDown: index + columns,
        ArrowUp: index - columns,
        Home: rowStart,
        End: Math.min(rowStart + columns - 1, lastIndex),
    }[event.key];
};

/**
 * A grid of cover cards, built as an APG grid so screen readers announce
 * that the arrow keys move between cards. It takes one Tab stop: the arrow
 * keys move between cards, Home and End jump to the ends of the row, and
 * Ctrl+Home and Ctrl+End to the first and last card. Coming back with Tab
 * returns to the card that was focused last.
 */
export function CoverGrid({ covers, label, phoneColumns = 3 }: CoverGridProps) {
    const [activeIndex, setActiveIndex] = useState(0);
    const gridRef = useRef<HTMLDivElement>(null);
    const columns = useColumnCount(phoneColumns);

    const handleKeyDown = (event: KeyboardEvent<HTMLAnchorElement>) => {
        const lastIndex = covers.length - 1;
        const target = getTargetIndex(event, activeIndex, columns, lastIndex);
        if (target === undefined) {
            return;
        }

        // Stop the page from scrolling, even at the edges of the grid.
        event.preventDefault();
        if (target < 0 || target > lastIndex) {
            return;
        }
        setActiveIndex(target);
        gridRef.current?.querySelectorAll('a')[target]?.focus();
    };

    return (
        <div
            className={
                phoneColumns === 2
                    ? `${styles.coverGrid} ${styles.twoPhoneColumns}`
                    : styles.coverGrid
            }
            role="grid"
            aria-label={label}
            ref={gridRef}
        >
            {splitIntoRows(covers, columns).map((row, rowIndex) => (
                <div
                    className={styles.coverGridRow}
                    role="row"
                    key={row[0]?.id}
                >
                    {row.map((cover, columnIndex) => {
                        const index = rowIndex * columns + columnIndex;
                        return (
                            <div role="gridcell" key={cover.id}>
                                <CoverCard
                                    title={cover.title}
                                    href={cover.href}
                                    imageSrc={cover.imageSrc}
                                    imageSrcSet={cover.imageSrcSet}
                                    siteName={cover.siteName}
                                    tabIndex={index === activeIndex ? 0 : -1}
                                    onKeyDown={handleKeyDown}
                                    onFocus={() => {
                                        setActiveIndex(index);
                                    }}
                                />
                            </div>
                        );
                    })}
                </div>
            ))}
        </div>
    );
}
