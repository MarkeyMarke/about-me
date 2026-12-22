import { useId } from 'react';
import { ImageLink } from '@/components/ImageLink';
import type { WorkExperience } from './types';
import { WorkRoleDetails } from './WorkRoleDetails';
import styles from './__styles__/WorkPanel.module.scss';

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
            <ImageLink
                href={href}
                image={logo}
                imageAltText={logoAltText}
                label={company}
            />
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
