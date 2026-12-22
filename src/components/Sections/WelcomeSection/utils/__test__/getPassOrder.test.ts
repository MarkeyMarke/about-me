import { getPassOrder } from '../getPassOrder';

const createRange = (from: number, to: number) =>
    Array.from({ length: to - from + 1 }, (_, i) => from + i);

describe('getPassOrder', () => {
    test('is the same for the same pass', () => {
        expect(getPassOrder(25, 7)).toEqual(getPassOrder(25, 7));
    });

    test('holds every quote once', () => {
        createRange(-3, 50).forEach((pass) => {
            const sorted = getPassOrder(25, pass).toSorted((a, b) => a - b);
            expect(sorted).toEqual(createRange(0, 24));
        });
    });

    test('differs between passes', () => {
        expect(getPassOrder(25, 1)).not.toEqual(getPassOrder(25, 2));
    });

    test('never repeats a quote across the pass boundary', () => {
        [3, 4, 25].forEach((count) => {
            createRange(-20, 200).forEach((pass) => {
                const first = getPassOrder(count, pass)[0];
                const previousLast = getPassOrder(count, pass - 1)[count - 1];
                expect(first).not.toBe(previousLast);
            });
        });
    });

    // toSorted is missing in browsers from before 2023, which would blank the page
    test('works without Array.prototype.toSorted', () => {
        const expected = getPassOrder(25, 9);
        const toSortedSpy = vi
            .spyOn(Array.prototype, 'toSorted')
            .mockImplementation(() => {
                throw new TypeError('toSorted is not a function');
            });

        expect(getPassOrder(25, 9)).toEqual(expected);
        toSortedSpy.mockRestore();
    });
});
