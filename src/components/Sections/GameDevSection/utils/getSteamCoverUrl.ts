import { STEAM_CDN_BASE_URL } from '../constants/steamCdnBaseUrl';

/** The game's library cover. Steam serves this file at 300x450. */
export const getSteamCoverUrl = (steamAppId: number): string =>
    `${STEAM_CDN_BASE_URL}/${steamAppId}/library_600x900.jpg`;
