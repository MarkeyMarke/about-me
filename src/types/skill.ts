import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';

export interface Skill {
    id: string;
    title: string;
    icon: IconDefinition;
    /** Which column it goes in on wide screens */
    column: 1 | 2;
    items: string[];
}
