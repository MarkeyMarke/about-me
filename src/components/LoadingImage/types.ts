/** Props for `LoadingImage`, and for the image it shows once loaded */
export interface LoadingImageProps {
    /**
     * A promise of the image's URL, the same object on every render. A
     * shimmering stand-in shows until it settles, then the image fades in, or
     * a plain stand-in stays if it resolves to null.
     */
    image: Promise<string | null>;
    /** Describes the image, and names its stand-ins for screen readers */
    alt: string;
    /** Extra classes for the image, so a parent can size it */
    className?: string;
}
