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
        // Like a browser, clientWidth rounds to whole pixels
        vi.spyOn(Element.prototype, 'clientWidth', 'get').mockImplementation(
            function getWidth(this: Element) {
                return this.getAttribute('data-testid') === 'container'
                    ? Math.round(room)
                    : 0;
            },
        );
        vi.spyOn(Element.prototype, 'getBoundingClientRect').mockImplementation(
            function getRect(this: Element) {
                if (this.getAttribute('data-testid') === 'container') {
                    return new DOMRect(0, 0, room, 400);
                }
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
                status: 'loading',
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

    test('skip measuring again when the web fonts had already loaded', async () => {
        Object.defineProperty(document, 'fonts', {
            configurable: true,
            value: { status: 'loaded', ready: Promise.resolve() },
        });
        render(<Probe />);

        tabWidths = { regular: 1300, small: 1000 };
        await act(async () => {
            await Promise.resolve();
        });

        expect(screen.getByText('regular')).toBeInTheDocument();
    });

    test('not count tabs as fitting when they overflow by a fraction of a pixel', () => {
        room = 1067.6;
        render(<Probe />);

        expect(screen.getByText('small')).toBeInTheDocument();
    });

    test('stop watching the size when unmounted', () => {
        const { unmount } = render(<Probe />);

        unmount();

        expect(disconnect).toHaveBeenCalled();
    });
});
