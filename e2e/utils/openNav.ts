import type { Locator, Page } from '@playwright/test';
import { DESKTOP_VIEWPORT_MIN_WIDTH_PX } from '@/constants/deviceDimensions';

/** The section links, after opening the menu on screens that hide them in it. */
export const openNav = async (page: Page): Promise<Locator> => {
    const width = page.viewportSize()?.width ?? 0;
    if (width <= DESKTOP_VIEWPORT_MIN_WIDTH_PX) {
        await page
            .getByRole('button', { name: 'Open navigation menu' })
            .click();
    }
    return page.getByRole('navigation', { name: 'Sections' });
};
