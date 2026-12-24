import { useLayoutEffect, useRef, type RefObject } from 'react';
import { REDUCED_MOTION_QUERY } from '@/constants/reducedMotionQuery';

const SLIDE_MS = 280;
const SLIDE_DISTANCE_PX = 60;

/** What {@link useSlideSwitch} returns */
export interface SlideSwitch {
    /** Goes on the panel whose content switches */
    panelRef: RefObject<HTMLDivElement | null>;
    /** Call it just before the state update that switches the panel */
    prepareSlide: () => void;
}

/**
 * Slides a panel's new content in when a visitor switches what it shows, and
 * the content below it to its new place when the height changes. New content
 * comes in from the right when moving forward through the choices, and from
 * the left when moving back. With reduced motion, nothing slides.
 *
 * The panel needs a different key for each choice, so that every switch makes
 * a new element. An old slide then leaves the page with its element, and can't
 * get in the way of the next one.
 * @param selectedIndex The shown choice's place among the choices, which
 * decides the side new content comes in from.
 * @returns The panel's ref, and the function that has to run before a switch.
 */
export function useSlideSwitch(selectedIndex: number): SlideSwitch {
    const panelRef = useRef<HTMLDivElement>(null);
    // The panel being switched away from. Only set by a visitor's choice, so
    // nothing slides when the page loads.
    const oldPanelRef = useRef<{ height: number; index: number }>(undefined);

    const prepareSlide = () => {
        const panel = panelRef.current;
        if (panel) {
            oldPanelRef.current = {
                // Mid-slide too, so a new slide carries on from there
                height: panel.getBoundingClientRect().height,
                index: selectedIndex,
            };
        }
    };

    // Runs once the new panel is on the page but before the browser paints,
    // so it can be measured without showing at its full height first
    useLayoutEffect(() => {
        const panel = panelRef.current;
        const oldPanel = oldPanelRef.current;
        oldPanelRef.current = undefined;
        if (
            !panel ||
            !oldPanel ||
            window.matchMedia(REDUCED_MOTION_QUERY).matches
        ) {
            return undefined;
        }

        const newHeight = panel.getBoundingClientRect().height;
        // Only while sliding: at rest, cards may glow past the panel's edge
        panel.style.overflow = 'clip';
        const resize = panel.animate(
            { height: [`${oldPanel.height}px`, `${newHeight}px`] },
            { duration: SLIDE_MS, easing: 'ease-out' },
        );
        const stopClipping = () => {
            panel.style.overflow = '';
        };
        resize.addEventListener('finish', stopClipping);

        const startX =
            selectedIndex > oldPanel.index
                ? SLIDE_DISTANCE_PX
                : -SLIDE_DISTANCE_PX;
        Array.from(panel.children).forEach((child) => {
            child.animate(
                {
                    opacity: [0, 1],
                    transform: [`translateX(${startX}px)`, 'none'],
                },
                {
                    duration: SLIDE_MS,
                    easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
                },
            );
        });

        return () => {
            resize.removeEventListener('finish', stopClipping);
        };
    }, [selectedIndex]);

    return { panelRef, prepareSlide };
}
