"use client";

import Link from "next/link";
import ProductCard from "./ProductCard";
import { useCart } from "./CartContext";

export default function WishlistClient() {
  const { wishlistItems } = useCart();
  return (
    <main className="wishlist-page">
      <section className="page-heading">
        <p className="eyebrow">Saved pieces</p>
        <h1>Wishlist</h1>
      </section>
      {wishlistItems.length ? (
        <section className="wishlist-grid">
          {wishlistItems.map((product) => <ProductCard key={product.id} product={product} />)}
        </section>
      ) : (
        <section className="empty-wishlist">
          <p className="eyebrow">Nothing saved yet</p>
          <h2>Pieces you save will <em>wait here.</em></h2>
          <Link className="button button-gold" href="/collections">Explore collections</Link>
        </section>
      )}
    </main>
  );
}
