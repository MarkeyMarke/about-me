import type { MouseEventHandler } from 'react';
import cn from 'classnames';
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

interface NavItemProps {
    label: string;
    scrollSpyId: string;
    icon: IconDefinition;
    /** Styles come from the nav that shows the item */
    className?: string;
    /** Added while the item's section is on screen */
    activeClassName?: string;
    inView?: boolean;
    onClick?: MouseEventHandler<HTMLAnchorElement>;
}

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
