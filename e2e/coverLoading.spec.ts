import { expect, type Locator, type Page } from '@playwright/test';
import { test } from './utils/test';
import { openPage } from './utils/openPage';

const DESKTOP_VIEWPORT = { width: 1440, height: 900 };

const getGenreTabs = (page: Page) =>
    page
        .getByRole('tablist', { name: 'Favorite anime by genre' })
        .getByRole('tab');

const getFirstCard = (page: Page) =>
    page
        .getByRole('region', { name: 'Anime' })
        .getByRole('grid')
        .getByRole('link')
        .first();

// The build shortens animation names, but a card has no other CSS animation
const isShimmering = (card: Locator) =>
    card.evaluate(
        (element) => getComputedStyle(element).animationName !== 'none',
    );

/**
 * Makes AniList's covers wait.
 * @param page The page whose covers to hold.
 * @returns A function that lets them load, or fail.
 */
const holdCovers = async (page: Page) => {
    let release: (outcome: 'load' | 'fail') => void = () => {
        // Replaced below, before any cover is asked for
    };
    const released = new Promise<'load' | 'fail'>((resolve) => {
        release = resolve;
    });
    await page.route('**/media/anime/cover/**', async (route) => {
        if ((await released) === 'load') {
            await route.fallback();
        } else {
            await route.abort();
        }
    });
    return (outcome: 'load' | 'fail') => {
        release(outcome);
    };
};

test.beforeEach(async ({ page }) => {
    await page.setViewportSize(DESKTOP_VIEWPORT);
    await page.emulateMedia({ reducedMotion: 'no-preference' });
});

(['load', 'fail'] as const).forEach((outcome) => {
    test(`shimmer until a cover can ${outcome}`, async ({ page }) => {
        const releaseCovers = await holdCovers(page);
        await openPage(page);
        const card = getFirstCard(page);
        await card.scrollIntoViewIfNeeded();
        expect(await isShimmering(card)).toBe(true);
        // Hidden, so a slow cover can't show half drawn and then blink
        const cover = card.getByRole('presentation');
        await expect(cover).toHaveCSS('opacity', '0');

        releaseCovers(outcome);

        await expect.poll(() => isShimmering(card)).toBe(false);
        await expect(cover).toHaveCSS('opacity', '1');
    });
});

test('hold the placeholder still for reduced motion', async ({ page }) => {
    await holdCovers(page);
    await openPage(page);
    const card = getFirstCard(page);
    expect(await isShimmering(card)).toBe(true);

    await page.emulateMedia({ reducedMotion: 'reduce' });

    expect(await isShimmering(card)).toBe(false);
});

test('show covers that already loaded without a shimmer', async ({ page }) => {
    await openPage(page);
    const card = getFirstCard(page);
    await card.scrollIntoViewIfNeeded();
    await expect.poll(() => isShimmering(card)).toBe(false);

    // Covers asked for from here on never arrive, so a shimmer would stay
    await holdCovers(page);
    await getGenreTabs(page).last().click();
    expect(await isShimmering(card)).toBe(true);
    await getGenreTabs(page).first().click();

    expect(await isShimmering(card)).toBe(false);
});
