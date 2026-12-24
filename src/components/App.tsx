import { useEffect, useMemo, useRef } from 'react';
import { NavBar } from '@/components/NavBar';
import { WelcomeSection } from '@/components/Sections/WelcomeSection';
import { ExperienceSection } from '@/components/Sections/ExperienceSection';
import { DNDSection } from '@/components/Sections/DNDSection';
import { GameDevSection } from '@/components/Sections/GameDevSection';
import { AnimeSection } from '@/components/Sections/AnimeSection';
import {
    AnimatedWallpaper,
    useWallpaperPause,
} from '@/components/AnimatedWallpaper';
import {
    MENU_BUTTON_VIEWPORT_MAX_WIDTH_PX,
    HAMBURGER_NAV_HEIGHT_PX,
} from '@/constants/deviceDimensions';
import { useCurrentSectionIndex } from '@/utils/useCurrentSectionIndex';
import { useIsDeviceNarrower } from '@/utils/useIsDeviceNarrower';
// Has to load after the components' styles: the cascade depends on the order
import '@/styles/global.scss';
import styles from './__styles__/App.module.scss';

/** The whole page: the wallpaper, the nav and every section. */
export function App() {
    const welcomeRef = useRef<HTMLElement>(null);
    const expRef = useRef<HTMLElement>(null);
    const dndRef = useRef<HTMLElement>(null);
    const gameDevRef = useRef<HTMLElement>(null);
    const animeRef = useRef<HTMLElement>(null);
    const pageEndRef = useRef<HTMLDivElement>(null);
    const { isPaused, togglePause } = useWallpaperPause();
    // The same list every render, so the sections are observed only once
    const sectionRefs = useMemo(
        () => [welcomeRef, expRef, dndRef, gameDevRef, animeRef],
        [],
    );

    // On narrower screens the sticky header covers the top of the page, and
    // a section hidden under it shouldn't count as the one on screen
    const hasStickyHeader = useIsDeviceNarrower(
        MENU_BUTTON_VIEWPORT_MAX_WIDTH_PX,
    );
    const currentSectionIndex = useCurrentSectionIndex(sectionRefs, {
        topInsetPx: hasStickyHeader ? HAMBURGER_NAV_HEIGHT_PX : 0,
        pageEndRef,
    });

    // On load, the browser looks for the hash's section before React has
    // rendered it. An unusual hash like #123 is safe here, but would make
    // querySelector throw and blank the page.
    useEffect(() => {
        const sectionId = window.location.hash.slice(1);
        document.getElementById(sectionId)?.scrollIntoView();
    }, []);

    return (
        <div>
            <AnimatedWallpaper isPaused={isPaused} />
            <NavBar
                scrollSpyIndex={currentSectionIndex}
                isWallpaperPaused={isPaused}
                onWallpaperToggle={togglePause}
            />
            <main className={styles.mainPage}>
                <WelcomeSection sectionRef={welcomeRef} />
                <ExperienceSection sectionRef={expRef} />
                <DNDSection sectionRef={dndRef} />
                <GameDevSection sectionRef={gameDevRef} />
                <AnimeSection sectionRef={animeRef} />
                <div ref={pageEndRef} />
            </main>
        </div>
    );
}
