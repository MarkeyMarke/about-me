/** What a cover card shows and where it links */
export interface CoverCardProps {
    /** The name of the game or show, displayed over the cover on hover */
    title: string;
    /** The page the card opens, in a new tab */
    href: string;
    /** The cover's URL, a portrait picture with a 2:3 shape */
    imageSrc: string;
    /** The cover at 1x and 2x, in the `srcset` format */
    imageSrcSet: string;
    /** The site the card links to, named in its accessible name */
    siteName: string;
}

/** One card in a cover grid */
export interface Cover extends CoverCardProps {
    /** Unique within its grid */
    id: string;
}
