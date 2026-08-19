"use client";

import Image from "next/image";
import { featuredProduct } from "@/data/products";
import { useCart } from "@/context/CartContext";
import styles from "./Product.module.css";

export default function Product() {
  const { addToCart } = useCart();

  return (
    <section id="featured" className={styles.featured}>
      <div className="container">
        <div className={styles.layout}>
          <div className={styles.imageCol}>
            <div className={styles.imageFrame}>
              <Image
                src={featuredProduct.image}
                alt="The Developer Hoodie — Commit 001"
                width={800}
                height={600}
                className={styles.image}
              />
            </div>
            <div className={styles.badge}>Featured Drop</div>
          </div>

          <div className={styles.content}>
            <p className="section-label">Commit // 001</p>
            <h2 className={styles.title}>The Developer Hoodie</h2>
            <p className={styles.tagline}>
              Built for late nights.
              <br />
              Designed for the next release.
            </p>
            <p className={styles.description}>
              Premium heavyweight cotton with reinforced seams. Oversized fit
              engineered for comfort during marathon debugging sessions. Subtle
              green accent stitching — a nod to every successful build.
            </p>

            <ul className={styles.specs}>
              <li>480gsm French Terry</li>
              <li>Oversized Relaxed Fit</li>
              <li>Reinforced Double Stitch</li>
              <li>Hidden Utility Pocket</li>
            </ul>

            <div className={styles.purchase}>
              <span className={styles.price}>${featuredProduct.price}</span>
              <button
                className="btn btn-primary"
                onClick={() => addToCart(featuredProduct)}
              >
                Add to Cart →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
