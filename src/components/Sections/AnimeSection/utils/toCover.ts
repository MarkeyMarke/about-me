import type { Cover } from '../../../CoverGrid';
import { getAniListAnimeUrl } from '../../../../utils/getAniListAnimeUrl';
import { getAniListCoverSrcSet } from './getAniListCoverSrcSet';
import type { FavoriteAnime } from '../../../../types/anime';

/** A favorite anime as a card in the cover grid. */
export const toCover = (anime: FavoriteAnime): Cover => ({
    id: String(anime.anilistId),
    title: anime.title,
    href: getAniListAnimeUrl(anime.anilistId),
    imageSrc: anime.coverUrl,
    imageSrcSet: getAniListCoverSrcSet(anime),
});
