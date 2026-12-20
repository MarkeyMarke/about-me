import type { KeyboardEventHandler, MouseEvent } from 'react';
import cn from 'classnames';
import styles from './__styles__/Tabs.module.scss';

interface TabProps {
    label: string;
    onClick: (event: MouseEvent<HTMLButtonElement>, id: string) => void;
    onKeyDown?: KeyboardEventHandler<HTMLButtonElement>;
    selected: boolean;
    id: string;
    className?: string;
    small?: boolean;
}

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
            // Only the selected tab's panel is on the page.
            aria-controls={selected ? `${id}-panel` : undefined}
            // Arrow keys move focus between tabs, so only the selected one
            // is a Tab stop.
            tabIndex={selected ? 0 : -1}
        >
            {label}
        </button>
    );
}
