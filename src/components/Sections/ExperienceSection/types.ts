import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';

export interface Skill {
    id: string;
    title: string;
    icon: IconDefinition;
    /** Which column it goes in on wide screens */
    column: 1 | 2;
    items: string[];
}

/** One title held at a job, such as before or after a promotion */
export interface WorkRole {
    title: string;
    dates: string;
    highlights: string[];
}

export interface WorkExperience {
    id: string;
    company: string;
    href: string;
    /** The logo's URL */
    logo: string;
    logoAltText: string;
    description: string;
    /**
     * Most recent first. Typed as one role followed by any number more, so a
     * job with no roles fails the type check and `roles[0]` is never undefined.
     */
    roles: [WorkRole, ...WorkRole[]];
}

interface EducationItem {
    id: string;
    name: string;
    description: string;
}

export interface Education {
    id: string;
    name: string;
    href: string;
    /** The logo's URL */
    logo: string;
    logoAltText: string;
    degree: string;
    classYear: number;
    /** A string so trailing zeros stay, like 3.70 */
    gpa: string;
    honors: EducationItem[];
    activities: EducationItem[];
}
