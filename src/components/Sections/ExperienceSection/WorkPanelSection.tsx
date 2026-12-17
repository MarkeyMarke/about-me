import ImageLink from '../../ImageLink';
import getStringHashCode from '../../../services/getStringHashCode';
import styles from './__styles__/WorkPanel.module.scss';

interface WorkPanelSectionProps {
    /** The company logo's URL */
    image: string;
    imageAltText: string;
    titleLabel: string;
    href: string;
    companyRole: string;
    date: string;
    companyDescription: string;
    listItems: string[];
}

function WorkPanelSection({
    image,
    imageAltText,
    titleLabel,
    href,
    companyRole,
    date,
    companyDescription,
    listItems,
}: WorkPanelSectionProps) {
    return (
        <section className={styles.workPanelSection}>
            <ImageLink href={href} image={image} imageAltText={imageAltText} />
            <div className={styles.workPanelCompanyDetails}>
                <h1>{titleLabel}</h1>
                <p>{companyDescription}</p>
                <div className={styles.workPanelCompanyRoleDetails}>
                    <span>
                        <strong>{companyRole}</strong>
                    </span>
                    <span>{date}</span>
                    <ul>
                        {listItems.map((listItem) => (
                            // Technically the contents are unique already, but we shouldn't use display values as keys
                            <li key={getStringHashCode(listItem)}>
                                {listItem}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}

export default WorkPanelSection;
