import type { ReactNode, Ref } from 'react';
import cn from 'classnames';
import styles from './__styles__/PageSection.module.scss';

interface PageSectionProps {
    children: ReactNode;
    scrollSpyId: string;
    title: string;
    sectionRef: Ref<HTMLElement>;
    className?: string;
}

function PageSection({
    children,
    title,
    scrollSpyId,
    sectionRef,
    className,
}: PageSectionProps) {
    return (
        <section className={cn(styles.pageSection, className)} ref={sectionRef}>
            <span
                className={styles.pageSectionScrollSpyMarker}
                id={scrollSpyId}
            />
            <h1 className={styles.pageSectionTitle}>{title}</h1>
            <div className={styles.pageSectionContent}>{children}</div>
        </section>
    );
}

export default PageSection;
