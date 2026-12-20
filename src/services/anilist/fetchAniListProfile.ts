import type { AnimeStats } from '../../types';

const ANILIST_API_URL = 'https://graphql.anilist.co';
const QUERY =
    'query { User(name: "FiNalStaR") { statistics { anime { count episodesWatched minutesWatched } } } }';

interface StatsAnswer {
    data?: {
        User?: {
            statistics?: {
                anime?: Partial<Record<keyof AnimeStats, unknown>>;
            };
        } | null;
    } | null;
    errors?: { message: string }[];
}

const isNumber = (value: unknown): value is number =>
    typeof value === 'number' && Number.isFinite(value);

/** Mark's current anime totals from AniList. Rejects on any problem. */
export const fetchAniListProfile = async (
    signal: AbortSignal,
): Promise<AnimeStats> => {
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

    const anime = answer.data?.User?.statistics?.anime;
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
    return { count, episodesWatched, minutesWatched };
};
