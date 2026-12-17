import { EDUCATION } from '../../../constants/education';
import { EducationPanelSection } from './EducationPanelSection';

export function EducationPanel() {
    return (
        <>
            {EDUCATION.map((school) => (
                <EducationPanelSection key={school.id} school={school} />
            ))}
        </>
    );
}
