import { Suspense, use } from 'react';
import { ImageLink } from '../../ImageLink';
import {
    ANILIST_PROFILE_URL,
    type AniListProfile,
} from '../../../services/anilist';
import { getAvatarSrc } from './utils/getAvatarSrc';

interface AniListAvatarProps {
    profile: Promise<AniListProfile | null>;
    className?: string;
}

// Shimmers while loading; with no picture to show, a plain disc
function AvatarLink({
    loading = false,
    src,
    className,
}: {
    loading?: boolean;
    src?: string | null;
    className?: string;
}) {
    let imageStatus: 'loading' | 'missing' | 'ready' = 'ready';
    if (loading) {
        imageStatus = 'loading';
    } else if (!src) {
        imageStatus = 'missing';
    }

    return (
        <ImageLink
            href={ANILIST_PROFILE_URL}
            image={src ?? undefined}
            imageStatus={imageStatus}
            imageFadeIn
            imageAltText="Mark's AniList avatar"
            subText="AniList"
            imageFit="photo"
            className={className}
        />
    );
}

function LiveAvatar({ profile, className }: AniListAvatarProps) {
    return (
        <AvatarLink src={use(getAvatarSrc(profile))} className={className} />
    );
}

/**
 * Mark's avatar, linking to his AniList profile. It shimmers until AniList
 * has answered and the chosen picture has loaded, then fades in.
 */
export function AniListAvatar({ profile, className }: AniListAvatarProps) {
    return (
        <Suspense fallback={<AvatarLink loading className={className} />}>
            <LiveAvatar profile={profile} className={className} />
        </Suspense>
    );
}
