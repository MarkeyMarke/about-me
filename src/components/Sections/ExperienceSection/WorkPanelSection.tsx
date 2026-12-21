import { useId } from 'react';
import { ImageLink } from '../../ImageLink';
import { getStringHashCode } from '../../../services/hash';
import type { WorkExperience, WorkRole } from '../../../types';
import styles from './__styles__/WorkPanel.module.scss';

interface WorkRoleDetailsProps {
    role: WorkRole;
}

function WorkRoleDetails({ role }: WorkRoleDetailsProps) {
    return (
        <>
            <span>
                <strong>{role.title}</strong>
            </span>
            <span>{role.dates}</span>
            <ul>
                {role.highlights.map((highlight) => (
                    // Technically the contents are unique already, but we shouldn't use display values as keys
                    <li key={getStringHashCode(highlight)}>{highlight}</li>
                ))}
            </ul>
        </>
    );
}

interface WorkPanelSectionProps {
    job: WorkExperience;
}

export function WorkPanelSection({ job }: WorkPanelSectionProps) {
    const headingId = useId();
    const { company, href, logo, logoAltText, description, roles } = job;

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
                {roles.length === 1 ? (
                    <div className={styles.workPanelCompanyRoleDetails}>
                        <WorkRoleDetails role={roles[0]} />
                    </div>
                ) : (
                    // Promotions at one job read as a timeline, newest first
                    <ol
                        className={`${styles.workPanelCompanyRoleDetails} ${styles.workPanelRoleTimeline}`}
                        aria-label={`Roles at ${company}`}
                    >
                        {roles.map((role) => (
                            <li
                                key={role.title}
                                className={styles.workPanelTimelineRole}
                            >
                                <WorkRoleDetails role={role} />
                            </li>
                        ))}
                    </ol>
                )}
            </div>
        </article>
    );
}
