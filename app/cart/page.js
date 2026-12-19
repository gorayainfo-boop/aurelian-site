import CartClient from "../components/CartClient";
export const metadata = {
  title: "Your Selection",
  description: "Review the Maison Aurelian timepieces in your selection before sending an order request.",
  alternates: { canonical: "/cart" },
  openGraph: { title: "Your Selection | Maison Aurelian", description: "Review the Maison Aurelian timepieces in your selection before sending an order request.", url: "/cart" },
  robots: { index: false, follow: false },};

export default function CartPage() { return <CartClient />; }
