import type { ReactNode } from 'react';

/** One tab and the panel it shows */
export interface TabItem {
    id: string;
    label: string;
    content: ReactNode;
    tabClassName?: string;
    tabPanelClassName?: string;
}
