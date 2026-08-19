"use client";

import { useCart } from "@/context/CartContext";
import styles from "./CartToast.module.css";

export default function CartToast() {
  const { toast } = useCart();

  return (
    <div className={`${styles.toast} ${toast ? styles.visible : ""}`} role="status">
      {toast && (
        <>
          <span className={styles.icon}>✓</span>
          {toast}
        </>
      )}
    </div>
  );
}
