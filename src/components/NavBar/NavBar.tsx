import { faLaptopCode } from '@fortawesome/free-solid-svg-icons/faLaptopCode';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { NavItem } from './NavItem';
import styles from './__styles__/NavBar.module.scss';
import { sectionData } from '../../constants/sectionData';
import { useIsDeviceNarrower } from '../../services/useIsDeviceNarrower';
import { HamburgerNavBar } from './HamburgerNavBar';
import { DESKTOP_VIEWPORT_MIN_WIDTH_PX } from '../../constants/deviceDimensions';

const sectionDataValues = Object.values(sectionData);

interface NavBarProps {
    scrollSpyIndex: number;
}

export function NavBar({ scrollSpyIndex }: NavBarProps) {
    const isNarrow = useIsDeviceNarrower(DESKTOP_VIEWPORT_MIN_WIDTH_PX);

    if (isNarrow) {
        return <HamburgerNavBar />;
    }

    return (
        <nav className={styles.desktopNav} aria-label="Sections">
            <header className={styles.navTitle}>
                <FontAwesomeIcon icon={faLaptopCode} size="2x" />
                <div className={styles.navTitleNames}>
                    <span>Mark</span>
                    <span>Casapao</span>
                </div>
            </header>
            {sectionDataValues.map(({ id, label, icon }, index) => (
                <NavItem
                    scrollSpyId={id}
                    label={label}
                    icon={icon}
                    key={id}
                    className={styles.navigationItem}
                    activeClassName={styles.scrollspyActive}
                    inView={scrollSpyIndex === index}
                />
            ))}
        </nav>
    );
}
