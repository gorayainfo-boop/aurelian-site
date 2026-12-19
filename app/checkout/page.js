import CheckoutClient from "../components/CheckoutClient";
export const metadata = {
  title: "Checkout — Order Request",
  description: "Send a Maison Aurelian order request. No payment is taken online; every order is confirmed personally.",
  alternates: { canonical: "/checkout" },
  openGraph: { title: "Checkout — Order Request | Maison Aurelian", description: "Send a Maison Aurelian order request. No payment is taken online; every order is confirmed personally.", url: "/checkout" },
  robots: { index: false, follow: false },};

export default function CheckoutPage() { return <CheckoutClient />; }
