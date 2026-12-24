import { expect, type Page } from '@playwright/test';
import { getSectionTitle, type Section } from './getSectionTitle';

const CHECK_INTERVAL_MS = 250;

/**
 * Checks that the page comes to rest with the section's title fully on screen,
 * and below the sticky header on screens that have one. Titles also pass by
 * while the page is still scrolling, so only a title that's in the same place
 * on two checks in a row counts.
 * @param page The page to check.
 * @param section The section whose title to look for.
 */
export const expectTitleInView = async (page: Page, section: Section) => {
    const title = getSectionTitle(page, section);
    // Only narrower screens have a page header; the side nav's isn't one
    const [header] = await page.getByRole('banner').all();
    let previousTop: number | undefined;

    await expect(async () => {
        const { top, bottom, screenHeight } = await title.evaluate(
            (element) => {
                const box = element.getBoundingClientRect();
                return {
                    top: box.top,
                    bottom: box.bottom,
                    screenHeight: window.innerHeight,
                };
            },
        );
        const hasMoved = top !== previousTop;
        previousTop = top;
        expect(hasMoved, 'the page is still scrolling').toBe(false);

        const headerBox = await header?.boundingBox();
        const headerBottom = headerBox ? headerBox.y + headerBox.height : 0;
        expect(top, 'the title is under the header').toBeGreaterThanOrEqual(
            headerBottom,
        );
        expect(bottom, 'the title is below the screen').toBeLessThanOrEqual(
            screenHeight,
        );
    }).toPass({ intervals: [CHECK_INTERVAL_MS], timeout: 10_000 });
};
