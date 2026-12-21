import { useEffect, useRef, type RefObject } from 'react';
import { Scrollspy } from '@makotot/ghostui';
import { NavBar } from '@/components/NavBar';
import { WelcomeSection } from '@/components/Sections/WelcomeSection';
import { ExperienceSection } from '@/components/Sections/ExperienceSection';
import { DNDSection } from '@/components/Sections/DNDSection';
import { GameDevSection } from '@/components/Sections/GameDevSection';
import { AnimeSection } from '@/components/Sections/AnimeSection';
import { AnimatedWallpaper } from '@/components/AnimatedWallpaper';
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

    // Scrollspy's types predate React 19's, where a ref's value can be null.
    const sectionRefs = [
        welcomeRef,
        expRef,
        dndRef,
        gameDevRef,
        animeRef,
    ] as RefObject<Element>[];

    useEffect(() => {
        if (window.location.href.indexOf('#') > 0) {
            const hash = window.location.href.split('#')[1] ?? '';
            const anchorMarker = document.querySelector(`#${hash}`);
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
            <AnimatedWallpaper />
            <Scrollspy sectionRefs={sectionRefs}>
                {({ currentElementIndexInViewport }) => (
                    <>
                        <NavBar
                            scrollSpyIndex={currentElementIndexInViewport}
                        />
                        <main className={styles.mainPage}>
                            <WelcomeSection sectionRef={welcomeRef} />
                            <ExperienceSection sectionRef={expRef} />
                            <DNDSection sectionRef={dndRef} />
                            <GameDevSection sectionRef={gameDevRef} />
                            <AnimeSection sectionRef={animeRef} />
                        </main>
                    </>
                )}
            </Scrollspy>
        </div>
    );
}
