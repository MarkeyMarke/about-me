import { indexEntries } from '../indexEntries.ts';
import { entry } from './fixtures.ts';

describe('indexEntries', () => {
    test('keep one entry per show, even when it is on several lists', () => {
        const byId = indexEntries([entry(1, 90), entry(1, 90), entry(2, 80)]);

        expect(byId.size).toBe(2);
        expect(byId.get(1)?.score).toBe(90);
        expect(byId.get(2)?.score).toBe(80);
    });
});
