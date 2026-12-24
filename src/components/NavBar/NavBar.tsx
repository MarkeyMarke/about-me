import { faLaptopCode } from '@fortawesome/free-solid-svg-icons/faLaptopCode';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { sectionData } from '@/constants/sectionData';
import { useIsDeviceNarrower } from '@/utils/useIsDeviceNarrower';
import { DESKTOP_VIEWPORT_MIN_WIDTH_PX } from '@/constants/deviceDimensions';
import { NavItem } from './NavItem';
import styles from './__styles__/NavBar.module.scss';
import { HamburgerNavBar } from './HamburgerNavBar';
import { WallpaperToggle } from './WallpaperToggle';

const sectionDataValues = Object.values(sectionData);

interface NavBarProps {
    scrollSpyIndex: number;
    isWallpaperPaused: boolean;
    onWallpaperToggle: () => void;
}

export function NavBar({
    scrollSpyIndex,
    isWallpaperPaused,
    onWallpaperToggle,
}: NavBarProps) {
    const isNarrow = useIsDeviceNarrower(DESKTOP_VIEWPORT_MIN_WIDTH_PX);

    if (isNarrow) {
        return (
            <HamburgerNavBar
                scrollSpyIndex={scrollSpyIndex}
                isWallpaperPaused={isWallpaperPaused}
                onWallpaperToggle={onWallpaperToggle}
            />
        );
    }

    return (
        <nav className={styles.desktopNav} aria-label="Sections">
            <header className={styles.navTitle}>
                <FontAwesomeIcon icon={faLaptopCode} size="2x" />
                <div>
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
            <WallpaperToggle
                isPaused={isWallpaperPaused}
                onToggle={onWallpaperToggle}
                className={styles.wallpaperToggle}
            />
        </nav>
    );
}
