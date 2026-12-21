import { use } from 'react';
import cn from 'classnames';
import type { LoadingImageProps } from './types';
import styles from './__styles__/LoadingImage.module.scss';

/** The image once its URL has loaded, or a plain stand-in when there's none */
export function LoadedImage({ image, alt, className }: LoadingImageProps) {
    const src = use(image);
    if (src === null) {
        return <span role="img" aria-label={alt} className={styles.missing} />;
    }
    return <img src={src} alt={alt} className={cn(className, styles.fadeIn)} />;
}
