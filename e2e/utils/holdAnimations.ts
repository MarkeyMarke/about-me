import type { Page } from '@playwright/test';

/**
 * From now on, holds every new script animation of any of these CSS
 * properties at a point between 0 (its start) and 1 (its end), so a slow
 * machine can't miss it.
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
