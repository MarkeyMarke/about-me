import { use } from 'react';
import type { LoadingTextProps } from './types';
import styles from './__styles__/LoadingText.module.scss';

/** The text once its data has loaded, fading in */
export function LoadedText<T>({
    data,
    children,
}: Pick<LoadingTextProps<T>, 'data' | 'children'>) {
    return <span className={styles.loaded}>{children(use(data))}</span>;
}
