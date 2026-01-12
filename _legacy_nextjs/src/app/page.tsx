import Link from 'next/link';
import styles from './page.module.css';

export default function Home() {
  return (
    <div className="container">
      {/* Hero Section */}
      <section className={styles.hero}>
        <h1 className={styles.heroTitle}>
          Automated WhatsApp Follow-Ups for Small Businesses
        </h1>
        <p className={styles.heroSubtitle}>
          Never miss a lead again. Send scheduled WhatsApp follow-up messages using the official WhatsApp Business API.
        </p>
        <Link href="/contact" className={styles.heroCta}>
          Join Waitlist
        </Link>
      </section>

      {/* What We Do Section */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>What We Do</h2>
        <div className={styles.featuresGrid}>
          <div className={styles.featureCard}>
            <span className={styles.featureIcon}>📝</span>
            <h3 className={styles.featureTitle}>Manual Lead Entry</h3>
            <p className={styles.featureText}>
              Easily enter lead details into our secure dashboard. We keep it simple so you can focus on your business.
            </p>
          </div>
          <div className={styles.featureCard}>
            <span className={styles.featureIcon}>⏰</span>
            <h3 className={styles.featureTitle}>Scheduled Follow-Ups</h3>
            <p className={styles.featureText}>
              Set up automated follow-up schedules. Messages are sent at the perfect time to maximize engagement.
            </p>
          </div>
          <div className={styles.featureCard}>
            <span className={styles.featureIcon}>💬</span>
            <h3 className={styles.featureTitle}>Official WhatsApp API</h3>
            <p className={styles.featureText}>
              We use the official WhatsApp Business API to ensure high delivery rates and compliance. No risky workarounds.
            </p>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className={`${styles.section} ${styles.techStack}`}>
        <h2 className={styles.sectionTitle}>How It Works</h2>
        <div className={styles.steps}>
          <div className={styles.step}>
            <div className={styles.stepNumber}>1</div>
            <h3 className={styles.featureTitle}>Enter Lead</h3>
            <p className={styles.featureText}>Add your customer&apos;s contact info and interest details.</p>
          </div>
          <div className={styles.step}>
            <div className={styles.stepNumber}>2</div>
            <h3 className={styles.featureTitle}>Schedule Message</h3>
            <p className={styles.featureText}>Choose a template and set the time for the follow-up.</p>
          </div>
          <div className={styles.step}>
            <div className={styles.stepNumber}>3</div>
            <h3 className={styles.featureTitle}>Automated Delivery</h3>
            <p className={styles.featureText}>We send the message automatically via WhatsApp API.</p>
          </div>
        </div>
      </section>

      {/* Who It's For Section */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Who It&apos;s For</h2>
        <div className={styles.featuresGrid}>
          <div className={styles.featureCard}>
            <h3 className={styles.featureTitle}>Real Estate Agents</h3>
            <p className={styles.featureText}>Follow up with property inquiries instantly.</p>
          </div>
          <div className={styles.featureCard}>
            <h3 className={styles.featureTitle}>Coaching & Consultants</h3>
            <p className={styles.featureText}>Nurture potential clients and book more calls.</p>
          </div>
          <div className={styles.featureCard}>
            <h3 className={styles.featureTitle}>Gyms & Fitness</h3>
            <p className={styles.featureText}>Convert trial sign-ups into long-term members.</p>
          </div>
          <div className={styles.featureCard}>
            <h3 className={styles.featureTitle}>Local Businesses</h3>
            <p className={styles.featureText}>Keep your service top-of-mind for local customers.</p>
          </div>
        </div>
      </section>



      {/* Compliance Section */}
      <section className={styles.section}>
        <div className={styles.compliance}>
          <h2 className={styles.complianceTitle}>Commitment to Compliance</h2>
          <p className={styles.complianceText}>
            We use only the official WhatsApp Business API. Messages are sent only to customers who have shown interest. We do not allow scraping, spam, or unauthorized messaging. Businesses are responsible for obtaining explicit customer consent before sending WhatsApp messages.
          </p>
        </div>
      </section>
    </div>
  );
}
