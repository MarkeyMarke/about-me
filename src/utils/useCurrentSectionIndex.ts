import { useEffect, useState, type RefObject } from 'react';

interface CurrentSectionOptions {
    /** How much of the top of the screen a sticky header covers */
    topInsetPx: number;
    /**
     * An element at the very end of the page. Once it's on screen, the last
     * section counts as current, even if the one above it still shows: a
     * short last section might otherwise never be marked.
     */
    pageEndRef: RefObject<Element | null>;
}

/**
 * The index of the first section with any part on screen, not counting what's
 * hidden under a sticky header, or -1 before the browser has reported.
 * `sectionRefs` must keep the same identity between renders, or the sections
 * are observed again on every render.
 */
export function useCurrentSectionIndex(
    sectionRefs: readonly RefObject<Element | null>[],
    { topInsetPx, pageEndRef }: CurrentSectionOptions,
): number {
    const [currentIndex, setCurrentIndex] = useState(-1);

    useEffect(() => {
        const sections = sectionRefs.map(({ current }) => current);
        const pageEnd = pageEndRef.current;
        // The observer only reports what changed, so keep the whole picture
        const isSectionVisible = sections.map(() => false);
        let isPageEndVisible = false;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(({ target, isIntersecting }) => {
                    if (target === pageEnd) {
                        isPageEndVisible = isIntersecting;
                        return;
                    }
                    const index = sections.indexOf(target);
                    if (index !== -1) {
                        isSectionVisible[index] = isIntersecting;
                    }
                });
                setCurrentIndex(
                    isPageEndVisible
                        ? sections.length - 1
                        : isSectionVisible.indexOf(true),
                );
            },
            // Shrinks the watched area so the strip under the header is left out
            { rootMargin: `${String(-topInsetPx)}px 0px 0px 0px` },
        );

        [...sections, pageEnd].forEach((element) => {
            if (element) {
                observer.observe(element);
            }
        });

        return () => {
            observer.disconnect();
        };
    }, [sectionRefs, pageEndRef, topInsetPx]);

    return currentIndex;
}
