import type { FavoriteAnime } from '../../../types/anime';

/** A genre tab of favorite anime */
export interface AnimeTab {
    id: string;
    label: string;
    anime: readonly FavoriteAnime[];
}
