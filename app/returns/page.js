import Link from "next/link";
export const metadata = {
  title: "Returns Guidance",
  description: "Maison Aurelian returns guidance — how to raise a return or exchange after an order is confirmed.",
  alternates: { canonical: "/returns" },
  openGraph: { title: "Returns Guidance | Maison Aurelian", description: "Maison Aurelian returns guidance — how to raise a return or exchange after an order is confirmed.", url: "/returns" },
};

export default function Page() {
  return (
    <main className="legal-page">
      <section className="page-heading">
        <p className="eyebrow">Maison Aurelian</p>
        <h1>Returns Guidance</h1>
      </section>
      <section className="legal-content">
          <h2>Before confirmation</h2>
          <p>An order request can be adjusted or withdrawn at any time before it is confirmed personally. No payment is taken before confirmation.</p>
          <h2>If something is wrong</h2>
          <p>If the piece that arrives does not match your confirmed order, contact Client Care promptly and we will put it right.</p>
          <h2>Exchanges</h2>
          <p>If you would like a different size or reference, write to Client Care and we will confirm what is possible for your piece.</p>
          <h2>Condition</h2>
          <p>Pieces should be returned unworn, with any protective coverings and packaging intact, unless the issue is a fault we need to inspect.</p>
      </section>
      <section className="legal-close">
        <Link className="button button-gold" href="/contact">Contact Client Care</Link>
      </section>
    </main>
  );
}
