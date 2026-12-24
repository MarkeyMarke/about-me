// How long a picture may take to load before we give up on it
const IMAGE_TIMEOUT_MS = 3000;

/**
 * Loads a picture in the background, so it can show fully loaded.
 * @param src The picture's URL.
 * @returns A promise of true once it has loaded, or false if it fails or takes
 * over 3 seconds. It never rejects.
 */
export const loadImage = (src: string): Promise<boolean> =>
    new Promise((resolve) => {
        const image = new Image();
        const timeout = setTimeout(() => {
            resolve(false);
        }, IMAGE_TIMEOUT_MS);
        image.addEventListener('load', () => {
            clearTimeout(timeout);
            resolve(true);
        });
        image.addEventListener('error', () => {
            clearTimeout(timeout);
            resolve(false);
        });
        image.src = src;
    });
