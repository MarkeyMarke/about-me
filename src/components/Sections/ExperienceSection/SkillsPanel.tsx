import { faJava } from '@fortawesome/free-brands-svg-icons/faJava';
import { faJs } from '@fortawesome/free-brands-svg-icons/faJs';
import { faHtml5 } from '@fortawesome/free-brands-svg-icons/faHtml5';
import { faLanguage } from '@fortawesome/free-solid-svg-icons/faLanguage';
import SkillsPanelSection from './SkillsPanelSection';
import useIsDeviceNarrower from '../../../services/useIsDeviceNarrower';
import {
    NAV_WIDTH_PX,
    MAIN_PAGE_HORIZONTAL_PADDING_PX,
} from '../../../constants/deviceDimensions';
import styles from './__styles__/SkillsPanel.module.scss';
import { faCSharp } from '../../../images/customFontAwesomeIcons';

const DOUBLE_COLUMN_PANEL_MIN_WIDTH_PX = 1200;
const DOUBLE_COLUMN_VIEWPORT_PX =
    NAV_WIDTH_PX +
    2 * MAIN_PAGE_HORIZONTAL_PADDING_PX +
    DOUBLE_COLUMN_PANEL_MIN_WIDTH_PX;

const jsSkillsSection = (
    <SkillsPanelSection
        titleIcon={faJs}
        titleLabel="JavaScript"
        listItems={[
            'Developing UI using ReactJS',
            'Writing unit tests using React Testing Library',
            'Theming UI components using EmotionJS',
            'Creating progressive web apps using React Native',
            'Building middleware servers using ExpressJS',
            'Manipulating HTML elements using JQuery',
        ]}
    />
);

const htmlSkillsSection = (
    <SkillsPanelSection
        titleIcon={faHtml5}
        titleLabel="HTML and CSS"
        listItems={[
            'Making accessible UI using ARIA roles and attributes',
            'Styling HTML elements using SASS',
            'Supporting multiple screen sizes using responsive UI',
        ]}
    />
);

const javaSkillsSection = (
    <SkillsPanelSection
        titleIcon={faJava}
        titleLabel="Java"
        listItems={[
            'Implementing web APIs using Spring',
            'Creating unit tests using JUnit',
            'Mocking services using Mockito',
            'Querying MySQL databases using JDBC',
        ]}
    />
);

const cSharpSkillsSection = (
    <SkillsPanelSection
        titleIcon={faCSharp}
        titleLabel="C#"
        listItems={['Developing games using Unity']}
    />
);

const localizationSkillsSection = (
    <SkillsPanelSection
        titleIcon={faLanguage}
        titleLabel="Localization"
        listItems={[
            'Applying IANA Time Zone Database (tzdb) updates to keep time zone data current',
            'Handling time zone rule changes, such as new zones and daylight saving time shifts',
            'Formatting dates, times, numbers and currencies using CLDR locale data',
            'Implementing locale-aware UI based on Unicode CLDR standards and specifications',
        ]}
    />
);

function SkillsPanel() {
    const isOneColumn = useIsDeviceNarrower(DOUBLE_COLUMN_VIEWPORT_PX);

    if (isOneColumn) {
        return (
            <>
                {jsSkillsSection}
                {htmlSkillsSection}
                {javaSkillsSection}
                {cSharpSkillsSection}
                {localizationSkillsSection}
            </>
        );
    }

    const columnClassName = styles.skillsPanelColumn;

    return (
        <div className={styles.skillsPanelColumns}>
            <div className={columnClassName}>
                {jsSkillsSection}
                {cSharpSkillsSection}
                {localizationSkillsSection}
            </div>
            <div className={columnClassName}>
                {htmlSkillsSection}
                {javaSkillsSection}
            </div>
        </div>
    );
}

export default SkillsPanel;
