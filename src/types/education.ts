export interface EducationHonor {
    id: string;
    term: string;
    description: string;
}

export interface Education {
    id: string;
    name: string;
    href: string;
    /** The logo's URL */
    logo: string;
    logoAltText: string;
    /** Class year and GPA, shown in italics above the honors */
    summary: string;
    honors: EducationHonor[];
}
