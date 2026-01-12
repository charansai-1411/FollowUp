import styles from '../legal.module.css';

export default function TermsOfService() {
    return (
        <div className={styles.container}>
            <h1 className={styles.title}>Terms of Service</h1>

            <div className={styles.section}>
                <h2 className={styles.sectionTitle}>Acceptance of Terms</h2>
                <p className={styles.text}>
                    By accessing or using FollowUpPro, you agree to be bound by these Terms of Service. If you do not agree, you may not use our services.
                </p>
            </div>

            <div className={styles.section}>
                <h2 className={styles.sectionTitle}>User Responsibilities</h2>
                <p className={styles.text}>
                    You are responsible for obtaining necessary consent from your customers before sending them messages via WhatsApp. You agree not to use our platform for spam, bulk messaging, or unsolicited marketing.
                </p>
            </div>

            <div className={styles.section}>
                <h2 className={styles.sectionTitle}>Prohibited Use</h2>
                <p className={styles.text}>
                    Misuse of the platform, including but not limited to sending spam, scraping data, or violating WhatsApp&apos;s Business Policy, will result in immediate suspension of your account.
                </p>
            </div>

            <div className={styles.section}>
                <h2 className={styles.sectionTitle}>Service Limitations</h2>
                <p className={styles.text}>
                    Message delivery is dependent on the WhatsApp Business API and third-party networks. We cannot guarantee 100% delivery rates and are not liable for messages not delivered due to technical issues outside our control.
                </p>
            </div>
        </div>
    );
}
