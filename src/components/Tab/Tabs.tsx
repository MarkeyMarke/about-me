import { useRef, useState, type KeyboardEvent, type RefObject } from 'react';
import cn from 'classnames';
import { useSlideSwitch } from '@/utils/useSlideSwitch';
import { Tab } from './Tab';
import { TabPanel } from './TabPanel';
import type { TabItem } from './types';
import styles from './__styles__/Tabs.module.scss';

interface TabsProps {
    /** At least one tab. The first one starts selected. */
    tabData: readonly [TabItem, ...TabItem[]];
    /** Names the tab list for screen readers */
    label: string;
    className?: string;
    /** Set with onSelect to choose the shown tab from outside */
    selectedId?: string;
    /** Called with a tab's id when it is clicked or activated by keyboard */
    onSelect?: (id: string) => void;
    size?: 'regular' | 'small';
    /** Gives the parent the tab list, to measure the tabs inside it */
    tabListRef?: RefObject<HTMLDivElement | null>;
}

/**
 * Tabs that follow the WAI-ARIA tabs pattern with manual activation: only the
 * selected tab is in the Tab order, the arrow keys move focus between tabs,
 * Home and End jump to the first and last tab, and a tab's content shows only
 * once it is clicked or Enter or Space is pressed on it.
 */
export function Tabs({
    tabData,
    label,
    className,
    selectedId,
    onSelect,
    size = 'regular',
    tabListRef: parentTabListRef,
}: TabsProps) {
    const [ownSelectedTab, setOwnSelectedTab] = useState(tabData[0].id);
    const ownTabListRef = useRef<HTMLDivElement>(null);
    const tabListRef = parentTabListRef ?? ownTabListRef;
    const selectedTab = selectedId ?? ownSelectedTab;
    const { panelRef, switchPanel } = useSlideSwitch();

    const tabsClassName = cn(styles.tabs, className);

    // A parent that sets selectedId decides what shows; otherwise the tabs
    // switch themselves and onSelect only reports the choice
    const handleSelectTab = (_event: unknown, id: string) => {
        const getIndex = (tabId: string) =>
            tabData.findIndex((tab) => tab.id === tabId);
        switchPanel(
            () => {
                setOwnSelectedTab(id);
                onSelect?.(id);
            },
            getIndex(id) > getIndex(selectedTab),
        );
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
                        small={size === 'small'}
                    />
                ))}
            </div>
            {tabData.map(({ id, content, tabPanelClassName }) => (
                <TabPanel
                    id={id}
                    className={tabPanelClassName}
                    key={id}
                    selected={selectedTab === id}
                    ref={panelRef}
                >
                    {content}
                </TabPanel>
            ))}
        </>
    );
}
