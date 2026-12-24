import { expect, type Page } from '@playwright/test';
import { PHONE_VIEWPORT } from './constants/phoneViewport';
import { test } from './utils/test';
import { openNav } from './utils/openNav';
import { openPage } from './utils/openPage';

test.use({ viewport: PHONE_VIEWPORT });

const getScrollTop = (page: Page) => page.evaluate(() => window.scrollY);

test('hold the page still while the menu is open', async ({ page }) => {
    await openPage(page);
    await openNav(page);
    const menu = page.getByRole('dialog', { name: 'Navigation menu' });
    await expect(menu).toBeFocused();

    // A key press, because scripts can scroll a locked page and Playwright
    // can't turn a mouse wheel or swipe in mobile WebKit
    await page.keyboard.press('PageDown');
    // Time for a scroll to start, had the page not been locked
    await page.evaluate(async () => {
        for (let frame = 0; frame < 30; frame += 1) {
            // eslint-disable-next-line no-await-in-loop -- the frames have to come one after the other
            await new Promise(requestAnimationFrame);
        }
    });
    expect(await getScrollTop(page)).toBe(0);

    await page.keyboard.press('Escape');
    await expect(menu).toBeHidden();
    await page.keyboard.press('PageDown');
    await expect.poll(() => getScrollTop(page)).toBeGreaterThan(0);
});
