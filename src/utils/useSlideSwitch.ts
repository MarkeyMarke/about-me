import { useRef } from 'react';
import { flushSync } from 'react-dom';
import { REDUCED_MOTION_QUERY } from '@/constants/reducedMotionQuery';

const SLIDE_MS = 280;
const SLIDE_DISTANCE_PX = 60;

/**
 * Slides a panel's new content in when a visitor switches what it shows, and
 * the content below it to its new place when the height changes.
 *
 * Give panelRef to the panel, with a different key for each choice so that
 * every switch makes a new element. An old slide then leaves the page with
 * its element, and can't get in the way of the next one.
 */
export function useSlideSwitch() {
    const panelRef = useRef<HTMLDivElement>(null);

    /**
     * Runs the state update that switches the panel. The new content comes in
     * from the right when moving forward through the choices, and from the
     * left when moving back. With reduced motion, only runs the update.
     */
    const switchPanel = (update: () => void, isForward: boolean) => {
        const oldPanel = panelRef.current;
        if (!oldPanel || window.matchMedia(REDUCED_MOTION_QUERY).matches) {
            update();
            return;
        }

        // Measured mid-slide too, so a new slide carries on from there
        const oldHeight = oldPanel.getBoundingClientRect().height;
        // Updates the page right away, so the new height can be measured
        // eslint-disable-next-line @eslint-react/dom-no-flush-sync -- one small update per switch
        flushSync(update);
        const panel = panelRef.current;
        // The choice that was already showing, or one the parent turned down
        if (!panel || panel === oldPanel) {
            return;
        }

        const newHeight = panel.getBoundingClientRect().height;
        // Only while sliding: at rest, cards may glow past the panel's edge
        panel.style.overflow = 'clip';
        const resize = panel.animate(
            { height: [`${oldHeight}px`, `${newHeight}px`] },
            { duration: SLIDE_MS, easing: 'ease-out' },
        );
        resize.addEventListener('finish', () => {
            panel.style.overflow = '';
        });

        const startX = isForward ? SLIDE_DISTANCE_PX : -SLIDE_DISTANCE_PX;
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
    };

    return { panelRef, switchPanel };
}
