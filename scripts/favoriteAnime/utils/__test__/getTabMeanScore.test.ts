import { getTabMeanScore } from '../getTabMeanScore.ts';
import { indexEntries } from '../indexEntries.ts';
import { entry } from './fixtures.ts';

describe('getTabMeanScore', () => {
    test('average the scored, non-adult shows in any of the genres', () => {
        const byId = indexEntries([
            entry(1, 100, { genres: ['Sports'] }),
            entry(2, 80, { genres: ['Music'] }),
            entry(3, 60, { genres: ['Drama'] }),
            entry(4, 0, { genres: ['Sports'] }),
            entry(5, 100, { genres: ['Sports'], isAdult: true }),
        ]);

        expect(getTabMeanScore(['Sports', 'Music'], byId)).toBe(90);
    });

    test('count a show on several lists once', () => {
        const byId = indexEntries([
            entry(1, 100, { genres: ['Sports'] }),
            entry(1, 100, { genres: ['Sports'] }),
            entry(2, 70, { genres: ['Sports'] }),
        ]);

        expect(getTabMeanScore(['Sports'], byId)).toBe(85);
    });

    test('score a genre with no scored shows as 0', () => {
        expect(getTabMeanScore(['Sports'], indexEntries([]))).toBe(0);
    });
});
