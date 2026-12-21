import { useId } from 'react';
import { ImageLink } from '../../ImageLink';
import type { Education } from '../../../types';
import styles from './__styles__/EducationPanel.module.scss';

interface EducationGroupProps {
    label: string;
    items: Education['honors'];
}

/* A labelled list of honors or activities; nothing when it's empty. */
function EducationGroup({ label, items }: EducationGroupProps) {
    const headingId = useId();

    if (items.length === 0) {
        return null;
    }

    return (
        <>
            <h4 id={headingId}>{label}</h4>
            <ul aria-labelledby={headingId}>
                {items.map(({ id, name, description }) => (
                    <li key={id}>
                        <strong>{name}</strong>: <span>{description}</span>
                    </li>
                ))}
            </ul>
        </>
    );
}

interface EducationPanelSectionProps {
    school: Education;
}

export function EducationPanelSection({ school }: EducationPanelSectionProps) {
    const headingId = useId();
    const {
        name,
        href,
        logo,
        logoAltText,
        degree,
        classYear,
        gpa,
        honors,
        activities,
    } = school;

    return (
        // A self-contained entry, named by its heading for screen readers
        <article
            className={styles.educationPanelSection}
            aria-labelledby={headingId}
        >
            <ImageLink href={href} image={logo} imageAltText={logoAltText} />
            <div className={styles.educationPanelSchoolDetails}>
                <h3 id={headingId}>{name}</h3>
                <div className={styles.educationPanelSchoolDescription}>
                    <span>
                        <strong>{degree}</strong>
                    </span>
                    <span>
                        Class of {classYear} · GPA {gpa}
                    </span>
                    <EducationGroup label="Honors" items={honors} />
                    <EducationGroup label="Activities" items={activities} />
                </div>
            </div>
        </article>
    );
}
