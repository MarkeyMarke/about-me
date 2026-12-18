import { Fragment } from 'react';
import { ImageLink } from '../../ImageLink';
import type { Education } from '../../../constants/education';
import styles from './__styles__/EducationPanel.module.scss';

interface EducationPanelSectionProps {
    school: Education;
}

export function EducationPanelSection({ school }: EducationPanelSectionProps) {
    const { name, href, logo, logoAltText, summary, honors } = school;

    return (
        <section className={styles.educationPanelSection}>
            <ImageLink href={href} image={logo} imageAltText={logoAltText} />
            <div className={styles.educationPanelSchoolDetails}>
                <h3>{name}</h3>
                <div className={styles.educationPanelSchoolDescription}>
                    <span>
                        <i>{summary}</i>
                    </span>
                    <dl>
                        {honors.map(({ term, description, id }) => (
                            <Fragment key={id}>
                                <dt>{term}</dt>
                                <dd>{description}</dd>
                            </Fragment>
                        ))}
                    </dl>
                </div>
            </div>
        </section>
    );
}
