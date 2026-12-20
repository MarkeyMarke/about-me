import type { ListEntry } from '../types.ts';

/**
 * Entries by show ID. AniList returns a show once per list it is on (custom
 * lists included), so this keeps one entry per show.
 */
export const indexEntries = (
    entries: readonly ListEntry[],
): Map<number, ListEntry> =>
    new Map(entries.map((listEntry) => [listEntry.media.id, listEntry]));
