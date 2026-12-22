// Layout sizes several components use; they match the ones in
// scss/_deviceDimensions.scss
export const NAV_WIDTH_PX = 300;
const PAGE_SECTION_MIN_WIDTH_PX = 800;
export const MAIN_PAGE_HORIZONTAL_PADDING_PX = 40;

/*
    The minimum width needed to support normal spacing and font sizes
    Calculates: Main page padding + page section width
*/
export const NARROW_VIEWPORT_MIN_WIDTH_PX =
    MAIN_PAGE_HORIZONTAL_PADDING_PX * 2 + PAGE_SECTION_MIN_WIDTH_PX;
