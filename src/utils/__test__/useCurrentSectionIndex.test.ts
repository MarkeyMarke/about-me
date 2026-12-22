import { act, renderHook } from '@testing-library/react';
import { useCurrentSectionIndex } from '../useCurrentSectionIndex';

// Stands in for the browser's observer, so a test can say what's on screen
class FakeIntersectionObserver {
    static latest: FakeIntersectionObserver | undefined;

    observed: Element[] = [];

    isDisconnected = false;

    readonly options: IntersectionObserverInit;

    private readonly onReport: (
        entries: { target: Element; isIntersecting: boolean }[],
    ) => void;

    constructor(
        onReport: FakeIntersectionObserver['onReport'],
        options: IntersectionObserverInit,
    ) {
        this.onReport = onReport;
        this.options = options;
        FakeIntersectionObserver.latest = this;
    }

    observe(element: Element) {
        this.observed.push(element);
    }

    disconnect() {
        this.isDisconnected = true;
    }

    report(changes: [Element, boolean][]) {
        act(() => {
            this.onReport(
                changes.map(([target, isIntersecting]) => ({
                    target,
                    isIntersecting,
                })),
            );
        });
    }
}

const getObserver = () => {
    const observer = FakeIntersectionObserver.latest;
    if (!observer) {
        throw new Error('No observer was created');
    }
    return observer;
};

const first = document.createElement('section');
const second = document.createElement('section');
const third = document.createElement('section');
const sections = [first, second, third];
const sectionRefs = sections.map((element) => ({ current: element }));
const pageEnd = document.createElement('div');
const pageEndRef = { current: pageEnd };

describe('useCurrentSectionIndex', () => {
    beforeEach(() => {
        FakeIntersectionObserver.latest = undefined;
        vi.stubGlobal('IntersectionObserver', FakeIntersectionObserver);
    });

    test('is -1 until the browser reports', () => {
        const { result } = renderHook(() =>
            useCurrentSectionIndex(sectionRefs, { topInsetPx: 0, pageEndRef }),
        );

        expect(result.current).toBe(-1);
        expect(getObserver().observed).toEqual([...sections, pageEnd]);
    });

    test('pick the first section on screen', () => {
        const { result } = renderHook(() =>
            useCurrentSectionIndex(sectionRefs, { topInsetPx: 0, pageEndRef }),
        );

        getObserver().report([
            [first, true],
            [second, true],
        ]);
        expect(result.current).toBe(0);

        // The observer reports only what changed
        getObserver().report([[first, false]]);
        expect(result.current).toBe(1);
    });

    test('pick the last section once the end of the page shows', () => {
        const { result } = renderHook(() =>
            useCurrentSectionIndex(sectionRefs, { topInsetPx: 0, pageEndRef }),
        );

        getObserver().report([
            [second, true],
            [third, true],
            [pageEnd, true],
        ]);
        expect(result.current).toBe(2);

        getObserver().report([[pageEnd, false]]);
        expect(result.current).toBe(1);
    });

    test('ignore an element it does not watch', () => {
        const { result } = renderHook(() =>
            useCurrentSectionIndex(sectionRefs, { topInsetPx: 0, pageEndRef }),
        );

        getObserver().report([[document.createElement('div'), true]]);

        expect(result.current).toBe(-1);
    });

    test('leave out the strip under a sticky header, and watch again when it changes', () => {
        const { rerender } = renderHook(
            ({ topInsetPx }) =>
                useCurrentSectionIndex(sectionRefs, { topInsetPx, pageEndRef }),
            { initialProps: { topInsetPx: 56 } },
        );
        const firstObserver = getObserver();
        expect(firstObserver.options.rootMargin).toBe('-56px 0px 0px 0px');

        rerender({ topInsetPx: 0 });

        expect(firstObserver.isDisconnected).toBe(true);
        expect(getObserver().options.rootMargin).toBe('0px 0px 0px 0px');
    });

    test('skip a section that is not on the page', () => {
        renderHook(() =>
            useCurrentSectionIndex([{ current: null }, ...sectionRefs], {
                topInsetPx: 0,
                pageEndRef: { current: null },
            }),
        );

        expect(getObserver().observed).toEqual(sections);
    });
});
