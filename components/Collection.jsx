"use client";

import Image from "next/image";
import { products } from "@/data/products";
import { useCart } from "@/context/CartContext";
import styles from "./Collection.module.css";

export default function Collection() {
  const { addToCart } = useCart();

  return (
    <section id="collection" className={styles.collection}>
      <div className="container">
        <div className={styles.header}>
          <p className="section-label">The Collection</p>
          <h2 className="section-title">Ship Your Wardrobe</h2>
          <p className="section-subtitle">
            Five pieces. Zero compromises. Designed for the developers who
            build what&apos;s next.
          </p>
        </div>

        <div className={styles.grid}>
          {products.map((product, index) => (
            <article
              key={product.id}
              className={styles.card}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={styles.imageWrap}>
                <Image
                  src={product.image}
                  alt={product.name}
                  width={600}
                  height={450}
                  className={styles.image}
                />
                <div className={styles.imageOverlay}>
                  <button
                    className={`btn btn-primary ${styles.quickAdd}`}
                    onClick={() => addToCart(product)}
                  >
                    Add to Cart →
                  </button>
                </div>
              </div>
              <div className={styles.info}>
                <span className={styles.tag}>{product.tag}</span>
                <h3 className={styles.name}>{product.name}</h3>
                <p className={styles.desc}>{product.description}</p>
                <div className={styles.footer}>
                  <span className={styles.price}>${product.price}</span>
                  <button
                    className={styles.link}
                    onClick={() => addToCart(product)}
                  >
                    Add to Cart →
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
