import { getSuggestions } from '../getSuggestions.ts';
import { entry, link, pickTab, range } from './fixtures.ts';

describe('getSuggestions', () => {
    test('suggest unpicked shows scored 90 or more, best first', () => {
        const picked = range(1, 10).map((id) => entry(id, 95));
        const [first] = picked;
        if (first) {
            link(first, 'SEQUEL', 25);
        }
        const entries = [
            ...picked,
            entry(21, 95, { popularity: 500 }),
            entry(22, 100, { popularity: 100 }),
            entry(23, 100, { isAdult: true }),
            entry(24, 89),
            // The sequel of a pick belongs to that pick's series
            entry(25, 100),
            entry(26, 92, {
                title: { english: null, romaji: 'Romaji 26' },
                genres: ['Action', 'Drama'],
            }),
            entry(27, 95, { popularity: 900 }),
            entry(27, 95, { popularity: 900 }),
        ];

        const suggestions = getSuggestions(
            [pickTab('drama', ['Drama'], range(1, 10))],
            entries,
        );

        expect(suggestions).toEqual([
            { anilistId: 22, title: 'Show 22', score: 100, genres: ['Drama'] },
            { anilistId: 27, title: 'Show 27', score: 95, genres: ['Drama'] },
            { anilistId: 21, title: 'Show 21', score: 95, genres: ['Drama'] },
            {
                anilistId: 26,
                title: 'Romaji 26',
                score: 92,
                genres: ['Action', 'Drama'],
            },
        ]);
    });
});
