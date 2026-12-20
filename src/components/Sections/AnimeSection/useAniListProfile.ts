import { useEffect, useState } from 'react';
import { fetchAniListProfile } from '../../../services/anilist';
import type { AnimeStats } from '../../../types';

// How long the paragraph may show its placeholder before giving up on AniList
const PROFILE_TIMEOUT_MS = 3000;

/**
 * Mark's live AniList statistics and avatar. Loading until AniList answers, then the
 * live numbers; on any failure, or no answer within 3 seconds, the fallback.
 * It settles once, so the paragraph's text never changes after it appears.
 */
export const useAniListProfile = (
    fallback: AnimeStats,
): { loading: boolean; stats: AnimeStats; avatarUrl: string | null } => {
    const [result, setResult] = useState<{
        loading: boolean;
        stats: AnimeStats;
        avatarUrl: string | null;
    }>({ loading: true, stats: fallback, avatarUrl: null });

    useEffect(() => {
        const controller = new AbortController();
        let settled = false;
        // No avatar address means the page uses its saved copy
        const settle = (stats: AnimeStats, avatarUrl: string | null) => {
            if (!settled) {
                settled = true;
                setResult({ loading: false, stats, avatarUrl });
            }
        };
        const timeout = setTimeout(() => {
            controller.abort();
            settle(fallback, null);
        }, PROFILE_TIMEOUT_MS);

        fetchAniListProfile(controller.signal)
            .then(
                ({ stats, avatarUrl }) => {
                    settle(stats, avatarUrl);
                },
                () => {
                    settle(fallback, null);
                },
            )
            .finally(() => {
                clearTimeout(timeout);
            });

        return () => {
            settled = true;
            clearTimeout(timeout);
            controller.abort();
        };
    }, [fallback]);

    return result;
};
