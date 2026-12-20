import { EDUCATION } from '../../../constants/data/education';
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
