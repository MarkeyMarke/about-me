import { getSteamCoverUrl } from './getSteamCoverUrl';
import { STEAM_CDN_BASE_URL } from '../constants/steamCdnBaseUrl';

/**
 * Lists a game's library covers for sharp and regular screens.
 * @param steamAppId The game's app ID, from its store page's address.
 * @returns A `srcset` with the 300x450 cover at 1x and the 600x900 at 2x.
 */
export const getSteamCoverSrcSet = (steamAppId: number): string =>
    `${getSteamCoverUrl(
        steamAppId,
    )} 1x, ${STEAM_CDN_BASE_URL}/${steamAppId}/library_600x900_2x.jpg 2x`;
