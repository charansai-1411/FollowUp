import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className="container">
                <div className={styles.content}>
                    <div className={styles.column}>
                        <h3>FollowUpPro</h3>
                        <p>
                            Automated WhatsApp follow-up automation tool for small businesses.
                            Secure, compliant, and effective.
                        </p>
                    </div>
                    <div className={styles.column}>
                        <h3>Company</h3>
                        <div className={styles.links}>
                            <Link href="/" className={styles.link}>Home</Link>
                            <Link href="/contact" className={styles.link}>Contact</Link>
                        </div>
                    </div>
                    <div className={styles.column}>
                        <h3>Legal</h3>
                        <div className={styles.links}>
                            <Link href="/privacy" className={styles.link}>Privacy Policy</Link>
                            <Link href="/terms" className={styles.link}>Terms of Service</Link>
                        </div>
                    </div>
                </div>
                <div className={styles.copyright}>
                    &copy; {new Date().getFullYear()} FollowUpPro. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
