import { Fragment, type ReactNode } from 'react';
import ImageLink from '../../ImageLink';
import styles from './__styles__/EducationPanel.module.scss';

export interface EducationDescriptionItem {
    id: string;
    term: string;
    description: string;
}

interface EducationPanelSectionProps {
    /** The school logo's URL */
    image: string;
    imageAltText: string;
    titleText: string;
    href: string;
    descriptionLabel: ReactNode;
    descriptionItems: EducationDescriptionItem[];
}

function EducationPanelSection({
    image,
    imageAltText,
    titleText,
    href,
    descriptionLabel,
    descriptionItems,
}: EducationPanelSectionProps) {
    return (
        <section className={styles.educationPanelSection}>
            <ImageLink href={href} image={image} imageAltText={imageAltText} />
            <div className={styles.educationPanelSchoolDetails}>
                <h1>{titleText}</h1>
                <div className={styles.educationPanelSchoolDescription}>
                    {descriptionLabel}
                    <dl>
                        {descriptionItems.map(({ term, description, id }) => (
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

export default EducationPanelSection;
