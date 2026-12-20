import { Suspense, use } from 'react';
import { InlineLink } from '../../InlineLink';
import { ANIME_STATS_FALLBACK } from '../../../constants/data/favoriteAnime';
import {
    ANILIST_PROFILE_URL,
    formatAnimeStats,
    type AniListProfile,
} from '../../../services/anilist';
import type { AnimeStats } from '../../../types';
import styles from './__styles__/WatchHistory.module.scss';

interface WatchHistoryProps {
    profile: Promise<AniListProfile | null>;
}

function WatchHistoryText({ stats }: { stats: AnimeStats }) {
    const { shows, episodes, days } = formatAnimeStats(stats);

    return (
        <>
            I started watching anime in 2012, when my online friends from League
            of Legends told me it was better than American shows. I gave it a
            try and never stopped. Since then I&apos;ve logged {shows} anime and{' '}
            {episodes} episodes on{' '}
            <InlineLink linkText="AniList" href={ANILIST_PROFILE_URL} />, which
            works out to {days} days of watching. I keep up with so many
            seasonal shows that I mostly watch on my own.
        </>
    );
}

function LiveWatchHistory({ profile }: WatchHistoryProps) {
    return (
        <span className={styles.statsText}>
            <WatchHistoryText
                stats={use(profile)?.stats ?? ANIME_STATS_FALLBACK}
            />
        </span>
    );
}

/**
 * The intro's first paragraph, with Mark's live AniList numbers. Until AniList
 * answers, it shows as shimmering bars shaped like its text, so the text
 * appears once and never changes.
 */
export function WatchHistory({ profile }: WatchHistoryProps) {
    return (
        <Suspense
            fallback={
                <span aria-busy="true">
                    <span
                        className={styles.placeholder}
                        aria-hidden="true"
                        inert
                    >
                        <WatchHistoryText stats={ANIME_STATS_FALLBACK} />
                    </span>
                    <span className="visually-hidden">Loading</span>
                </span>
            }
        >
            <LiveWatchHistory profile={profile} />
        </Suspense>
    );
}
