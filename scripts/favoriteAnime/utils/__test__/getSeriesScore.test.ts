import { getSeriesScore } from '../getSeriesScore.ts';
import { indexEntries } from '../indexEntries.ts';
import { entry, link } from './fixtures.ts';

describe('getSeriesScore', () => {
    test('take the best score among sequels', () => {
        const first = entry(1, 90);
        link(first, 'SEQUEL', 2);

        expect(getSeriesScore(1, indexEntries([first, entry(2, 100)]))).toBe(
            100,
        );
    });

    test('ignore sequels that are not on the list', () => {
        const first = entry(1, 90);
        link(first, 'SEQUEL', 2);

        expect(getSeriesScore(1, indexEntries([first]))).toBe(90);
    });

    test('follow links that loop back without getting stuck', () => {
        const a = entry(1, 80);
        const b = entry(2, 90);
        const c = entry(3, 100);
        link(a, 'SEQUEL', 2);
        link(b, 'PREQUEL', 1);
        link(b, 'SEQUEL', 3);
        link(c, 'PREQUEL', 2);

        expect(getSeriesScore(1, indexEntries([a, b, c]))).toBe(100);
    });

    test('ignore relations other than sequels and prequels', () => {
        const first = entry(1, 90);
        link(first, 'SIDE_STORY', 2);

        expect(getSeriesScore(1, indexEntries([first, entry(2, 100)]))).toBe(
            90,
        );
    });
});
