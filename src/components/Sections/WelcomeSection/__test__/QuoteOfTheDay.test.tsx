import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { FavoriteQuote } from '../types';
import { QuoteOfTheDay } from '../QuoteOfTheDay';
import { getQuoteRotation } from '../utils/getQuoteRotation';

const QUOTES: readonly FavoriteQuote[] = [
    {
        text: 'First quote.',
        character: 'Alpha',
        work: 'Show A',
        href: 'https://anilist.co/anime/1',
    },
    {
        text: 'Second quote.',
        character: 'Bravo',
        work: 'Game B',
        href: 'https://store.steampowered.com/app/2/',
    },
    { text: 'Third quote.', character: 'Charlie', work: 'Show C' },
    { text: 'Fourth quote.', character: 'Delta', work: 'Game D' },
];

const LINKED_QUOTES = QUOTES.slice(0, 2).concat({
    text: 'Fifth quote.',
    character: 'Echo',
    work: 'Show E',
    href: 'https://anilist.co/anime/5',
});

const UNLINKED_QUOTES: readonly FavoriteQuote[] = [
    { text: 'Plain one.', character: 'Foxtrot', work: 'Show F' },
    { text: 'Plain two.', character: 'Golf', work: 'Show G' },
    { text: 'Plain three.', character: 'Hotel', work: 'Show H' },
];

const LOAD_DATE = new Date(2026, 11, 20, 23, 59);

/** The quote shown after `presses` presses of "New quote", from a load date */
function getQuoteAfter(
    quotes: readonly FavoriteQuote[],
    presses = 0,
    date = LOAD_DATE,
): FavoriteQuote {
    const { order, start } = getQuoteRotation(quotes.length, date);
    const index = order[(start + presses) % quotes.length] ?? -1;
    const quote = quotes[index];
    if (!quote) {
        throw new Error('The rotation gave an index outside the list');
    }
    return quote;
}

const getNewQuoteButton = () =>
    screen.getByRole('button', { name: 'New quote' });

describe('QuoteOfTheDay', () => {
    beforeEach(() => {
        vi.useFakeTimers({ toFake: ['Date'] });
        vi.setSystemTime(LOAD_DATE);
        // Reduced motion, which changes the quote at once. jsdom can't play
        // the flip, so e2e/newQuote.spec.ts covers it.
        vi.stubGlobal('matchMedia', () => ({ matches: true }));
    });

    afterEach(() => {
        vi.useRealTimers();
    });

    test('shows the quote of the day with its badge', () => {
        render(<QuoteOfTheDay quotes={QUOTES} />);

        expect(
            screen.getByText(getQuoteAfter(QUOTES).text),
        ).toBeInTheDocument();
        expect(screen.getByText('Quote of the day')).toBeInTheDocument();
    });

    test('credits the character and links the work', () => {
        render(<QuoteOfTheDay quotes={LINKED_QUOTES} />);
        const { character, work, href } = getQuoteAfter(LINKED_QUOTES);

        expect(screen.getByText(new RegExp(character))).toBeInTheDocument();
        const link = screen.getByRole('link', { name: work });
        expect(link).toHaveAttribute('href', href);
        expect(link).toHaveAttribute('target', '_blank');
    });

    test('reaches the button before the link, as it sits above the quote', async () => {
        const user = userEvent.setup();
        render(<QuoteOfTheDay quotes={LINKED_QUOTES} />);
        const { work } = getQuoteAfter(LINKED_QUOTES);

        await user.tab();
        expect(getNewQuoteButton()).toHaveFocus();
        await user.tab();
        expect(screen.getByRole('link', { name: work })).toHaveFocus();
    });

    test('shows the work without a link when there is none', () => {
        render(<QuoteOfTheDay quotes={UNLINKED_QUOTES} />);
        const { character, work } = getQuoteAfter(UNLINKED_QUOTES);

        expect(screen.getByText(new RegExp(character))).toBeInTheDocument();
        expect(screen.getByText(work)).toBeInTheDocument();
        expect(screen.queryByRole('link')).not.toBeInTheDocument();
    });

    test('shows a new quote on press, under the same badge', async () => {
        const user = userEvent.setup();
        render(<QuoteOfTheDay quotes={QUOTES} />);

        await user.click(getNewQuoteButton());

        expect(
            screen.getByText(getQuoteAfter(QUOTES, 1).text),
        ).toBeInTheDocument();
        expect(
            screen.queryByText(getQuoteAfter(QUOTES).text),
        ).not.toBeInTheDocument();
        expect(screen.getByText('Quote of the day')).toBeInTheDocument();
        expect(getNewQuoteButton()).toHaveFocus();
    });

    test('goes through every quote before repeating, then back to today', async () => {
        const user = userEvent.setup();
        render(<QuoteOfTheDay quotes={QUOTES} />);
        const shown = [screen.getByRole('figure').textContent];

        for (let press = 1; press < QUOTES.length; press += 1) {
            // eslint-disable-next-line no-await-in-loop -- presses happen one after another
            await user.click(getNewQuoteButton());
            shown.push(screen.getByRole('figure').textContent);
        }
        await user.click(getNewQuoteButton());

        expect(new Set(shown).size).toBe(QUOTES.length);
        expect(
            screen.getByText(getQuoteAfter(QUOTES).text),
        ).toBeInTheDocument();
        expect(screen.getByText('Quote of the day')).toBeInTheDocument();
    });

    test('reads the new quote out politely', async () => {
        const user = userEvent.setup();
        render(<QuoteOfTheDay quotes={QUOTES} />);

        await user.click(getNewQuoteButton());

        const figure = screen.getByRole('figure');
        expect(figure).toHaveAttribute('aria-live', 'polite');
        // The whole quote and credit are read, not only the parts that changed
        expect(figure).toHaveAttribute('aria-atomic', 'true');
        expect(figure).toHaveTextContent(getQuoteAfter(QUOTES, 1).text);
    });

    test('keeps the order picked at load after midnight', async () => {
        const user = userEvent.setup();
        render(<QuoteOfTheDay quotes={QUOTES} />);

        vi.setSystemTime(new Date(2026, 11, 21, 0, 1));
        await user.click(getNewQuoteButton());

        expect(
            screen.getByText(getQuoteAfter(QUOTES, 1).text),
        ).toBeInTheDocument();
    });

    test('shows nothing when there are no quotes', () => {
        render(<QuoteOfTheDay quotes={[]} />);

        expect(screen.queryByRole('figure')).not.toBeInTheDocument();
        expect(
            screen.queryByRole('button', { name: 'New quote' }),
        ).not.toBeInTheDocument();
    });

    test("shows the day's quote again after a reload", async () => {
        const user = userEvent.setup();
        const { unmount } = render(<QuoteOfTheDay quotes={QUOTES} />);
        await user.click(getNewQuoteButton());

        unmount();
        render(<QuoteOfTheDay quotes={QUOTES} />);

        expect(
            screen.getByText(getQuoteAfter(QUOTES).text),
        ).toBeInTheDocument();
        expect(screen.getByText('Quote of the day')).toBeInTheDocument();
    });
});
