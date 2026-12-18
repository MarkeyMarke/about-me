import type { ReactNode, Ref } from 'react';
import cn from 'classnames';
import styles from './__styles__/PageSection.module.scss';

interface PageSectionProps {
    children: ReactNode;
    scrollSpyId: string;
    title: string;
    sectionRef: Ref<HTMLElement>;
    className?: string;
    /** The first section is the page's h1; the rest are h2 under it */
    headingLevel?: 1 | 2;
}

export function PageSection({
    children,
    title,
    scrollSpyId,
    sectionRef,
    className,
    headingLevel = 2,
}: PageSectionProps) {
    const Heading = headingLevel === 1 ? 'h1' : 'h2';
    const headingId = `${scrollSpyId}-title`;

    return (
        <section
            className={cn(styles.pageSection, className)}
            ref={sectionRef}
            aria-labelledby={headingId}
        >
            <span
                className={styles.pageSectionScrollSpyMarker}
                id={scrollSpyId}
            />
            <Heading id={headingId} className={styles.pageSectionTitle}>
                {title}
            </Heading>
            <div className={styles.pageSectionContent}>{children}</div>
        </section>
    );
}
