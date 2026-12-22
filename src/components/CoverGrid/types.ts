export interface CoverCardProps {
    title: string;
    href: string;
    imageSrc: string;
    imageSrcSet: string;
    /** Where the card links to, named in its accessible name */
    siteName: string;
}

/** One card in a cover grid */
export interface Cover extends CoverCardProps {
    id: string;
}
