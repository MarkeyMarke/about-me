import { useId } from 'react';
import { ImageLink } from '@/components/ImageLink';
import type { Education } from './types';
import { EducationGroup } from './EducationGroup';
import styles from './__styles__/EducationPanel.module.scss';

/** Props for {@link EducationPanelSection} */
interface EducationPanelSectionProps {
    /** The school to show */
    school: Education;
}

/** One school: its logo, the degree, and any honors and activities. */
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
        <article
            className={styles.educationPanelSection}
            aria-labelledby={headingId}
        >
            <ImageLink
                href={href}
                image={logo}
                imageAltText={logoAltText}
                label={name}
            />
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
