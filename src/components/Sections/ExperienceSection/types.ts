import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';

/** One group of skills in the Skills tab */
export interface Skill {
    /** Unique among the groups */
    id: string;
    /** What the skills have in common, like a language */
    title: string;
    /** Shown before the title */
    icon: IconDefinition;
    /** Which column it goes in on wide screens */
    column: 1 | 2;
    /** The skills, one bullet each. No two may be the same. */
    items: string[];
}

/** One title held at a job, such as before or after a promotion */
export interface WorkRole {
    /** Unique within its job */
    id: string;
    /** The job title */
    title: string;
    /** When it was held, like "April 2022 - March 2025" */
    dates: string;
    /** What the role involved, one bullet each. No two may be the same. */
    highlights: string[];
}

/** One job in the Work tab, with every role held there */
export interface WorkExperience {
    /** Unique among the jobs */
    id: string;
    /** The company's name */
    company: string;
    /** The company's website, which the logo links to */
    href: string;
    /** The logo's URL */
    logo: string;
    /** Describes the logo for screen readers */
    logoAltText: string;
    /** What the company does, in a sentence */
    description: string;
    /**
     * Most recent first. Typed as one role followed by any number more, so a
     * job with no roles fails the type check and `roles[0]` is never undefined.
     */
    roles: [WorkRole, ...WorkRole[]];
}

/** An honor or activity at a school */
interface EducationItem {
    /** Unique within its list */
    id: string;
    /** The honor's or activity's name, shown in bold */
    name: string;
    /** What it means, shown after the name */
    description: string;
}

/** One school in the Education tab */
export interface Education {
    /** Unique among the schools */
    id: string;
    /** The school's name */
    name: string;
    /** The school's website, which the logo links to */
    href: string;
    /** The logo's URL */
    logo: string;
    /** Describes the logo for screen readers */
    logoAltText: string;
    /** The degree or diploma earned there */
    degree: string;
    /** The year of graduation */
    classYear: number;
    /** A string so trailing zeros stay, like 3.70 */
    gpa: string;
    /** Awards earned there. Empty hides the list. */
    honors: EducationItem[];
    /** Clubs and sports joined there. Empty hides the list. */
    activities: EducationItem[];
}
