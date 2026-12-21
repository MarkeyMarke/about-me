import mhsLogo from '../../../../images/mhsLogo.jpg';
import sjsuLogo from '../../../../images/sjsuLogo.png';
import type { Education } from '../../../../types';

/* Schools, most recent first. */
export const EDUCATION: readonly Education[] = [
    {
        id: 'sjsu',
        name: 'San Jose State University',
        href: 'https://www.sjsu.edu/',
        logo: sjsuLogo,
        logoAltText: 'San Jose State University logo',
        degree: 'Bachelor of Science, Software Engineering',
        classYear: 2020,
        gpa: '3.73',
        honors: [
            {
                id: 'magna',
                name: 'Magna Cum Laude',
                description: 'graduated with a GPA of 3.7 or higher',
            },
            {
                id: 'president-scholar',
                name: "President's Scholar",
                description: '4.0 GPA for two or more semesters in a row',
            },
            {
                id: 'tbp',
                name: 'Tau Beta Pi',
                description: 'engineering honor society for top students',
            },
        ],
        activities: [
            {
                id: 'gamedev',
                name: 'SJSU Game Dev',
                description: 'built a video game each semester with the club',
            },
        ],
    },
    {
        id: 'mhs',
        name: 'Milpitas High School',
        href: 'https://mhs.musd.org/',
        logo: mhsLogo,
        logoAltText: 'Milpitas High School logo',
        degree: 'High School Diploma',
        classYear: 2015,
        gpa: '3.78',
        honors: [
            {
                id: 'dba',
                name: 'Digital Business Academy',
                description:
                    'selective program teaching software skills for the tech industry',
            },
        ],
        activities: [
            {
                id: 'track-and-field',
                name: 'Track & Field',
                description: `varsity high jumper, with a best of 5'2"`,
            },
            {
                id: 'mvdb',
                name: 'Dragon Boat Club',
                description: 'medal-winning team at races across California',
            },
            {
                id: 'kdt',
                name: 'Korean Dance Team',
                description: 'performed K-pop dance at school and local shows',
            },
        ],
    },
];
