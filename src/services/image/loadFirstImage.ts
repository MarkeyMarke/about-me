import { loadImage } from './loadImage';

/**
 * Tries each picture in order and resolves to the first one that loads, or
 * null if none does. A picture is only tried once the one before it fails, so
 * the first choice wins whenever it loads. Never rejects.
 */
export const loadFirstImage = (
    srcs: readonly string[],
): Promise<string | null> =>
    srcs.reduce<Promise<string | null>>(
        (earlier, src) =>
            earlier.then(
                async (found) => found ?? ((await loadImage(src)) ? src : null),
            ),
        Promise.resolve(null),
    );
