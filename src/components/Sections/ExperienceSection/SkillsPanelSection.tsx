import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import getStringHashCode from '../../../services/getStringHashCode';
import styles from './__styles__/SkillsPanel.module.scss';

interface SkillsPanelSectionProps {
    titleIcon: IconDefinition;
    titleLabel: string;
    listItems: string[];
}

function SkillsPanelSection({
    titleIcon,
    titleLabel,
    listItems,
}: SkillsPanelSectionProps) {
    return (
        <section className={styles.skillsPanelSection}>
            <div className={styles.skillsPanelSectionTitle}>
                <FontAwesomeIcon icon={titleIcon} />
                <h1>{titleLabel}</h1>
            </div>
            <div className={styles.skillsPanelSectionListContainer}>
                <ul className={styles.skillsPanelSectionList}>
                    {listItems.map((listItem) => (
                        // Technically the contents are unique already, but we shouldn't use display values as keys
                        <li key={getStringHashCode(listItem)}>{listItem}</li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

export default SkillsPanelSection;
