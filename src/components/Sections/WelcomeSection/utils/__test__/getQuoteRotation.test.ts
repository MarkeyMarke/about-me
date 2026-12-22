import { getQuoteRotation } from '../getQuoteRotation';

const COUNT = 25;

const getQuoteIndexOn = (date: Date) => {
    const { order, start } = getQuoteRotation(COUNT, date);
    return order[start];
};

describe('getQuoteRotation', () => {
    test('gives the same quote all day', () => {
        expect(getQuoteIndexOn(new Date(2026, 11, 20, 0, 1))).toBe(
            getQuoteIndexOn(new Date(2026, 11, 20, 23, 59)),
        );
    });

    test('changes quote at local midnight', () => {
        expect(getQuoteIndexOn(new Date(2026, 11, 21, 0, 1))).not.toBe(
            getQuoteIndexOn(new Date(2026, 11, 20, 23, 59)),
        );
    });

    test('never shows a quote two days in a row', () => {
        let previous = getQuoteIndexOn(new Date(2026, 0, 1, 12));

        for (let i = 1; i < 1000; i += 1) {
            const current = getQuoteIndexOn(new Date(2026, 0, 1 + i, 12));
            expect(current).not.toBe(previous);
            previous = current;
        }
    });

    test('shows every quote once per pass', () => {
        const passStartDay = COUNT * 800;
        const shown = Array.from({ length: COUNT }, (_, i) =>
            getQuoteIndexOn(new Date(1970, 0, 1 + passStartDay + i, 12)),
        );

        expect(new Set(shown).size).toBe(COUNT);
    });

    test('works before 1970', () => {
        const { order, start } = getQuoteRotation(
            COUNT,
            new Date(1960, 0, 1, 12),
        );

        expect(order).toHaveLength(COUNT);
        expect(start).toBeGreaterThanOrEqual(0);
        expect(start).toBeLessThan(COUNT);
    });
});
