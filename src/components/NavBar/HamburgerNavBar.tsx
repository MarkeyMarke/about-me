import { useId, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLaptopCode } from '@fortawesome/free-solid-svg-icons/faLaptopCode';
import { faBars } from '@fortawesome/free-solid-svg-icons/faBars';
import { sectionData } from '@/constants/sectionData';
import { NavItem } from './NavItem';
import { SideDrawer } from './SideDrawer';
import styles from './__styles__/HamburgerNavBar.module.scss';

const sectionDataValues = Object.values(sectionData);

interface HamburgerNavBarProps {
    scrollSpyIndex: number;
}

export function HamburgerNavBar({ scrollSpyIndex }: HamburgerNavBarProps) {
    const [showMenu, setShowMenu] = useState(false);
    const menuId = useId();

    const handleMenuOpen = () => {
        setShowMenu(true);
    };

    const handleMenuClose = () => {
        setShowMenu(false);
    };

    return (
        <>
            <header className={styles.hamburgerNav}>
                <button
                    type="button"
                    aria-label="Open navigation menu"
                    aria-haspopup="dialog"
                    aria-expanded={showMenu}
                    aria-controls={showMenu ? menuId : undefined}
                    onClick={handleMenuOpen}
                >
                    <FontAwesomeIcon icon={faBars} />
                </button>
                <div className={styles.navTitle}>
                    <FontAwesomeIcon icon={faLaptopCode} />
                    <div className={styles.navTitleNames}>
                        <span>Mark</span>
                        <span>Casapao</span>
                    </div>
                </div>
            </header>
            <SideDrawer
                id={menuId}
                label="Navigation menu"
                show={showMenu}
                onHide={handleMenuClose}
                className={styles.menu}
                headerClassName={styles.menuHeader}
                bodyClassName={styles.menuBody}
            >
                <nav aria-label="Sections">
                    {sectionDataValues.map(({ id, label, icon }, index) => (
                        <NavItem
                            scrollSpyId={id}
                            label={label}
                            icon={icon}
                            key={id}
                            className={styles.navigationItem}
                            activeClassName={styles.scrollspyActive}
                            inView={scrollSpyIndex === index}
                            onClick={handleMenuClose}
                        />
                    ))}
                </nav>
            </SideDrawer>
        </>
    );
}
