import cn from 'classnames';
import { LoadingImage } from '@/components/LoadingImage';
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
    /**
     * Where the link goes. The link reads as "More info: <label>", starting
     * with the words shown on hover so voice control users can say them.
     */
    label: string;
    subText?: string;
    /** Extra classes for the outer container, so a parent can place it */
    className?: string;
    /** 'logo' keeps the whole image inside the circle; 'photo' fills it */
    imageFit?: ImageFit;
}

export function ImageLink({
    href,
    image,
    imageAltText,
    label,
    subText = '',
    className,
    imageFit = 'logo',
}: ImageLinkProps) {
    return (
        <div className={cn(styles.imageLinkContainer, className)}>
            <div className={styles.imageLinkBorder}>
                <a
                    href={href}
                    rel="noopener noreferrer"
                    target="_blank"
                    aria-label={`More info: ${label}`}
                >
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
                        <LoadingImage
                            image={image}
                            alt={imageAltText}
                            className={
                                imageFit === 'photo' ? styles.photo : undefined
                            }
                        />
                    )}
                </a>
            </div>
            {subText && <span>{subText}</span>}
        </div>
    );
}
