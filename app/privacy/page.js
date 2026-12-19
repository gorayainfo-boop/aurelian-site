import Link from "next/link";
export const metadata = {
  title: "Privacy Policy",
  description: "How Maison Aurelian handles the details you share through enquiry and order-request forms.",
  alternates: { canonical: "/privacy" },
  openGraph: { title: "Privacy Policy | Maison Aurelian", description: "How Maison Aurelian handles the details you share through enquiry and order-request forms.", url: "/privacy" },
};

export default function Page() {
  return (
    <main className="legal-page">
      <section className="page-heading">
        <p className="eyebrow">Maison Aurelian</p>
        <h1>Privacy Policy</h1>
      </section>
      <section className="legal-content">
          <h2>What we collect</h2>
          <p>Only the details you choose to share: your name, contact details, delivery information for an order request, and the contents of your message.</p>
          <h2>How it is used</h2>
          <p>To respond to your enquiry, confirm and fulfil an order request, and provide care guidance. Nothing else.</p>
          <h2>What we do not do</h2>
          <p>We do not sell your details, and we do not take card payments through this site.</p>
          <h2>Your selection</h2>
          <p>Your selection and wishlist are stored in your own browser so they are still there when you return.</p>
          <h2>Questions</h2>
          <p>Write to Client Care about any privacy question and we will help.</p>
      </section>
      <section className="legal-close">
        <Link className="button button-gold" href="/contact">Contact Client Care</Link>
      </section>
    </main>
  );
}
