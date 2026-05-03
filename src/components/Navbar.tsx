/* eslint-disable @next/next/no-img-element */
import styles from "./Navbar.module.css";

export default function Navbar() {
    return (
        <nav className={styles.navbarContainer}>
            <img className={styles.logoImage} src="/logo.svg" alt="logo" />
        </nav>
    );
}
