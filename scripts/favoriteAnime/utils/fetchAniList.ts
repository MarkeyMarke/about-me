import type { AnimeStats } from '../../../src/types/index.ts';
import { FavoriteAnimeError, type ListEntry } from '../types.ts';

const ANILIST_API_URL = 'https://graphql.anilist.co';

const QUERY = `
query ($userName: String) {
    MediaListCollection(userName: $userName, type: ANIME) {
        lists {
            entries {
                score(format: POINT_100)
                media {
                    id
                    isAdult
                    title { english romaji }
                    genres
                    popularity
                    coverImage { large extraLarge }
                    relations { edges { relationType node { id } } }
                }
            }
        }
    }
    User(name: $userName) {
        avatar { large }
        statistics { anime { count episodesWatched minutesWatched } }
    }
}`;

interface AniListAnswer {
    data?: {
        MediaListCollection: { lists: { entries: ListEntry[] }[] } | null;
        User: {
            avatar: { large: string };
            statistics: { anime: AnimeStats };
        } | null;
    } | null;
    errors?: { message: string }[];
}

/**
 * Everything the update needs from AniList in one request: every show on the
 * user's anime lists, their avatar and their totals.
 */
export const fetchAniList = async (
    userName: string,
): Promise<{ entries: ListEntry[]; avatarUrl: string; stats: AnimeStats }> => {
    const response = await fetch(ANILIST_API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
        },
        body: JSON.stringify({ query: QUERY, variables: { userName } }),
    });
    // AniList explains most failures in a JSON errors list, even with an
    // error status, so read the body before looking at the status.
    const answer = (await response.json().catch(() => undefined)) as
        AniListAnswer | undefined;

    const [firstError] = answer?.errors ?? [];
    if (firstError) {
        throw new FavoriteAnimeError(
            `AniList answered ${response.status}: ${firstError.message}`,
        );
    }
    if (!response.ok) {
        throw new FavoriteAnimeError(`AniList answered ${response.status}`);
    }
    const collection = answer?.data?.MediaListCollection;
    const user = answer?.data?.User;
    if (!collection || !user) {
        throw new FavoriteAnimeError(`AniList sent no data for ${userName}`);
    }

    return {
        entries: collection.lists.flatMap(({ entries }) => entries),
        avatarUrl: user.avatar.large,
        stats: user.statistics.anime,
    };
};
