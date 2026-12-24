import { useLayoutEffect, useRef, useState, type Ref } from 'react';
import { PageSection } from '@/components/PageSection';
import { ImageLink } from '@/components/ImageLink';
import { Paragraph } from '@/components/Paragraph';
import { Tabs, type TabItem } from '@/components/Tab';
import { CoverGrid, type Cover } from '@/components/CoverGrid';
import { sectionData } from '@/constants/sectionData';
import { NARROW_VIEWPORT_MIN_WIDTH_PX } from '@/constants/deviceDimensions';
import { useIsDeviceNarrower } from '@/utils/useIsDeviceNarrower';
import { useSlideSwitch } from '@/utils/useSlideSwitch';
import { getAniListAnimeUrl } from '@/utils/getAniListAnimeUrl';
import { FAVORITE_ANIME_TABS } from './constants/favoriteAnime';
import { ANILIST_PROFILE_URL } from './constants/anilistProfileUrl';
import { getAniListProfile } from './utils/getAniListProfile';
import type { AnimeTab, FavoriteAnime } from './types';
import { GenreSelect } from './GenreSelect';
import { useTabsLayout } from './utils/useTabsLayout';
import { WatchHistory } from './WatchHistory';
import { getAvatarSrc } from './utils/getAvatarSrc';
import { getAniListCoverSrcSet } from './utils/getAniListCoverSrcSet';
import styles from './__styles__/AnimeSection.module.scss';

interface AnimeSectionProps {
    sectionRef: Ref<HTMLElement>;
}

/** A favorite anime as a card in the cover grid. */
const toCover = (anime: FavoriteAnime): Cover => ({
    id: String(anime.anilistId),
    title: anime.title,
    href: getAniListAnimeUrl(anime.anilistId),
    imageSrc: anime.coverUrl,
    imageSrcSet: getAniListCoverSrcSet(anime),
    siteName: 'AniList',
});

const renderCoverGrid = ({ label, anime }: AnimeTab) => (
    <CoverGrid covers={anime.map(toCover)} label={label} phoneColumns={2} />
);

const getGenreIndex = (genreId: string) =>
    FAVORITE_ANIME_TABS.findIndex(({ id }) => id === genreId);

const [defaultTab] = FAVORITE_ANIME_TABS;
const tabData = FAVORITE_ANIME_TABS.map((tab): TabItem => ({
    id: tab.id,
    label: tab.label,
    content: renderCoverGrid(tab),
}));

export function AnimeSection({ sectionRef }: AnimeSectionProps) {
    const [selectedId, setSelectedId] = useState(defaultTab?.id ?? '');
    const containerRef = useRef<HTMLDivElement>(null);
    const tabListRef = useRef<HTMLDivElement>(null);
    const layout = useTabsLayout(containerRef, tabListRef);
    // For the dropdown's covers; the tabs slide their own
    const { panelRef, switchPanel } = useSlideSwitch();
    // Whether keyboard focus is on the tabs or the dropdown. The browser does
    // fire a blur when the focused control is removed, but React ignores
    // events during its commit, so this stays true across a switch.
    const focusInsideRef = useRef(false);

    // Switching between tabs and the dropdown removes the focused control,
    // which would drop focus to the page. Hand it to the new control instead.
    useLayoutEffect(() => {
        const container = containerRef.current;
        if (
            !container ||
            !focusInsideRef.current ||
            container.contains(document.activeElement)
        ) {
            return;
        }
        container
            .querySelector<HTMLElement>(
                layout === 'dropdown'
                    ? 'select'
                    : '[role="tab"][aria-selected="true"]',
            )
            ?.focus();
    }, [layout]);
    // Requested once per page load and shared, so this is the same promise
    // on every render
    const profile = getAniListProfile();
    const selectedTab =
        FAVORITE_ANIME_TABS.find(({ id }) => id === selectedId) ?? defaultTab;
    // Narrow screens stack the avatar under the text. It's moved in the HTML,
    // not with CSS order, so Tab reaches it in the order it's shown.
    const isNarrow = useIsDeviceNarrower(NARROW_VIEWPORT_MIN_WIDTH_PX);
    // Shimmers until AniList answers and the chosen picture has loaded, then
    // fades it in
    const avatar = (
        <ImageLink
            href={ANILIST_PROFILE_URL}
            image={getAvatarSrc(profile)}
            imageAltText="Mark's AniList avatar"
            label="Mark's AniList profile"
            subText="AniList"
            imageFit="photo"
        />
    );

    return (
        <PageSection
            title={sectionData.ANIME.label}
            scrollSpyId={sectionData.ANIME.id}
            sectionRef={sectionRef}
            className={styles.animePageSection}
        >
            <div className={styles.animeDescriptionContainer}>
                {!isNarrow && avatar}
                <div className={styles.description}>
                    <Paragraph title="Why I Watch Anime">
                        <WatchHistory profile={profile} />
                        <br />
                        <br />
                        What I look for most is a story that moves my heart in a
                        way I can never forget, and those are the ones that get
                        a perfect score from me. I also love a world I can lose
                        myself in. Mushoku Tensei is my favorite example: its
                        world building is immersive, and every character has
                        detailed motives and aspirations while still playing an
                        important role in the plot. With so many shows behind
                        me, I can&apos;t name a single one to recommend.
                        I&apos;d rather pick something that fits exactly what
                        you&apos;re looking for. Here are some of my favorites,
                        sorted by genre.
                    </Paragraph>
                </div>
                {isNarrow && avatar}
            </div>
            <div
                className={styles.favoriteAnimeContainer}
                ref={containerRef}
                onFocus={() => {
                    focusInsideRef.current = true;
                }}
                onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget)) {
                        focusInsideRef.current = false;
                    }
                }}
            >
                <h3>Favorite Anime</h3>
                {layout === 'dropdown' ? (
                    <>
                        <GenreSelect
                            tabs={FAVORITE_ANIME_TABS}
                            selectedId={selectedId}
                            onSelect={(id) => {
                                switchPanel(
                                    () => {
                                        setSelectedId(id);
                                    },
                                    getGenreIndex(id) >
                                        getGenreIndex(selectedId),
                                );
                            }}
                        />
                        {/* Keyed by genre, so each genre starts at its first card */}
                        <div
                            ref={panelRef}
                            className={styles.genrePanel}
                            key={selectedTab?.id}
                        >
                            {selectedTab && renderCoverGrid(selectedTab)}
                        </div>
                    </>
                ) : (
                    <Tabs
                        tabData={tabData as [TabItem, ...TabItem[]]}
                        label="Favorite anime by genre"
                        selectedId={selectedId}
                        onSelect={setSelectedId}
                        size={layout}
                        tabListRef={tabListRef}
                    />
                )}
            </div>
        </PageSection>
    );
}
