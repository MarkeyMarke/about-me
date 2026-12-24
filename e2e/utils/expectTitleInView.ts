import { expect, type Page } from '@playwright/test';
import { getSectionTitle, type Section } from './getSectionTitle';

// Enough frames in a row to tell a finished scroll from a slow moment in one
const STILL_FRAMES = 10;

/**
 * Checks that the page comes to rest with the section's title fully on screen,
 * and below the sticky header on screens that have one. Titles also pass by
 * while the page is still scrolling, so only a title that stays put counts.
 */
export const expectTitleInView = async (page: Page, section: Section) => {
    const title = getSectionTitle(page, section);
    // Only narrower screens have a page header; the side nav's isn't one
    const [header] = await page.getByRole('banner').all();

    await expect(async () => {
        const tops = await title.evaluate(async (element, frameCount) => {
            const seen: number[] = [];
            while (seen.length < frameCount) {
                seen.push(element.getBoundingClientRect().top);
                // eslint-disable-next-line no-await-in-loop -- the frames have to come one after the other
                await new Promise(requestAnimationFrame);
            }
            return seen;
        }, STILL_FRAMES);
        expect(new Set(tops).size, 'the page has stopped scrolling').toBe(1);

        await expect(title).toBeInViewport({ ratio: 1, timeout: 1 });
        const headerBox = await header?.boundingBox();
        const headerBottom = headerBox ? headerBox.y + headerBox.height : 0;
        expect(tops[0]).toBeGreaterThanOrEqual(headerBottom);
    }).toPass({ timeout: 10_000 });
};
