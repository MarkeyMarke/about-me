import type { AnimeStats, AniListProfile } from '../types';
import { ANILIST_USER_NAME } from '../constants/anilistUserName';

const ANILIST_API_URL = 'https://graphql.anilist.co';
const QUERY = `query { User(name: "${ANILIST_USER_NAME}") { avatar { large } statistics { anime { count episodesWatched minutesWatched } } } }`;

/** AniList's answer to `QUERY`, before its values have been checked */
interface StatsAnswer {
    data?: {
        User?: {
            avatar?: { large?: unknown };
            statistics?: {
                anime?: Partial<Record<keyof AnimeStats, unknown>>;
            };
        } | null;
    } | null;
    errors?: { message: string }[];
}

const isNumber = (value: unknown): value is number =>
    typeof value === 'number' && Number.isFinite(value);

/**
 * Asks AniList for Mark's current anime totals and avatar.
 * @param signal Cancels the request when aborted.
 * @returns The checked totals and avatar address. Rejects on any problem, so
 * the caller can fall back to the saved copies.
 */
export const fetchAniListProfile = async (
    signal: AbortSignal,
): Promise<AniListProfile> => {
    const response = await fetch(ANILIST_API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
        },
        body: JSON.stringify({ query: QUERY }),
        signal,
    });
    if (!response.ok) {
        throw new Error(`AniList answered ${response.status}`);
    }
    const answer = (await response.json()) as StatsAnswer;
    const [firstError] = answer.errors ?? [];
    if (firstError) {
        throw new Error(firstError.message);
    }

    const user = answer.data?.User;
    const anime = user?.statistics?.anime;
    const count = anime?.count;
    const episodesWatched = anime?.episodesWatched;
    const minutesWatched = anime?.minutesWatched;
    if (
        !isNumber(count) ||
        !isNumber(episodesWatched) ||
        !isNumber(minutesWatched)
    ) {
        throw new Error('AniList sent no anime statistics');
    }
    const avatarUrl = user?.avatar?.large;
    // Only a web address may become the avatar's image source
    if (typeof avatarUrl !== 'string' || !avatarUrl.startsWith('https://')) {
        throw new Error('AniList sent no avatar');
    }
    return { stats: { count, episodesWatched, minutesWatched }, avatarUrl };
};
