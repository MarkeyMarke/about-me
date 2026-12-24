import type { Locator, Page } from '@playwright/test';
import { MENU_BUTTON_VIEWPORT_MAX_WIDTH_PX } from '@/constants/deviceDimensions';

/**
 * Finds the section links, after opening the menu on screens that hide them
 * in it.
 * @param page The page to look in.
 * @returns The locator of the nav that holds the links.
 */
export const openNav = async (page: Page): Promise<Locator> => {
    const width = page.viewportSize()?.width ?? 0;
    if (width <= MENU_BUTTON_VIEWPORT_MAX_WIDTH_PX) {
        await page
            .getByRole('button', { name: 'Open navigation menu' })
            .click();
    }
    return page.getByRole('navigation', { name: 'Sections' });
};
