import { Suspense, use, type ReactNode } from 'react';
import styles from './__styles__/LoadingText.module.scss';

interface LoadingTextProps<T> {
    /** The data the text needs. Must be the same promise on every render. */
    data: Promise<T>;
    /**
     * Text like the real text, shown as shimmering bars until the data
     * arrives. The closer its length, the less moves when the text appears.
     */
    placeholder: ReactNode;
    /** Renders the text from the data */
    children: (value: T) => ReactNode;
}

function LoadedText<T>({
    data,
    children,
}: Pick<LoadingTextProps<T>, 'data' | 'children'>) {
    return <span className={styles.loaded}>{children(use(data))}</span>;
}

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
