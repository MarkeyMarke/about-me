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
    DESKTOP_VIEWPORT_MIN_WIDTH_PX,
    HAMBURGER_NAV_HEIGHT_PX,
} from '@/constants/deviceDimensions';
import { useCurrentSectionIndex } from '@/utils/useCurrentSectionIndex';
import { useIsDeviceNarrower } from '@/utils/useIsDeviceNarrower';
// Loaded after the components' styles, like the old App.scss, so the cascade
// stays the same.
import '@/styles/global.scss';
import styles from './__styles__/App.module.scss';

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
    const hasStickyHeader = useIsDeviceNarrower(DESKTOP_VIEWPORT_MIN_WIDTH_PX);
    const currentSectionIndex = useCurrentSectionIndex(sectionRefs, {
        topInsetPx: hasStickyHeader ? HAMBURGER_NAV_HEIGHT_PX : 0,
        pageEndRef,
    });

    useEffect(() => {
        if (window.location.href.indexOf('#') > 0) {
            const hash = window.location.href.split('#')[1] ?? '';
            // Not querySelector, which throws on a hash like #123 and would
            // blank the whole page
            const anchorMarker = document.getElementById(hash);
            if (anchorMarker) {
                const timeout = setTimeout(() => {
                    anchorMarker.scrollIntoView(true);
                }, 50);
                return () => {
                    clearTimeout(timeout);
                };
            }
        }
        return undefined;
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
                {/* Tells the nav when the end of the page is on screen */}
                <div ref={pageEndRef} />
            </main>
        </div>
    );
}
