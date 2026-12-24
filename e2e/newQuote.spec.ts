import { expect, type Page } from '@playwright/test';
import { PHONE_VIEWPORT } from './constants/phoneViewport';
import { test } from './utils/test';
import { openPage } from './utils/openPage';

const PRESS_COUNT = 8;

const getNewQuoteButton = (page: Page) =>
    page.getByRole('button', { name: 'New quote' });

const getQuote = (page: Page) =>
    page.getByRole('figure').filter({ has: page.getByRole('blockquote') });

const getContentBelow = (page: Page) =>
    page.getByRole('heading', { name: 'About Me' });

/** The quotes the next presses show, and where each puts the content below. */
const getNextQuotes = async (page: Page) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await openPage(page);

    const quotes: { text: string | null; contentTop: number }[] = [];
    for (let press = 0; press <= PRESS_COUNT; press += 1) {
        if (press > 0) {
            // eslint-disable-next-line no-await-in-loop -- presses happen one after another
            await getNewQuoteButton(page).click();
        }
        // eslint-disable-next-line no-await-in-loop -- read between presses
        const text = await getQuote(page).textContent();
        // eslint-disable-next-line no-await-in-loop -- read between presses
        const contentTop = await getContentBelow(page).evaluate(
            (element) => element.getBoundingClientRect().top,
        );
        quotes.push({ text, contentTop });
    }
    return quotes;
};

test.beforeEach(async ({ page }) => {
    // The same quotes every day the tests run
    await page.clock.setFixedTime(new Date(2026, 11, 20, 12));
    // Narrow, so quotes of different lengths change the box's height
    await page.setViewportSize(PHONE_VIEWPORT);
});

test('slide the content below to its new place', async ({ page }) => {
    const quotes = await getNextQuotes(page);
    const press = quotes.findIndex(
        ({ contentTop }, index) =>
            index > 0 && contentTop !== quotes[index - 1]?.contentTop,
    );
    const from = quotes[press - 1]?.contentTop ?? 0;
    const to = quotes[press]?.contentTop ?? 0;
    expect(press, 'no press changes the height').toBeGreaterThan(0);

    await openPage(page);
    for (let count = 1; count < press; count += 1) {
        // eslint-disable-next-line no-await-in-loop -- presses happen one after another
        await getNewQuoteButton(page).click();
    }
    // Holds the slide at its halfway point, so a slow machine can't miss it
    await page.evaluate(() => {
        // eslint-disable-next-line @typescript-eslint/unbound-method -- called with its element below
        const { animate } = Element.prototype;
        Element.prototype.animate = function animateAndHold(frames, options) {
            const animation = animate.call(this, frames, options);
            if (frames && 'height' in frames) {
                const duration = animation.effect?.getComputedTiming().duration;
                animation.pause();
                animation.currentTime = Number(duration) / 2;
            }
            return animation;
        };
    });
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await getNewQuoteButton(page).click();
    await expect(getQuote(page)).toHaveText(quotes[press]?.text ?? '');

    const halfwayTop = await getContentBelow(page).evaluate(
        (element) => element.getBoundingClientRect().top,
    );
    expect(halfwayTop).toBeGreaterThan(Math.min(from, to));
    expect(halfwayTop).toBeLessThan(Math.max(from, to));
});

test('count every press made during a flip', async ({ page }) => {
    const quotes = await getNextQuotes(page);
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await openPage(page);

    for (let press = 0; press < PRESS_COUNT; press += 1) {
        // eslint-disable-next-line no-await-in-loop -- presses happen one after another
        await getNewQuoteButton(page).click();
    }

    await expect(getQuote(page)).toHaveText(quotes[PRESS_COUNT]?.text ?? '');
    // Comes to rest where that quote puts it without motion
    await expect
        .poll(() =>
            getContentBelow(page).evaluate(
                (element) => element.getBoundingClientRect().top,
            ),
        )
        .toBeCloseTo(quotes[PRESS_COUNT]?.contentTop ?? 0, 0);
});
