import { fireEvent, render, screen } from '@testing-library/react';
import { HamburgerNavBar } from '../HamburgerNavBar';

function TestHamburgerNavBar() {
    return (
        <HamburgerNavBar
            scrollSpyIndex={0}
            isWallpaperPaused={false}
            onWallpaperToggle={vi.fn()}
        />
    );
}

interface Point {
    x: number;
    y: number;
}

const toTouch = ({ x, y }: Point) => ({ clientX: x, clientY: y });

/** Drags one finger over an element, or over the page itself. */
const swipe = (
    from: Point,
    to: Point,
    { target = document.body, durationMs = 100 } = {},
) => {
    fireEvent.touchStart(target, { touches: [toTouch(from)] });
    vi.advanceTimersByTime(durationMs);
    fireEvent.touchEnd(target, { touches: [], changedTouches: [toTouch(to)] });
};

const swipeRight = (options?: Parameters<typeof swipe>[2]) => {
    swipe({ x: 100, y: 300 }, { x: 250, y: 310 }, options);
};

const swipeLeft = (options?: Parameters<typeof swipe>[2]) => {
    swipe({ x: 250, y: 300 }, { x: 100, y: 310 }, options);
};

const getMenuButton = () =>
    screen.getByRole('button', { name: 'Open navigation menu' });

describe('HamburgerNavBar swipes', () => {
    beforeEach(() => {
        vi.useFakeTimers();
    });

    afterEach(() => {
        vi.useRealTimers();
        vi.unstubAllGlobals();
    });

    test('open the menu with a swipe right and close it with a swipe left', () => {
        render(<TestHamburgerNavBar />);

        swipeRight();
        expect(getMenuButton()).toHaveAttribute('aria-expanded', 'true');

        swipeLeft({ target: screen.getByRole('dialog') });
        expect(getMenuButton()).toHaveAttribute('aria-expanded', 'false');
    });

    test('leave the menu as it is when swiping the other way', () => {
        render(<TestHamburgerNavBar />);

        swipeLeft();
        expect(getMenuButton()).toHaveAttribute('aria-expanded', 'false');

        swipeRight();
        swipeRight();
        expect(getMenuButton()).toHaveAttribute('aria-expanded', 'true');
    });

    test.each([
        ['a vertical swipe', { x: 100, y: 300 }, { x: 180, y: 600 }],
        ['a diagonal swipe', { x: 100, y: 300 }, { x: 200, y: 380 }],
        ['a short swipe', { x: 100, y: 300 }, { x: 130, y: 300 }],
        [
            "a swipe from the screen's edge, which goes back a page",
            { x: 5, y: 300 },
            { x: 200, y: 300 },
        ],
    ])('ignore %s', (_, from, to) => {
        render(<TestHamburgerNavBar />);

        swipe(from, to);

        expect(getMenuButton()).toHaveAttribute('aria-expanded', 'false');
    });

    test('ignore a slow drag, like selecting text', () => {
        render(<TestHamburgerNavBar />);

        swipeRight({ durationMs: 1000 });

        expect(getMenuButton()).toHaveAttribute('aria-expanded', 'false');
    });

    test('ignore a pinch, even once one finger has lifted', () => {
        render(<TestHamburgerNavBar />);
        const first = toTouch({ x: 100, y: 300 });
        const second = toTouch({ x: 200, y: 300 });

        fireEvent.touchStart(document.body, { touches: [first] });
        fireEvent.touchStart(document.body, { touches: [first, second] });
        fireEvent.touchEnd(document.body, {
            touches: [first],
            changedTouches: [toTouch({ x: 300, y: 300 })],
        });
        fireEvent.touchEnd(document.body, {
            touches: [],
            changedTouches: [toTouch({ x: 300, y: 300 })],
        });

        expect(getMenuButton()).toHaveAttribute('aria-expanded', 'false');
    });

    test('ignore a swipe the browser took over', () => {
        render(<TestHamburgerNavBar />);

        fireEvent.touchStart(document.body, {
            touches: [toTouch({ x: 100, y: 300 })],
        });
        fireEvent.touchCancel(document.body);
        fireEvent.touchEnd(document.body, {
            touches: [],
            changedTouches: [toTouch({ x: 250, y: 300 })],
        });

        expect(getMenuButton()).toHaveAttribute('aria-expanded', 'false');
    });

    test('ignore swipes that pan a zoomed-in page', () => {
        vi.stubGlobal('visualViewport', { scale: 2 });
        render(<TestHamburgerNavBar />);

        swipeRight();

        expect(getMenuButton()).toHaveAttribute('aria-expanded', 'false');
    });

    test('ignore swipes on something that scrolls sideways', () => {
        render(
            <>
                <TestHamburgerNavBar />
                <div data-testid="scroller" style={{ overflowX: 'auto' }}>
                    <p>Wide content</p>
                </div>
            </>,
        );
        const scroller = screen.getByTestId('scroller');
        // The test environment has no layout, so give it a width to scroll
        Object.defineProperty(scroller, 'scrollWidth', { value: 500 });

        swipeRight({ target: screen.getByText('Wide content') });

        expect(getMenuButton()).toHaveAttribute('aria-expanded', 'false');
    });
});
