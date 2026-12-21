import { fetchAniListProfile } from './fetchAniListProfile';
import type { AniListProfile } from '../../../../services/anilist/types';

// How long the page may show its placeholders before giving up on AniList
const PROFILE_TIMEOUT_MS = 3000;

let profile: Promise<AniListProfile | null> | undefined;

const requestProfile = () =>
    new Promise<AniListProfile | null>((resolve) => {
        const controller = new AbortController();
        const timeout = setTimeout(() => {
            controller.abort();
            resolve(null);
        }, PROFILE_TIMEOUT_MS);
        fetchAniListProfile(controller.signal)
            .then(resolve, () => {
                resolve(null);
            })
            .finally(() => {
                clearTimeout(timeout);
            });
    });

/**
 * Mark's live AniList profile, for reading with React's `use()`. It's
 * requested once per page load, so every caller shares the same promise. It
 * never rejects: on any failure, or no answer within 3 seconds, it resolves
 * to null and the page uses its saved copies.
 */
export const getAniListProfile = (): Promise<AniListProfile | null> => {
    profile ??= requestProfile();
    return profile;
};
