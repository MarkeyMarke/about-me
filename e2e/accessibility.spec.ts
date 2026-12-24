import { AxeBuilder } from '@axe-core/playwright';
import { expect } from '@playwright/test';
import { test } from './utils/test';
import { openPage } from './utils/openPage';

test('have no accessibility problems axe can find', async ({ page }) => {
    // Without the fade-ins and the moving circles, colours hold still
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await openPage(page);

    const { violations } = await new AxeBuilder({ page }).analyze();

    expect(violations).toEqual([]);
});
