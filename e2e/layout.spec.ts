import { expect, type Page } from '@playwright/test';
import {
    MENU_BUTTON_VIEWPORT_MAX_WIDTH_PX,
    NARROW_VIEWPORT_MAX_WIDTH_PX,
} from '@/constants/deviceDimensions';
import { PHONE_VIEWPORT } from './constants/phoneViewport';
import { test } from './utils/test';
import { openPage } from './utils/openPage';

const VIEWPORT_HEIGHT_PX = 900;

const widths = [
    320,
    PHONE_VIEWPORT.width,
    600,
    768,
    NARROW_VIEWPORT_MAX_WIDTH_PX,
    NARROW_VIEWPORT_MAX_WIDTH_PX + 1,
    MENU_BUTTON_VIEWPORT_MAX_WIDTH_PX,
    MENU_BUTTON_VIEWPORT_MAX_WIDTH_PX + 1,
    1440,
    1920,
];

const openPageAtWidth = async (page: Page, width: number) => {
    await page.setViewportSize({ width, height: VIEWPORT_HEIGHT_PX });
    await openPage(page);
};

widths.forEach((width) => {
    test(`fit everything across a ${width}px wide screen`, async ({ page }) => {
        await openPageAtWidth(page, width);

        // The page, its main area, which can scroll by itself, and each row of
        // tabs, which should become smaller or a dropdown before it overflows
        const scrollers = page
            .locator('html')
            .or(page.getByRole('main'))
            .or(page.getByRole('tablist'));

        await expect
            .poll(() =>
                scrollers.evaluateAll((elements) =>
                    elements
                        .filter((el) => el.scrollWidth > el.clientWidth)
                        .map((el) => el.outerHTML.slice(0, 80)),
                ),
            )
            .toEqual([]);
    });
});

test('show the menu button up to its widest screen', async ({ page }) => {
    await openPageAtWidth(page, MENU_BUTTON_VIEWPORT_MAX_WIDTH_PX);

    await expect(
        page.getByRole('button', { name: 'Open navigation menu' }),
    ).toBeVisible();
    await expect(page.getByRole('navigation')).toBeHidden();
    // No room is left for the side nav
    const main = await page.getByRole('main').boundingBox();
    expect(main?.x).toBe(0);
});

test('show the side nav beside the page above that width', async ({ page }) => {
    await openPageAtWidth(page, MENU_BUTTON_VIEWPORT_MAX_WIDTH_PX + 1);

    await expect(
        page.getByRole('button', { name: 'Open navigation menu' }),
    ).toBeHidden();
    const nav = await page
        .getByRole('navigation', { name: 'Sections' })
        .boundingBox();
    const main = await page.getByRole('main').boundingBox();
    expect(nav).toMatchObject({ x: 0, width: main?.x });
});

test('swap the genre tabs for a dropdown when they stop fitting', async ({
    page,
}) => {
    const tabs = page.getByRole('tablist', { name: 'Favorite anime by genre' });
    const dropdown = page.getByRole('combobox', { name: 'Genre' });

    await openPageAtWidth(page, 1440);
    await expect(tabs).toBeVisible();
    await expect(dropdown).toBeHidden();

    await page.setViewportSize(PHONE_VIEWPORT);
    await expect(dropdown).toBeVisible();
    await expect(tabs).toBeHidden();

    await page.setViewportSize({ width: 1440, height: VIEWPORT_HEIGHT_PX });
    await expect(tabs).toBeVisible();
    await expect(dropdown).toBeHidden();
});
