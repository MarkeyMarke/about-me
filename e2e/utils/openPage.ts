import { expect, type Page } from '@playwright/test';
import { LIVE_ANIME_STATS } from '../constants/liveAnimeStats';

/**
 * Opens the page and waits until it shows AniList's answer. By then React has
 * run its effects, so a page that crashed on load is already blank.
 */
export const openPage = async (page: Page, path = '/') => {
    await page.goto(path);
    await expect(page.getByRole('region', { name: 'Anime' })).toContainText(
        `${LIVE_ANIME_STATS.count.toLocaleString('en-US')} anime`,
    );
};
