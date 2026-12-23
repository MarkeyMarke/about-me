import { FAVORITE_QUOTES } from '../favoriteQuotes';

/*
    The longest a quote's text and its credit ("Character, Work") may be, so
    a quote reads at a glance and doesn't push the rest of the page far down.
    Shorten a quote that's too long, or leave it out.
*/
const MAX_QUOTE_LENGTH = 160;
const MAX_QUOTE_CREDIT_LENGTH = 60;

const hrefs = FAVORITE_QUOTES.flatMap(({ href }) =>
    href === undefined ? [] : [href],
);

describe('favoriteQuotes', () => {
    test('has at least 15 quotes', () => {
        expect(FAVORITE_QUOTES.length).toBeGreaterThanOrEqual(15);
    });

    test('every field is filled in', () => {
        FAVORITE_QUOTES.forEach(({ text, character, work }) => {
            expect(text.trim()).not.toBe('');
            expect(character.trim()).not.toBe('');
            expect(work.trim()).not.toBe('');
        });
        hrefs.forEach((href) => {
            expect(href.trim()).not.toBe('');
        });
    });

    test('no quote appears twice', () => {
        const texts = FAVORITE_QUOTES.map(({ text }) => text);
        expect(new Set(texts).size).toBe(FAVORITE_QUOTES.length);
    });

    test('every quote is short enough', () => {
        FAVORITE_QUOTES.forEach(({ text }) => {
            expect(text.length).toBeLessThanOrEqual(MAX_QUOTE_LENGTH);
        });
    });

    test('every credit is short enough', () => {
        FAVORITE_QUOTES.forEach(({ character, work }) => {
            expect(`${character}, ${work}`.length).toBeLessThanOrEqual(
                MAX_QUOTE_CREDIT_LENGTH,
            );
        });
    });

    test('at most three quotes per work', () => {
        FAVORITE_QUOTES.forEach(({ work }) => {
            const quotesFromWork = FAVORITE_QUOTES.filter(
                (quote) => quote.work === work,
            );
            expect(quotesFromWork.length).toBeLessThanOrEqual(3);
        });
    });

    test('links go to AniList or Steam', () => {
        hrefs.forEach((href) => {
            expect(href).toMatch(
                /^https:\/\/anilist\.co\/anime\/\d+$|^https:\/\/store\.steampowered\.com\/app\/\d+\/$/,
            );
        });
    });
});
