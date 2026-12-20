import { useState } from 'react';

type AvatarStatus = 'ready' | 'loading' | 'missing';

/**
 * Picks which avatar image to show once AniList has answered: the live
 * avatar if it changed since the saved copy was made, then the saved copy,
 * then nothing. Each image counts as ready only once it has loaded, so the
 * circle shimmers until then.
 */
export const useAvatarSource = (
    liveUrl: string | null,
    saved: { src: string; sourceUrl: string },
): {
    src: string | undefined;
    status: AvatarStatus;
    onLoad: () => void;
    onError: () => void;
} => {
    const [failedSrcs, setFailedSrcs] = useState<readonly string[]>([]);
    const [loadedSrc, setLoadedSrc] = useState<string>();

    // The live avatar only needs downloading when it differs from the saved copy
    const newLiveUrl =
        liveUrl !== null && liveUrl !== saved.sourceUrl ? liveUrl : undefined;
    const src = [newLiveUrl, saved.src].find(
        (candidate) =>
            candidate !== undefined && !failedSrcs.includes(candidate),
    );

    let status: AvatarStatus = 'loading';
    if (src === undefined) {
        status = 'missing';
    } else if (src === loadedSrc) {
        status = 'ready';
    }

    return {
        src,
        status,
        onLoad: () => {
            setLoadedSrc(src);
        },
        onError: () => {
            if (src !== undefined) {
                setFailedSrcs((failed) => [...failed, src]);
            }
        },
    };
};
