import Link from "next/link";
export const metadata = {
  title: "Shipping & Care",
  description: "How Maison Aurelian order requests are confirmed, prepared and delivered, and how to care for your timepiece.",
  alternates: { canonical: "/shipping" },
  openGraph: { title: "Shipping & Care | Maison Aurelian", description: "How Maison Aurelian order requests are confirmed, prepared and delivered, and how to care for your timepiece.", url: "/shipping" },
};

export default function Page() {
  return (
    <main className="legal-page">
      <section className="page-heading">
        <p className="eyebrow">Maison Aurelian</p>
        <h1>Shipping & Care</h1>
      </section>
      <section className="legal-content">
          <h2>Confirmation first</h2>
          <p>Nothing is dispatched until your order request has been confirmed with you personally, including the delivery address, method and any delivery charges.</p>
          <h2>Preparation</h2>
          <p>Each piece is checked against its listed specifications before it is prepared for dispatch.</p>
          <h2>Delivery details</h2>
          <p>Delivery timing and charges depend on your location and are agreed during confirmation, so there are no surprises after you commit.</p>
          <h2>On arrival</h2>
          <p>Please inspect the piece on arrival and let Client Care know promptly if anything does not match your confirmed order.</p>
          <h2>Care</h2>
          <p>Store the watch dry, away from magnets and chemicals, and follow the servicing guidance for your calibre.</p>
      </section>
      <section className="legal-close">
        <Link className="button button-gold" href="/contact">Contact Client Care</Link>
      </section>
    </main>
  );
}
