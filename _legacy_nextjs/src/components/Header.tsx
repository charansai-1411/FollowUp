import Link from 'next/link';
import styles from './Header.module.css';

export default function Header() {
    return (
        <header className={styles.header}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                <Link href="/" className={styles.logo}>
                    FollowUpPro
                </Link>
                <nav className={styles.nav}>
                    <Link href="/" className={styles.navLink}>Home</Link>
                    <Link href="/privacy" className={styles.navLink}>Privacy</Link>
                    <Link href="/terms" className={styles.navLink}>Terms</Link>
                    <Link href="/contact" className={styles.cta}>Contact Us</Link>
                </nav>
            </div>
        </header>
    );
}
