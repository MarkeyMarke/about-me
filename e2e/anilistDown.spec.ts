import { expect } from '@playwright/test';
import { LIVE_ANIME_STATS } from './constants/liveAnimeStats';
import { test } from './utils/test';

test('show the saved numbers when AniList is down', async ({ page }) => {
    // Its API and its image server
    await page.route(
        ({ hostname }) => hostname.endsWith('anilist.co'),
        (route) => route.abort(),
    );
    await page.goto('/');

    const anime = page.getByRole('region', { name: 'Anime' });
    await expect(anime).toContainText(
        /logged (?:more than )?[\d,]+ anime and (?:over )?[\d,]+ episodes/,
    );
    await expect(anime).not.toContainText(
        LIVE_ANIME_STATS.count.toLocaleString('en-US'),
    );
    // The placeholder holds the same numbers, hidden, until the text is ready
    await expect(anime.locator('[aria-busy="true"]')).toHaveCount(0);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(
        anime.getByRole('link', { name: /AniList profile/ }),
    ).toBeVisible();
});
