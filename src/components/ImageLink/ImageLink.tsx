import { Suspense, use } from 'react';
import cn from 'classnames';
import styles from './__styles__/ImageLink.module.scss';

type ImageFit = 'logo' | 'photo';

interface ImageLinkProps {
    href: string;
    /**
     * The image's URL, or a promise of one. A promise must be the same object
     * on every render: the circle shimmers until it settles, then the image
     * fades in, or a plain disc shows if it resolves to null.
     */
    image: string | Promise<string | null>;
    imageAltText: string;
    subText?: string;
    /** Extra classes for the outer container, so a parent can place it */
    className?: string;
    /** 'logo' keeps the whole image inside the circle; 'photo' fills it */
    imageFit?: ImageFit;
}

interface PictureProps {
    alt: string;
    fit: ImageFit;
}

function LoadedPicture({
    image,
    alt,
    fit,
}: PictureProps & { image: Promise<string | null> }) {
    const src = use(image);
    if (src === null) {
        return <span role="img" aria-label={alt} className={styles.missing} />;
    }
    return (
        <img
            src={src}
            alt={alt}
            className={cn(fit === 'photo' && styles.photo, styles.fadeIn)}
        />
    );
}

export function ImageLink({
    href,
    image,
    imageAltText,
    subText = '',
    className,
    imageFit = 'logo',
}: ImageLinkProps) {
    return (
        <div className={cn(styles.imageLinkContainer, className)}>
            <div className={styles.imageLinkBorder}>
                <a href={href} rel="noopener noreferrer" target="_blank">
                    <div className={styles.imageLinkOverlay} aria-hidden="true">
                        More info
                    </div>
                    {typeof image === 'string' ? (
                        <img
                            src={image}
                            alt={imageAltText}
                            className={
                                cn(imageFit === 'photo' && styles.photo) ||
                                undefined
                            }
                        />
                    ) : (
                        // Only the picture swaps, so the link keeps focus
                        <Suspense
                            fallback={
                                <span
                                    role="img"
                                    aria-label={imageAltText}
                                    aria-busy="true"
                                    className={styles.loading}
                                />
                            }
                        >
                            <LoadedPicture
                                image={image}
                                alt={imageAltText}
                                fit={imageFit}
                            />
                        </Suspense>
                    )}
                </a>
            </div>
            {subText && <span>{subText}</span>}
        </div>
    );
}
