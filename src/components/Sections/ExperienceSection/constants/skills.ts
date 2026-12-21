import { faJava } from '@fortawesome/free-brands-svg-icons/faJava';
import { faJs } from '@fortawesome/free-brands-svg-icons/faJs';
import { faHtml5 } from '@fortawesome/free-brands-svg-icons/faHtml5';
import { faLanguage } from '@fortawesome/free-solid-svg-icons/faLanguage';
import { faUsers } from '@fortawesome/free-solid-svg-icons/faUsers';
import { faCSharp } from '../../../../images/customFontAwesomeIcons';
import type { Skill } from '../../../../types';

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
            'Building mobile apps using React Native',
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
            'Writing unit tests using JUnit and Mockito',
            'Querying and migrating MySQL data using JDBC',
        ],
    },
    {
        id: 'localization',
        title: 'Localization',
        icon: faLanguage,
        column: 1,
        items: [
            'Keeping time zones current with IANA tzdb updates, such as new zones and daylight saving time changes',
            'Formatting dates, times, numbers and currencies for any locale using Unicode CLDR',
            "Parsing dates typed in each user's own locale format",
            'Keeping date and number formatting consistent between frontend and backend',
        ],
    },
    {
        id: 'leadership',
        title: 'Leadership',
        icon: faUsers,
        column: 2,
        items: [
            'Planning projects and leading teams of developers',
            'Designing and reviewing the architecture of complex UI features',
            'Evaluating third party libraries for approval, upgrades and removals',
            'Teaching developers in internal training sessions',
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
