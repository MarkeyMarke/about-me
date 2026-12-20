import cn from 'classnames';
import styles from './__styles__/ImageLink.module.scss';

interface ImageLinkProps {
    href: string;
    /** The image's URL. Leave it out while it isn't known yet. */
    image?: string;
    imageAltText: string;
    subText?: string;
    /** Extra classes for the outer container, so a parent can place it */
    className?: string;
    /** 'logo' keeps the whole image inside the circle; 'photo' fills it */
    imageFit?: 'logo' | 'photo';
    /**
     * 'loading' shimmers the circle and keeps the image hidden until it has
     * loaded; 'missing' shows a plain disc instead of the image.
     */
    imageStatus?: 'ready' | 'loading' | 'missing';
    onImageLoad?: () => void;
    onImageError?: () => void;
}

export function ImageLink({
    href,
    image,
    imageAltText,
    subText = '',
    className,
    imageFit = 'logo',
    imageStatus = 'ready',
    onImageLoad,
    onImageError,
}: ImageLinkProps) {
    const showImage = image !== undefined && imageStatus !== 'missing';

    return (
        <div className={cn(styles.imageLinkContainer, className)}>
            <div
                className={cn(
                    styles.imageLinkBorder,
                    imageStatus === 'loading' && styles.loading,
                    imageStatus === 'missing' && styles.missing,
                )}
            >
                <a href={href} rel="noopener noreferrer" target="_blank">
                    <div className={styles.imageLinkOverlay} aria-hidden="true">
                        More info
                    </div>
                    {showImage ? (
                        <img
                            src={image}
                            alt={imageAltText}
                            className={
                                cn(
                                    imageFit === 'photo' && styles.photo,
                                    imageStatus === 'loading' && styles.waiting,
                                ) || undefined
                            }
                            onLoad={onImageLoad}
                            onError={onImageError}
                        />
                    ) : (
                        // Names the link while there's no image to carry the alt text
                        <span role="img" aria-label={imageAltText} />
                    )}
                </a>
            </div>
            {subText && <span>{subText}</span>}
        </div>
    );
}
