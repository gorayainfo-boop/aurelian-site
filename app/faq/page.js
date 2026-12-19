import Link from "next/link";
export const metadata = {
  title: "Frequently Asked Questions",
  description: "Answers about Maison Aurelian timepieces, ordering, sizing, delivery confirmation and care.",
  alternates: { canonical: "/faq" },
  openGraph: { title: "Frequently Asked Questions | Maison Aurelian", description: "Answers about Maison Aurelian timepieces, ordering, sizing, delivery confirmation and care.", url: "/faq" },
};

export default function Page() {
  return (
    <main className="legal-page">
      <section className="page-heading">
        <p className="eyebrow">Maison Aurelian</p>
        <h1>Frequently Asked Questions</h1>
      </section>
      <section className="legal-content">
          <h2>How do I order a timepiece?</h2>
          <p>Add the piece to your selection and send an order request at checkout. We confirm availability, delivery details and payment with you personally before anything is dispatched — there is no automatic charge.</p>
          <h2>Are prices shown in Pakistani rupees?</h2>
          <p>Yes. Every price on the site is listed in Rs, exactly as shown on the product page.</p>
          <h2>What case size should I choose?</h2>
          <p>36–38mm suits slimmer wrists and formal wear, 39–41mm is the versatile middle, and 42mm makes a sporting statement. The Client Care page has a short sizing guide.</p>
          <h2>What does “Made to order” mean?</h2>
          <p>The piece is prepared after your order request is confirmed. Timelines are agreed with you directly before you commit.</p>
          <h2>How should I care for a mechanical watch?</h2>
          <p>Keep it away from strong magnets and harsh chemicals, wipe the case with a soft dry cloth, and have the movement serviced by a qualified watchmaker at the intervals advised for your calibre.</p>
          <h2>Can I change or cancel an order request?</h2>
          <p>Yes — because every request is confirmed personally first, you can adjust or withdraw it any time before confirmation.</p>
      </section>
      <section className="legal-close">
        <Link className="button button-gold" href="/contact">Contact Client Care</Link>
      </section>
    </main>
  );
}
