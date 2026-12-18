import { WORK_EXPERIENCE } from '../../../constants/workExperience';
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
