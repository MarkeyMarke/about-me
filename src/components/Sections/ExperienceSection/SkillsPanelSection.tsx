import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { getStringHashCode } from './utils/getStringHashCode';
import styles from './__styles__/SkillsPanel.module.scss';

/** Props for {@link SkillsPanelSection} */
interface SkillsPanelSectionProps {
    /** Shown before the title */
    titleIcon: IconDefinition;
    /** What the skills have in common, like a language */
    titleLabel: string;
    /** The skills, one bullet each. No two may be the same. */
    listItems: string[];
}

/** One group of skills: a title over a bulleted list. */
export function SkillsPanelSection({
    titleIcon,
    titleLabel,
    listItems,
}: SkillsPanelSectionProps) {
    return (
        <section className={styles.skillsPanelSection}>
            <div className={styles.skillsPanelSectionTitle}>
                <FontAwesomeIcon icon={titleIcon} />
                <h3>{titleLabel}</h3>
            </div>
            <div className={styles.skillsPanelSectionListContainer}>
                <ul className={styles.skillsPanelSectionList}>
                    {listItems.map((listItem) => (
                        <li key={getStringHashCode(listItem)}>{listItem}</li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
