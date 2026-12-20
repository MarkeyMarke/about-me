import { Suspense, use } from 'react';
import { ImageLink } from '../../ImageLink';
import {
    SAVED_AVATAR_SOURCE_URL,
    SAVED_AVATAR_SRC,
} from '../../../constants/data/favoriteAnime';
import {
    ANILIST_PROFILE_URL,
    type AniListProfile,
} from '../../../services/anilist';
import { useAvatarSource } from './useAvatarSource';

const SAVED_AVATAR = {
    src: SAVED_AVATAR_SRC,
    sourceUrl: SAVED_AVATAR_SOURCE_URL,
};

interface AniListAvatarProps {
    profile: Promise<AniListProfile | null>;
    className?: string;
}

type AvatarSource = ReturnType<typeof useAvatarSource>;

// Without an avatar source yet, the link shimmers
function AvatarLink({
    avatar,
    className,
}: {
    avatar?: AvatarSource;
    className?: string;
}) {
    return (
        <ImageLink
            href={ANILIST_PROFILE_URL}
            image={avatar?.src}
            imageStatus={avatar?.status ?? 'loading'}
            onImageLoad={avatar?.onLoad}
            onImageError={avatar?.onError}
            imageAltText="Mark's AniList avatar"
            subText="AniList"
            imageFit="photo"
            className={className}
        />
    );
}

function LiveAvatar({ profile, className }: AniListAvatarProps) {
    const avatar = useAvatarSource(
        use(profile)?.avatarUrl ?? null,
        SAVED_AVATAR,
    );

    return <AvatarLink avatar={avatar} className={className} />;
}

/**
 * Mark's avatar, linking to his AniList profile. It shimmers until AniList
 * has answered and the chosen image has loaded.
 */
export function AniListAvatar({ profile, className }: AniListAvatarProps) {
    return (
        <Suspense fallback={<AvatarLink className={className} />}>
            <LiveAvatar profile={profile} className={className} />
        </Suspense>
    );
}
