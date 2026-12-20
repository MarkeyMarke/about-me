import type { ListEntry } from '../types.ts';

/** The English title, or the romaji one for shows without an English title. */
export const getEntryTitle = ({ media }: ListEntry): string =>
    media.title.english ?? media.title.romaji;
