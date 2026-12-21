import type { Ref } from 'react';
import { PageSection } from '../../PageSection';
import { sectionData } from '../../../constants/data/sectionData';
import { ImageLink } from '../../ImageLink';
import steamAvatar from '../../../images/steamAvatar.jpg';
import styles from './__styles__/GameDevSection.module.scss';
import { Paragraph } from '../../Paragraph';
import { InlineLink } from '../../InlineLink';
import { CoverGrid } from '../../CoverGrid';
import { FAVORITE_GAMES } from '../../../constants/data/favoriteGames';

const steamProfileHref = 'https://steamcommunity.com/id/finaistar/';

interface GameDevSectionProps {
    sectionRef: Ref<HTMLElement>;
}

export function GameDevSection({ sectionRef }: GameDevSectionProps) {
    const shootyLink = (
        <InlineLink
            linkText="Steam"
            href="https://store.steampowered.com/app/1550430/Shooty/"
        />
    );

    const unityLink = <InlineLink linkText="Unity" href="https://unity.com/" />;

    return (
        <PageSection
            title={sectionData.GAME_DEV.label}
            scrollSpyId={sectionData.GAME_DEV.id}
            sectionRef={sectionRef}
            className={styles.gameDevPageSection}
        >
            <div className={styles.gameDevelopmentDescriptionContainer}>
                <ImageLink
                    href={steamProfileHref}
                    image={steamAvatar}
                    imageAltText="Mark's Steam avatar"
                    subText="Steam"
                    imageFit="photo"
                    className={styles.steamLink}
                />
                <div className={styles.description}>
                    <Paragraph title="Why I Play Games">
                        Like most people, I got into games because my friends
                        and family played them, and they were fun. That&apos;s
                        still the first thing I look for. Sometimes the fun is a
                        moving story, sometimes it&apos;s combat that keeps me
                        hooked, and sometimes it&apos;s just quality time with
                        friends. I play every day, about half the week on my own
                        and the other half with friends. To me, games are an art
                        that goes beyond what anime or TV can offer: instead of
                        watching a story, you live a whole experience
                        that&apos;s yours.
                        <br />
                        <br />
                        Right before my last year of college, a few friends and
                        I made a game in {unityLink} as a passion project. I
                        worked on the menus, my first time building them for a
                        real project. I learned how tricky it is to support both
                        keyboard and mouse, and to animate the transitions
                        between every menu. Looking back, it was a silly first
                        try, but you can still find it on {shootyLink}. I
                        don&apos;t make games anymore, though maybe I&apos;ll
                        have fun making one again when I retire. Here are some
                        of my favorite games.
                    </Paragraph>
                </div>
            </div>
            <div className={styles.favoriteGamesContainer}>
                <h3>Favorite Games</h3>
                <CoverGrid
                    covers={FAVORITE_GAMES}
                    label="Favorite games"
                    siteName="Steam"
                />
            </div>
        </PageSection>
    );
}
