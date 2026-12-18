import type { ReactNode } from 'react';
import styles from './__styles__/Paragraph.module.scss';

interface ParagraphProps {
    children: ReactNode;
    title?: string;
    /** One level below the section's heading */
    headingLevel?: 2 | 3;
}

export function Paragraph({
    children,
    title = '',
    headingLevel = 3,
}: ParagraphProps) {
    const Heading = headingLevel === 2 ? 'h2' : 'h3';

    return (
        <>
            {title && (
                <Heading className={styles.paragraphTitle}>{title}</Heading>
            )}
            <div className={styles.paragraph}>
                <p>{children}</p>
            </div>
        </>
    );
}
