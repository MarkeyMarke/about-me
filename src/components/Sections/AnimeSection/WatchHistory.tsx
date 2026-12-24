import { LoadingText } from '@/components/LoadingText';
import { ANIME_STATS_FALLBACK } from './constants/favoriteAnime';
import { WatchHistoryText } from './WatchHistoryText';
import type { AniListProfile } from './types';

/** Props for {@link WatchHistory} */
interface WatchHistoryProps {
    /** The live profile, or null for the saved numbers */
    profile: Promise<AniListProfile | null>;
}

/**
 * The intro's first paragraph, with Mark's live AniList numbers. The saved
 * numbers shape the placeholder, so it's about as long as the live text.
 */
export function WatchHistory({ profile }: WatchHistoryProps) {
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
