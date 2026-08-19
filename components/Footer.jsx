import styles from "./Footer.module.css";

const links = {
  Shop: ["Collection", "New Arrivals", "Best Sellers"],
  Company: ["About", "Careers", "Press"],
  Support: ["FAQ", "Shipping", "Returns"],
};

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.top}>
          <div className={styles.brand}>
            <a href="#" className={styles.logo}>
              GITHUB<span className={styles.reg}>®</span>
            </a>
            <p className={styles.tagline}>Code Your Style.</p>
          </div>

          <div className={styles.links}>
            {Object.entries(links).map(([category, items]) => (
              <div key={category} className={styles.linkGroup}>
                <h4 className={styles.linkTitle}>{category}</h4>
                <ul>
                  {items.map((item) => (
                    <li key={item}>
                      <a href="#">{item}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>
            © 2026 GITHUB® Fashion. A concept project — not affiliated with
            GitHub, Inc.
          </p>
          <div className={styles.legal}>
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
