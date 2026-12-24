// These match the sizes in scss/_deviceDimensions.scss

/** The width of the desktop side nav */
export const NAV_WIDTH_PX = 300;

const PAGE_SECTION_MIN_WIDTH_PX = 800;

/** The space on each side of the page's sections */
export const MAIN_PAGE_HORIZONTAL_PADDING_PX = 40;

/** The widest screen that gets the narrow spacing and font sizes */
export const NARROW_VIEWPORT_MAX_WIDTH_PX =
    MAIN_PAGE_HORIZONTAL_PADDING_PX * 2 + PAGE_SECTION_MIN_WIDTH_PX;

/** The widest screen that gets the menu button instead of the side nav */
export const MENU_BUTTON_VIEWPORT_MAX_WIDTH_PX =
    NAV_WIDTH_PX + NARROW_VIEWPORT_MAX_WIDTH_PX;

/** The sticky header that holds the menu button on narrower screens */
export const HAMBURGER_NAV_HEIGHT_PX = 56;
