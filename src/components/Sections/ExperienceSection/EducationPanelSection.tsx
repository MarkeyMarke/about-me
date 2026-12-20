import { Fragment, useId } from 'react';
import { ImageLink } from '../../ImageLink';
import type { Education } from '../../../types';
import styles from './__styles__/EducationPanel.module.scss';

interface EducationPanelSectionProps {
    school: Education;
}

export function EducationPanelSection({ school }: EducationPanelSectionProps) {
    const headingId = useId();
    const { name, href, logo, logoAltText, summary, honors } = school;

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
        </article>
    );
}
