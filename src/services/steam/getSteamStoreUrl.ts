import { STEAM_STORE_BASE_URL } from './steamStoreBaseUrl';

/** The game's page in the Steam store. */
export const getSteamStoreUrl = (steamAppId: number): string =>
    `${STEAM_STORE_BASE_URL}/${steamAppId}/`;
