"use client";

import { useState } from "react";
import Link from "next/link";
import SafeImage from "./SafeImage";
import { useCart } from "./CartContext";
import { CheckIcon } from "./Icons";

export default function CheckoutClient() {
  const { cartItems, getTotal, clearCart } = useCart();
  const [done, setDone] = useState(null);

  if (done) {
    return (
      <main className="checkout-page">
        <section className="checkout-success">
          <CheckIcon size={36} />
          <p className="eyebrow">Order request received</p>
          <h1>Thank you, {done.name}.</h1>
          <p>Your request for {done.count} piece{done.count === 1 ? "" : "s"} totalling Rs {done.total.toLocaleString()} has been noted. This is an order request, not a payment — we will confirm availability, delivery and payment with you personally before anything is dispatched.</p>
          <Link className="button button-gold" href="/collections">Continue exploring</Link>
        </section>
      </main>
    );
  }
  if (!cartItems.length) {
    return (
      <main className="checkout-page">
        <section className="checkout-empty">
          <p className="eyebrow">Checkout</p>
          <h1>Your selection is empty.</h1>
          <p>Choose a timepiece first, then send your order request here.</p>
          <Link className="button button-gold" href="/shop">Explore timepieces</Link>
        </section>
      </main>
    );
  }
  const submit = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setDone({
      name: String(data.get("name") || "").split(" ")[0],
      count: cartItems.reduce((sum, item) => sum + item.quantity, 0),
      total: getTotal(),
    });
    clearCart();
  };
  return (
    <main className="checkout-page">
      <section className="checkout-heading">
        <p className="eyebrow">Checkout</p>
        <h1>Order <em>request.</em></h1>
        <p><CheckIcon size={16} /> No payment is taken here. We confirm everything with you personally first.</p>
      </section>
      <section className="checkout-layout">
        <form className="checkout-form" onSubmit={submit}>
          <fieldset>
            <legend>Your details</legend>
            <label>Full name<input name="name" required autoComplete="name" /></label>
            <label>Email<input name="email" type="email" required autoComplete="email" /></label>
            <label>Phone<input name="phone" type="tel" required autoComplete="tel" /></label>
            <label>City<input name="city" required autoComplete="address-level2" /></label>
            <label className="form-full">Delivery address<input name="address" required autoComplete="street-address" /></label>
            <label className="form-full">Notes (optional)<textarea name="notes" rows={4} placeholder="Anything we should know about sizing or timing" /></label>
            <label className="checkout-consent">
              <input type="checkbox" required />
              <span>I understand this is an order request and Maison Aurelian will confirm availability, delivery and payment with me before dispatch.</span>
            </label>
          </fieldset>
          <button type="submit" className="button button-gold">Send order request</button>
        </form>
        <aside className="checkout-summary">
          <p className="eyebrow">Your selection</p>
          {cartItems.map((item) => (
            <article key={`${item.id}-${item.size}`}>
              <SafeImage src={item.image} alt={item.name} />
              <div><strong>{item.name}</strong><span>Size {item.size} · Qty {item.quantity}</span></div>
              <b>Rs {(item.price * item.quantity).toLocaleString()}</b>
            </article>
          ))}
          <div className="checkout-total"><span>Total</span><span>Rs {getTotal().toLocaleString()}</span></div>
          <Link href="/cart">Edit selection</Link>
        </aside>
      </section>
    </main>
  );
}
