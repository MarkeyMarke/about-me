import { useEffect, useState } from 'react';

type AvatarStatus = 'ready' | 'loading' | 'missing';

// How long a new avatar may take to load before the saved copy shows instead
const LIVE_AVATAR_TIMEOUT_MS = 3000;

/**
 * Picks which avatar image to show once AniList has answered: the live
 * avatar if it changed since the saved copy was made, then the saved copy,
 * then nothing. Each image counts as ready only once it has loaded, so the
 * circle shimmers until then. A new avatar that hasn't loaded within 3 seconds
 * counts as failed, so the circle never shimmers for long.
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

    const waitingForLiveAvatar =
        src !== undefined && src === newLiveUrl && src !== loadedSrc;
    useEffect(() => {
        if (!waitingForLiveAvatar) {
            return undefined;
        }
        const timeout = setTimeout(() => {
            setFailedSrcs((failed) => [...failed, src]);
        }, LIVE_AVATAR_TIMEOUT_MS);
        return () => {
            clearTimeout(timeout);
        };
    }, [waitingForLiveAvatar, src]);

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
