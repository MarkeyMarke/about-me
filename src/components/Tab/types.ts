import type { ReactNode } from 'react';

/** One tab and the panel it shows */
export interface TabItem {
    /** Unique on the page: the tab's and panel's ids are built from it */
    id: string;
    /** The tab's text */
    label: string;
    /** What the panel shows while the tab is selected */
    content: ReactNode;
    /** Extra classes for the tab */
    tabClassName?: string;
    /** Extra classes for the panel */
    tabPanelClassName?: string;
}
