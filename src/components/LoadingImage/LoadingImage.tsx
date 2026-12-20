import { Suspense, use } from 'react';
import cn from 'classnames';
import styles from './__styles__/LoadingImage.module.scss';

interface LoadingImageProps {
    /**
     * A promise of the image's URL, the same object on every render. A
     * shimmering stand-in shows until it settles, then the image fades in, or
     * a plain stand-in stays if it resolves to null.
     */
    image: Promise<string | null>;
    alt: string;
    /** Extra classes for the image, so a parent can size it */
    className?: string;
}

function LoadedImage({ image, alt, className }: LoadingImageProps) {
    const src = use(image);
    if (src === null) {
        return <span role="img" aria-label={alt} className={styles.missing} />;
    }
    return <img src={src} alt={alt} className={cn(className, styles.fadeIn)} />;
}

/** An image that loads in the background; its stand-ins fill the parent. */
export function LoadingImage({ image, alt, className }: LoadingImageProps) {
    return (
        <Suspense
            fallback={
                <span
                    role="img"
                    aria-label={alt}
                    aria-busy="true"
                    className={styles.loading}
                />
            }
        >
            <LoadedImage image={image} alt={alt} className={className} />
        </Suspense>
    );
}
