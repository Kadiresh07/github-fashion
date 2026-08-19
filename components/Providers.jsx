"use client";

import { CartProvider } from "@/context/CartContext";
import CartDrawer from "./CartDrawer";
import CartToast from "./CartToast";

export default function Providers({ children }) {
  return (
    <CartProvider>
      {children}
      <CartDrawer />
      <CartToast />
    </CartProvider>
  );
}
