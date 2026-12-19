import Link from "next/link";
import ContactForm from "../components/ContactForm";
export const metadata = {
  title: "Client Care",
  description: "Contact Maison Aurelian client care about a timepiece, an order request, or care and servicing guidance.",
  alternates: { canonical: "/contact" },
  openGraph: { title: "Client Care | Maison Aurelian", description: "Contact Maison Aurelian client care about a timepiece, an order request, or care and servicing guidance.", url: "/contact" },
};

export default function ContactPage() {
  return (
    <main>
      <section className="page-hero contact-hero">
        <div className="page-hero-copy">
          <p className="eyebrow">Client Care</p>
          <h1>We are here<br /><em>to help.</em></h1>
          <p>Questions about a piece, sizing, or an order request — write to us and we will guide you.</p>
        </div>
        <div className="contact-side">
          <div><span>Orders</span><Link href="/checkout">Order requests</Link></div>
          <div><span>Guidance</span><Link href="/faq">Frequently asked questions</Link></div>
          <div><span>Delivery</span><Link href="/shipping">Shipping &amp; care</Link></div>
          <div><span>Returns</span><Link href="/returns">Returns guidance</Link></div>
        </div>
      </section>
      <section className="contact-main">
        <aside className="contact-aside">
          <p className="eyebrow">Before you write</p>
          <h2>Choosing <em>a case size.</em></h2>
          <p>As a guide, 36–38mm suits slimmer wrists and formal wear, 39–41mm is the versatile middle, and 42mm makes a sporting statement. If you are between sizes, tell us your wrist measurement in your message.</p>
        </aside>
        <ContactForm />
      </section>
    </main>
  );
}
