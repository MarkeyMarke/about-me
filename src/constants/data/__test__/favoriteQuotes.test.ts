import {
    FAVORITE_QUOTES,
    MAX_QUOTE_CREDIT_LENGTH,
    MAX_QUOTE_LENGTH,
} from '../favoriteQuotes';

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

    // The quote box's fixed height is sized for these caps
    test('every quote fits the box', () => {
        expect(MAX_QUOTE_LENGTH).toBe(160);
        FAVORITE_QUOTES.forEach(({ text }) => {
            expect(text.length).toBeLessThanOrEqual(MAX_QUOTE_LENGTH);
        });
    });

    test('every credit fits the box', () => {
        expect(MAX_QUOTE_CREDIT_LENGTH).toBe(60);
        FAVORITE_QUOTES.forEach(({ character, work }) => {
            expect(`${character}, ${work}`.length).toBeLessThanOrEqual(
                MAX_QUOTE_CREDIT_LENGTH,
            );
        });
    });

    test('at most two quotes per work', () => {
        FAVORITE_QUOTES.forEach(({ work }) => {
            const quotesFromWork = FAVORITE_QUOTES.filter(
                (quote) => quote.work === work,
            );
            expect(quotesFromWork.length).toBeLessThanOrEqual(2);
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
