import { InlineLink } from '@/components/InlineLink';
import { ANILIST_PROFILE_URL } from './constants/anilistProfileUrl';
import { formatAnimeStats } from './utils/formatAnimeStats';
import type { AnimeStats } from './types';

/** Props for {@link WatchHistoryText} */
interface WatchHistoryTextProps {
    /** The totals to put in the text */
    stats: AnimeStats;
}

/** The watch history paragraph's text for the given totals. */
export function WatchHistoryText({ stats }: WatchHistoryTextProps) {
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
