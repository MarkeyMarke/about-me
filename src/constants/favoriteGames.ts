const STEAM_STORE_BASE_URL = 'https://store.steampowered.com/app';
const STEAM_CDN_BASE_URL = 'https://cdn.cloudflare.steamstatic.com/steam/apps';

const getSteamStoreUrl = (steamAppId: number) =>
    `${STEAM_STORE_BASE_URL}/${steamAppId}/`;

// Steam serves library_600x900 at 300x450; the _2x file is the full 600x900
const getSteamCoverUrl = (steamAppId: number) =>
    `${STEAM_CDN_BASE_URL}/${steamAppId}/library_600x900.jpg`;

const getSteamCoverSrcSet = (steamAppId: number) =>
    `${getSteamCoverUrl(
        steamAppId,
    )} 1x, ${STEAM_CDN_BASE_URL}/${steamAppId}/library_600x900_2x.jpg 2x`;

/*
    Favorite games, in display order.
    To add a game, find its app ID in the Steam store URL
    (store.steampowered.com/app/<steamAppId>/...) and add a line below.
*/
const FAVORITE_GAMES = [
    {
        id: 'GoT',
        title: "Ghost of Tsushima Director's Cut",
        steamAppId: 2215430,
    },
    { id: 'CO:E33', title: 'Clair Obscur: Expedition 33', steamAppId: 1903340 },
    { id: 'FF16', title: 'Final Fantasy XVI', steamAppId: 2515020 },
    { id: 'HL', title: 'Hogwarts Legacy', steamAppId: 990080 },
    { id: 'W3', title: 'The Witcher 3: Wild Hunt', steamAppId: 292030 },
    { id: 'CP2077', title: 'Cyberpunk 2077', steamAppId: 1091500 },
    { id: 'MHW', title: 'Monster Hunter: World', steamAppId: 582010 },
    { id: 'DD2', title: "Dragon's Dogma 2", steamAppId: 2054970 },
    { id: 'BG3', title: "Baldur's Gate 3", steamAppId: 1086940 },
    { id: 'DOS2', title: 'Divinity: Original Sin 2', steamAppId: 435150 },
    {
        id: 'LAD:IW',
        title: 'Like a Dragon: Infinite Wealth',
        steamAppId: 2072450,
    },
    { id: 'FO4', title: 'Fallout 4', steamAppId: 377160 },
    { id: 'ME3', title: 'Mass Effect 3', steamAppId: 1238020 },
    { id: 'RDR2', title: 'Red Dead Redemption 2', steamAppId: 1174180 },
    {
        id: 'SKYRIM',
        title: 'The Elder Scrolls V: Skyrim Special Edition',
        steamAppId: 489830,
    },
    {
        id: 'DAO',
        title: 'Dragon Age: Origins Ultimate Edition',
        steamAppId: 47810,
    },
    { id: 'MRF', title: 'Metaphor: ReFantazio', steamAppId: 2679460 },
    { id: 'ROTR', title: 'Rise of the Ronin', steamAppId: 1340990 },
    {
        id: 'KOTOR2',
        title: 'Star Wars: Knights of the Old Republic II',
        steamAppId: 208580,
    },
    { id: 'P5R', title: 'Persona 5 Royal', steamAppId: 1687950 },
].map((game) => ({
    ...game,
    href: getSteamStoreUrl(game.steamAppId),
    imageSrc: getSteamCoverUrl(game.steamAppId),
    imageSrcSet: getSteamCoverSrcSet(game.steamAppId),
}));

export { getSteamStoreUrl, getSteamCoverUrl, getSteamCoverSrcSet };
export default FAVORITE_GAMES;
