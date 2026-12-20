import type { AnimeStats } from '../../types';

/** What the page reads live from Mark's AniList profile */
export interface AniListProfile {
    stats: AnimeStats;
    avatarUrl: string;
}
