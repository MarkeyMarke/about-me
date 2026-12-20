import type { FavoriteQuote } from '../../types';
import { getAniListAnimeUrl } from '../../services/anilist';
import { getSteamStoreUrl } from '../../services/steam';

/*
    The longest a quote's text and its credit ("Character, Work") may be.

    These caps are an agreed design decision, not arbitrary numbers. The quote
    box has a fixed height so it never jumps when the quote changes, and that
    height is sized for exactly these caps: see $reserved-height-narrow and
    $reserved-height-wide in
    src/components/Sections/WelcomeSection/__styles__/QuoteOfTheDay.module.scss.

    Raising a cap means re-measuring both heights in a browser with a
    worst-case sample (a sentence as long as the text cap, and a credit as
    long as the credit cap) at the narrowest width of each layout (320px for
    the narrow one; 900px and 1200px for the wide one), then updating both
    together. A quote that's too long should be shortened or left out,
    not fixed by raising the cap.
*/
export const MAX_QUOTE_LENGTH = 160;
export const MAX_QUOTE_CREDIT_LENGTH = 60;

/*
    Quotes for the quote of the day, from anime and games Mark likes.
    To add one: keep it SFW, within the caps above, and at most two per work.
    Leave out lines that could read, out of context, like Mark's own mean or
    selfish view. Adding or removing a quote reshuffles the daily order.
*/
export const FAVORITE_QUOTES: readonly FavoriteQuote[] = [
    {
        text: 'Youth is a lie, and it is evil.',
        character: 'Hachiman Hikigaya',
        work: 'My Teen Romantic Comedy SNAFU',
        href: getAniListAnimeUrl(20698),
    },
    {
        text: "Maybe there's only a dark road up ahead. But you still have to believe and keep going. Believe that the stars will light your path, even a little bit.",
        character: 'Kaori Miyazono',
        work: 'Your Lie in April',
        href: getAniListAnimeUrl(20665),
    },
    {
        text: "No one knows what the future holds. That's why its potential is infinite.",
        character: 'Rintaro Okabe',
        work: 'Steins;Gate',
        href: getAniListAnimeUrl(9253),
    },
    {
        text: "I don't know everything. I only know what I know.",
        character: 'Tsubasa Hanekawa',
        work: 'Monogatari Series',
        href: getAniListAnimeUrl(17074),
    },
    {
        text: "You should enjoy the little detours to the fullest. Because that's where you'll find the things more important than what you want.",
        character: 'Ging Freecss',
        work: 'Hunter x Hunter',
        href: getAniListAnimeUrl(11061),
    },
    {
        text: 'Talent is something you make bloom, instinct is something you polish.',
        character: 'Tooru Oikawa',
        work: 'Haikyu!!',
        href: getAniListAnimeUrl(106625),
    },
    {
        text: "When things go south, it's okay to run away!",
        character: 'Reigen Arataka',
        work: 'Mob Psycho 100',
        href: getAniListAnimeUrl(101338),
    },
    {
        text: 'I have no enemies.',
        character: 'Thorfinn',
        work: 'Vinland Saga',
        href: getAniListAnimeUrl(101348),
    },
    {
        text: 'Throughout heaven and earth, I alone am the honored one.',
        character: 'Satoru Gojo',
        work: 'Jujutsu Kaisen',
        href: getAniListAnimeUrl(145064),
    },
    {
        text: "Are you the strongest because you're Satoru Gojo, or are you Satoru Gojo because you're the strongest?",
        character: 'Suguru Geto',
        work: 'Jujutsu Kaisen',
        href: getAniListAnimeUrl(145064),
    },
    {
        text: "If you win, you live. If you lose, you die. If you don't fight, you can't win!",
        character: 'Eren Yeager',
        work: 'Attack on Titan',
        href: getAniListAnimeUrl(16498),
    },
    {
        text: 'Explosion!',
        character: 'Megumin',
        work: 'KonoSuba',
        href: getAniListAnimeUrl(21202),
    },
    {
        text: "If the king doesn't move, then his subjects won't follow.",
        character: 'Lelouch Lamperouge',
        work: 'Code Geass',
        href: getAniListAnimeUrl(1575),
    },
    {
        text: 'I am justice!',
        character: 'Light Yagami',
        work: 'Death Note',
        href: getAniListAnimeUrl(1535),
    },
    {
        text: 'People need help, and I cannot turn my back on those right in front of me.',
        character: 'Himmel',
        work: "Frieren: Beyond Journey's End",
        href: getAniListAnimeUrl(154587),
    },
    {
        text: "Wherever you are in the world, I'll search for you.",
        character: 'Taki Tachibana',
        work: 'Your Name.',
        href: getAniListAnimeUrl(21519),
    },
    {
        text: "I wanted to tell you... that I'm sorry. For everything.",
        character: 'Shoya Ishida',
        work: 'A Silent Voice',
        href: getAniListAnimeUrl(20954),
    },
    {
        text: "I don't like expending more effort than I have to.",
        character: 'Kiyotaka Ayanokōji',
        work: 'Classroom of the Elite',
        href: getAniListAnimeUrl(98659),
    },
    {
        text: 'Being alone is not synonymous with being lonely.',
        character: 'Suzune Horikita',
        work: 'Classroom of the Elite',
        href: getAniListAnimeUrl(98659),
    },
    {
        text: 'Honor died on the beach.',
        character: 'Jin Sakai',
        work: 'Ghost of Tsushima',
        href: getSteamStoreUrl(2215430),
    },
    {
        text: 'Had to be me. Someone else might have gotten it wrong.',
        character: 'Mordin Solus',
        work: 'Mass Effect 3',
        href: getSteamStoreUrl(1238020),
    },
    {
        text: "We're thieves in a world that don't want us no more.",
        character: 'Arthur Morgan',
        work: 'Red Dead Redemption 2',
        href: getSteamStoreUrl(1174180),
    },
    {
        text: 'I used to be an adventurer like you, then I took an arrow in the knee.',
        character: 'Guard',
        work: 'The Elder Scrolls V: Skyrim',
        href: getSteamStoreUrl(489830),
    },
    {
        text: 'War. War never changes.',
        character: 'Sole Survivor',
        work: 'Fallout 4',
        href: getSteamStoreUrl(377160),
    },
    {
        text: 'For those who come after.',
        character: 'Gustave',
        work: 'Clair Obscur: Expedition 33',
        href: getSteamStoreUrl(1903340),
    },
    {
        text: 'Looking cool, Joker!',
        character: 'Morgana',
        work: 'Persona 5 Royal',
        href: getSteamStoreUrl(1687950),
    },
    {
        text: 'Apathy is death.',
        character: 'Kreia',
        work: 'Star Wars: Knights of the Old Republic II',
        href: getSteamStoreUrl(208580),
    },
    {
        text: "Wind's howling.",
        character: 'Geralt of Rivia',
        work: 'The Witcher 3: Wild Hunt',
        href: getSteamStoreUrl(292030),
    },
];
