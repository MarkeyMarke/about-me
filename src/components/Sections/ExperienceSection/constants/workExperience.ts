import veevaSystemsLogo from '../images/veevaSystemsLogo.jpg';
import peerConnectionsLogo from '../images/peerConnectionsLogo.png';
import type { WorkExperience } from '../types';

/** Jobs, most recent first */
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
                id: 'senior-software-engineer',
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
                id: 'software-engineer',
                title: 'Software Engineer',
                dates: 'April 2022 - March 2025',
                highlights: [
                    "Built the UI for the company's single sign-on (SSO) service, including multi-factor authentication and CAPTCHA",
                    'Built backend APIs for a data grid used across the product',
                    "Added flexible date entry that adapts to each user's language and region",
                    'Built the syntax parser for an in-product code editor',
                    'Modernized the UI test suite with current testing tools',
                    'Taught internal training sessions for other developers',
                ],
            },
            {
                id: 'associate-software-engineer',
                title: 'Associate Software Engineer',
                dates: 'August 2020 - April 2022',
                highlights: [
                    'Built reusable UI components for other teams across the company',
                    'Added new features to existing components and made them more flexible',
                    "Refreshed the product's look for a more consistent design",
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
                id: 'supplemental-instruction-lead',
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
