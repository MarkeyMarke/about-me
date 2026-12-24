import type { ReactNode } from 'react';

/** Props for `LoadingText`, where `T` is the type of the loaded data */
export interface LoadingTextProps<T> {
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
