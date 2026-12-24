import { EDUCATION } from './constants/education';
import { EducationPanelSection } from './EducationPanelSection';

/** Every school, as the Education tab's content. */
export function EducationPanel() {
    return (
        <>
            {EDUCATION.map((school) => (
                <EducationPanelSection key={school.id} school={school} />
            ))}
        </>
    );
}
