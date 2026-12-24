/** One show in the Anime section's cover grid */
export interface FavoriteAnime {
    /** From its AniList page: anilist.co/anime/<anilistId>/... */
    anilistId: number;
    /** The name on the card, often shorter than AniList's */
    title: string;
    /** AniList's large cover, shown at 1x */
    coverUrl: string;
    /** AniList's extra large cover, shown on 2x screens */
    coverUrl2x: string;
}

/** Mark's AniList totals, shown in the Anime section's paragraph */
export interface AnimeStats {
    /** How many shows are logged */
    count: number;
    /** Episodes watched across every show */
    episodesWatched: number;
    /** Time spent watching, shown on the page as days */
    minutesWatched: number;
}

/** What the page reads live from Mark's AniList profile */
export interface AniListProfile {
    /** The totals for the paragraph */
    stats: AnimeStats;
    /** The avatar's current address on AniList's image server */
    avatarUrl: string;
}

/** A genre tab of favorite anime */
export interface AnimeTab {
    /** Unique on the page, for the tab's and panel's ids */
    id: string;
    /** The genres it covers, as the tab shows them */
    label: string;
    /** The genre's cards, in the order they show */
    anime: readonly FavoriteAnime[];
}

/** How the genre tabs show: full-size or small tabs, or a dropdown */
export type TabsLayout = 'regular' | 'small' | 'dropdown';
