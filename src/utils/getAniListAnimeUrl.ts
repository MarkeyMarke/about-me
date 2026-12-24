import { ANILIST_BASE_URL } from '@/constants/anilistBaseUrl';

/**
 * Builds the address of an anime's page on AniList.
 * @param anilistId The anime's AniList ID, from its page's address.
 * @returns The page's full URL.
 */
export const getAniListAnimeUrl = (anilistId: number): string =>
    `${ANILIST_BASE_URL}/anime/${anilistId}`;
