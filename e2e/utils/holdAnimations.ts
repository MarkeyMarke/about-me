import type { Page } from '@playwright/test';

/**
 * From now on, holds every new script animation of the given properties still,
 * so a slow machine can't miss it.
 * @param page The page whose animations to hold.
 * @param properties The CSS properties. An animation of any of them is held.
 * @param progress Where to hold it, from 0 (its start) to 1 (its end).
 * @returns A promise that resolves once the page is set up.
 */
export const holdAnimations = (
    page: Page,
    properties: string[],
    progress: number,
) =>
    page.evaluate(
        ([heldProperties, heldProgress]) => {
            // eslint-disable-next-line @typescript-eslint/unbound-method -- called with its element below
            const { animate } = Element.prototype;
            Element.prototype.animate = function animateAndHold(
                frames,
                options,
            ) {
                const animation = animate.call(this, frames, options);
                if (
                    frames &&
                    heldProperties.some((property) => property in frames)
                ) {
                    const duration =
                        animation.effect?.getComputedTiming().duration;
                    animation.pause();
                    animation.currentTime = Number(duration) * heldProgress;
                }
                return animation;
            };
        },
        [properties, progress] as const,
    );
