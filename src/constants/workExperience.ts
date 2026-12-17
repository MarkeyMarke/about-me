import veevaSystemsLogo from '../images/veevaSystemsLogo.jpg';
import peerConnectionsLogo from '../images/peerConnectionsLogo.png';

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

/* Jobs, most recent first. */
export const WORK_EXPERIENCE: readonly WorkExperience[] = [
    {
        id: 'veeva',
        company: 'Veeva Systems',
        href: 'https://www.veeva.com/',
        logo: veevaSystemsLogo,
        logoAltText: 'Veeva Systems logo',
        description:
            'A company leading the production of cloud-based software for the global life sciences industry',
        role: 'Software Engineer',
        dates: 'August 2020 - Present',
        highlights: [
            'Develop and maintain reusable UI components for other teams in the company',
            'Design and integrate with network API sent and received from servers',
            'Conduct and receive code reviews from other developers on GitLab',
            'Coordinate stories and defects with team members using Jira',
            'Review and incorporate UI designs from UX designers using Figma',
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
        role: 'Supplemental Instruction Lead',
        dates: 'January 2018 - May 2019',
        highlights: [
            'Facilitate workshops that teaches students the principles of programming in Java',
            'Train other supplemental instructors who recently joined the program',
            'Manage a program where supplemental instructors conduct online seminars',
        ],
    },
];
