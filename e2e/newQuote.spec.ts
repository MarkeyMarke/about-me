import { expect, type Page } from '@playwright/test';
import { PHONE_VIEWPORT } from './constants/phoneViewport';
import { test } from './utils/test';
import { holdAnimations } from './utils/holdAnimations';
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
    await holdAnimations(page, ['height'], 0.5);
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

test('swing the box back in with the new quote on it', async ({ page }) => {
    const quotes = await getNextQuotes(page);
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await openPage(page);
    // Notes the box's text as each half of the flip starts
    await getQuote(page).evaluate((box) => {
        const animate = box.animate.bind(box);
        const startTexts: (string | null)[] = [];
        const noteTextAndAnimate: typeof box.animate = (frames, options) => {
            startTexts.push(box.textContent);
            box.setAttribute('data-start-texts', JSON.stringify(startTexts));
            return animate(frames, options);
        };
        Object.assign(box, { animate: noteTextAndAnimate });
    });

    await getNewQuoteButton(page).click();

    await expect(getQuote(page)).toHaveAttribute(
        'data-start-texts',
        JSON.stringify([quotes[0]?.text, quotes[1]?.text]),
    );
});
