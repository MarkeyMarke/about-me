import { loadImage } from '@/utils/loadImage';
import { LAST_KNOWN_AVATAR_URL } from '../constants/favoriteAnime';
import type { AniListProfile } from '../types';

// One answer per AniList request, so use() gets the same promise every render
const avatarSrcs = new WeakMap<
    Promise<AniListProfile | null>,
    Promise<string | null>
>();

/**
 * Finds an avatar address that loads.
 * @param profile The live profile, or null when AniList didn't answer.
 * @returns The address, or null when its picture doesn't load.
 */
const chooseAvatarSrc = async (
    profile: Promise<AniListProfile | null>,
): Promise<string | null> => {
    // When AniList's API doesn't answer, its image server can often still
    // serve the avatar from its last known address
    const src = (await profile)?.avatarUrl ?? LAST_KNOWN_AVATAR_URL;
    return (await loadImage(src)) ? src : null;
};

/**
 * Gets the avatar picture to show, for reading with React's `use()`.
 * @param profile The live profile. Each one gets a single promise, so passing
 * the same profile again returns the same promise.
 * @returns A promise that resolves once the picture has loaded, to the address
 * AniList gives, or the last known one if AniList doesn't answer. It resolves
 * to null if the picture doesn't load.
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
