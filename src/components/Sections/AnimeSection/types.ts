/** One show in the Anime section's cover grid */
export interface FavoriteAnime {
    anilistId: number;
    title: string;
    /** AniList's large cover, shown at 1x */
    coverUrl: string;
    /** AniList's extra large cover, shown on 2x screens */
    coverUrl2x: string;
}

/** Mark's AniList totals, shown in the Anime section's paragraph */
export interface AnimeStats {
    count: number;
    episodesWatched: number;
    minutesWatched: number;
}

/** What the page reads live from Mark's AniList profile */
export interface AniListProfile {
    stats: AnimeStats;
    avatarUrl: string;
}

/** A genre tab of favorite anime */
export interface AnimeTab {
    id: string;
    label: string;
    anime: readonly FavoriteAnime[];
}

/** How the genre tabs show: full-size or small tabs, or a dropdown */
export type TabsLayout = 'regular' | 'small' | 'dropdown';
