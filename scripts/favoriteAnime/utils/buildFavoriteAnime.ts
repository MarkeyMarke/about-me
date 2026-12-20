import type { AnimeTab } from '../../../src/types/index.ts';
import { FavoriteAnimeError, type ListEntry, type PickTab } from '../types.ts';
import { getEntryTitle } from './getEntryTitle.ts';
import { getSeriesScore } from './getSeriesScore.ts';
import { getTabMeanScore } from './getTabMeanScore.ts';
import { indexEntries } from './indexEntries.ts';

const PICKS_PER_TAB = 10;

/**
 * Turns the picks into the site's tabs: checks every pick, sorts each tab's
 * covers from favorite down (series score, then AniList popularity, then
 * lower ID) and orders the tabs by Mark's mean score for their genres.
 */
export const buildFavoriteAnime = (
    pickTabs: readonly PickTab[],
    entries: readonly ListEntry[],
): AnimeTab[] => {
    const byId = indexEntries(entries);
    const pickedIds = new Set<number>();

    const tabs = pickTabs.map(({ id, label, genres, picks }) => {
        if (picks.length !== PICKS_PER_TAB) {
            throw new FavoriteAnimeError(
                `${id} has ${picks.length} picks; each tab needs exactly ${PICKS_PER_TAB}`,
            );
        }

        const anime = picks
            .map((pick) => {
                const { anilistId } = pick;
                if (pickedIds.has(anilistId)) {
                    throw new FavoriteAnimeError(
                        `${anilistId} is picked more than once`,
                    );
                }
                pickedIds.add(anilistId);

                const listEntry = byId.get(anilistId);
                if (!listEntry) {
                    throw new FavoriteAnimeError(
                        `${anilistId} is not on your AniList`,
                    );
                }
                const name = `${getEntryTitle(listEntry)} (${anilistId})`;
                if (listEntry.media.isAdult) {
                    throw new FavoriteAnimeError(
                        `${name} is marked adult on AniList, so it can't be shown`,
                    );
                }
                if (listEntry.score === 0) {
                    throw new FavoriteAnimeError(
                        `${name} has no score on your AniList`,
                    );
                }
                return {
                    pick,
                    listEntry,
                    seriesScore: getSeriesScore(anilistId, byId),
                };
            })
            .sort(
                (a, b) =>
                    b.seriesScore - a.seriesScore ||
                    b.listEntry.media.popularity -
                        a.listEntry.media.popularity ||
                    a.pick.anilistId - b.pick.anilistId,
            )
            .map(({ pick, listEntry }) => {
                const { large, extraLarge } = listEntry.media.coverImage;
                return {
                    anilistId: pick.anilistId,
                    title: pick.title ?? getEntryTitle(listEntry),
                    coverUrl: large,
                    coverUrl2x: extraLarge ?? large,
                };
            });

        return {
            tab: { id, label, anime },
            mean: getTabMeanScore(genres, byId),
        };
    });

    return tabs.sort((a, b) => b.mean - a.mean).map(({ tab }) => tab);
};
