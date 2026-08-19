"use client";

import { useEffect, useState } from "react";
import { useCart } from "@/context/CartContext";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { cartCount, openCart } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className={`${styles.navbar} ${scrolled ? styles.scrolled : ""}`}>
        <div className={`container ${styles.inner}`}>
          <a href="#" className={styles.logo}>
            GITHUB<span className={styles.reg}>®</span>
          </a>

          <nav className={styles.nav}>
            <a href="#collection" className={styles.navLink}>
              Collection
            </a>
            <a href="#story" className={styles.navLink}>
              Story
            </a>
            <a href="#featured" className={styles.navLink}>
              Featured
            </a>
          </nav>

          <div className={styles.right}>
            <button
              className={styles.cart}
              onClick={openCart}
              aria-label={`Open cart, ${cartCount} items`}
            >
              Cart
              <span
                className={`${styles.cartDot} ${cartCount > 0 ? styles.cartActive : ""}`}
              >
                {cartCount}
              </span>
            </button>

            <button
              className={`${styles.menuBtn} ${menuOpen ? styles.menuOpen : ""}`}
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div className={`${styles.mobileMenu} ${menuOpen ? styles.open : ""}`}>
        <nav className={styles.mobileNav}>
          <a href="#collection" onClick={closeMenu}>
            Collection
          </a>
          <a href="#story" onClick={closeMenu}>
            Story
          </a>
          <a href="#featured" onClick={closeMenu}>
            Featured
          </a>
          <button onClick={() => { openCart(); closeMenu(); }}>
            Cart ({cartCount})
          </button>
        </nav>
      </div>
    </>
  );
}
