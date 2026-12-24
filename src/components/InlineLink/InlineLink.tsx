import styles from './__styles__/InlineLink.module.scss';

/** Props for {@link InlineLink} */
interface InlineLinkProps {
    /** The page the link opens, in a new tab */
    href: string;
    /** The words to click, shown in italics */
    linkText: string;
}

/** A link to another site inside a line of text. */
export function InlineLink({ href, linkText }: InlineLinkProps) {
    return (
        <a
            href={href}
            rel="noopener noreferrer"
            target="_blank"
            className={styles.inlineLink}
        >
            <i>{linkText}</i>
        </a>
    );
}
