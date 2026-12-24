import type { ReactNode, Ref } from 'react';
import cn from 'classnames';
import styles from './__styles__/Tabs.module.scss';

/** Props for {@link TabPanel} */
interface TabPanelProps {
    /** The panel's content */
    children: ReactNode;
    /** The base of the ids that tie the panel to its tab */
    id: string;
    /** Extra classes for the panel */
    className?: string;
    /** Whether its tab is selected */
    selected: boolean;
    /** Gives Tabs the shown panel, to slide its content in */
    ref: Ref<HTMLDivElement>;
}

/** A tab's content, which is on the page only while its tab is selected. */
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
