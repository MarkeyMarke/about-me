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
    /** Most recent first, at least one */
    roles: [WorkRole, ...WorkRole[]];
}
