import type { ListEntry } from '../types.ts';

const SERIES_RELATIONS = new Set(['SEQUEL', 'PREQUEL']);

/**
 * The show and every show on the list reachable from it through sequel and
 * prequel links. Remembers where it has been, so links that loop back end.
 */
export const getSeriesIds = (
    mediaId: number,
    byId: ReadonlyMap<number, ListEntry>,
): Set<number> => {
    const seriesIds = new Set([mediaId]);
    const toVisit = [mediaId];
    let id = toVisit.pop();
    while (id !== undefined) {
        byId.get(id)?.media.relations.edges.forEach(
            ({ relationType, node }) => {
                if (
                    SERIES_RELATIONS.has(relationType) &&
                    byId.has(node.id) &&
                    !seriesIds.has(node.id)
                ) {
                    seriesIds.add(node.id);
                    toVisit.push(node.id);
                }
            },
        );
        id = toVisit.pop();
    }
    return seriesIds;
};
