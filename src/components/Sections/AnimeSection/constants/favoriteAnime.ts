// Updated by hand: see .claude/skills/update-page-data/SKILL.md for where each value comes from and the rules to keep.
import type { AnimeStats } from '../../../../types';
import type { AnimeTab } from '../types';
import savedAvatar from '../../../../images/anilistAvatar.png';

/** Mark's AniList avatar, saved into the project as the fallback */
export const SAVED_AVATAR_SRC = savedAvatar;

/** The AniList address the saved avatar was downloaded from */
export const SAVED_AVATAR_SOURCE_URL =
    'https://s4.anilist.co/file/anilistcdn/user/avatar/large/b259906-dwhMKhGZaaAx.png';

/** Shown when the live statistics can't be loaded */
export const ANIME_STATS_FALLBACK: AnimeStats = {
    count: 820,
    episodesWatched: 9715,
    minutesWatched: 238023,
};

export const FAVORITE_ANIME_TABS: readonly AnimeTab[] = [
    {
        id: 'anime-sports-music',
        label: 'Sports & Music',
        anime: [
            {
                anilistId: 20665,
                title: 'Your Lie in April',
                coverUrl:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx20665-TLgkL8T8IRFd.png',
                coverUrl2x:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx20665-TLgkL8T8IRFd.png',
            },
            {
                anilistId: 137822,
                title: 'Blue Lock',
                coverUrl:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx137822-U8naszP96vzC.png',
                coverUrl2x:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx137822-U8naszP96vzC.png',
            },
            {
                anilistId: 11771,
                title: "Kuroko's Basketball",
                coverUrl:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx11771-uvr44RAwRxPw.jpg',
                coverUrl2x:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx11771-uvr44RAwRxPw.jpg',
            },
            {
                anilistId: 263,
                title: 'Hajime no Ippo: The Fighting!',
                coverUrl:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx263-ivVyn9xAgwSZ.png',
                coverUrl2x:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx263-ivVyn9xAgwSZ.png',
            },
            {
                anilistId: 12531,
                title: 'Kids on the Slope',
                coverUrl:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx12531-m8q2U1lA6V90.jpg',
                coverUrl2x:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx12531-m8q2U1lA6V90.jpg',
            },
            {
                anilistId: 21460,
                title: 'Sound! Euphonium',
                coverUrl:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx21460-B52Z2pICE11i.png',
                coverUrl2x:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx21460-B52Z2pICE11i.png',
            },
            {
                anilistId: 106625,
                title: 'Haikyu!!',
                coverUrl:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx106625-UR22wB2NuNVi.png',
                coverUrl2x:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx106625-UR22wB2NuNVi.png',
            },
            {
                anilistId: 100922,
                title: 'Grand Blue Dreaming',
                coverUrl:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx100922-uxEhaCsqMMp3.png',
                coverUrl2x:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx100922-uxEhaCsqMMp3.png',
            },
            {
                anilistId: 98005,
                title: 'Welcome to the Ballroom',
                coverUrl:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx98005-kwoBQIEeXa8J.png',
                coverUrl2x:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx98005-kwoBQIEeXa8J.png',
            },
            {
                anilistId: 100401,
                title: 'Forest of Piano',
                coverUrl:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/nx100401-frKNiXOnRKdu.jpg',
                coverUrl2x:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/nx100401-frKNiXOnRKdu.jpg',
            },
        ],
    },
    {
        id: 'anime-psychological-thriller',
        label: 'Psychological & Thriller',
        anime: [
            {
                anilistId: 9253,
                title: 'Steins;Gate',
                coverUrl:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx9253-tIUXF2gfU8Sg.jpg',
                coverUrl2x:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx9253-tIUXF2gfU8Sg.jpg',
            },
            {
                anilistId: 9756,
                title: 'Puella Magi Madoka Magica',
                coverUrl:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx9756-QnUGwlwwnsuN.jpg',
                coverUrl2x:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx9756-QnUGwlwwnsuN.jpg',
            },
            {
                anilistId: 17074,
                title: 'Monogatari Series',
                coverUrl:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx17074-xMhVAZsEDH66.png',
                coverUrl2x:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx17074-xMhVAZsEDH66.png',
            },
            {
                anilistId: 21400,
                title: 'Kizumonogatari',
                coverUrl:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx21400-38ykNo3j4xXo.png',
                coverUrl2x:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx21400-38ykNo3j4xXo.png',
            },
            {
                anilistId: 1535,
                title: 'Death Note',
                coverUrl:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx1535-kUgkcrfOrkUM.jpg',
                coverUrl2x:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx1535-kUgkcrfOrkUM.jpg',
            },
            {
                anilistId: 101759,
                title: 'The Promised Neverland',
                coverUrl:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx101759-8UR7r9MNVpz2.jpg',
                coverUrl2x:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx101759-8UR7r9MNVpz2.jpg',
            },
            {
                anilistId: 1575,
                title: 'Code Geass: Lelouch of the Rebellion',
                coverUrl:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx1575-hsmWM2ydNm1m.jpg',
                coverUrl2x:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx1575-hsmWM2ydNm1m.jpg',
            },
            {
                anilistId: 10620,
                title: 'The Future Diary',
                coverUrl:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx10620-dUZeNej0W4QN.png',
                coverUrl2x:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx10620-dUZeNej0W4QN.png',
            },
            {
                anilistId: 13601,
                title: 'Psycho-Pass',
                coverUrl:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx13601-i42VFuHpqEOJ.jpg',
                coverUrl2x:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx13601-i42VFuHpqEOJ.jpg',
            },
            {
                anilistId: 21234,
                title: 'ERASED',
                coverUrl:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx21234-XmqW39aQ9o7O.jpg',
                coverUrl2x:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx21234-XmqW39aQ9o7O.jpg',
            },
        ],
    },
    {
        id: 'anime-drama',
        label: 'Drama',
        anime: [
            {
                anilistId: 20954,
                title: 'A Silent Voice',
                coverUrl:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx20954-sYRfE5jQRtSB.jpg',
                coverUrl2x:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx20954-sYRfE5jQRtSB.jpg',
            },
            {
                anilistId: 99750,
                title: 'I Want to Eat Your Pancreas',
                coverUrl:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx99750-pNyly9d3MEgV.jpg',
                coverUrl2x:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx99750-pNyly9d3MEgV.jpg',
            },
            {
                anilistId: 18195,
                title: 'Little Busters! Refrain',
                coverUrl:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx18195-r62KJesiZQWb.png',
                coverUrl2x:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx18195-r62KJesiZQWb.png',
            },
            {
                anilistId: 21519,
                title: 'Your Name.',
                coverUrl:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx21519-SUo3ZQuCbYhJ.png',
                coverUrl2x:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx21519-SUo3ZQuCbYhJ.png',
            },
            {
                anilistId: 578,
                title: 'Grave of the Fireflies',
                coverUrl:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx578-vU6XcOlb1XFU.jpg',
                coverUrl2x:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx578-vU6XcOlb1XFU.jpg',
            },
            {
                anilistId: 106286,
                title: 'Weathering With You',
                coverUrl:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx106286-5COcpd0J9VbL.png',
                coverUrl2x:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx106286-5COcpd0J9VbL.png',
            },
            {
                anilistId: 113596,
                title: 'Josee, the Tiger and the Fish',
                coverUrl:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx113596-LKA0bYJGjLnB.jpg',
                coverUrl2x:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx113596-LKA0bYJGjLnB.jpg',
            },
            {
                anilistId: 166531,
                title: 'Oshi no Ko',
                coverUrl:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx166531-dAL5MsqDHUkj.jpg',
                coverUrl2x:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx166531-dAL5MsqDHUkj.jpg',
            },
            {
                anilistId: 174788,
                title: 'Look Back',
                coverUrl:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx174788-9LsUnn0oEppv.jpg',
                coverUrl2x:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx174788-9LsUnn0oEppv.jpg',
            },
            {
                anilistId: 98478,
                title: 'March Comes in Like a Lion',
                coverUrl:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx98478-Yua5iL9zbrji.jpg',
                coverUrl2x:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx98478-Yua5iL9zbrji.jpg',
            },
        ],
    },
    {
        id: 'anime-romance-comedy',
        label: 'Romance & Comedy',
        anime: [
            {
                anilistId: 101291,
                title: 'Rascal Does Not Dream of Bunny Girl Senpai',
                coverUrl:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx101291-wfEdgPqtfU0l.jpg',
                coverUrl2x:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx101291-wfEdgPqtfU0l.jpg',
            },
            {
                anilistId: 20698,
                title: 'My Teen Romantic Comedy SNAFU',
                coverUrl:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx20698-YZIYor2zW3Ta.png',
                coverUrl2x:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx20698-YZIYor2zW3Ta.png',
            },
            {
                anilistId: 181444,
                title: 'The Fragrant Flower Blooms With Dignity',
                coverUrl:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx181444-Ut9DDUZdfHwg.jpg',
                coverUrl2x:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx181444-Ut9DDUZdfHwg.jpg',
            },
            {
                anilistId: 153152,
                title: 'The Dangers in My Heart',
                coverUrl:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx153152-Xnwmx7wuoIWV.jpg',
                coverUrl2x:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx153152-Xnwmx7wuoIWV.jpg',
            },
            {
                anilistId: 21180,
                title: 'Saekano: How to Raise a Boring Girlfriend',
                coverUrl:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/nx21180-6ob7MFdjttYe.jpg',
                coverUrl2x:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/nx21180-6ob7MFdjttYe.jpg',
            },
            {
                anilistId: 98762,
                title: 'Love, Chunibyo & Other Delusions',
                coverUrl:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx98762-ofC7Eqsm2KcD.jpg',
                coverUrl2x:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx98762-ofC7Eqsm2KcD.jpg',
            },
            {
                anilistId: 210031,
                title: 'You and I Are Polar Opposites',
                coverUrl:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx210031-TppgcHZh46LY.jpg',
                coverUrl2x:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx210031-TppgcHZh46LY.jpg',
            },
            {
                anilistId: 202269,
                title: 'Love Unseen Beneath the Clear Night Sky',
                coverUrl:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx202269-7KNj8s2fSsJJ.jpg',
                coverUrl2x:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx202269-7KNj8s2fSsJJ.jpg',
            },
            {
                anilistId: 101921,
                title: 'Kaguya-sama: Love is War',
                coverUrl:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx101921-ufrjLzhSz7L1.jpg',
                coverUrl2x:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx101921-ufrjLzhSz7L1.jpg',
            },
            {
                anilistId: 154768,
                title: 'My Dress-Up Darling',
                coverUrl:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx154768-DHHvNd4MjV1p.jpg',
                coverUrl2x:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx154768-DHHvNd4MjV1p.jpg',
            },
        ],
    },
    {
        id: 'anime-fantasy-adventure',
        label: 'Fantasy & Adventure',
        anime: [
            {
                anilistId: 21355,
                title: 'Re:Zero',
                coverUrl:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx21355-wRVUrGxpvIQQ.jpg',
                coverUrl2x:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx21355-wRVUrGxpvIQQ.jpg',
            },
            {
                anilistId: 154587,
                title: "Frieren: Beyond Journey's End",
                coverUrl:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx154587-qQTzQnEJJ3oB.jpg',
                coverUrl2x:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx154587-qQTzQnEJJ3oB.jpg',
            },
            {
                anilistId: 108465,
                title: 'Mushoku Tensei: Jobless Reincarnation',
                coverUrl:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx108465-1ANspF1EWyFx.jpg',
                coverUrl2x:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx108465-1ANspF1EWyFx.jpg',
            },
            {
                anilistId: 101348,
                title: 'Vinland Saga',
                coverUrl:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx101348-2fhDFPCuMNiz.jpg',
                coverUrl2x:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx101348-2fhDFPCuMNiz.jpg',
            },
            {
                anilistId: 97986,
                title: 'Made in Abyss',
                coverUrl:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx97986-TQ7dCgbS3y5s.jpg',
                coverUrl2x:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx97986-TQ7dCgbS3y5s.jpg',
            },
            {
                anilistId: 18153,
                title: 'Beyond the Boundary',
                coverUrl:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx18153-oDqA9zQzQPOq.png',
                coverUrl2x:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx18153-oDqA9zQzQPOq.png',
            },
            {
                anilistId: 151970,
                title: 'Shangri-La Frontier',
                coverUrl:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx151970-xtIx3VqEk02X.jpg',
                coverUrl2x:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx151970-xtIx3VqEk02X.jpg',
            },
            {
                anilistId: 21718,
                title: "Fate/stay night: Heaven's Feel",
                coverUrl:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx21718-Hjj26Sapx1bd.jpg',
                coverUrl2x:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx21718-Hjj26Sapx1bd.jpg',
            },
            {
                anilistId: 21394,
                title: 'Magi: Adventure of Sinbad',
                coverUrl:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx21394-yauvzIHGAoZv.jpg',
                coverUrl2x:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx21394-yauvzIHGAoZv.jpg',
            },
            {
                anilistId: 97768,
                title: 'Record of Grancrest War',
                coverUrl:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx97768-atbPjYJNXnIo.jpg',
                coverUrl2x:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx97768-atbPjYJNXnIo.jpg',
            },
        ],
    },
    {
        id: 'anime-action',
        label: 'Action',
        anime: [
            {
                anilistId: 16498,
                title: 'Attack on Titan',
                coverUrl:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx16498-buvcRTBx4NSm.jpg',
                coverUrl2x:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx16498-buvcRTBx4NSm.jpg',
            },
            {
                anilistId: 20605,
                title: 'Tokyo Ghoul',
                coverUrl:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/b20605-k665mVkSug8D.jpg',
                coverUrl2x:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/b20605-k665mVkSug8D.jpg',
            },
            {
                anilistId: 145064,
                title: 'Jujutsu Kaisen',
                coverUrl:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx145064-hSNRJM03pvv1.jpg',
                coverUrl2x:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx145064-hSNRJM03pvv1.jpg',
            },
            {
                anilistId: 101338,
                title: 'Mob Psycho 100',
                coverUrl:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx101338-rokVscjRYzdP.jpg',
                coverUrl2x:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx101338-rokVscjRYzdP.jpg',
            },
            {
                anilistId: 102883,
                title: "JoJo's Bizarre Adventure",
                coverUrl:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx102883-S9KzdMJhDswJ.png',
                coverUrl2x:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx102883-S9KzdMJhDswJ.png',
            },
            {
                anilistId: 205,
                title: 'Samurai Champloo',
                coverUrl:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx205-7tHVFu6dPBm9.png',
                coverUrl2x:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx205-7tHVFu6dPBm9.png',
            },
            {
                anilistId: 171627,
                title: 'Chainsaw Man: Reze Arc',
                coverUrl:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx171627-ZN9D7P46yHnw.png',
                coverUrl2x:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx171627-ZN9D7P46yHnw.png',
            },
            {
                anilistId: 185660,
                title: 'Dan Da Dan',
                coverUrl:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx185660-uB8RUMBGovGr.jpg',
                coverUrl2x:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx185660-uB8RUMBGovGr.jpg',
            },
            {
                anilistId: 11061,
                title: 'Hunter x Hunter',
                coverUrl:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx11061-y5gsT1hoHuHw.png',
                coverUrl2x:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx11061-y5gsT1hoHuHw.png',
            },
            {
                anilistId: 120377,
                title: 'Cyberpunk: Edgerunners',
                coverUrl:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx120377-ayZPoxiWt4Li.jpg',
                coverUrl2x:
                    'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx120377-ayZPoxiWt4Li.jpg',
            },
        ],
    },
];
