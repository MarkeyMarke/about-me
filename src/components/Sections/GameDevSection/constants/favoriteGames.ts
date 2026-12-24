import type { Cover } from '@/components/CoverGrid';
import { getSteamStoreUrl } from '@/utils/getSteamStoreUrl';
import { getSteamCoverSrcSet } from '../utils/getSteamCoverSrcSet';
import { getSteamCoverUrl } from '../utils/getSteamCoverUrl';
import threeHousesCover from '../images/threeHousesCover.jpg';
import threeHousesCover2x from '../images/threeHousesCover2x.jpg';
import unicornOverlordCover from '../images/unicornOverlordCover.jpg';
import unicornOverlordCover2x from '../images/unicornOverlordCover2x.jpg';

/** A game whose link and cover come from its Steam app ID */
interface SteamGame {
    /** A short unique abbreviation */
    id: string;
    /** The store's name for the game */
    title: string;
    /** From the store URL: store.steampowered.com/app/<steamAppId>/... */
    steamAppId: number;
}

/** A game that isn't on Steam, with its cover saved in `../images/` */
interface NintendoGame {
    /** A short unique abbreviation */
    id: string;
    /** The store's name for the game */
    title: string;
    /** The game's page on the Nintendo store */
    href: string;
    /** The cover at 300x450, like Steam's */
    cover: string;
    /** The cover at 600x900, for 2x screens */
    cover2x: string;
}

/**
 * Makes the card for a game on Steam.
 * @param game The game's name and app ID.
 * @returns A card linking to the Steam store.
 */
const createSteamCover = ({ id, title, steamAppId }: SteamGame): Cover => ({
    id,
    title,
    href: getSteamStoreUrl(steamAppId),
    imageSrc: getSteamCoverUrl(steamAppId),
    imageSrcSet: getSteamCoverSrcSet(steamAppId),
    siteName: 'Steam',
});

/**
 * Makes the card for a game that's only on consoles. Its cover is saved in the
 * project, since the Nintendo store has no portrait cover to load.
 * @param game The game's name, store page and saved covers.
 * @returns A card linking to the Nintendo store.
 */
const createNintendoCover = ({
    id,
    title,
    href,
    cover,
    cover2x,
}: NintendoGame): Cover => ({
    id,
    title,
    href,
    imageSrc: cover,
    imageSrcSet: `${cover} 1x, ${cover2x} 2x`,
    siteName: 'Nintendo',
});

/** Favorite games, in the same order as on Mark's Discord profile */
export const FAVORITE_GAMES: readonly Cover[] = [
    createSteamCover({
        id: 'GoT',
        title: "Ghost of Tsushima Director's Cut",
        steamAppId: 2215430,
    }),
    createSteamCover({
        id: 'CO:E33',
        title: 'Clair Obscur: Expedition 33',
        steamAppId: 1903340,
    }),
    createSteamCover({
        id: 'FF16',
        title: 'Final Fantasy XVI',
        steamAppId: 2515020,
    }),
    createSteamCover({
        id: 'HL',
        title: 'Hogwarts Legacy',
        steamAppId: 990080,
    }),
    createSteamCover({
        id: 'W3',
        title: 'The Witcher 3: Wild Hunt',
        steamAppId: 292030,
    }),
    createSteamCover({
        id: 'CP2077',
        title: 'Cyberpunk 2077',
        steamAppId: 1091500,
    }),
    createSteamCover({
        id: 'MHW',
        title: 'Monster Hunter: World',
        steamAppId: 582010,
    }),
    createSteamCover({
        id: 'DD2',
        title: "Dragon's Dogma 2",
        steamAppId: 2054970,
    }),
    createSteamCover({
        id: 'BG3',
        title: "Baldur's Gate 3",
        steamAppId: 1086940,
    }),
    createNintendoCover({
        id: 'UO',
        title: 'Unicorn Overlord',
        href: 'https://www.nintendo.com/us/store/products/unicorn-overlord-switch/',
        cover: unicornOverlordCover,
        cover2x: unicornOverlordCover2x,
    }),
    createSteamCover({
        id: 'LAD:IW',
        title: 'Like a Dragon: Infinite Wealth',
        steamAppId: 2072450,
    }),
    createSteamCover({ id: 'FO4', title: 'Fallout 4', steamAppId: 377160 }),
    createSteamCover({
        id: 'ME3',
        title: 'Mass Effect 3',
        steamAppId: 1238020,
    }),
    createSteamCover({
        id: 'RDR2',
        title: 'Red Dead Redemption 2',
        steamAppId: 1174180,
    }),
    createSteamCover({
        id: 'SKYRIM',
        title: 'The Elder Scrolls V: Skyrim Special Edition',
        steamAppId: 489830,
    }),
    createSteamCover({
        id: 'DAO',
        title: 'Dragon Age: Origins Ultimate Edition',
        steamAppId: 47810,
    }),
    createNintendoCover({
        id: 'FE3H',
        title: 'Fire Emblem: Three Houses',
        href: 'https://www.nintendo.com/us/store/products/fire-emblem-three-houses-switch/',
        cover: threeHousesCover,
        cover2x: threeHousesCover2x,
    }),
    createSteamCover({
        id: 'ROTR',
        title: 'Rise of the Ronin',
        steamAppId: 1340990,
    }),
    createSteamCover({
        id: 'KOTOR2',
        title: 'Star Wars: Knights of the Old Republic II',
        steamAppId: 208580,
    }),
    createSteamCover({
        id: 'P5R',
        title: 'Persona 5 Royal',
        steamAppId: 1687950,
    }),
];
