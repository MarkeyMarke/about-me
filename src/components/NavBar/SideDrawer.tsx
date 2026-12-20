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
import styles from './__styles__/SideDrawer.module.scss';

// Matches the slide transition in SideDrawer.module.scss
export const SIDE_DRAWER_TRANSITION_MS = 300;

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
            // Reading offsetWidth makes the browser apply the hidden position
            // before "show" is added.
            // eslint-disable-next-line @typescript-eslint/no-unused-expressions
            drawerRef.current?.offsetWidth;
            // This has to run after the layout read above, so it can't move
            // out of the effect.
            // eslint-disable-next-line react-hooks/set-state-in-effect, @eslint-react/set-state-in-effect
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

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                hide();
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
            {/* The backdrop is a mouse convenience; Escape and the close
                button cover keyboard users. */}
            {/* eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions */}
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
