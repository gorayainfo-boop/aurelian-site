import WishlistClient from "../components/WishlistClient";
export const metadata = {
  title: "Wishlist",
  description: "The Maison Aurelian timepieces you have saved for later.",
  alternates: { canonical: "/wishlist" },
  openGraph: { title: "Wishlist | Maison Aurelian", description: "The Maison Aurelian timepieces you have saved for later.", url: "/wishlist" },
  robots: { index: false, follow: false },};

export default function WishlistPage() { return <WishlistClient />; }
