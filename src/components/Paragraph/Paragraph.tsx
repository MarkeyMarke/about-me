import type { ReactNode } from 'react';
import styles from './__styles__/Paragraph.module.scss';

/** Props for {@link Paragraph} */
interface ParagraphProps {
    /** The text. It goes in a `<p>`, so it can only hold inline content. */
    children: ReactNode;
    /** A heading above the box */
    title?: string;
    /** One level below the section's heading */
    headingLevel?: 2 | 3;
}

/** Text in a raised box, with an optional heading. */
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
