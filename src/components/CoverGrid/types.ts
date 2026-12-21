export interface CoverCardProps {
    title: string;
    href: string;
    imageSrc: string;
    imageSrcSet: string;
}

/** One card in a cover grid */
export interface Cover extends CoverCardProps {
    id: string;
}
