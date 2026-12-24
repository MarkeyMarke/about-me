import { act, render, screen } from '@testing-library/react';
import userEvent, { type UserEvent } from '@testing-library/user-event';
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

const renderOpenDrawer = async () => {
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    render(<DrawerHarness />);
    const opener = screen.getByRole('button', { name: 'Open' });
    await user.click(opener);
    return { user, opener };
};

const finishTransition = () => {
    act(() => {
        vi.advanceTimersByTime(SIDE_DRAWER_TRANSITION_MS);
    });
};

describe('SideDrawer', () => {
    beforeEach(() => {
        // user-event hangs if the fake clock stands still
        vi.useFakeTimers({ shouldAdvanceTime: true });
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

    test('open as a modal dialog with focus and scroll lock', async () => {
        await renderOpenDrawer();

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
            (user: UserEvent) =>
                user.click(
                    screen.getByRole('button', { name: 'Close test drawer' }),
                ),
        ],
        [
            'the backdrop',
            (user: UserEvent) =>
                user.click(screen.getByTestId('side-drawer-backdrop')),
        ],
        ['Escape', (user: UserEvent) => user.keyboard('{Escape}')],
    ])('close with %s and restore focus', async (_, close) => {
        const { user, opener } = await renderOpenDrawer();

        await close(user);

        expect(screen.getByRole('dialog')).toBeInTheDocument();

        finishTransition();

        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
        expect(opener).toHaveFocus();
        expect(document.body).not.toHaveStyle({ overflow: 'hidden' });
    });

    test('keep focus inside while open', async () => {
        const { opener } = await renderOpenDrawer();

        opener.focus();

        expect(screen.getByRole('dialog')).toHaveFocus();
    });

    test('wrap Tab from the last control to the first', async () => {
        const { user } = await renderOpenDrawer();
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
            const { user } = await renderOpenDrawer();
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
