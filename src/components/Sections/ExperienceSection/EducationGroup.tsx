import { useId } from 'react';
import type { Education } from './types';

/** Props for {@link EducationGroup} */
interface EducationGroupProps {
    /** The heading over the list, which also names it for screen readers */
    label: string;
    /** The honors or activities to list */
    items: Education['honors'];
}

/** A labelled list of honors or activities; nothing when it's empty. */
export function EducationGroup({ label, items }: EducationGroupProps) {
    const headingId = useId();

    if (items.length === 0) {
        return null;
    }

    return (
        <>
            <h4 id={headingId}>{label}</h4>
            <ul aria-labelledby={headingId}>
                {items.map(({ id, name, description }) => (
                    <li key={id}>
                        <strong>{name}</strong>: <span>{description}</span>
                    </li>
                ))}
            </ul>
        </>
    );
}
