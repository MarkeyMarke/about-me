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
                    <Paragraph title="My Passion For Games">
                        Although I did not pursue game development as a career,
                        I am still passionate about its industry and see games
                        as a work of art. Whether if it is composing music,
                        drawing assets, writing stories, or implementing
                        features, I admire every aspect of the games I play.
                        Right before my last year of college, I worked together
                        with some friends and managed to produce a game using{' '}
                        {unityLink} as a game engine. You can play it on{' '}
                        {shootyLink} for a small price, but I was in it less for
                        the money and more for the fun and learning experiences
                        it brought.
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
