export interface WorkExperience {
    id: string;
    company: string;
    href: string;
    /** The logo's URL */
    logo: string;
    logoAltText: string;
    description: string;
    role: string;
    dates: string;
    highlights: string[];
}
