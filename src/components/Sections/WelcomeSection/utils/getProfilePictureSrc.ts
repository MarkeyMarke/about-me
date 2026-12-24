import { loadImage } from '@/utils/loadImage';

// GitHub serves the current avatar at this fixed address, at up to 400px (2x
// the 200px circle). The address stays the same when the picture changes.
const GITHUB_AVATAR_URL =
    'https://avatars.githubusercontent.com/u/32396474?v=4&s=400';

let src: Promise<string | null> | undefined;

/**
 * Gets Mark's live GitHub avatar, for reading with React's `use()`. It's
 * loaded once per page load, so every call returns the same promise.
 * @returns A promise that resolves once the picture has loaded, to its
 * address, or to null if it doesn't load.
 */
export const getProfilePictureSrc = (): Promise<string | null> => {
    src ??= loadImage(GITHUB_AVATAR_URL).then((loaded) =>
        loaded ? GITHUB_AVATAR_URL : null,
    );
    return src;
};
