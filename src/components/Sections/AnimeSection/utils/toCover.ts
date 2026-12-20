import type { Cover } from '../../../CoverGrid';
import {
    getAniListAnimeUrl,
    getAniListCoverSrcSet,
} from '../../../../services/anilist';
import type { FavoriteAnime } from '../../../../types';

/** A favorite anime as a card in the cover grid. */
export const toCover = (anime: FavoriteAnime): Cover => ({
    id: String(anime.anilistId),
    title: anime.title,
    href: getAniListAnimeUrl(anime.anilistId),
    imageSrc: anime.coverUrl,
    imageSrcSet: getAniListCoverSrcSet(anime),
});
