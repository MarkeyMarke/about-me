import type { KeyboardEvent, ReactNode } from 'react';
import cn from 'classnames';
import { useRef, useState } from 'react';
import { Tab } from './Tab';
import { TabPanel } from './TabPanel';
import styles from './__styles__/Tabs.module.scss';

export interface TabItem {
    id: string;
    label: string;
    content: ReactNode;
    tabClassName?: string;
    tabPanelClassName?: string;
}

interface TabsProps {
    /** At least one tab. The first one starts selected. */
    tabData: readonly [TabItem, ...TabItem[]];
    /** Names the tab list for screen readers */
    label: string;
    className?: string;
}

/**
 * Tabs that follow the WAI-ARIA tabs pattern with manual activation: only the
 * selected tab is in the Tab order, the arrow keys move focus between tabs,
 * Home and End jump to the first and last tab, and a tab's content shows only
 * once it is clicked or Enter or Space is pressed on it.
 */
export function Tabs({ tabData, label, className }: TabsProps) {
    const [selectedTab, setSelectedTab] = useState(tabData[0].id);
    const tabListRef = useRef<HTMLDivElement>(null);

    const tabsClassName = cn(styles.tabs, className);

    const handleSelectTab = (_event: unknown, id: string) => {
        setSelectedTab(id);
    };

    const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
        const lastIndex = tabData.length - 1;
        // Start from the focused tab, which may not be the selected one
        const currentIndex = tabData.findIndex(
            ({ id }) => `${id}-tab` === event.currentTarget.id,
        );
        const nextIndex = {
            ArrowRight: currentIndex === lastIndex ? 0 : currentIndex + 1,
            ArrowLeft: currentIndex === 0 ? lastIndex : currentIndex - 1,
            Home: 0,
            End: lastIndex,
        }[event.key];
        const nextTab =
            nextIndex === undefined ? undefined : tabData[nextIndex];
        if (!nextTab) {
            return;
        }

        event.preventDefault();
        tabListRef.current
            ?.querySelector<HTMLElement>(`#${nextTab.id}-tab`)
            ?.focus();
    };

    return (
        <>
            <div
                ref={tabListRef}
                role="tablist"
                aria-label={label}
                className={tabsClassName}
            >
                {tabData.map(({ id, label: tabLabel, tabClassName }) => (
                    <Tab
                        label={tabLabel}
                        id={id}
                        selected={selectedTab === id}
                        key={id}
                        onClick={handleSelectTab}
                        onKeyDown={handleKeyDown}
                        className={tabClassName}
                    />
                ))}
            </div>
            {tabData.map(({ id, content, tabPanelClassName }) => (
                <TabPanel
                    id={id}
                    className={tabPanelClassName}
                    key={id}
                    selected={selectedTab === id}
                >
                    {content}
                </TabPanel>
            ))}
        </>
    );
}
