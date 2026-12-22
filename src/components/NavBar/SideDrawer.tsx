import {
    useEffect,
    useEffectEvent,
    useLayoutEffect,
    useRef,
    useState,
    type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import cn from 'classnames';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faXmark } from '@fortawesome/free-solid-svg-icons/faXmark';
import { SIDE_DRAWER_TRANSITION_MS } from './constants/sideDrawerTransitionMs';
import styles from './__styles__/SideDrawer.module.scss';

// What Tab can reach inside the drawer
const FOCUSABLE =
    'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])';

interface SideDrawerProps {
    /** Names the dialog for screen readers */
    label: string;
    id?: string;
    show: boolean;
    onHide: () => void;
    children?: ReactNode;
    /** Extra classes for the panel, the header and the body, for theming */
    className?: string;
    headerClassName?: string;
    bodyClassName?: string;
}

/**
 * A panel that slides in from the left over a dimmed backdrop.
 * It closes on Escape, a backdrop click, or the close button, keeps focus
 * inside while open, and gives focus back to the opener when it closes.
 */
export function SideDrawer({
    label,
    id,
    show,
    onHide,
    children = null,
    className,
    headerClassName,
    bodyClassName,
}: SideDrawerProps) {
    const [isMounted, setIsMounted] = useState(show);
    const [isVisible, setIsVisible] = useState(false);
    const drawerRef = useRef<HTMLDivElement>(null);
    // Always calls the latest onHide, without re-running the effect below.
    const hide = useEffectEvent(() => {
        onHide();
    });

    // On show, mount first. On hide, remove "show" right away. Setting state
    // while rendering, instead of in an effect, saves an extra render.
    if (show && !isMounted) {
        setIsMounted(true);
    }
    if (!show && isVisible) {
        setIsVisible(false);
    }

    // On hide, unmount after the slide-out transition.
    useEffect(() => {
        if (show) {
            return undefined;
        }

        const timeout = setTimeout(() => {
            setIsMounted(false);
        }, SIDE_DRAWER_TRANSITION_MS);
        return () => {
            clearTimeout(timeout);
        };
    }, [show]);

    // Once mounted off-screen, force a layout and then add the "show" class,
    // so the browser animates the slide-in from the starting position.
    useLayoutEffect(() => {
        if (show && isMounted && !isVisible) {
            // eslint-disable-next-line @typescript-eslint/no-unused-expressions -- reading offsetWidth makes the browser apply the hidden position before "show" is added
            drawerRef.current?.offsetWidth;
            // eslint-disable-next-line @eslint-react/set-state-in-effect -- this has to run after the layout read above, so it can't move out of the effect
            setIsVisible(true);
        }
    }, [show, isMounted, isVisible]);

    // While mounted: lock page scroll, trap focus, close on Escape, and
    // restore focus to whatever had it before the drawer opened.
    useEffect(() => {
        if (!isMounted) {
            return undefined;
        }

        const { body, documentElement } = document;
        const previouslyFocused = document.activeElement;
        const previousOverflow = body.style.overflow;
        const previousPaddingRight = body.style.paddingRight;
        const scrollbarWidth = window.innerWidth - documentElement.clientWidth;

        body.style.overflow = 'hidden';
        if (scrollbarWidth > 0) {
            const currentPadding = parseFloat(
                getComputedStyle(body).paddingRight,
            );
            body.style.paddingRight = `${currentPadding + scrollbarWidth}px`;
        }

        drawerRef.current?.focus();

        // The drawer is the last thing on the page, so Tab from its last
        // control would leave for the browser's toolbar. Wrap round instead,
        // as the APG modal dialog pattern asks.
        const wrapTab = (event: KeyboardEvent) => {
            const drawer = drawerRef.current;
            const controls = Array.from(
                drawer?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? [],
            );
            const first = controls.at(0);
            const last = controls.at(-1);
            if (!drawer || !first || !last) {
                return;
            }
            const { activeElement } = document;
            const atStart = activeElement === first || activeElement === drawer;
            if (event.shiftKey && atStart) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        };

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                hide();
            } else if (event.key === 'Tab') {
                wrapTab(event);
            }
        };

        const handleFocusIn = (event: FocusEvent) => {
            const drawer = drawerRef.current;
            if (
                drawer &&
                event.target instanceof Node &&
                !drawer.contains(event.target)
            ) {
                drawer.focus();
            }
        };

        document.addEventListener('keydown', handleKeyDown);
        document.addEventListener('focusin', handleFocusIn);

        return () => {
            document.removeEventListener('keydown', handleKeyDown);
            document.removeEventListener('focusin', handleFocusIn);
            body.style.overflow = previousOverflow;
            body.style.paddingRight = previousPaddingRight;
            if (
                previouslyFocused instanceof HTMLElement ||
                previouslyFocused instanceof SVGElement
            ) {
                previouslyFocused.focus();
            }
        };
    }, [isMounted]);

    if (!isMounted) {
        return null;
    }

    const isHiding = !show;

    return createPortal(
        <>
            {/* eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions -- the backdrop is a mouse convenience; Escape and the close button cover keyboard users */}
            <div
                className={cn(
                    styles.sideDrawerBackdrop,
                    isVisible && !isHiding && styles.show,
                )}
                data-testid="side-drawer-backdrop"
                onClick={onHide}
            />
            <div
                ref={drawerRef}
                id={id}
                role="dialog"
                aria-modal="true"
                aria-label={label}
                tabIndex={-1}
                className={cn(
                    styles.sideDrawer,
                    className,
                    isVisible && styles.show,
                    isHiding && styles.hiding,
                )}
            >
                <div className={cn(styles.sideDrawerHeader, headerClassName)}>
                    <div className={styles.sideDrawerTitle} />
                    <button
                        type="button"
                        className={styles.sideDrawerClose}
                        aria-label={`Close ${label.toLowerCase()}`}
                        onClick={onHide}
                    >
                        <FontAwesomeIcon icon={faXmark} />
                    </button>
                </div>
                <div className={cn(styles.sideDrawerBody, bodyClassName)}>
                    {children}
                </div>
            </div>
        </>,
        document.body,
    );
}
