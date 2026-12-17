import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLaptopCode } from '@fortawesome/free-solid-svg-icons/faLaptopCode';
import { faBars } from '@fortawesome/free-solid-svg-icons/faBars';
import sectionData from '../../constants/sectionData';
import NavItem from './NavItem';
import SideDrawer from './SideDrawer';
import styles from './__styles__/HamburgerNavBar.module.scss';

const sectionDataValues = Object.values(sectionData);

function HamburgerNavBar() {
    const [showMenu, setShowMenu] = useState(false);

    const handleMenuOpen = () => {
        setShowMenu(true);
    };

    const handleMenuClose = () => {
        setShowMenu(false);
    };

    return (
        <>
            <nav className={styles.hamburgerNav}>
                <button
                    type="button"
                    aria-label="Open navigation menu"
                    onClick={handleMenuOpen}
                >
                    <FontAwesomeIcon icon={faBars} />
                </button>
                <header className={styles.navTitle}>
                    <FontAwesomeIcon icon={faLaptopCode} />
                    <div className={styles.navTitleNames}>
                        <h1>Mark</h1>
                        <h1>Casapao</h1>
                    </div>
                </header>
            </nav>
            <SideDrawer
                show={showMenu}
                onHide={handleMenuClose}
                className={styles.menu}
                headerClassName={styles.menuHeader}
                bodyClassName={styles.menuBody}
            >
                {sectionDataValues.map(({ id, label, icon }) => (
                    <NavItem
                        scrollSpyId={id}
                        label={label}
                        icon={icon}
                        key={id}
                        className={styles.navigationItem}
                        onClick={handleMenuClose}
                    />
                ))}
            </SideDrawer>
        </>
    );
}

export default HamburgerNavBar;
