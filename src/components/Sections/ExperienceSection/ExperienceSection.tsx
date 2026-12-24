import type { Ref } from 'react';
import { PageSection } from '@/components/PageSection';
import { sectionData } from '@/constants/sectionData';
import { Tabs, type TabItem } from '@/components/Tab';
import { SkillsPanel } from './SkillsPanel';
import { WorkPanel } from './WorkPanel';
import { EducationPanel } from './EducationPanel';
import skillsStyles from './__styles__/SkillsPanel.module.scss';
import workStyles from './__styles__/WorkPanel.module.scss';
import educationStyles from './__styles__/EducationPanel.module.scss';

/** Props for {@link ExperienceSection} */
interface ExperienceSectionProps {
    /** Gives the parent the section, to track which one is on screen */
    sectionRef: Ref<HTMLElement>;
}

const tabData: [TabItem, ...TabItem[]] = [
    {
        id: 'skills',
        label: 'Skills',
        content: <SkillsPanel />,
        tabPanelClassName: skillsStyles.skillsTabPanel,
    },
    {
        id: 'work',
        label: 'Work',
        content: <WorkPanel />,
        tabPanelClassName: workStyles.workTabPanel,
    },
    {
        id: 'education',
        label: 'Education',
        content: <EducationPanel />,
        tabPanelClassName: educationStyles.educationTabPanel,
    },
];

/** Mark's skills, work history and education, in tabs. */
export function ExperienceSection({ sectionRef }: ExperienceSectionProps) {
    return (
        <PageSection
            title={sectionData.EXPERIENCE.label}
            scrollSpyId={sectionData.EXPERIENCE.id}
            sectionRef={sectionRef}
        >
            <Tabs tabData={tabData} label="Experience" />
        </PageSection>
    );
}
