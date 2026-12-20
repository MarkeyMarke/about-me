import cn from 'classnames';
import styles from './__styles__/ImageLink.module.scss';

interface ImageLinkProps {
    href: string;
    /** The image's URL */
    image: string;
    imageAltText: string;
    subText?: string;
    /** Extra classes for the outer container, so a parent can place it */
    className?: string;
    /** 'logo' keeps the whole image inside the circle; 'photo' fills it */
    imageFit?: 'logo' | 'photo';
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
                    <img
                        src={image}
                        alt={imageAltText}
                        className={cn(imageFit === 'photo' && styles.photo)}
                    />
                </a>
            </div>
            {subText && <span>{subText}</span>}
        </div>
    );
}
