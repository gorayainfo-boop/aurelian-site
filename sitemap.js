import { collections } from "./data/collections";
import { products } from "./data/products";

export default function sitemap() {
  const baseUrl = "https://maisonaurelian.example";
  const pages = ["", "/about", "/collections", "/shop", "/contact", "/cart", "/wishlist", "/checkout", "/faq", "/shipping", "/returns", "/privacy", "/terms"];

  return [
    ...pages.map((path) => ({ url: `${baseUrl}${path}`, lastModified: new Date() })),
    ...collections.map((collection) => ({ url: `${baseUrl}/collections/${collection.slug}`, lastModified: new Date() })),
    ...products.map((product) => ({ url: `${baseUrl}/product/${product.slug}`, lastModified: new Date() })),
  ];
}
