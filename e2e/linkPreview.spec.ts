import { expect, type Page } from '@playwright/test';
import { test } from './utils/test';

const getMetaContent = async (page: Page, property: string) =>
    (await page
        .locator(`meta[property="${property}"]`)
        .getAttribute('content')) ?? '';

test('link previews get a picture that is in the build', async ({ page }) => {
    await page.goto('/');
    const imageUrl = new URL(await getMetaContent(page, 'og:image'));
    const width = Number(await getMetaContent(page, 'og:image:width'));
    const height = Number(await getMetaContent(page, 'og:image:height'));

    // The tag names the live site, so look for the same file in this build
    const size = await page.evaluate(async (src) => {
        const image = new Image();
        image.src = src;
        await image.decode();
        return { width: image.naturalWidth, height: image.naturalHeight };
    }, imageUrl.pathname);

    expect(imageUrl.origin).toBe('https://www.markcasapao.dev');
    expect(size).toEqual({ width, height });
});
