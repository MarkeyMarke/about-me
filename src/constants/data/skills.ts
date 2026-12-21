import { faJava } from '@fortawesome/free-brands-svg-icons/faJava';
import { faJs } from '@fortawesome/free-brands-svg-icons/faJs';
import { faHtml5 } from '@fortawesome/free-brands-svg-icons/faHtml5';
import { faLanguage } from '@fortawesome/free-solid-svg-icons/faLanguage';
import { faRobot } from '@fortawesome/free-solid-svg-icons/faRobot';
import { faUsers } from '@fortawesome/free-solid-svg-icons/faUsers';
import { faCSharp } from '../../images/customFontAwesomeIcons';
import type { Skill } from '../../types';

/*
    Skills, in the order they show on narrow screens (one column).
    On wide screens each column keeps this order.
*/
export const SKILLS: readonly Skill[] = [
    {
        id: 'javascript',
        title: 'JavaScript',
        icon: faJs,
        column: 1,
        items: [
            'Developing UI using ReactJS',
            'Writing unit tests using React Testing Library',
            'Theming UI components using EmotionJS',
            'Building syntax parsers for code editors using Lezer',
            'Enforcing code conventions using custom ESLint rules',
            'Securing login flows using reCAPTCHA and multi-factor authentication',
            'Creating progressive web apps using React Native',
            'Building middleware servers using ExpressJS',
            'Manipulating HTML elements using JQuery',
        ],
    },
    {
        id: 'html-css',
        title: 'HTML and CSS',
        icon: faHtml5,
        column: 2,
        items: [
            'Making accessible UI using ARIA roles and attributes',
            'Styling HTML elements using SASS',
            'Supporting multiple screen sizes using responsive UI',
        ],
    },
    {
        id: 'java',
        title: 'Java',
        icon: faJava,
        column: 2,
        items: [
            'Implementing web APIs using Spring',
            'Creating unit tests using JUnit',
            'Mocking services using Mockito',
            'Querying MySQL databases using JDBC',
            'Migrating user data using MySQL queries',
        ],
    },
    {
        id: 'localization',
        title: 'Localization',
        icon: faLanguage,
        column: 2,
        items: [
            'Applying IANA Time Zone Database (tzdb) updates to keep time zone data current',
            'Handling time zone rule changes, such as new zones and daylight saving time shifts',
            'Formatting dates, times, numbers and currencies using CLDR locale data',
            'Implementing locale-aware UI based on Unicode CLDR standards and specifications',
            'Parsing flexible date formats based on user input and locale',
            'Keeping date and number formatting consistent between frontend and backend',
        ],
    },
    {
        id: 'leadership',
        title: 'Leadership',
        icon: faUsers,
        column: 1,
        items: [
            'Planning projects and leading teams of developers',
            'Designing and reviewing the architecture of complex UI features',
            'Evaluating third party libraries for approval, upgrades and removals',
            'Teaching developers in internal training sessions',
        ],
    },
    {
        id: 'ai-tooling',
        title: 'AI Tooling',
        icon: faRobot,
        column: 1,
        items: [
            'Designing UI libraries that AI coding assistants can use correctly',
            'Building Claude Code plugins for developer workflows',
        ],
    },
    {
        id: 'csharp',
        title: 'C#',
        icon: faCSharp,
        column: 1,
        items: ['Developing games using Unity'],
    },
];
