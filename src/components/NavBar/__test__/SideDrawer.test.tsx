import { act, fireEvent, render, screen } from '@testing-library/react';
import { useState } from 'react';
import { SideDrawer, SIDE_DRAWER_TRANSITION_MS } from '../SideDrawer';
import styles from '../__styles__/SideDrawer.module.scss';

// CSS module classes are typed as possibly missing, but these exist.
const {
    sideDrawer,
    show: showClass,
    hiding: hidingClass,
} = styles as Record<'sideDrawer' | 'show' | 'hiding', string>;

function DrawerHarness() {
    const [show, setShow] = useState(false);

    return (
        <>
            <button
                type="button"
                onClick={() => {
                    setShow(true);
                }}
            >
                Open
            </button>
            <SideDrawer
                label="Test drawer"
                show={show}
                onHide={() => {
                    setShow(false);
                }}
            >
                <a href="#welcome">Welcome</a>
            </SideDrawer>
        </>
    );
}

const openDrawer = () => {
    const opener = screen.getByRole('button', { name: 'Open' });
    opener.focus();
    fireEvent.click(opener);
    return opener;
};

const finishTransition = () => {
    act(() => {
        vi.advanceTimersByTime(SIDE_DRAWER_TRANSITION_MS);
    });
};

describe('SideDrawer', () => {
    beforeEach(() => {
        vi.useFakeTimers();
    });

    afterEach(() => {
        vi.useRealTimers();
    });

    test('render nothing while closed', () => {
        render(<DrawerHarness />);

        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
        expect(
            screen.queryByTestId('side-drawer-backdrop'),
        ).not.toBeInTheDocument();
    });

    test('open as a modal dialog with focus and scroll lock', () => {
        render(<DrawerHarness />);
        openDrawer();

        const dialog = screen.getByRole('dialog');
        expect(dialog).toHaveAttribute('aria-modal', 'true');
        expect(dialog).toHaveClass(sideDrawer, showClass);
        expect(dialog).toHaveFocus();
        expect(screen.getByTestId('side-drawer-backdrop')).toHaveClass(
            showClass,
        );
        expect(screen.getByRole('link', { name: 'Welcome' })).toBeVisible();
        expect(document.body.style.overflow).toBe('hidden');
    });

    test.each([
        [
            'the close button',
            () =>
                fireEvent.click(
                    screen.getByRole('button', { name: 'Close test drawer' }),
                ),
        ],
        [
            'the backdrop',
            () => fireEvent.click(screen.getByTestId('side-drawer-backdrop')),
        ],
        ['Escape', () => fireEvent.keyDown(document, { key: 'Escape' })],
    ])('close with %s and restore focus', (_, close) => {
        render(<DrawerHarness />);
        const opener = openDrawer();

        close();

        // Slides out before it unmounts
        expect(screen.getByRole('dialog')).toHaveClass(hidingClass);
        expect(screen.getByRole('dialog')).not.toHaveClass(showClass);

        finishTransition();

        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
        expect(opener).toHaveFocus();
        expect(document.body.style.overflow).toBe('');
    });

    test('keep focus inside while open', () => {
        render(<DrawerHarness />);
        const opener = openDrawer();

        opener.focus();

        expect(screen.getByRole('dialog')).toHaveFocus();
    });
});
