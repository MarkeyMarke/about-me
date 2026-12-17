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
}

function ImageLink({
    href,
    image,
    imageAltText,
    subText = '',
    className,
}: ImageLinkProps) {
    return (
        <div className={cn(styles.imageLinkContainer, className)}>
            <div className={styles.imageLinkBorder}>
                <a href={href} rel="noopener noreferrer" target="_blank">
                    <div className={styles.imageLinkOverlay}>More info</div>
                    <img src={image} alt={imageAltText} />
                </a>
            </div>
            {subText && <span>{subText}</span>}
        </div>
    );
}

export default ImageLink;
