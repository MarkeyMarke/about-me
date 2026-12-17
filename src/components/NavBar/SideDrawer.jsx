import {
    useEffect,
    useEffectEvent,
    useLayoutEffect,
    useRef,
    useState,
} from 'react';
import { createPortal } from 'react-dom';
import PropTypes from 'prop-types';
import cn from 'classnames';
import './__styles__/SideDrawer.scss';

// Matches the slide transition in SideDrawer.scss
export const SIDE_DRAWER_TRANSITION_MS = 300;

/**
 * A panel that slides in from the left over a dimmed backdrop.
 * It closes on Escape, a backdrop click, or the close button, keeps focus
 * inside while open, and gives focus back to the opener when it closes.
 */
function SideDrawer({ show, onHide, children = null }) {
    const [isMounted, setIsMounted] = useState(show);
    const [isVisible, setIsVisible] = useState(false);
    const drawerRef = useRef(null);
    // Always calls the latest onHide, without re-running the effect below.
    const hide = useEffectEvent(() => onHide());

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

        const timeout = setTimeout(
            () => setIsMounted(false),
            SIDE_DRAWER_TRANSITION_MS,
        );
        return () => clearTimeout(timeout);
    }, [show]);

    // Once mounted off-screen, force a layout and then add the "show" class,
    // so the browser animates the slide-in from the starting position.
    useLayoutEffect(() => {
        if (show && isMounted && !isVisible) {
            // Reading offsetWidth makes the browser apply the hidden position
            // before "show" is added.
            // eslint-disable-next-line no-unused-expressions
            drawerRef.current?.offsetWidth;
            // This has to run after the layout read above, so it can't move
            // out of the effect.
            // eslint-disable-next-line react-hooks/set-state-in-effect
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

        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                hide();
            }
        };

        const handleFocusIn = (event) => {
            const drawer = drawerRef.current;
            if (drawer && !drawer.contains(event.target)) {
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
            previouslyFocused?.focus?.();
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
                className={cn('side-drawer-backdrop', {
                    show: isVisible && !isHiding,
                })}
                data-testid="side-drawer-backdrop"
                onClick={onHide}
            />
            <div
                ref={drawerRef}
                role="dialog"
                aria-modal="true"
                tabIndex={-1}
                className={cn('side-drawer', {
                    show: isVisible,
                    hiding: isHiding,
                })}
            >
                <div className="side-drawer-header">
                    <div className="side-drawer-title" />
                    <button
                        type="button"
                        className="side-drawer-close"
                        aria-label="Close"
                        onClick={onHide}
                    />
                </div>
                <div className="side-drawer-body">{children}</div>
            </div>
        </>,
        document.body,
    );
}

SideDrawer.propTypes = {
    show: PropTypes.bool.isRequired,
    onHide: PropTypes.func.isRequired,
    children: PropTypes.node,
};

export default SideDrawer;
