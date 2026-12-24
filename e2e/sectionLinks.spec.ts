import { expect } from '@playwright/test';
import { sectionData } from '@/constants/sectionData';
import { test } from './utils/test';
import { openPage } from './utils/openPage';
import { expectTitleInView } from './utils/expectTitleInView';

test.describe('opening a link to a section', () => {
    Object.values(sectionData).forEach((section) => {
        test(`show the title for /#${section.id}`, async ({ page }) => {
            await openPage(page, `/#${section.id}`);

            await expectTitleInView(page, section);
        });
    });

    ['/#', '/#123', '/#a=b'].forEach((path) => {
        test(`still show the page for ${path}`, async ({ page }) => {
            await openPage(page, path);

            await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
        });
    });
});
