import { products } from "../data/products";
import CollectionProducts from "../components/CollectionProducts";
export const metadata = {
  title: "Shop All Timepieces",
  description: "Browse every Maison Aurelian mechanical timepiece — dress watches, chronographs, skeleton and gold reserve pieces, with prices in Rs.",
  alternates: { canonical: "/shop" },
  openGraph: { title: "Shop All Timepieces | Maison Aurelian", description: "Browse every Maison Aurelian mechanical timepiece — dress watches, chronographs, skeleton and gold reserve pieces, with prices in Rs.", url: "/shop" },
};

export default function ShopPage() {
  return (
    <main>
      <section className="shop-hero">
        <p className="eyebrow">The Maison</p>
        <h1>Shop <em>Timepieces.</em></h1>
        <p>Every Aurelian piece in one place. Filter by case, movement, dial or price to find the character that fits.</p>
      </section>
      <CollectionProducts products={products} />
    </main>
  );
}
