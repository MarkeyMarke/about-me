import mhsLogo from '../images/mhsLogo.jpg';
import sjsuLogo from '../images/sjsuLogo.png';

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

/* Schools, most recent first. */
export const EDUCATION: readonly Education[] = [
    {
        id: 'sjsu',
        name: 'San Jose State University',
        href: 'https://www.sjsu.edu/',
        logo: sjsuLogo,
        logoAltText: 'San Jose State University logo',
        summary: 'Class of 2020 (BS Engineering), GPA: 3.73',
        honors: [
            {
                id: 'magna',
                term: 'Magna Cum Laude',
                description:
                    'A certificate title granted to SJSU students who have a cumulative GPA of 3.7 or higher',
            },
            {
                id: 'president-scholar',
                term: `President's Scholar`,
                description:
                    'An honor granted to SJSU students who had earned a 4.0 GPA for at least two contiguous semesters',
            },
            {
                id: 'gamedev',
                term: 'SJSU Game Dev',
                description:
                    'A club where SJSU students pursue video-game development by creating a semester project',
            },
            {
                id: 'tbp',
                term: 'Tau Beta Pi',
                description:
                    'An honor society for SJSU engineering students who placed at the top 1/8th (or 1/5th) of their junior (or senior) year',
            },
        ],
    },
    {
        id: 'mhs',
        name: 'Milpitas High School',
        href: 'https://mhs.musd.org/',
        logo: mhsLogo,
        logoAltText: 'Milpitas High School logo',
        summary: 'Class of 2015, GPA: 3.78',
        honors: [
            {
                id: 'dba',
                term: 'Digital Business Academy',
                description:
                    'An exclusive program in MHS where students are formally taught in several software disciplines for the digital industry',
            },
            {
                id: 'track-and-field',
                term: 'MHS Track & Field',
                description:
                    'A varsity team member for the high jump event, achieving record heights of up to five feet and two inches',
            },
            {
                id: 'mvdb',
                term: 'Dragon Boat Club',
                description:
                    'A medal winning team for a water-sport racing competition taking place among several lakes throughout California, USA',
            },
            {
                id: 'kdt',
                term: 'Korean Dance Team',
                description:
                    'A Korean-pop dance team performing for several shows in MHS and the local area of San Jose, CA',
            },
        ],
    },
];
