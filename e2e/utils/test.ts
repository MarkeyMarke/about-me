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

/**
 * Playwright's `test`, with every other site stubbed: AniList always gives
 * the same answer and every remote picture is a single pixel, so results never
 * depend on the network. A test can add its own route on top.
 */
export const test = base.extend<{ stubbedSites: undefined }>({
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
