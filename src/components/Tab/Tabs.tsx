import type { ReactNode } from 'react';
import cn from 'classnames';
import { useState } from 'react';
import Tab from './Tab';
import TabPanel from './TabPanel';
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
    className?: string;
}

function Tabs({ tabData, className }: TabsProps) {
    const [selectedTab, setSelectedTab] = useState(tabData[0].id);

    const tabsClassName = cn(styles.tabs, className);

    const handleSelectTab = (_event: unknown, id: string) => {
        setSelectedTab(id);
    };

    return (
        <>
            <div role="tablist" className={tabsClassName}>
                {tabData.map(({ id, label, tabClassName }) => (
                    <Tab
                        label={label}
                        id={id}
                        selected={selectedTab === id}
                        key={id}
                        onClick={handleSelectTab}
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

export default Tabs;
