import { useId } from 'react';
import type { Education } from './types';

interface EducationGroupProps {
    label: string;
    items: Education['honors'];
}

/* A labelled list of honors or activities; nothing when it's empty. */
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
