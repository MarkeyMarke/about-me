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

interface WelcomeSectionProps {
    sectionRef: Ref<HTMLElement>;
}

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
                I&#39;m a web developer at work but also a game development
                enthusiast at home. I am passionate about building applications
                with responsive UI, accessibility, and a seamless flow in UX. I
                believe in strong communication and leadership with a
                growth-oriented mindset.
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
