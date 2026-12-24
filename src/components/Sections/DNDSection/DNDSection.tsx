import type { Ref } from 'react';
import { PageSection } from '@/components/PageSection';
import { sectionData } from '@/constants/sectionData';
import { ImageLink } from '@/components/ImageLink';
import { Paragraph } from '@/components/Paragraph';
import { InlineLink } from '@/components/InlineLink';
import { DiceRoller } from './DiceRoller';
import styles from './__styles__/DNDSection.module.scss';
import foundryLogo from './images/foundryLogo.png';
import dndBeyond from './images/dndBeyondLogo.png';
import forgeLogo from './images/forgeLogo.png';

const foundryHref = 'https://foundryvtt.com/';
const forgeHref = 'https://forge-vtt.com/';
const dndBeyondHref = 'https://www.dndbeyond.com/';

/** Props for {@link DNDSection} */
interface DNDSectionProps {
    /** Gives the parent the section, to track which one is on screen */
    sectionRef: Ref<HTMLElement>;
}

/** Why Mark plays D&D, a d20 to roll, and links to the tools behind the game. */
export function DNDSection({ sectionRef }: DNDSectionProps) {
    const foundryVTTLink = (
        <InlineLink href={foundryHref} linkText="Foundry VTT" />
    );

    const dndBeyondLink = (
        <InlineLink href={dndBeyondHref} linkText="D&D Beyond" />
    );

    const theForgeLink = <InlineLink href={forgeHref} linkText="The Forge" />;

    const lineBreak = (
        <>
            <br />
            <br />
        </>
    );

    return (
        <PageSection
            title={sectionData.DND.label}
            scrollSpyId={sectionData.DND.id}
            sectionRef={sectionRef}
            className={styles.dndPageSection}
        >
            <div className={styles.dndDescriptionContainer}>
                <div className={styles.initiativeRollerContainer}>
                    <DiceRoller />
                </div>
                <div className={styles.description}>
                    <Paragraph title="Why I Play D&D">
                        I&#39;m as passionate about Dungeons & Dragons as I am
                        about software development. I&#39;ve been playing with
                        the same group since 2018, and I own nearly every
                        sourcebook on {dndBeyondLink}. These days we play online
                        in {foundryVTTLink}, a virtual tabletop, with more than
                        100 JavaScript mods. {theForgeLink} hosts our game, so I
                        don&#39;t have to run it from my own computer.
                        {lineBreak}I&#39;m also the group&#39;s dungeon master,
                        which means I run the campaign: planning the adventures,
                        managing the server, and adding features to our virtual
                        tabletop. It has taught me a lot about leadership,
                        communication, and being a team player. It also
                        scratches my game development itch, since so much of the
                        work happens inside Foundry VTT.
                    </Paragraph>
                </div>
            </div>
            <div className={styles.dndLinks}>
                <ImageLink
                    image={foundryLogo}
                    imageAltText="Foundry Virtual Tabletop logo"
                    label="Foundry VTT"
                    href={foundryHref}
                    subText="Foundry VTT"
                />
                <ImageLink
                    image={forgeLogo}
                    imageAltText="The Forge logo"
                    label="The Forge"
                    href={forgeHref}
                    subText="The Forge"
                />
                <ImageLink
                    image={dndBeyond}
                    imageAltText="D&D Beyond logo"
                    label="D&D Beyond"
                    href={dndBeyondHref}
                    subText="D&D Beyond"
                />
            </div>
        </PageSection>
    );
}
