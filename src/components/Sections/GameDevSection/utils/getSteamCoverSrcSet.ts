import { getSteamCoverUrl } from './getSteamCoverUrl';
import { STEAM_CDN_BASE_URL } from '../constants/steamCdnBaseUrl';

/** The library cover at 1x, plus the full 600x900 file for 2x screens. */
export const getSteamCoverSrcSet = (steamAppId: number): string =>
    `${getSteamCoverUrl(
        steamAppId,
    )} 1x, ${STEAM_CDN_BASE_URL}/${steamAppId}/library_600x900_2x.jpg 2x`;
