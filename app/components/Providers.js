"use client";

import { CartProvider } from "./CartContext";
import ToastWrapper from "./ToastWrapper";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function Providers({ children }) {
  return (
    <CartProvider>
      <Navbar />
      {children}
      <Footer />
      <ToastWrapper />
    </CartProvider>
  );
}
