const STEAM_STORE_BASE_URL = 'https://store.steampowered.com/app';

/**
 * Builds the address of a game's page in the Steam store.
 * @param steamAppId The game's app ID, from its store page's address.
 * @returns The page's full URL.
 */
export const getSteamStoreUrl = (steamAppId: number): string =>
    `${STEAM_STORE_BASE_URL}/${steamAppId}/`;
