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
