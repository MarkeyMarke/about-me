import { FavoriteAnimeError } from '../../types.ts';
import { buildFavoriteAnime } from '../buildFavoriteAnime.ts';
import { entry, link, pickTab, range } from './fixtures.ts';

const action = pickTab('action', ['Action'], range(11, 20));
const actionEntries = range(11, 20).map((id) =>
    entry(id, 50, { genres: ['Action'] }),
);
const dramaEntries = () => range(1, 10).map((id) => entry(id, 60));
const drama = pickTab('drama', ['Drama'], range(1, 10));

describe('buildFavoriteAnime', () => {
    test('sort covers by series score, then popularity, then id', () => {
        const entries = [
            entry(1, 80),
            entry(2, 100),
            entry(3, 90, { popularity: 500 }),
            entry(4, 90, { popularity: 2000 }),
            entry(5, 70),
            entry(6, 70),
            entry(7, 60, { popularity: 3000 }),
            entry(8, 60),
            entry(9, 60),
            entry(10, 60),
            // A sequel of show 7 that isn't picked, scored 100
            entry(99, 100, { genres: ['Other'] }),
            ...actionEntries,
        ];
        const [seven] = entries.filter(({ media }) => media.id === 7);
        if (seven) {
            link(seven, 'SEQUEL', 99);
        }

        const [dramaTab] = buildFavoriteAnime([drama, action], entries);

        expect(dramaTab?.anime.map(({ anilistId }) => anilistId)).toEqual([
            7, 2, 4, 3, 1, 5, 6, 8, 9, 10,
        ]);
    });

    test('order tabs by mean genre score', () => {
        const tabs = buildFavoriteAnime(
            [action, drama],
            [...dramaEntries(), ...actionEntries],
        );

        expect(tabs.map(({ id }) => id)).toEqual(['drama', 'action']);
    });

    test('use the override title, else English, else romaji', () => {
        const entries = [
            entry(1, 90, { title: { english: 'Long name', romaji: 'R1' } }),
            entry(2, 80, { title: { english: 'English', romaji: 'R2' } }),
            entry(3, 70, { title: { english: null, romaji: 'Romaji' } }),
            ...range(4, 10).map((id) => entry(id, 60)),
            ...actionEntries,
        ];
        const titled = {
            ...drama,
            picks: [
                { anilistId: 1, title: 'Short name' },
                ...drama.picks.slice(1),
            ],
        };

        const [dramaTab] = buildFavoriteAnime([titled, action], entries);

        expect(dramaTab?.anime.slice(0, 3).map(({ title }) => title)).toEqual([
            'Short name',
            'English',
            'Romaji',
        ]);
    });

    test('use the large cover at 1x and the extra large one at 2x', () => {
        const [dramaTab] = buildFavoriteAnime(
            [drama, action],
            [...dramaEntries(), ...actionEntries],
        );

        expect(dramaTab?.anime[0]).toEqual({
            anilistId: 1,
            title: 'Show 1',
            coverUrl: 'l1.jpg',
            coverUrl2x: 'x1.jpg',
        });
    });

    test('fall back to the large cover for 2x', () => {
        const entries = [
            entry(1, 90, { coverImage: { large: 'l1.jpg', extraLarge: null } }),
            ...range(2, 10).map((id) => entry(id, 60)),
            ...actionEntries,
        ];

        const [dramaTab] = buildFavoriteAnime([drama, action], entries);

        expect(dramaTab?.anime[0]?.coverUrl2x).toBe('l1.jpg');
    });

    test.each([
        [
            'an adult show',
            () => [
                entry(1, 90, { isAdult: true }),
                ...range(2, 10).map((id) => entry(id, 60)),
            ],
            [drama],
            /Show 1 \(1\) is marked adult/,
        ],
        [
            'a show missing from the list',
            () => range(2, 10).map((id) => entry(id, 60)),
            [drama],
            /1 is not on your AniList/,
        ],
        [
            'an unscored show',
            () => [entry(1, 0), ...range(2, 10).map((id) => entry(id, 60))],
            [drama],
            /Show 1 \(1\) has no score/,
        ],
        [
            'a show in two tabs',
            dramaEntries,
            [
                drama,
                {
                    ...action,
                    picks: [{ anilistId: 1 }, ...action.picks.slice(1)],
                },
            ],
            /1 is picked more than once/,
        ],
        [
            'a tab with 9 picks',
            dramaEntries,
            [{ ...drama, picks: drama.picks.slice(1) }],
            /drama has 9 picks; each tab needs exactly 10/,
        ],
    ])('refuse %s', (_name, makeEntries, tabs, message) => {
        const entries = [...makeEntries(), ...actionEntries];
        const pickTabs = tabs.length === 1 ? [...tabs, action] : tabs;

        expect(() => buildFavoriteAnime(pickTabs, entries)).toThrow(
            FavoriteAnimeError,
        );
        expect(() => buildFavoriteAnime(pickTabs, entries)).toThrow(message);
    });
});
