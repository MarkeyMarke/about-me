import { loadImage } from '@/utils/loadImage';
import { LAST_KNOWN_AVATAR_URL } from '../constants/favoriteAnime';
import type { AniListProfile } from '../types';

// One answer per AniList request, so use() gets the same promise every render
const avatarSrcs = new WeakMap<
    Promise<AniListProfile | null>,
    Promise<string | null>
>();

const chooseAvatarSrc = async (
    profile: Promise<AniListProfile | null>,
): Promise<string | null> => {
    // When AniList's API doesn't answer, its image server can often still
    // serve the avatar from its last known address
    const src = (await profile)?.avatarUrl ?? LAST_KNOWN_AVATAR_URL;
    return (await loadImage(src)) ? src : null;
};

/**
 * The avatar picture to show, for reading with React's `use()`: the address
 * AniList gives, or the last known one if AniList doesn't answer, or null if
 * the picture doesn't load. It resolves once the picture has loaded.
 */
export const getAvatarSrc = (
    profile: Promise<AniListProfile | null>,
): Promise<string | null> => {
    let src = avatarSrcs.get(profile);
    if (!src) {
        src = chooseAvatarSrc(profile);
        avatarSrcs.set(profile, src);
    }
    return src;
};
