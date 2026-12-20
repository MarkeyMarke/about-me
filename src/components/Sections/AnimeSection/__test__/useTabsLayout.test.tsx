import { act, render, screen } from '@testing-library/react';
import { useRef } from 'react';
import { useTabsLayout } from '../useTabsLayout';

// jsdom has no layout, so the tests decide how wide things are.
let room = 0;
let tabWidths = { regular: 0, small: 0 };
let resizeCallback: () => void = () => undefined;
const disconnect = vi.fn();
let resolveFonts: () => void = () => undefined;

function Probe() {
    const containerRef = useRef<HTMLDivElement>(null);
    const tabListRef = useRef<HTMLDivElement>(null);
    const layout = useTabsLayout(containerRef, tabListRef);

    return (
        <div ref={containerRef} data-testid="container">
            <p>{layout}</p>
            {layout !== 'dropdown' && (
                <div ref={tabListRef} role="tablist" data-size={layout}>
                    <button type="button" role="tab">
                        One
                    </button>
                    <button type="button" role="tab">
                        Two
                    </button>
                </div>
            )}
        </div>
    );
}

const resizeTo = (width: number) => {
    room = width;
    act(() => {
        resizeCallback();
    });
};

describe('useTabsLayout', () => {
    beforeEach(() => {
        room = 1200;
        tabWidths = { regular: 1068, small: 830 };
        vi.spyOn(Element.prototype, 'clientWidth', 'get').mockImplementation(
            function getWidth(this: Element) {
                return this.getAttribute('data-testid') === 'container'
                    ? room
                    : 0;
            },
        );
        vi.spyOn(Element.prototype, 'getBoundingClientRect').mockImplementation(
            function getRect(this: Element) {
                const size =
                    this.closest('[role="tablist"]')?.getAttribute('data-size');
                // Each of the two tabs takes half of the tab list's width
                const width =
                    size === 'small' ? tabWidths.small : tabWidths.regular;
                return new DOMRect(0, 0, width / 2, 40);
            },
        );
        vi.stubGlobal(
            'ResizeObserver',
            class {
                constructor(callback: () => void) {
                    resizeCallback = callback;
                }

                observe = vi.fn();

                unobserve = vi.fn();

                disconnect = disconnect;
            },
        );
        Object.defineProperty(document, 'fonts', {
            configurable: true,
            value: {
                ready: new Promise<void>((resolve) => {
                    resolveFonts = resolve;
                }),
            },
        });
    });

    afterEach(() => {
        vi.restoreAllMocks();
        vi.unstubAllGlobals();
        Reflect.deleteProperty(document, 'fonts');
    });

    test('use regular tabs when they fit', () => {
        render(<Probe />);

        expect(screen.getByText('regular')).toBeInTheDocument();
    });

    test('switch to small tabs, then a dropdown, as the room shrinks', () => {
        render(<Probe />);

        resizeTo(900);
        expect(screen.getByText('small')).toBeInTheDocument();

        resizeTo(700);
        expect(screen.getByText('dropdown')).toBeInTheDocument();

        resizeTo(1200);
        expect(screen.getByText('regular')).toBeInTheDocument();
    });

    test('measure again once the web fonts load', async () => {
        render(<Probe />);
        expect(screen.getByText('regular')).toBeInTheDocument();

        tabWidths = { regular: 1300, small: 1000 };
        await act(async () => {
            resolveFonts();
            await Promise.resolve();
        });

        expect(screen.getByText('small')).toBeInTheDocument();
    });

    test('stop watching the size when unmounted', () => {
        const { unmount } = render(<Probe />);

        unmount();

        expect(disconnect).toHaveBeenCalled();
    });
});
