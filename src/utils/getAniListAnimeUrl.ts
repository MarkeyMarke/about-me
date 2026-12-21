import { ANILIST_BASE_URL } from '../constants/anilistBaseUrl';

/** The anime's page on AniList. */
export const getAniListAnimeUrl = (anilistId: number): string =>
    `${ANILIST_BASE_URL}/anime/${anilistId}`;
