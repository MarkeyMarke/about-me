import { WORK_EXPERIENCE } from './constants/workExperience';
import { WorkPanelSection } from './WorkPanelSection';

/** Every job, as the Work tab's content. */
export function WorkPanel() {
    return (
        <>
            {WORK_EXPERIENCE.map((job) => (
                <WorkPanelSection key={job.id} job={job} />
            ))}
        </>
    );
}
