import { expect } from '@playwright/test';
import { sectionData } from '@/constants/sectionData';
import { PHONE_VIEWPORT } from './constants/phoneViewport';
import { test } from './utils/test';
import { openNav } from './utils/openNav';
import { openPage } from './utils/openPage';
import { expectTitleInView } from './utils/expectTitleInView';

const { WELCOME, ANIME, ...middleSections } = sectionData;
// Each link starts from a section that isn't its own, so it has to scroll
const jumps = [
    { from: ANIME, to: WELCOME },
    ...Object.values(middleSections).map((to) => ({ from: WELCOME, to })),
    { from: WELCOME, to: ANIME },
];

jumps.forEach(({ from, to }) => {
    test(`scroll to ${to.label} from its nav link`, async ({ page }) => {
        await openPage(page, `/#${from.id}`);
        await expectTitleInView(page, from);

        const nav = await openNav(page);
        await nav.getByRole('link', { name: to.label }).click();

        await expectTitleInView(page, to);
    });
});

test.describe('on a phone-sized screen', () => {
    test.use({ viewport: PHONE_VIEWPORT });

    test('close the menu and show the title below the header', async ({
        page,
    }) => {
        await openPage(page);

        const nav = await openNav(page);
        await nav.getByRole('link', { name: sectionData.DND.label }).click();

        await expect(page.getByRole('dialog')).toBeHidden();
        await expectTitleInView(page, sectionData.DND);
    });
});
