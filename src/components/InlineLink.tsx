import styles from './__styles__/InlineLink.module.scss';

interface InlineLinkProps {
    href: string;
    linkText: string;
}

function InlineLink({ href, linkText }: InlineLinkProps) {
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

export default InlineLink;
