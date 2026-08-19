import styles from "./CTA.module.css";

export default function CTA() {
  return (
    <section className={styles.cta}>
      <div className="container">
        <div className={styles.inner}>
          <p className="section-label">Ready to Deploy</p>
          <h2 className={styles.title}>Ship Your Style.</h2>
          <p className={styles.subtitle}>
            Join thousands of developers who code hard and dress harder.
          </p>
          <a href="#collection" className="btn btn-primary">
            Shop Now →
          </a>
        </div>
      </div>
      <div className={styles.glow} aria-hidden="true" />
    </section>
  );
}
