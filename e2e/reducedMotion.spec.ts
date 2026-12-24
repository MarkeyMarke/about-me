import { expect, type Page } from '@playwright/test';
import { test } from './utils/test';
import { openNav } from './utils/openNav';
import { openPage } from './utils/openPage';

test.use({ isWallpaperStill: false });

const getCircles = (page: Page) => page.getByTestId('wallpaper-circle');

/** Where each circle is now. */
const getPositions = (page: Page) =>
    getCircles(page).evaluateAll((circles) =>
        circles.map((circle) => getComputedStyle(circle).transform),
    );

/** How many different places the circles are in over half a second or so. */
const countPositionsOverFrames = (page: Page) =>
    getCircles(page).evaluateAll(async (circles) => {
        const seen = new Set<string>();
        for (let frame = 0; frame < 30; frame += 1) {
            seen.add(
                circles
                    .map((circle) => getComputedStyle(circle).transform)
                    .join(),
            );
            // eslint-disable-next-line no-await-in-loop -- the frames have to come one after the other
            await new Promise(requestAnimationFrame);
        }
        return seen.size;
    });

const expectMoving = async (page: Page) => {
    const before = await getPositions(page);
    await expect.poll(() => getPositions(page)).not.toEqual(before);
};

test('start the wallpaper paused for reduced motion, until switched on', async ({
    page,
}) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await openPage(page);

    const opacities = await getCircles(page).evaluateAll((circles) =>
        circles.map((circle) => Number(getComputedStyle(circle).opacity)),
    );
    expect(opacities).not.toHaveLength(0);
    expect(Math.min(...opacities)).toBeGreaterThan(0);
    expect(await countPositionsOverFrames(page)).toBe(1);

    await openNav(page);
    const toggle = page.getByRole('switch', { name: 'Moving background' });
    await expect(toggle).not.toBeChecked();
    await toggle.click();

    await expect(toggle).toBeChecked();
    await expectMoving(page);
});

test('start the wallpaper moving without that setting', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await openPage(page);

    await expectMoving(page);
});
