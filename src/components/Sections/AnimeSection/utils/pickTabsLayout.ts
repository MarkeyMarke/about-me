export type TabsLayout = 'regular' | 'small' | 'dropdown';

/** The biggest layout whose tabs fit on one line, else a dropdown. */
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
