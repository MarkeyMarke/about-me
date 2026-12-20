/** A line from an anime or game character, shown as the quote of the day */
export interface FavoriteQuote {
    /** The quote itself, without quotation marks */
    text: string;
    /** Who says it */
    character: string;
    /** The anime or game it's from */
    work: string;
    /** The work's AniList or Steam page, if it has one */
    href?: string;
}
