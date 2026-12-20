import { useLayoutEffect, useRef, useState, type Ref } from 'react';
import { PageSection } from '../../PageSection';
import { ImageLink } from '../../ImageLink';
import { Paragraph } from '../../Paragraph';
import { InlineLink } from '../../InlineLink';
import { Tabs, type TabItem } from '../../Tab';
import { CoverGrid } from '../../CoverGrid';
import { sectionData } from '../../../constants/sectionData';
import {
    ANIME_STATS_FALLBACK,
    FAVORITE_ANIME_TABS,
    SAVED_AVATAR_SOURCE_URL,
    SAVED_AVATAR_SRC,
} from '../../../constants/favoriteAnime';
import {
    ANILIST_PROFILE_URL,
    formatAnimeStats,
} from '../../../services/anilist';
import type { AnimeTab } from '../../../types';
import { GenreSelect } from './GenreSelect';
import { useAniListProfile } from './useAniListProfile';
import { useAvatarSource } from './useAvatarSource';
import { useTabsLayout } from './useTabsLayout';
import { toCover } from './utils/toCover';
import styles from './__styles__/AnimeSection.module.scss';

const SAVED_AVATAR = {
    src: SAVED_AVATAR_SRC,
    sourceUrl: SAVED_AVATAR_SOURCE_URL,
};

interface AnimeSectionProps {
    sectionRef: Ref<HTMLElement>;
}

const coverGrid = ({ label, anime }: AnimeTab) => (
    <CoverGrid
        covers={anime.map(toCover)}
        label={label}
        siteName="AniList"
        phoneColumns={2}
    />
);

const [defaultTab] = FAVORITE_ANIME_TABS;
const tabData = FAVORITE_ANIME_TABS.map((tab): TabItem => ({
    id: tab.id,
    label: tab.label,
    content: coverGrid(tab),
}));

export function AnimeSection({ sectionRef }: AnimeSectionProps) {
    const [selectedId, setSelectedId] = useState(defaultTab?.id ?? '');
    const containerRef = useRef<HTMLDivElement>(null);
    const tabListRef = useRef<HTMLDivElement>(null);
    const layout = useTabsLayout(containerRef, tabListRef);
    // Whether keyboard focus is on the tabs or the dropdown. Removing the
    // focused element fires no blur, so this stays true across a switch.
    const focusInside = useRef(false);

    // Switching between tabs and the dropdown removes the focused control,
    // which would drop focus to the page. Hand it to the new control instead.
    useLayoutEffect(() => {
        const container = containerRef.current;
        if (
            !container ||
            !focusInside.current ||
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
    const { loading, stats, avatarUrl } =
        useAniListProfile(ANIME_STATS_FALLBACK);
    const avatar = useAvatarSource(loading, avatarUrl, SAVED_AVATAR);
    const { shows, episodes, days } = formatAnimeStats(stats);
    const selectedTab =
        FAVORITE_ANIME_TABS.find(({ id }) => id === selectedId) ?? defaultTab;

    const aniListLink = (
        <InlineLink linkText="AniList" href={ANILIST_PROFILE_URL} />
    );
    const firstParagraph = (
        <>
            I started watching anime in 2012, when my online friends from League
            of Legends told me it was better than American shows. I gave it a
            try and never stopped. Since then I&apos;ve logged {shows} anime and{' '}
            {episodes} episodes on {aniListLink}, which works out to {days} days
            of watching. I keep up with so many seasonal shows that I mostly
            watch on my own.
        </>
    );

    return (
        <PageSection
            title={sectionData.ANIME.label}
            scrollSpyId={sectionData.ANIME.id}
            sectionRef={sectionRef}
            className={styles.animePageSection}
        >
            <div className={styles.animeDescriptionContainer}>
                <ImageLink
                    href={ANILIST_PROFILE_URL}
                    image={avatar.src}
                    imageStatus={avatar.status}
                    onImageLoad={avatar.onLoad}
                    onImageError={avatar.onError}
                    imageAltText="Mark's AniList avatar"
                    subText="AniList"
                    imageFit="photo"
                    className={styles.aniListLink}
                />
                <div className={styles.description}>
                    <Paragraph title="Why I Watch Anime">
                        {/* Until AniList answers, the paragraph with the
                            numbers shows as shimmering bars shaped like its
                            text, so the text appears once and never changes */}
                        <span aria-busy={loading || undefined}>
                            {loading ? (
                                <>
                                    <span
                                        className={styles.placeholder}
                                        aria-hidden="true"
                                        inert
                                    >
                                        {firstParagraph}
                                    </span>
                                    <span className="visually-hidden">
                                        Loading
                                    </span>
                                </>
                            ) : (
                                <span className={styles.statsText}>
                                    {firstParagraph}
                                </span>
                            )}
                        </span>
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
            </div>
            <div
                className={styles.favoriteAnimeContainer}
                ref={containerRef}
                onFocus={() => {
                    focusInside.current = true;
                }}
                onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget)) {
                        focusInside.current = false;
                    }
                }}
            >
                <h3>Favorite Anime</h3>
                {layout === 'dropdown' ? (
                    <>
                        <GenreSelect
                            tabs={FAVORITE_ANIME_TABS}
                            selectedId={selectedId}
                            onSelect={setSelectedId}
                        />
                        {/* Keyed by genre, so each genre starts at its first card */}
                        <div
                            className={styles.genrePanel}
                            key={selectedTab?.id}
                        >
                            {selectedTab && coverGrid(selectedTab)}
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
