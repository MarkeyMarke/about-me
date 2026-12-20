import { useId } from 'react';
import { ImageLink } from '../../ImageLink';
import { getStringHashCode } from '../../../services/hash';
import type { WorkExperience } from '../../../types';
import styles from './__styles__/WorkPanel.module.scss';

interface WorkPanelSectionProps {
    job: WorkExperience;
}

export function WorkPanelSection({ job }: WorkPanelSectionProps) {
    const headingId = useId();
    const { company, href, logo, logoAltText, description, role, dates } = job;

    return (
        // A self-contained entry, named by its heading for screen readers
        <article
            className={styles.workPanelSection}
            aria-labelledby={headingId}
        >
            <ImageLink href={href} image={logo} imageAltText={logoAltText} />
            <div className={styles.workPanelCompanyDetails}>
                <h3 id={headingId}>{company}</h3>
                <p>{description}</p>
                <div className={styles.workPanelCompanyRoleDetails}>
                    <span>
                        <strong>{role}</strong>
                    </span>
                    <span>{dates}</span>
                    <ul>
                        {job.highlights.map((highlight) => (
                            // Technically the contents are unique already, but we shouldn't use display values as keys
                            <li key={getStringHashCode(highlight)}>
                                {highlight}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </article>
    );
}
