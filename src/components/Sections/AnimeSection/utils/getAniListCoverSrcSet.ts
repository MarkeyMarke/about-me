import type { FavoriteAnime } from '../../../../types/anime';

/** The large cover at 1x, plus the extra large one for 2x screens. */
export const getAniListCoverSrcSet = ({
    coverUrl,
    coverUrl2x,
}: FavoriteAnime): string => `${coverUrl} 1x, ${coverUrl2x} 2x`;
