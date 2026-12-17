import type { MouseEvent } from 'react';
import cn from 'classnames';
import styles from './__styles__/Tabs.module.scss';

interface TabProps {
    label: string;
    onClick: (event: MouseEvent<HTMLButtonElement>, id: string) => void;
    selected: boolean;
    id: string;
    className?: string;
}

function Tab({ label, onClick, selected, id, className }: TabProps) {
    const tabClassName = cn(styles.tab, className);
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
            aria-selected={selected}
            aria-controls={`${id}-panel`}
        >
            {label}
        </button>
    );
}

export default Tab;
