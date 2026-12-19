"use client";

import { useState } from "react";

export default function ContactForm() {
  const [done, setDone] = useState(false);
  if (done) {
    return (
      <div className="form-success" role="status">
        <p className="eyebrow">Thank you</p>
        <h2>Your enquiry is noted.</h2>
        <p>Your message has been recorded in this session. For anything urgent about an order request, please keep your selection details ready so we can help quickly.</p>
      </div>
    );
  }
  return (
    <form className="contact-form" onSubmit={(event) => { event.preventDefault(); setDone(true); }}>
      <div className="form-heading">
        <p className="eyebrow">Client Care</p>
        <h2>Write to <em>the Maison.</em></h2>
      </div>
      <div className="form-grid">
        <label>Your name<input name="name" required autoComplete="name" /></label>
        <label>Email<input name="email" type="email" required autoComplete="email" /></label>
        <label>Topic
          <select name="topic" defaultValue="A timepiece">
            <option>A timepiece</option><option>An order request</option>
            <option>Care and servicing</option><option>Something else</option>
          </select>
        </label>
        <label>Reference (optional)<input name="reference" placeholder="e.g. Aurelian Signature No. 38" /></label>
        <label className="form-full">Message<textarea name="message" rows={6} required /></label>
      </div>
      <button type="submit" className="button button-gold">Send enquiry</button>
    </form>
  );
}
