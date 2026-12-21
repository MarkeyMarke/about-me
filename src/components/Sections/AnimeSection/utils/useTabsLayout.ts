import { useEffect, useLayoutEffect, useState, type RefObject } from 'react';
import { pickTabsLayout } from './pickTabsLayout';
import type { TabsLayout } from '../types';

interface TabWidths {
    regular?: number;
    small?: number;
}

// The tab buttons don't shrink, so together they are as wide as the tabs need.
const measureTabs = (tabList: HTMLElement | null) =>
    Array.from(tabList?.querySelectorAll('[role="tab"]') ?? []).reduce(
        (sum, tab) => sum + tab.getBoundingClientRect().width,
        0,
    );

/**
 * Picks regular tabs, small tabs or a dropdown, whichever is the biggest that
 * fits the container on one line. It first renders the tabs in each size and
 * measures them before the browser paints, then rechecks the fit whenever the
 * container resizes. Once the web fonts load it measures again, since the
 * fallback font has different widths.
 */
export const useTabsLayout = (
    containerRef: RefObject<HTMLElement | null>,
    tabListRef: RefObject<HTMLDivElement | null>,
): TabsLayout => {
    const [tabWidths, setTabWidths] = useState<TabWidths>({});
    const [room, setRoom] = useState(0);

    useLayoutEffect(() => {
        if (tabWidths.regular === undefined) {
            setTabWidths({ regular: measureTabs(tabListRef.current) });
        } else if (tabWidths.small === undefined) {
            setTabWidths({
                ...tabWidths,
                small: measureTabs(tabListRef.current),
            });
        }
    }, [tabWidths, tabListRef]);

    useLayoutEffect(() => {
        const container = containerRef.current;
        if (!container) {
            return undefined;
        }
        // Not clientWidth: it rounds, so tabs that overflow by a fraction of
        // a pixel would count as fitting
        const updateRoom = () => {
            setRoom(container.getBoundingClientRect().width);
        };
        updateRoom();
        const observer = new ResizeObserver(updateRoom);
        observer.observe(container);
        return () => {
            observer.disconnect();
        };
    }, [containerRef]);

    useEffect(() => {
        // Browsers all have document.fonts; the test environment doesn't.
        // Fonts that had loaded before the first measure need no second one.
        if (!('fonts' in document) || document.fonts.status === 'loaded') {
            return undefined;
        }
        let mounted = true;
        document.fonts.ready
            .then(() => {
                if (mounted) {
                    setTabWidths({});
                }
            })
            .catch(() => undefined);
        return () => {
            mounted = false;
        };
    }, []);

    if (tabWidths.regular === undefined) {
        return 'regular';
    }
    if (tabWidths.small === undefined) {
        return 'small';
    }
    return pickTabsLayout(tabWidths.regular, tabWidths.small, room);
};
