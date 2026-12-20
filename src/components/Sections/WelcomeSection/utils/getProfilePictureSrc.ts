import savedAvatar from '../../../../images/githubAvatar.png';
import { loadFirstImage } from '../../../../services/image';

// GitHub serves the current avatar at this fixed address, at up to 400px (2x
// the 200px circle). The address stays the same when the picture changes.
const GITHUB_AVATAR_URL =
    'https://avatars.githubusercontent.com/u/32396474?v=4&s=400';

let src: Promise<string | null> | undefined;

/**
 * Mark's profile picture, for reading with React's `use()`: his live GitHub
 * avatar, else the copy saved in the project, else null. It's loaded once per
 * page load, so every caller shares the same promise, and resolves once the
 * picture has loaded.
 */
export const getProfilePictureSrc = (): Promise<string | null> => {
    src ??= loadFirstImage([GITHUB_AVATAR_URL, savedAvatar]);
    return src;
};
