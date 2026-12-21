import { Suspense } from 'react';
import { LoadedText } from './LoadedText';
import type { LoadingTextProps } from './types';
import styles from './__styles__/LoadingText.module.scss';

/**
 * Inline text that depends on data still loading. Until the promise settles,
 * the placeholder shows as shimmering bars, hidden from screen readers and the
 * keyboard, with "Loading" announced instead. Then the text fades in once.
 */
export function LoadingText<T>({
    data,
    placeholder,
    children,
}: LoadingTextProps<T>) {
    return (
        <Suspense
            fallback={
                <span aria-busy="true">
                    <span
                        className={styles.placeholder}
                        aria-hidden="true"
                        inert
                    >
                        {placeholder}
                    </span>
                    <span className="visually-hidden">Loading</span>
                </span>
            }
        >
            <LoadedText data={data}>{children}</LoadedText>
        </Suspense>
    );
}
