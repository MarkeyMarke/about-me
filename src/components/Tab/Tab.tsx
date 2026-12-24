import type { KeyboardEventHandler, MouseEvent } from 'react';
import cn from 'classnames';
import styles from './__styles__/Tabs.module.scss';

/** Props for {@link Tab} */
interface TabProps {
    /** The tab's text */
    label: string;
    /** Called with the tab's id when it's clicked, or on Enter or Space */
    onClick: (event: MouseEvent<HTMLButtonElement>, id: string) => void;
    /** Lets Tabs move focus between tabs with the arrow keys */
    onKeyDown?: KeyboardEventHandler<HTMLButtonElement>;
    /** Whether its panel is showing. Only the selected tab is a Tab stop. */
    selected: boolean;
    /** The base of the ids that tie the tab to its panel */
    id: string;
    /** Extra classes for the tab */
    className?: string;
    /** Uses smaller text and padding, to fit more tabs on a line */
    small?: boolean;
}

/** One button in a tab list. */
export function Tab({
    label,
    onClick,
    onKeyDown,
    selected,
    id,
    className,
    small = false,
}: TabProps) {
    const tabClassName = cn(styles.tab, small && styles.small, className);
    const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
        onClick(e, id);
    };

    return (
        <button
            className={tabClassName}
            id={`${id}-tab`}
            role="tab"
            type="button"
            onClick={handleClick}
            onKeyDown={onKeyDown}
            aria-selected={selected}
            // Only the selected tab's panel is on the page
            aria-controls={selected ? `${id}-panel` : undefined}
            tabIndex={selected ? 0 : -1}
        >
            {label}
        </button>
    );
}
