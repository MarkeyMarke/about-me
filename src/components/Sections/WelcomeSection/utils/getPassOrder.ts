/**
 * Makes a random number generator that, unlike Math.random, gives the same
 * sequence for the same seed. Uses mulberry32
 * (https://github.com/bryc/code/blob/master/jshash/PRNGs.md#mulberry32).
 * @param seed Which sequence to give.
 * @returns A function that gives the next number, from 0 up to but not
 * including 1.
 */
function createSeededRandom(seed: number): () => number {
    /* eslint-disable no-bitwise -- the generator relies on 32-bit integer math */
    let state = seed | 0;

    return () => {
        state = (state + 0x6d2b79f5) | 0;
        let t = Math.imul(state ^ (state >>> 15), 1 | state);
        t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    /* eslint-enable no-bitwise -- only the generator needs it */
}

/**
 * Shuffles the quote indices, the same way every time for the same pass.
 * @param count How many quotes there are.
 * @param pass Which pass through the list it is.
 * @returns The numbers from 0 to `count - 1`, shuffled.
 */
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
 * Works out the order quotes are shown in during one pass through the list.
 * @param count How many quotes there are, at least 3.
 * @param pass Which pass it is. Each one has its own order.
 * @returns The quote indices in the order to show them. The first is never
 * the quote the previous pass ended on.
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
