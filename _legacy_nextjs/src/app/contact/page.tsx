import styles from './contact.module.css';

export default function Contact() {
    return (
        <div className={styles.container}>
            <h1 className={styles.title}>Get in Touch</h1>
            <p className={styles.subtitle}>
                Have questions about FollowUpPro? We&apos;re here to help.
            </p>

            <div className={styles.card}>
                <div className={styles.infoGroup}>
                    <span className={styles.label}>Email Us</span>
                    <div className={styles.value}>
                        <a href="mailto:support@followuppro.com" className={styles.link}>
                            support@followuppro.com
                        </a>
                    </div>
                </div>

                <div className={styles.infoGroup}>
                    <span className={styles.label}>Business Hours</span>
                    <div className={styles.value}>
                        Monday – Friday<br />
                        10:00 AM – 6:00 PM IST
                    </div>
                </div>
            </div>
        </div>
    );
}
