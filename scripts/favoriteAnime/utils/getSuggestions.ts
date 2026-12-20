import type { ListEntry, PickTab, Suggestion } from '../types.ts';
import { getEntryTitle } from './getEntryTitle.ts';
import { getSeriesIds } from './getSeriesIds.ts';
import { indexEntries } from './indexEntries.ts';

const SUGGESTION_MIN_SCORE = 90;

/**
 * Shows Mark scored 90 or more that aren't picked and aren't part of a
 * picked show's series, best first, to help him refresh the picks.
 */
export const getSuggestions = (
    pickTabs: readonly PickTab[],
    entries: readonly ListEntry[],
): Suggestion[] => {
    const byId = indexEntries(entries);
    const pickedSeriesIds = new Set(
        pickTabs.flatMap(({ picks }) =>
            picks.flatMap(({ anilistId }) => [
                ...getSeriesIds(anilistId, byId),
            ]),
        ),
    );

    return Array.from(byId.values())
        .filter(
            ({ score, media }) =>
                score >= SUGGESTION_MIN_SCORE &&
                !media.isAdult &&
                !pickedSeriesIds.has(media.id),
        )
        .sort(
            (a, b) =>
                b.score - a.score || b.media.popularity - a.media.popularity,
        )
        .map((listEntry) => ({
            anilistId: listEntry.media.id,
            title: getEntryTitle(listEntry),
            score: listEntry.score,
            genres: listEntry.media.genres,
        }));
};
