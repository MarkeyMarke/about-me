import type { ListEntry } from '../types.ts';
import { getSeriesIds } from './getSeriesIds.ts';

/** A series counts at its best season's score. */
export const getSeriesScore = (
    mediaId: number,
    byId: ReadonlyMap<number, ListEntry>,
): number =>
    Math.max(
        ...Array.from(
            getSeriesIds(mediaId, byId),
            (id) => byId.get(id)?.score ?? 0,
        ),
    );
