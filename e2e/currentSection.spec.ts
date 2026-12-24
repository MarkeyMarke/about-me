import { expect } from '@playwright/test';
import { sectionData } from '@/constants/sectionData';
import { test } from './utils/test';
import { openNav } from './utils/openNav';
import { openPage } from './utils/openPage';
import { getSectionTitle } from './utils/getSectionTitle';
import { expectTitleInView } from './utils/expectTitleInView';

const { ANIME, ...sectionsAbove } = sectionData;

// A monitor turned upright: tall enough that the section above Anime still
// shows at the bottom of the page
const TALL_VIEWPORT = { width: 1080, height: 1920 };

test.describe('the current section in the nav', () => {
    Object.values(sectionsAbove).forEach((section) => {
        test(`mark ${section.label} once scrolled to it`, async ({ page }) => {
            await openPage(page);
            // To just below the top edge or the sticky header, which leaves
            // the end of the section above hidden
            await getSectionTitle(page, section).evaluate((title) => {
                title.closest('section')?.scrollIntoView({
                    behavior: 'instant',
                });
            });
            await expectTitleInView(page, section);

            const nav = await openNav(page);

            await expect(nav.locator('[aria-current="location"]')).toHaveText(
                section.label,
            );
        });
    });

    test('mark Anime at the bottom of the page', async ({ page }) => {
        await page.setViewportSize(TALL_VIEWPORT);
        await openPage(page);
        await page.evaluate(() => {
            window.scrollTo({
                top: document.documentElement.scrollHeight,
                behavior: 'instant',
            });
        });
        await expectTitleInView(page, ANIME);
        await expect(
            page.getByRole('region', { name: sectionData.GAME_DEV.label }),
        ).toBeInViewport();

        const nav = await openNav(page);

        await expect(nav.locator('[aria-current="location"]')).toHaveText(
            ANIME.label,
        );
    });
});
