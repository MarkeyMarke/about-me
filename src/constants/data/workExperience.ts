import veevaSystemsLogo from '../../images/veevaSystemsLogo.jpg';
import peerConnectionsLogo from '../../images/peerConnectionsLogo.png';
import type { WorkExperience } from '../../types';

/* Jobs, most recent first. Each job's roles are most recent first too. */
export const WORK_EXPERIENCE: readonly WorkExperience[] = [
    {
        id: 'veeva',
        company: 'Veeva Systems',
        href: 'https://www.veeva.com/',
        logo: veevaSystemsLogo,
        logoAltText: 'Veeva Systems logo',
        description:
            'A company leading the production of cloud-based software for the global life sciences industry',
        roles: [
            {
                title: 'Senior Software Engineer, UI Components',
                dates: 'March 2025 - Present',
                highlights: [
                    'Plan projects and lead teams of developers on high-profile features',
                    "Design and review reusable UI components and services for the company's next-generation UI library",
                    'Design how AI coding assistants use that UI library correctly',
                    'Keep number, date and time formatting consistent between the frontend and backend across hundreds of locales',
                    'Vet third-party libraries for upgrades, removals and new requests',
                ],
            },
            {
                title: 'Software Engineer',
                dates: 'April 2022 - March 2025',
                highlights: [
                    "Built the UI for the company's single sign-on (SSO) service, including multi-factor authentication and CAPTCHA",
                    'Built backend APIs for a data grid used across the product',
                    "Added flexible date entry that adapts to each user's language and region",
                    'Designed the core of a new interface for automated UI testing',
                    'Built the syntax parser for an in-product code editor',
                    'Moved the UI test suite from Enzyme to React Testing Library',
                    'Taught internal developer training on React Hooks and on dates, time zones and locales',
                ],
            },
            {
                title: 'Associate Software Engineer',
                dates: 'August 2020 - April 2022',
                highlights: [
                    'Built reusable UI components, such as a calendar and breadcrumbs, for other teams to use',
                    'Added drag-and-drop to a multi-select component',
                    "Refreshed the product's headers, fonts and icons for a consistent look",
                    'Taught an internal developer training session on React tips and tricks',
                ],
            },
        ],
    },
    {
        id: 'peer-connections',
        company: 'Peer Connections',
        href: 'https://www.sjsu.edu/peerconnections/index.php',
        logo: peerConnectionsLogo,
        logoAltText: 'Peer Connections logo',
        description:
            "A student resource center under one of San Jose State University's academic programs",
        roles: [
            {
                title: 'Supplemental Instruction Lead',
                dates: 'January 2018 - May 2019',
                highlights: [
                    'Facilitate workshops that teaches students the principles of programming in Java',
                    'Train other supplemental instructors who recently joined the program',
                    'Manage a program where supplemental instructors conduct online seminars',
                ],
            },
        ],
    },
];
