import type { ReactNode } from 'react';
import styles from './__styles__/Paragraph.module.scss';

interface ParagraphProps {
    children: ReactNode;
    title?: string;
}

function Paragraph({ children, title = '' }: ParagraphProps) {
    return (
        <>
            {title && <h1 className={styles.paragraphTitle}>{title}</h1>}
            <div className={styles.paragraph}>
                <p>{children}</p>
            </div>
        </>
    );
}

export default Paragraph;
