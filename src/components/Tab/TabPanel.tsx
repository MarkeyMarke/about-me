import type { ReactNode, Ref } from 'react';
import cn from 'classnames';
import styles from './__styles__/Tabs.module.scss';

interface TabPanelProps {
    children: ReactNode;
    id: string;
    className?: string;
    selected: boolean;
    ref: Ref<HTMLDivElement>;
}

export function TabPanel({
    children,
    id,
    className,
    selected,
    ref,
}: TabPanelProps) {
    if (!selected) {
        return null;
    }

    const tabPanelClassName = cn(styles.tabPanel, className);

    return (
        <div
            ref={ref}
            className={tabPanelClassName}
            id={`${id}-panel`}
            role="tabpanel"
            aria-labelledby={`${id}-tab`}
        >
            {children}
        </div>
    );
}
