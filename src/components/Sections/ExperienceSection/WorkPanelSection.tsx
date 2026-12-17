import { ImageLink } from '../../ImageLink';
import { getStringHashCode } from '../../../services/getStringHashCode';
import type { WorkExperience } from '../../../constants/workExperience';
import styles from './__styles__/WorkPanel.module.scss';

interface WorkPanelSectionProps {
    job: WorkExperience;
}

export function WorkPanelSection({ job }: WorkPanelSectionProps) {
    const { company, href, logo, logoAltText, description, role, dates } = job;

    return (
        <section className={styles.workPanelSection}>
            <ImageLink href={href} image={logo} imageAltText={logoAltText} />
            <div className={styles.workPanelCompanyDetails}>
                <h1>{company}</h1>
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
        </section>
    );
}
