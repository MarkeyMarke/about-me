import { useEffect, useState } from 'react';
import { fetchAniListProfile } from '../../../services/anilist';
import type { AnimeStats } from '../../../types';

// How long the paragraph may show its placeholder before giving up on AniList
const STATS_TIMEOUT_MS = 3000;

/**
 * Mark's live AniList statistics. Loading until AniList answers, then the
 * live numbers; on any failure, or no answer within 3 seconds, the fallback.
 * It settles once, so the paragraph's text never changes after it appears.
 */
export const useAniListProfile = (
    fallback: AnimeStats,
): { loading: boolean; stats: AnimeStats } => {
    const [result, setResult] = useState({ loading: true, stats: fallback });

    useEffect(() => {
        const controller = new AbortController();
        let settled = false;
        const settle = (stats: AnimeStats) => {
            if (!settled) {
                settled = true;
                setResult({ loading: false, stats });
            }
        };
        const timeout = setTimeout(() => {
            controller.abort();
            settle(fallback);
        }, STATS_TIMEOUT_MS);

        fetchAniListProfile(controller.signal)
            .then(settle, () => {
                settle(fallback);
            })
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
