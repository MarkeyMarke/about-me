import { expect, type Locator, type Page } from '@playwright/test';
import { PHONE_VIEWPORT } from './constants/phoneViewport';
import { test } from './utils/test';
import { holdAnimations } from './utils/holdAnimations';
import { openPage } from './utils/openPage';

const DESKTOP_VIEWPORT = { width: 1440, height: 900 };

const getExperienceTabs = (page: Page) =>
    page.getByRole('tablist', { name: 'Experience' });

const clickExperienceTab = (page: Page, name: string) =>
    getExperienceTabs(page).getByRole('tab', { name }).click();

/** The first job or school in the shown Experience panel */
const getFirstEntry = (page: Page, tabName: string) =>
    page.getByRole('tabpanel', { name: tabName }).getByRole('article').first();

const getGenreGrid = (page: Page) =>
    page.getByRole('region', { name: 'Anime' }).getByRole('grid');

const getLeft = (locator: Locator) =>
    locator.evaluate((element) => element.getBoundingClientRect().left);

/** How far the section after Experience is below the Experience tabs. */
const getContentBelowOffset = (page: Page) =>
    getExperienceTabs(page)
        .or(page.getByRole('heading', { name: 'Dungeons & Dragons' }))
        .evaluateAll((elements) => {
            const [tabsTop = 0, headingTop = 0] = elements.map(
                (element) => element.getBoundingClientRect().top,
            );
            return headingTop - tabsTop;
        });

const expectNoSidewaysScroll = async (page: Page) => {
    const overflow = await page
        .locator('html')
        .or(page.getByRole('main'))
        .evaluateAll((elements) =>
            elements.map((el) => el.scrollWidth - el.clientWidth),
        );
    expect(Math.max(...overflow)).toBe(0);
};

[DESKTOP_VIEWPORT, PHONE_VIEWPORT].forEach((viewport) => {
    test.describe(`on a ${viewport.width}px wide screen`, () => {
        test.beforeEach(async ({ page }) => {
            await page.setViewportSize(viewport);
        });

        test('slide the content below to its new place', async ({ page }) => {
            await page.emulateMedia({ reducedMotion: 'reduce' });
            await openPage(page);
            const from = await getContentBelowOffset(page);
            await clickExperienceTab(page, 'Education');
            const to = await getContentBelowOffset(page);
            expect(to, 'the panels are the same height').not.toBe(from);
            await clickExperienceTab(page, 'Skills');

            await page.emulateMedia({ reducedMotion: 'no-preference' });
            await holdAnimations(page, ['height'], 0.5);
            await clickExperienceTab(page, 'Education');

            const halfway = await getContentBelowOffset(page);
            expect(halfway).toBeGreaterThan(Math.min(from, to));
            expect(halfway).toBeLessThan(Math.max(from, to));
        });

        test('bring a tab in from the side it sits on', async ({ page }) => {
            await page.emulateMedia({ reducedMotion: 'reduce' });
            await openPage(page);
            await clickExperienceTab(page, 'Work');
            const restingLeft = await getLeft(getFirstEntry(page, 'Work'));
            await clickExperienceTab(page, 'Skills');

            await page.emulateMedia({ reducedMotion: 'no-preference' });
            await holdAnimations(page, ['height', 'transform'], 0);
            await clickExperienceTab(page, 'Work');
            expect(await getLeft(getFirstEntry(page, 'Work'))).toBeGreaterThan(
                restingLeft,
            );
            await expectNoSidewaysScroll(page);

            await clickExperienceTab(page, 'Education');
            await clickExperienceTab(page, 'Work');
            expect(await getLeft(getFirstEntry(page, 'Work'))).toBeLessThan(
                restingLeft,
            );
            await expectNoSidewaysScroll(page);
        });

        test('end on the last tab after quick switching', async ({ page }) => {
            await page.emulateMedia({ reducedMotion: 'reduce' });
            await openPage(page);
            await clickExperienceTab(page, 'Work');
            const restingOffset = await getContentBelowOffset(page);
            const restingLeft = await getLeft(getFirstEntry(page, 'Work'));

            await page.emulateMedia({ reducedMotion: 'no-preference' });
            await clickExperienceTab(page, 'Skills');
            await clickExperienceTab(page, 'Education');
            await clickExperienceTab(page, 'Skills');
            await clickExperienceTab(page, 'Work');

            await expect(getFirstEntry(page, 'Work')).toBeVisible();
            await expect
                .poll(() => getContentBelowOffset(page))
                .toBeCloseTo(restingOffset, 0);
            await expect
                .poll(() => getLeft(getFirstEntry(page, 'Work')))
                .toBeCloseTo(restingLeft, 0);
        });
    });
});

test('slide the covers in when a genre tab is chosen', async ({ page }) => {
    await page.setViewportSize(DESKTOP_VIEWPORT);
    await openPage(page);
    const restingLeft = await getLeft(getGenreGrid(page));

    await holdAnimations(page, ['height', 'transform'], 0);
    await page
        .getByRole('tablist', { name: 'Favorite anime by genre' })
        .getByRole('tab')
        .last()
        .click();

    expect(await getLeft(getGenreGrid(page))).toBeGreaterThan(restingLeft);
    await expectNoSidewaysScroll(page);
});

test('slide the covers in from both sides with the dropdown', async ({
    page,
}) => {
    await page.setViewportSize(PHONE_VIEWPORT);
    await openPage(page);
    const dropdown = page.getByRole('combobox', { name: 'Genre' });
    const restingLeft = await getLeft(getGenreGrid(page));

    await holdAnimations(page, ['height', 'transform'], 0);
    await dropdown.selectOption({ index: 2 });
    expect(await getLeft(getGenreGrid(page))).toBeGreaterThan(restingLeft);
    await expectNoSidewaysScroll(page);

    await dropdown.selectOption({ index: 1 });
    expect(await getLeft(getGenreGrid(page))).toBeLessThan(restingLeft);
    await expectNoSidewaysScroll(page);
});

test('play only on a switch, and never with reduced motion', async ({
    page,
}) => {
    // Counts from before the page's own scripts run
    await page.addInitScript(() => {
        // eslint-disable-next-line @typescript-eslint/unbound-method -- called with its element below
        const { animate } = Element.prototype;
        Element.prototype.animate = function animateAndCount(frames, options) {
            const { dataset } = document.documentElement;
            dataset.animationCount = String(
                Number(dataset.animationCount ?? 0) + 1,
            );
            return animate.call(this, frames, options);
        };
    });
    const getCount = () =>
        page.evaluate(() =>
            Number(document.documentElement.dataset.animationCount ?? 0),
        );
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await openPage(page);
    const countOnLoad = await getCount();

    await page.emulateMedia({ reducedMotion: 'reduce' });
    await clickExperienceTab(page, 'Work');
    await expect(getFirstEntry(page, 'Work')).toBeVisible();
    expect(await getCount()).toBe(countOnLoad);

    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await clickExperienceTab(page, 'Education');
    await expect(getFirstEntry(page, 'Education')).toBeVisible();
    expect(countOnLoad).toBe(0);
    expect(await getCount()).toBeGreaterThan(0);
});
