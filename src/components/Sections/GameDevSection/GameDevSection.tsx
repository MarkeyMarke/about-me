import type { Ref } from 'react';
import { PageSection } from '@/components/PageSection';
import { sectionData } from '@/constants/sectionData';
import { ImageLink } from '@/components/ImageLink';
import { Paragraph } from '@/components/Paragraph';
import { InlineLink } from '@/components/InlineLink';
import { CoverGrid } from '@/components/CoverGrid';
import { NARROW_VIEWPORT_MIN_WIDTH_PX } from '@/constants/deviceDimensions';
import { useIsDeviceNarrower } from '@/utils/useIsDeviceNarrower';
import styles from './__styles__/GameDevSection.module.scss';
import steamAvatar from './images/steamAvatar.jpg';
import { FAVORITE_GAMES } from './constants/favoriteGames';

const steamProfileHref = 'https://steamcommunity.com/id/finaistar/';

/** Props for {@link GameDevSection} */
interface GameDevSectionProps {
    /** Gives the parent the section, to track which one is on screen */
    sectionRef: Ref<HTMLElement>;
}

/** Why Mark plays games, the game Mark helped make, and favorite games. */
export function GameDevSection({ sectionRef }: GameDevSectionProps) {
    const shootyLink = (
        <InlineLink
            linkText="Steam"
            href="https://store.steampowered.com/app/1550430/Shooty/"
        />
    );

    const unityLink = <InlineLink linkText="Unity" href="https://unity.com/" />;

    // Narrow screens stack the avatar under the text. It's moved in the HTML,
    // not with CSS order, so Tab reaches it in the order it's shown.
    const isNarrow = useIsDeviceNarrower(NARROW_VIEWPORT_MIN_WIDTH_PX);
    // A saved copy of the avatar: Steam doesn't let a browser read profile data
    // from another site, and its Web API needs a key that can't ship in a page
    const avatar = (
        <ImageLink
            href={steamProfileHref}
            image={steamAvatar}
            imageAltText="Mark's Steam avatar"
            label="Mark's Steam profile"
            subText="Steam"
            imageFit="photo"
        />
    );

    return (
        <PageSection
            title={sectionData.GAME_DEV.label}
            scrollSpyId={sectionData.GAME_DEV.id}
            sectionRef={sectionRef}
            className={styles.gameDevPageSection}
        >
            <div className={styles.gameDevelopmentDescriptionContainer}>
                {!isNarrow && avatar}
                <div className={styles.description}>
                    <Paragraph title="Why I Play Games">
                        Like most people, I got into games because my friends
                        and family played them, and I found them fun. Fun is
                        still the first thing I look for. Sometimes it comes
                        from a moving story, sometimes from combat that keeps me
                        hooked, and sometimes just from quality time with
                        friends. I play every day, about half the week on my own
                        and the other half with friends. To me, games are an art
                        form that goes beyond what anime or TV can offer:
                        instead of watching a story, you live an experience
                        that&apos;s your own.
                        <br />
                        <br />
                        Right before my last year of college, a few friends and
                        I made a game in {unityLink} as a passion project. I
                        worked on the menus, the first I had ever built for a
                        real project, and learned how tricky it is to support
                        both keyboard and mouse and to animate the transitions
                        between menus. Looking back, it was a silly first try,
                        but you can still find it on {shootyLink}. I don&apos;t
                        make games anymore, though maybe I&apos;ll have fun
                        making one again when I retire. Here are some of my
                        favorite games.
                    </Paragraph>
                </div>
                {isNarrow && avatar}
            </div>
            <div className={styles.favoriteGamesContainer}>
                <h3>Favorite Games</h3>
                <CoverGrid covers={FAVORITE_GAMES} label="Favorite games" />
            </div>
        </PageSection>
    );
}
