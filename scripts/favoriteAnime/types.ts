/** One show on Mark's AniList, as the AniList query returns it */
export interface ListEntry {
    /** 0 to 100; 0 means not scored */
    score: number;
    media: {
        id: number;
        isAdult: boolean;
        title: { english: string | null; romaji: string };
        genres: string[];
        /** How many AniList users have it on their list */
        popularity: number;
        coverImage: { large: string; extraLarge: string | null };
        relations: {
            edges: { relationType: string; node: { id: number } }[];
        };
    };
}

/** A show chosen for a tab, by AniList ID */
export interface Pick {
    anilistId: number;
    /** Shown instead of AniList's title, for names too long for a card */
    title?: string;
}

export interface PickTab {
    id: string;
    label: string;
    /** The AniList genres this tab stands for, used to rank the tabs */
    genres: readonly string[];
    picks: readonly Pick[];
}

/** A show scored 90 or more that isn't picked yet */
export interface Suggestion {
    anilistId: number;
    title: string;
    score: number;
    genres: readonly string[];
}

/** A problem with the picks that stops the data file being written */
export class FavoriteAnimeError extends Error {
    name = 'FavoriteAnimeError';
}
