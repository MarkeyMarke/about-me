import { STEAM_CDN_BASE_URL } from '../constants/steamCdnBaseUrl';

/**
 * Builds the address of a game's library cover.
 * @param steamAppId The game's app ID, from its store page's address.
 * @returns The cover's URL. Despite the file's name, Steam serves it at
 * 300x450.
 */
export const getSteamCoverUrl = (steamAppId: number): string =>
    `${STEAM_CDN_BASE_URL}/${steamAppId}/library_600x900.jpg`;
