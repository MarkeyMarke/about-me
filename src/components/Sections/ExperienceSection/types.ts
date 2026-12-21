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
