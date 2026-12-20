import {
    SAVED_AVATAR_SOURCE_URL,
    SAVED_AVATAR_SRC,
} from '../../../../constants/data/favoriteAnime';
import type { AniListProfile } from '../../../../services/anilist';
import { loadImage } from '../../../../services/image';

// One answer per AniList request, so use() gets the same promise every render
const avatarSrcs = new WeakMap<
    Promise<AniListProfile | null>,
    Promise<string | null>
>();

const chooseAvatarSrc = async (
    profile: Promise<AniListProfile | null>,
): Promise<string | null> => {
    const liveUrl = (await profile)?.avatarUrl;
    // The live avatar only needs loading when it differs from the saved copy
    if (
        liveUrl !== undefined &&
        liveUrl !== SAVED_AVATAR_SOURCE_URL &&
        (await loadImage(liveUrl))
    ) {
        return liveUrl;
    }
    return (await loadImage(SAVED_AVATAR_SRC)) ? SAVED_AVATAR_SRC : null;
};

/**
 * The avatar picture to show, for reading with React's `use()`: the live
 * avatar if it changed since the saved copy was made and it loads, else the
 * saved copy, else null. It resolves once the chosen picture has loaded.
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
