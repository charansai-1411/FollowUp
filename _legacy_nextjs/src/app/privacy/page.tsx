import styles from '../legal.module.css';

export default function PrivacyPolicy() {
    return (
        <div className={styles.container}>
            <h1 className={styles.title}>Privacy Policy</h1>

            <div className={styles.section}>
                <h2 className={styles.sectionTitle}>Introduction</h2>
                <p className={styles.text}>
                    At FollowUpPro, we take your privacy seriously. This Privacy Policy explains how we collect, use, and protect your information when you use our WhatsApp follow-up automation service.
                </p>
            </div>

            <div className={styles.section}>
                <h2 className={styles.sectionTitle}>Data Collection</h2>
                <p className={styles.text}>
                    We collect only the minimum amount of data necessary to provide our services, including:
                </p>
                <ul className={styles.list}>
                    <li className={styles.listItem}>Account information (name, email, business details)</li>
                    <li className={styles.listItem}>Customer contact details you upload for follow-ups</li>
                    <li className={styles.listItem}>Message templates and schedules</li>
                </ul>
            </div>

            <div className={styles.section}>
                <h2 className={styles.sectionTitle}>Data Usage</h2>
                <p className={styles.text}>
                    Your data is used solely for the purpose of sending scheduled WhatsApp messages as directed by you. We do not sell, rent, or share your data with third parties for marketing purposes.
                </p>
            </div>

            <div className={styles.section}>
                <h2 className={styles.sectionTitle}>Data Security & Deletion</h2>
                <p className={styles.text}>
                    We employ industry-standard security measures to protect your data. You may request the deletion of your account and all associated data at any time by contacting support.
                </p>
            </div>
        </div>
    );
}
