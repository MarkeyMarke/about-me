import { getLocalDayNumber } from '../getLocalDayNumber';

describe('getLocalDayNumber', () => {
    test('counts local calendar days', () => {
        const day = getLocalDayNumber(new Date(2026, 11, 20, 0, 0));

        expect(getLocalDayNumber(new Date(2026, 11, 20, 23, 59))).toBe(day);
        expect(getLocalDayNumber(new Date(2026, 11, 21, 0, 1))).toBe(day + 1);
    });

    test('goes up by one per date all year, daylight saving included', () => {
        const firstDay = getLocalDayNumber(new Date(2026, 0, 1, 12));

        for (let i = 0; i <= 365; i += 1) {
            expect(getLocalDayNumber(new Date(2026, 0, 1 + i, 12))).toBe(
                firstDay + i,
            );
        }
    });

    test('is zero on 1 January 1970', () => {
        expect(getLocalDayNumber(new Date(1970, 0, 1, 8))).toBe(0);
    });
});
