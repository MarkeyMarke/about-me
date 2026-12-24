import { test as base } from '@playwright/test';
import { LIVE_ANIME_STATS } from '../constants/liveAnimeStats';

const PIXEL = Buffer.from(
    'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
    'base64',
);

const ANILIST_ANSWER = {
    data: {
        User: {
            avatar: { large: 'https://s4.anilist.co/avatar.png' },
            statistics: { anime: LIVE_ANIME_STATS },
        },
    },
};

interface Fixtures {
    /** Holds the circles behind the page still. On unless a test turns it off. */
    isWallpaperStill: boolean;
    stillWallpaper: undefined;
    stubbedSites: undefined;
}

/**
 * Playwright's `test`, with every other site stubbed: AniList always gives
 * the same answer and every remote picture is a single pixel, so results never
 * depend on the network. A test can add its own route on top.
 */
export const test = base.extend<Fixtures>({
    isWallpaperStill: [true, { option: true }],
    // CI machines have no graphics card, so redrawing the moving circles there
    // can take a second per frame, and scrolling tests run out of time
    stillWallpaper: [
        async ({ context, isWallpaperStill }, use) => {
            if (isWallpaperStill) {
                await context.addInitScript(() => {
                    document.addEventListener('DOMContentLoaded', () => {
                        const style = document.createElement('style');
                        style.textContent =
                            '[data-testid="wallpaper-circle"] { animation-play-state: paused !important; }';
                        document.head.append(style);
                    });
                });
            }
            await use(undefined);
        },
        { auto: true },
    ],
    stubbedSites: [
        async ({ context }, use) => {
            await context.route(
                ({ hostname }) => hostname !== 'localhost',
                async (route) => {
                    const request = route.request();
                    if (
                        request.url().startsWith('https://graphql.anilist.co')
                    ) {
                        await route.fulfill({
                            json: ANILIST_ANSWER,
                            headers: {
                                'Access-Control-Allow-Origin': '*',
                                'Access-Control-Allow-Headers': '*',
                            },
                        });
                    } else if (request.resourceType() === 'image') {
                        await route.fulfill({
                            contentType: 'image/png',
                            body: PIXEL,
                        });
                    } else {
                        await route.abort();
                    }
                },
            );
            await use(undefined);
        },
        { auto: true },
    ],
});
