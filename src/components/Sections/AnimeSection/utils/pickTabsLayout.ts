import type { TabsLayout } from '../types';

/**
 * Picks the biggest layout whose tabs fit on one line. All widths are in
 * pixels.
 * @param regularWidth The width the regular tabs need.
 * @param smallWidth The width the small tabs need.
 * @param room The width there is.
 * @returns Regular or small tabs, or a dropdown when neither fits.
 */
export const pickTabsLayout = (
    regularWidth: number,
    smallWidth: number,
    room: number,
): TabsLayout => {
    if (regularWidth <= room) {
        return 'regular';
    }
    return smallWidth <= room ? 'small' : 'dropdown';
};
