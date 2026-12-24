import type { ReactNode, Ref } from 'react';
import cn from 'classnames';
import styles from './__styles__/PageSection.module.scss';

/** Props for {@link PageSection} */
interface PageSectionProps {
    /** The section's content, below its title */
    children: ReactNode;
    /** The section's id, which the nav links to as `#id` */
    scrollSpyId: string;
    /** The heading's text, which also names the section for screen readers */
    title: string;
    /** Gives the parent the section, to track which one is on screen */
    sectionRef: Ref<HTMLElement>;
    /** Extra classes for the section */
    className?: string;
    /** The first section is the page's h1; the rest are h2 under it */
    headingLevel?: 1 | 2;
}

/** One of the page's main sections, with a title the nav can link to. */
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
            id={scrollSpyId}
            className={cn(styles.pageSection, className)}
            ref={sectionRef}
            aria-labelledby={headingId}
        >
            <Heading id={headingId} className={styles.pageSectionTitle}>
                {title}
            </Heading>
            <div className={styles.pageSectionContent}>{children}</div>
        </section>
    );
}
