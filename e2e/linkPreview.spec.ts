import { readFile } from 'node:fs/promises';
import { expect, type Locator, type Page } from '@playwright/test';
import { openPage } from './utils/openPage';
import { test } from './utils/test';

// The page that public/linkPreview.png is a screenshot of
const CARD_PATH = '.claude/skills/update-page-data/linkPreview/card.html';
// Shows the side nav, which has the name on it
const DESKTOP_VIEWPORT = { width: 1440, height: 900 };

const getCss = (locator: Locator, property: string) =>
    locator.evaluate(
        (element, name) => getComputedStyle(element).getPropertyValue(name),
        property,
    );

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

// If this fails, the picture is out of date: the update-page-data skill has
// the steps to update it
test('the link preview picture matches the site', async ({ page }) => {
    await page.setContent(await readFile(CARD_PATH, 'utf8'));
    const cardName = page.getByRole('paragraph').first();
    const cardRole = page.getByRole('paragraph').last();
    const cardLines = await page.getByRole('paragraph').allTextContents();
    const card = {
        surface: await getCss(page.locator('body'), 'background-color'),
        nameLines: cardLines.slice(0, -1),
        nameColor: await getCss(cardName, 'color'),
        nameFont: await getCss(cardName, 'font-family'),
        role: cardLines.at(-1) ?? '',
        roleColor: await getCss(cardRole, 'color'),
    };

    await page.setViewportSize(DESKTOP_VIEWPORT);
    await openPage(page);
    const nav = page.getByRole('navigation', { name: 'Sections' });
    const siteName = nav.getByText(/^(Mark|Casapao)$/);
    const siteLink = page.getByRole('link', { name: 'Foundry VTT' }).first();

    await expect(nav).toHaveCSS('background-color', card.surface);
    await expect(siteName).toHaveText(card.nameLines);
    await expect(siteName.first()).toHaveCSS('color', card.nameColor);
    await expect(siteName.first()).toHaveCSS('font-family', card.nameFont);
    await expect(siteLink).toHaveCSS('color', card.roleColor);
    await expect(
        page.getByRole('region', { name: 'Nice to meet you' }),
    ).toContainText(card.role, { ignoreCase: true });
});
