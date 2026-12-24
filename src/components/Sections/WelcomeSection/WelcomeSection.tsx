import type { Ref } from 'react';
import { faGithub } from '@fortawesome/free-brands-svg-icons/faGithub';
import { faLinkedin } from '@fortawesome/free-brands-svg-icons/faLinkedin';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons/faEnvelope';
import { PageSection } from '@/components/PageSection';
import { Paragraph } from '@/components/Paragraph';
import { sectionData } from '@/constants/sectionData';
import { IconButton } from '@/components/IconButton';
import { LoadingImage } from '@/components/LoadingImage';
import { FAVORITE_QUOTES } from './constants/favoriteQuotes';
import { getProfilePictureSrc } from './utils/getProfilePictureSrc';
import { QuoteOfTheDay } from './QuoteOfTheDay';
import styles from './__styles__/WelcomeSection.module.scss';

/** Props for {@link WelcomeSection} */
interface WelcomeSectionProps {
    /** Gives the parent the section, to track which one is on screen */
    sectionRef: Ref<HTMLElement>;
}

/** The first section: Mark's picture, a quote, an intro and contact links. */
export function WelcomeSection({ sectionRef }: WelcomeSectionProps) {
    return (
        <PageSection
            title="Nice to meet you, I'm Mark"
            scrollSpyId={sectionData.WELCOME.id}
            sectionRef={sectionRef}
            className={styles.welcomePageSection}
            headingLevel={1}
        >
            <div className={styles.quoteContainer}>
                <div className={styles.profilePicBorder}>
                    <LoadingImage
                        image={getProfilePictureSrc()}
                        alt="Profile of Mark Casapao"
                    />
                </div>
                <QuoteOfTheDay quotes={FAVORITE_QUOTES} />
            </div>
            <Paragraph title="About Me" headingLevel={2}>
                I&#39;m a web developer by day and a game development enthusiast
                by night. I care about building apps that look right on any
                screen, work for everyone, and feel effortless to use. I believe
                good software comes from clear communication, strong leadership,
                and a team that never stops learning.
            </Paragraph>
            <div className={styles.welcomePageSectionIconButtons}>
                <IconButton
                    href="https://www.linkedin.com/in/mkccasapao/"
                    icon={faLinkedin}
                    ariaLabel="LinkedIn"
                />
                <IconButton
                    href="https://github.com/MarkeyMarke"
                    icon={faGithub}
                    ariaLabel="GitHub"
                />
                <IconButton
                    href="mailto:casapao.markkenneth@gmail.com"
                    icon={faEnvelope}
                    ariaLabel="Email"
                />
            </div>
        </PageSection>
    );
}
