import type { ListEntry, PickTab } from '../../types.ts';

/** A scored, non-adult Drama entry, with any media fields replaced. */
export const entry = (
    id: number,
    score: number,
    overrides: Partial<ListEntry['media']> = {},
): ListEntry => ({
    score,
    media: {
        id,
        isAdult: false,
        title: { english: `Show ${id}`, romaji: `Romaji ${id}` },
        genres: ['Drama'],
        popularity: 1000,
        coverImage: { large: `l${id}.jpg`, extraLarge: `x${id}.jpg` },
        relations: { edges: [] },
        ...overrides,
    },
});

/** Adds a relation from one entry to another show. */
export const link = (from: ListEntry, relationType: string, toId: number) => {
    from.media.relations.edges.push({ relationType, node: { id: toId } });
};

export const pickTab = (
    id: string,
    genres: string[],
    anilistIds: number[],
): PickTab => ({
    id,
    label: id,
    genres,
    picks: anilistIds.map((anilistId) => ({ anilistId })),
});

/** IDs from `first` to `last`, inclusive */
export const range = (first: number, last: number) =>
    Array.from({ length: last - first + 1 }, (_, i) => first + i);
