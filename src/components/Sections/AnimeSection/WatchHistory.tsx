import { InlineLink } from '../../InlineLink';
import { LoadingText } from '../../LoadingText';
import { ANIME_STATS_FALLBACK } from './constants/favoriteAnime';
import { ANILIST_PROFILE_URL } from './constants/anilistProfileUrl';
import { formatAnimeStats } from './utils/formatAnimeStats';
import type { AniListProfile } from '../../../services/anilist/types';
import type { AnimeStats } from '../../../types/anime';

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

/**
 * The intro's first paragraph, with Mark's live AniList numbers. The saved
 * numbers shape the placeholder, so it's about as long as the live text.
 */
export function WatchHistory({
    profile,
}: {
    profile: Promise<AniListProfile | null>;
}) {
    return (
        <LoadingText
            data={profile}
            placeholder={<WatchHistoryText stats={ANIME_STATS_FALLBACK} />}
        >
            {(live) => (
                <WatchHistoryText stats={live?.stats ?? ANIME_STATS_FALLBACK} />
            )}
        </LoadingText>
    );
}
