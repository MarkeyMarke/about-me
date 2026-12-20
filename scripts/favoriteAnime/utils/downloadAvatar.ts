import { FavoriteAnimeError } from '../types.ts';

const IMAGE_EXTENSIONS = new Set(['png', 'jpg', 'jpeg', 'gif', 'webp']);

/**
 * Downloads the AniList avatar, so the site can bundle a copy that keeps
 * working even if AniList removes the file. Keeps AniList's file type.
 */
export const downloadAvatar = async (
    url: string,
): Promise<{ bytes: Uint8Array; extension: string }> => {
    const extension =
        /\.(\w+)$/.exec(new URL(url).pathname)?.[1]?.toLowerCase() ?? '';
    if (!IMAGE_EXTENSIONS.has(extension)) {
        throw new FavoriteAnimeError(
            `The avatar at ${url} has an unknown file type`,
        );
    }

    const response = await fetch(url);
    if (!response.ok) {
        throw new FavoriteAnimeError(
            `Downloading the avatar answered ${response.status}`,
        );
    }
    const contentType = response.headers.get('Content-Type') ?? '';
    if (!contentType.startsWith('image/')) {
        throw new FavoriteAnimeError(
            `The avatar at ${url} is not an image (${contentType})`,
        );
    }
    return { bytes: new Uint8Array(await response.arrayBuffer()), extension };
};
