"use client";

import Image from "next/image";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.bgImage} aria-hidden="true">
        <Image
          src="/images/hero-hoodie.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className={styles.bgPhoto}
        />
      </div>

      <div className={styles.bgOverlay} aria-hidden="true" />
      <div className={styles.bgGrid} aria-hidden="true" />
      <div className={styles.bgOrb1} aria-hidden="true" />
      <div className={styles.bgOrb2} aria-hidden="true" />
      <div className={styles.bgNoise} aria-hidden="true" />

      <div className={`container ${styles.layout}`}>
        <div className={styles.textCol}>
          <p className={styles.label}>
            <span className={styles.labelText}>GITHUB® — Code Your Style</span>
            <span className={styles.cursor} aria-hidden="true" />
          </p>

          <h1 className={styles.title}>
            <span className={styles.titleLine}>
              <span className={styles.word}>Your</span>{" "}
              <span className={`${styles.word} ${styles.wordAccent}`}>Code.</span>
            </span>
            <span className={styles.titleLine}>
              <span className={styles.word}>Your</span>{" "}
              <span className={`${styles.word} ${styles.wordShimmer}`}>
                Style.
              </span>
            </span>
          </h1>

          <p className={styles.subtitle}>
            Built for people who spend their days building the future.
          </p>

          <div className={styles.actions}>
            <a href="#collection" className="btn btn-primary">
              Shop the Collection →
            </a>
            <div className={styles.stats}>
              <div className={styles.stat}>
                <span className={styles.statNum}>5</span>
                <span className={styles.statLabel}>Pieces</span>
              </div>
              <div className={styles.statDivider} />
              <div className={styles.stat}>
                <span className={styles.statNum}>∞</span>
                <span className={styles.statLabel}>Commits</span>
              </div>
            </div>
          </div>

          <div className={styles.marquee}>
            <div className={styles.marqueeTrack}>
              {[...Array(2)].map((_, i) => (
                <span key={i} className={styles.marqueeText}>
                  COMMIT // MERGE // SHIP // DEPLOY // BUILD // PUSH //
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className={styles.floatingTag}>COMMIT // 001</div>
    </section>
  );
}
