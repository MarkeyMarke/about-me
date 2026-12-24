import type { Locator, Page } from '@playwright/test';
import { sectionData } from '@/constants/sectionData';

export type Section = (typeof sectionData)[keyof typeof sectionData];

/** A section's title. The first section's is the page's h1, a greeting. */
export const getSectionTitle = (page: Page, { id, label }: Section): Locator =>
    id === sectionData.WELCOME.id
        ? page.getByRole('heading', { level: 1 })
        : page.getByRole('heading', { level: 2, name: label, exact: true });
