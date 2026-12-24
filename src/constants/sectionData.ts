import { faBriefcase } from '@fortawesome/free-solid-svg-icons/faBriefcase';
import { faUserTie } from '@fortawesome/free-solid-svg-icons/faUserTie';
import { faDragon } from '@fortawesome/free-solid-svg-icons/faDragon';
import { faGamepad } from '@fortawesome/free-solid-svg-icons/faGamepad';
import { faTv } from '@fortawesome/free-solid-svg-icons/faTv';

/**
 * The page's sections, in the order they show. `sectionRefs` in App.tsx has to
 * follow the same order, since the nav matches the two by index. `id` is the
 * section's address (`/#id`), and `label` and `icon` are how the nav shows it.
 */
export const sectionData = Object.freeze({
    WELCOME: { id: 'welcome', label: 'Welcome', icon: faUserTie },
    EXPERIENCE: { id: 'experience', label: 'Experience', icon: faBriefcase },
    DND: { id: 'dnd', label: 'Dungeons & Dragons', icon: faDragon },
    GAME_DEV: { id: 'game-dev', label: 'Video Games', icon: faGamepad },
    ANIME: { id: 'anime', label: 'Anime', icon: faTv },
});
