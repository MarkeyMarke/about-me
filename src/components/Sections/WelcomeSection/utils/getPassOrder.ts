import { createSeededRandom } from './createSeededRandom';

// Shuffles 0..count-1 by sorting on seeded random keys, so it's the same
// every time for the same pass
function shuffleForPass(count: number, pass: number): number[] {
    const random = createSeededRandom(pass);

    return (
        Array.from({ length: count }, (_, index) => ({
            index,
            key: random(),
        }))
            // sort, not toSorted: the array is new, and toSorted is missing in
            // browsers from before 2023
            .sort((a, b) => a.key - b.key)
            .map(({ index }) => index)
    );
}

/**
 * The order quotes are shown in during one pass through the list. Needs at
 * least 3 quotes.
 */
export function getPassOrder(count: number, pass: number): number[] {
    const order = shuffleForPass(count, pass);
    const previousLast = shuffleForPass(count, pass - 1).at(-1);

    // Keeps the last quote of one pass from showing again the next day by
    // swapping the first two. The swap only touches the first two places, so
    // with 3 or more quotes the previous pass's unswapped last place is its
    // real last place.
    if (order[0] === previousLast) {
        return [...order.slice(1, 2), ...order.slice(0, 1), ...order.slice(2)];
    }
    return order;
}
