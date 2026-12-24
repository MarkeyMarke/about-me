import { useIsDeviceNarrower } from '@/utils/useIsDeviceNarrower';
import {
    NAV_WIDTH_PX,
    MAIN_PAGE_HORIZONTAL_PADDING_PX,
} from '@/constants/deviceDimensions';
import { SkillsPanelSection } from './SkillsPanelSection';
import { SKILLS } from './constants/skills';
import type { Skill } from './types';
import styles from './__styles__/SkillsPanel.module.scss';

const DOUBLE_COLUMN_PANEL_MIN_WIDTH_PX = 1200;
const DOUBLE_COLUMN_VIEWPORT_PX =
    NAV_WIDTH_PX +
    2 * MAIN_PAGE_HORIZONTAL_PADDING_PX +
    DOUBLE_COLUMN_PANEL_MIN_WIDTH_PX;

const renderSkill = ({ id, icon, title, items }: Skill) => (
    <SkillsPanelSection
        key={id}
        titleIcon={icon}
        titleLabel={title}
        listItems={items}
    />
);

/** Every skill group, in two columns on wide screens and one elsewhere. */
export function SkillsPanel() {
    const isOneColumn = useIsDeviceNarrower(DOUBLE_COLUMN_VIEWPORT_PX);

    if (isOneColumn) {
        return <>{SKILLS.map(renderSkill)}</>;
    }

    return (
        <div className={styles.skillsPanelColumns}>
            {([1, 2] as const).map((column) => (
                <div key={column} className={styles.skillsPanelColumn}>
                    {SKILLS.filter((skill) => skill.column === column).map(
                        renderSkill,
                    )}
                </div>
            ))}
        </div>
    );
}
