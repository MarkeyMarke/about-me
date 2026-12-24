import type { Locator, Page } from '@playwright/test';
import { sectionData } from '@/constants/sectionData';

/** One of the page's sections, from `sectionData` */
export type Section = (typeof sectionData)[keyof typeof sectionData];

/**
 * Finds a section's title. The first section's is the page's h1, a greeting.
 * @param page The page to look in.
 * @param section The section whose title to find.
 * @returns The heading's locator.
 */
export const getSectionTitle = (page: Page, { id, label }: Section): Locator =>
    id === sectionData.WELCOME.id
        ? page.getByRole('heading', { level: 1 })
        : page.getByRole('heading', { level: 2, name: label, exact: true });
