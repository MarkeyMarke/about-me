import { getStringHashCode } from '../getStringHashCode';

describe('getStringHashCode', () => {
    test('hash the same text to the same number', () => {
        expect(getStringHashCode('Developing UI using ReactJS')).toBe(
            getStringHashCode('Developing UI using ReactJS'),
        );
    });

    test('match Java-style string hashes', () => {
        expect(getStringHashCode('')).toBe(0);
        expect(getStringHashCode('a')).toBe(97);
        expect(getStringHashCode('hello')).toBe(99162322);
    });

    test('stay a 32-bit integer for long text', () => {
        const hash = getStringHashCode('x'.repeat(1000));
        expect(Number.isInteger(hash)).toBe(true);
        expect(hash).toBeGreaterThanOrEqual(-(2 ** 31));
        expect(hash).toBeLessThan(2 ** 31);
    });

    test('give different text different hashes', () => {
        expect(getStringHashCode('Java')).not.toBe(getStringHashCode('C#'));
    });
});
