import { getStringHashCode } from './utils/getStringHashCode';
import type { WorkRole } from './types';

interface WorkRoleDetailsProps {
    role: WorkRole;
}

export function WorkRoleDetails({ role }: WorkRoleDetailsProps) {
    return (
        <>
            <span>
                <strong>{role.title}</strong>
            </span>
            <span>{role.dates}</span>
            <ul>
                {role.highlights.map((highlight) => (
                    // Technically the contents are unique already, but we shouldn't use display values as keys
                    <li key={getStringHashCode(highlight)}>{highlight}</li>
                ))}
            </ul>
        </>
    );
}
