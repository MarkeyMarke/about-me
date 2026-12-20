import type { ListEntry } from '../types.ts';

/**
 * Mark's mean score for shows in any of the genres, counting only shows he
 * scored and never adult ones. Ranks the tabs from favorite genre down.
 */
export const getTabMeanScore = (
    genres: readonly string[],
    byId: ReadonlyMap<number, ListEntry>,
): number => {
    const scores = Array.from(byId.values())
        .filter(
            ({ score, media }) =>
                score > 0 &&
                !media.isAdult &&
                media.genres.some((genre) => genres.includes(genre)),
        )
        .map(({ score }) => score);
    if (scores.length === 0) {
        return 0;
    }
    return scores.reduce((sum, score) => sum + score, 0) / scores.length;
};
