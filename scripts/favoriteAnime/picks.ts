import type { PickTab } from './types.ts';

/**
 * The shows in each tab, by AniList ID. Edit this list, then run
 * `npm run anime:update` to rebuild src/constants/data/favoriteAnime.ts. Each tab
 * needs exactly 10 picks. `title` replaces AniList's title on the card, for
 * series names shorter than the season the cover comes from.
 */
export const ANIME_PICKS: readonly PickTab[] = [
    {
        id: 'anime-sports-music',
        label: 'Sports & Music',
        genres: ['Sports', 'Music'],
        picks: [
            { anilistId: 20665, title: 'Your Lie in April' },
            { anilistId: 137822, title: 'Blue Lock' },
            { anilistId: 11771 },
            { anilistId: 263 },
            { anilistId: 12531 },
            { anilistId: 21460, title: 'Sound! Euphonium' },
            { anilistId: 106625, title: 'Haikyu!!' },
            { anilistId: 100922 },
            { anilistId: 98005 },
            { anilistId: 100401 },
        ],
    },
    {
        id: 'anime-psychological-thriller',
        label: 'Psychological & Thriller',
        genres: ['Psychological', 'Thriller'],
        picks: [
            { anilistId: 9253 },
            { anilistId: 9756 },
            { anilistId: 17074, title: 'Monogatari Series' },
            { anilistId: 21400, title: 'Kizumonogatari' },
            { anilistId: 1535 },
            { anilistId: 101759 },
            { anilistId: 1575 },
            { anilistId: 10620 },
            { anilistId: 13601, title: 'Psycho-Pass' },
            { anilistId: 21234 },
        ],
    },
    {
        id: 'anime-drama',
        label: 'Drama',
        genres: ['Drama'],
        picks: [
            { anilistId: 20954 },
            { anilistId: 99750 },
            { anilistId: 18195 },
            { anilistId: 21519 },
            { anilistId: 578 },
            { anilistId: 106286 },
            { anilistId: 113596 },
            { anilistId: 166531, title: 'Oshi no Ko' },
            { anilistId: 174788, title: 'Look Back' },
            { anilistId: 98478, title: 'March Comes in Like a Lion' },
        ],
    },
    {
        id: 'anime-romance-comedy',
        label: 'Romance & Comedy',
        genres: ['Romance', 'Comedy'],
        picks: [
            { anilistId: 101291 },
            { anilistId: 20698, title: 'My Teen Romantic Comedy SNAFU' },
            { anilistId: 181444 },
            { anilistId: 153152 },
            {
                anilistId: 21180,
                title: 'Saekano: How to Raise a Boring Girlfriend',
            },
            { anilistId: 98762, title: 'Love, Chunibyo & Other Delusions' },
            { anilistId: 210031, title: 'You and I Are Polar Opposites' },
            { anilistId: 202269 },
            { anilistId: 101921 },
            { anilistId: 154768, title: 'My Dress-Up Darling' },
        ],
    },
    {
        id: 'anime-fantasy-adventure',
        label: 'Fantasy & Adventure',
        genres: ['Fantasy', 'Adventure'],
        picks: [
            { anilistId: 21355, title: 'Re:Zero' },
            { anilistId: 154587, title: "Frieren: Beyond Journey's End" },
            { anilistId: 108465 },
            { anilistId: 101348 },
            { anilistId: 97986 },
            { anilistId: 18153 },
            { anilistId: 151970 },
            { anilistId: 21718, title: "Fate/stay night: Heaven's Feel" },
            { anilistId: 21394 },
            { anilistId: 97768 },
        ],
    },
    {
        id: 'anime-action',
        label: 'Action',
        genres: ['Action'],
        picks: [
            { anilistId: 16498 },
            { anilistId: 20605 },
            { anilistId: 145064, title: 'Jujutsu Kaisen' },
            { anilistId: 101338, title: 'Mob Psycho 100' },
            { anilistId: 102883, title: "JoJo's Bizarre Adventure" },
            { anilistId: 205 },
            { anilistId: 171627, title: 'Chainsaw Man: Reze Arc' },
            { anilistId: 185660, title: 'Dan Da Dan' },
            { anilistId: 11061, title: 'Hunter x Hunter' },
            { anilistId: 120377 },
        ],
    },
];
