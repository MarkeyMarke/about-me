import type { ReactNode } from 'react';
import cn from 'classnames';
import styles from './__styles__/Tabs.module.scss';

interface TabPanelProps {
    children: ReactNode;
    id: string;
    className?: string;
    selected: boolean;
}

function TabPanel({ children, id, className, selected }: TabPanelProps) {
    if (!selected) {
        return null;
    }

    const tabPanelClassName = cn(styles.tabPanel, className);

    return (
        <div
            className={tabPanelClassName}
            id={`${id}-panel`}
            role="tabpanel"
            aria-labelledby={`${id}-tab`}
        >
            {children}
        </div>
    );
}

export default TabPanel;
