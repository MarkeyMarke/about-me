/**
 * Loads a picture in the background, so it can show fully loaded. It waits as
 * long as the browser does, so a slow connection still gets the picture.
 * @param src The picture's URL.
 * @returns A promise of true once it has loaded, or false if it fails. It
 * never rejects.
 */
export const loadImage = (src: string): Promise<boolean> =>
    new Promise((resolve) => {
        const image = new Image();
        image.addEventListener('load', () => {
            resolve(true);
        });
        image.addEventListener('error', () => {
            resolve(false);
        });
        image.src = src;
    });
