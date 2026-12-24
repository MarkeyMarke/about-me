import { useEffect, useEffectEvent, useId, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLaptopCode } from '@fortawesome/free-solid-svg-icons/faLaptopCode';
import { faBars } from '@fortawesome/free-solid-svg-icons/faBars';
import { sectionData } from '@/constants/sectionData';
import { NavItem } from './NavItem';
import { SideDrawer } from './SideDrawer';
import { WallpaperToggle } from './WallpaperToggle';
import type { NavBarProps } from './types';
import styles from './__styles__/HamburgerNavBar.module.scss';

const sectionDataValues = Object.values(sectionData);

const SWIPE_MIN_DISTANCE_PX = 60;
// How many times further sideways than up or down a swipe has to go
const SWIPE_MIN_SIDEWAYS_RATIO = 2;
// Slower than this is a drag, like selecting text
const SWIPE_MAX_DURATION_MS = 500;
// Phones use swipes from the screen's edges to go back or forward a page
const SCREEN_EDGE_WIDTH_PX = 30;

/**
 * Checks whether an element, or anything around it, can scroll sideways.
 * @param target Where the touch started.
 * @returns True when a sideways swipe there would scroll something.
 */
const isInSidewaysScroller = (target: EventTarget | null): boolean => {
    let element = target instanceof Element ? target : null;
    while (element) {
        if (
            element.scrollWidth > element.clientWidth &&
            /auto|scroll/.test(getComputedStyle(element).overflowX)
        ) {
            return true;
        }
        element = element.parentElement;
    }
    return false;
};

/** What to do for each swipe {@link usePageSwipe} hears */
interface SwipeHandlers {
    /** Called when a finger swipes from right to left */
    onSwipeLeft: () => void;
    /** Called when a finger swipes from left to right */
    onSwipeRight: () => void;
}

/**
 * Listens for quick one-finger sideways swipes anywhere on the page. Leaves
 * out touches that already mean something else: scrolling, pinching, panning
 * a zoomed-in page, and the phone's own back and forward swipes.
 * @param handlers What to do for each direction. They needn't be memoized.
 */
function usePageSwipe({ onSwipeLeft, onSwipeRight }: SwipeHandlers) {
    const handleSwipe = useEffectEvent((distanceX: number) => {
        if (distanceX > 0) {
            onSwipeRight();
        } else {
            onSwipeLeft();
        }
    });

    useEffect(() => {
        let start: { x: number; y: number; time: number } | null = null;

        const handleTouchStart = ({ touches, target }: TouchEvent) => {
            start = null;
            const [touch] = touches;
            const isZoomedIn = (window.visualViewport?.scale ?? 1) > 1;
            if (!touch || touches.length > 1 || isZoomedIn) {
                return;
            }
            const { clientX, clientY } = touch;
            const isAtScreenEdge =
                clientX < SCREEN_EDGE_WIDTH_PX ||
                clientX > window.innerWidth - SCREEN_EDGE_WIDTH_PX;
            if (!isAtScreenEdge && !isInSidewaysScroller(target)) {
                start = { x: clientX, y: clientY, time: performance.now() };
            }
        };

        const handleTouchEnd = ({ changedTouches }: TouchEvent) => {
            const [touch] = changedTouches;
            if (!start || !touch) {
                return;
            }
            const distanceX = touch.clientX - start.x;
            const distanceY = touch.clientY - start.y;
            const duration = performance.now() - start.time;
            start = null;
            if (
                Math.abs(distanceX) >= SWIPE_MIN_DISTANCE_PX &&
                Math.abs(distanceX) >=
                    Math.abs(distanceY) * SWIPE_MIN_SIDEWAYS_RATIO &&
                duration <= SWIPE_MAX_DURATION_MS
            ) {
                handleSwipe(distanceX);
            }
        };

        // The browser took the touch over, for example to scroll
        const handleTouchCancel = () => {
            start = null;
        };

        // Passive: these never block scrolling, so the browser needn't wait
        document.addEventListener('touchstart', handleTouchStart, {
            passive: true,
        });
        document.addEventListener('touchend', handleTouchEnd, {
            passive: true,
        });
        document.addEventListener('touchcancel', handleTouchCancel, {
            passive: true,
        });

        return () => {
            document.removeEventListener('touchstart', handleTouchStart);
            document.removeEventListener('touchend', handleTouchEnd);
            document.removeEventListener('touchcancel', handleTouchCancel);
        };
    }, []);
}

/** The nav on narrower screens: a sticky header with a slide-out menu. */
export function HamburgerNavBar({
    scrollSpyIndex,
    isWallpaperPaused,
    onWallpaperToggle,
}: NavBarProps) {
    const [showMenu, setShowMenu] = useState(false);
    const menuId = useId();

    const handleMenuOpen = () => {
        setShowMenu(true);
    };

    const handleMenuClose = () => {
        setShowMenu(false);
    };

    usePageSwipe({
        onSwipeLeft: handleMenuClose,
        onSwipeRight: handleMenuOpen,
    });

    return (
        <>
            <header className={styles.hamburgerNav}>
                <button
                    type="button"
                    aria-label="Open navigation menu"
                    aria-haspopup="dialog"
                    aria-expanded={showMenu}
                    aria-controls={showMenu ? menuId : undefined}
                    onClick={handleMenuOpen}
                >
                    <FontAwesomeIcon icon={faBars} />
                </button>
                <div className={styles.navTitle}>
                    <FontAwesomeIcon icon={faLaptopCode} />
                    <div className={styles.navTitleNames}>
                        <span>Mark</span>
                        <span>Casapao</span>
                    </div>
                </div>
            </header>
            <SideDrawer
                id={menuId}
                label="Navigation menu"
                show={showMenu}
                onHide={handleMenuClose}
                className={styles.menu}
                headerClassName={styles.menuHeader}
                bodyClassName={styles.menuBody}
            >
                <nav aria-label="Sections">
                    {sectionDataValues.map(({ id, label, icon }, index) => (
                        <NavItem
                            scrollSpyId={id}
                            label={label}
                            icon={icon}
                            key={id}
                            className={styles.navigationItem}
                            activeClassName={styles.scrollspyActive}
                            inView={scrollSpyIndex === index}
                            onClick={handleMenuClose}
                        />
                    ))}
                </nav>
                <WallpaperToggle
                    isPaused={isWallpaperPaused}
                    onToggle={onWallpaperToggle}
                    className={styles.wallpaperToggle}
                />
            </SideDrawer>
        </>
    );
}
