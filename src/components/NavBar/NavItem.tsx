import type { MouseEventHandler } from 'react';
import cn from 'classnames';
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

/** Props for {@link NavItem} */
interface NavItemProps {
    /** The section's name, as the link shows it */
    label: string;
    /** The id of the section to scroll to */
    scrollSpyId: string;
    /** Shown before the label */
    icon: IconDefinition;
    /** Styles come from the nav that shows the item */
    className?: string;
    /** Added while the item's section is on screen */
    activeClassName?: string;
    /** Whether the item's section is the one on screen */
    inView?: boolean;
    /** Called on click, besides scrolling to the section */
    onClick?: MouseEventHandler<HTMLAnchorElement>;
}

/** A nav link to one of the page's sections. */
export function NavItem({
    label,
    scrollSpyId,
    icon,
    className,
    activeClassName,
    inView = false,
    onClick,
}: NavItemProps) {
    const classNames = cn(className, inView && activeClassName);

    return (
        <a
            href={`#${scrollSpyId}`}
            className={classNames}
            onClick={onClick}
            aria-current={inView ? 'location' : undefined}
        >
            <FontAwesomeIcon icon={icon} />
            <span>{label}</span>
        </a>
    );
}
