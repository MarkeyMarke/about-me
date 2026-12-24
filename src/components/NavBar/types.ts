/** Props for `NavBar`, and for the menu it shows on narrower screens */
export interface NavBarProps {
    /** The index of the section on screen, or -1 before it's known */
    scrollSpyIndex: number;
    /** Whether the wallpaper's circles are holding still */
    isWallpaperPaused: boolean;
    /** Called when the visitor flips the wallpaper switch */
    onWallpaperToggle: () => void;
}
