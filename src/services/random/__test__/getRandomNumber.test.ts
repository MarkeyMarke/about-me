import { getRandomNumber } from '../getRandomNumber';

describe('getRandomNumber', () => {
    afterEach(() => {
        vi.restoreAllMocks();
    });

    test('include both ends of the range', () => {
        vi.spyOn(Math, 'random')
            .mockReturnValueOnce(0)
            .mockReturnValueOnce(0.9999);

        expect(getRandomNumber(1, 20)).toBe(1);
        expect(getRandomNumber(1, 20)).toBe(20);
    });

    test('default to 0 through 100', () => {
        vi.spyOn(Math, 'random')
            .mockReturnValueOnce(0)
            .mockReturnValueOnce(0.9999);

        expect(getRandomNumber()).toBe(0);
        expect(getRandomNumber()).toBe(100);
    });

    test('always return a whole number in range', () => {
        for (let i = 0; i < 100; i += 1) {
            const n = getRandomNumber(10, 35);
            expect(Number.isInteger(n)).toBe(true);
            expect(n).toBeGreaterThanOrEqual(10);
            expect(n).toBeLessThanOrEqual(35);
        }
    });
});
