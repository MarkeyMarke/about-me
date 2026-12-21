import { Suspense } from 'react';
import { LoadedImage } from './LoadedImage';
import type { LoadingImageProps } from './types';
import styles from './__styles__/LoadingImage.module.scss';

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
