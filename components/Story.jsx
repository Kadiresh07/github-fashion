import styles from "./Story.module.css";

const stats = [
  { value: "100%", label: "Open Source Spirit" },
  { value: "5", label: "Core Pieces" },
  { value: "∞", label: "Late Night Commits" },
];

export default function Story() {
  return (
    <section id="story" className={styles.story}>
      <div className="container">
        <div className={styles.layout}>
          <div className={styles.content}>
            <p className="section-label">Built Different</p>
            <h2 className="section-title">
              Fashion for
              <br />
              the Terminal
            </h2>
            <div className={styles.body}>
              <p>
                We took the aesthetic of late-night coding sessions — the
                focus, the flow, the quiet intensity — and translated it into
                garments you can wear anywhere.
              </p>
              <p>
                Every piece is named after the rituals developers live by.
                Commit. Merge. Ship. Because your wardrobe should reflect
                the same precision you bring to your code.
              </p>
            </div>
            <div className={styles.stats}>
              {stats.map((stat) => (
                <div key={stat.label} className={styles.stat}>
                  <span className={styles.statValue}>{stat.value}</span>
                  <span className={styles.statLabel}>{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className={styles.visual}>
            <div className={styles.codeBlock}>
              <div className={styles.codeHeader}>
                <span className={styles.dot} />
                <span className={styles.dot} />
                <span className={styles.dot} />
                <span className={styles.codeTitle}>style.config.js</span>
              </div>
              <pre className={styles.code}>
                <code>{`const wardrobe = {
  aesthetic: "developer-core",
  palette: ["#0a0a0b", "#3fb950"],
  fit: "oversized-premium",
  mission: "code your style",
};

export default wardrobe;`}</code>
              </pre>
            </div>
            <div className={styles.accentLine} />
          </div>
        </div>
      </div>
    </section>
  );
}
