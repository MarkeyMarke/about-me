import { getStringHashCode } from './utils/getStringHashCode';
import type { WorkRole } from './types';

/** Props for {@link WorkRoleDetails} */
interface WorkRoleDetailsProps {
    /** The role to show */
    role: WorkRole;
}

/** A role's title, dates and highlights. */
export function WorkRoleDetails({ role }: WorkRoleDetailsProps) {
    return (
        <>
            <span>
                <strong>{role.title}</strong>
            </span>
            <span>{role.dates}</span>
            <ul>
                {role.highlights.map((highlight) => (
                    <li key={getStringHashCode(highlight)}>{highlight}</li>
                ))}
            </ul>
        </>
    );
}
