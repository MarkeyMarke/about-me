import { WORK_EXPERIENCE } from '../../../constants/data/workExperience';
import { WorkPanelSection } from './WorkPanelSection';

export function WorkPanel() {
    return (
        <>
            {WORK_EXPERIENCE.map((job) => (
                <WorkPanelSection key={job.id} job={job} />
            ))}
        </>
    );
}
