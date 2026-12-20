import { faJava } from '@fortawesome/free-brands-svg-icons/faJava';
import { faJs } from '@fortawesome/free-brands-svg-icons/faJs';
import { faHtml5 } from '@fortawesome/free-brands-svg-icons/faHtml5';
import { faLanguage } from '@fortawesome/free-solid-svg-icons/faLanguage';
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
        ],
    },
    {
        id: 'csharp',
        title: 'C#',
        icon: faCSharp,
        column: 1,
        items: ['Developing games using Unity'],
    },
    {
        id: 'localization',
        title: 'Localization',
        icon: faLanguage,
        column: 1,
        items: [
            'Applying IANA Time Zone Database (tzdb) updates to keep time zone data current',
            'Handling time zone rule changes, such as new zones and daylight saving time shifts',
            'Formatting dates, times, numbers and currencies using CLDR locale data',
            'Implementing locale-aware UI based on Unicode CLDR standards and specifications',
        ],
    },
];
