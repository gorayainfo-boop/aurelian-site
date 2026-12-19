import Link from "next/link";
export const metadata = {
  title: "Terms of Use",
  description: "The terms that apply to browsing Maison Aurelian and sending an order request.",
  alternates: { canonical: "/terms" },
  openGraph: { title: "Terms of Use | Maison Aurelian", description: "The terms that apply to browsing Maison Aurelian and sending an order request.", url: "/terms" },
};

export default function Page() {
  return (
    <main className="legal-page">
      <section className="page-heading">
        <p className="eyebrow">Maison Aurelian</p>
        <h1>Terms of Use</h1>
      </section>
      <section className="legal-content">
          <h2>Order requests</h2>
          <p>Checkout on this site sends an order request, not a completed purchase. A sale is only formed once we confirm availability, price, delivery and payment with you personally.</p>
          <h2>Prices</h2>
          <p>Prices are listed in Pakistani rupees (Rs) and are confirmed at the time your order request is accepted.</p>
          <h2>Product descriptions</h2>
          <p>Specifications are listed on each product page. Dial colours and finishes may appear slightly different on screen.</p>
          <h2>Availability</h2>
          <p>Pieces marked “Low stock” or “Made to order” are confirmed individually before any commitment.</p>
          <h2>Content</h2>
          <p>The Maison Aurelian name, artwork and text on this site belong to the Maison and may not be reused commercially without permission.</p>
      </section>
      <section className="legal-close">
        <Link className="button button-gold" href="/contact">Contact Client Care</Link>
      </section>
    </main>
  );
}
