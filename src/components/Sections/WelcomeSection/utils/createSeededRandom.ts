/**
 * Returns a generator of numbers in [0, 1) that gives the same sequence for
 * the same seed, unlike Math.random. Uses mulberry32
 * (https://github.com/bryc/code/blob/master/jshash/PRNGs.md#mulberry32).
 */
export function createSeededRandom(seed: number): () => number {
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
