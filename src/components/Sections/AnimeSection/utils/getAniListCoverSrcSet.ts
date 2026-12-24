import type { FavoriteAnime } from '../types';

/**
 * Lists an anime's covers for sharp and regular screens.
 * @param anime The anime whose covers to use.
 * @returns A `srcset` with the large cover at 1x and the extra large at 2x.
 */
export const getAniListCoverSrcSet = ({
    coverUrl,
    coverUrl2x,
}: FavoriteAnime): string => `${coverUrl} 1x, ${coverUrl2x} 2x`;
