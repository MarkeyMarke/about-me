import { act, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { SideDrawer } from '../SideDrawer';
import { SIDE_DRAWER_TRANSITION_MS } from '../constants/sideDrawerTransitionMs';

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
        expect(dialog).toHaveFocus();
        expect(screen.getByTestId('side-drawer-backdrop')).toBeInTheDocument();
        expect(screen.getByRole('link', { name: 'Welcome' })).toBeVisible();
        expect(document.body).toHaveStyle({ overflow: 'hidden' });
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

        // Stays while it slides out, then unmounts
        expect(screen.getByRole('dialog')).toBeInTheDocument();

        finishTransition();

        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
        expect(opener).toHaveFocus();
        expect(document.body).not.toHaveStyle({ overflow: 'hidden' });
    });

    test('keep focus inside while open', () => {
        render(<DrawerHarness />);
        const opener = openDrawer();

        opener.focus();

        expect(screen.getByRole('dialog')).toHaveFocus();
    });

    test('wrap Tab from the last control to the first', async () => {
        // user-event waits on real timers
        vi.useRealTimers();
        const user = userEvent.setup();
        render(<DrawerHarness />);
        openDrawer();
        screen.getByRole('link', { name: 'Welcome' }).focus();

        await user.tab();

        expect(
            screen.getByRole('button', { name: 'Close test drawer' }),
        ).toHaveFocus();
    });

    test.each([
        ['the first control', 'button'],
        ['the drawer itself', 'dialog'],
    ] as const)(
        'wrap Shift+Tab from %s to the last control',
        async (_, startRole) => {
            // user-event waits on real timers
            vi.useRealTimers();
            const user = userEvent.setup();
            render(<DrawerHarness />);
            openDrawer();
            const start =
                startRole === 'button'
                    ? screen.getByRole('button', { name: 'Close test drawer' })
                    : screen.getByRole('dialog');
            start.focus();

            await user.tab({ shift: true });

            expect(screen.getByRole('link', { name: 'Welcome' })).toHaveFocus();
        },
    );
});
