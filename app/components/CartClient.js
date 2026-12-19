"use client";

import Link from "next/link";
import SafeImage from "./SafeImage";
import { useCart } from "./CartContext";
import { ArrowRightIcon, XIcon } from "./Icons";

export default function CartClient() {
  const { cartItems, updateQuantity, removeFromCart, clearCart, getTotal, getItemCount } = useCart();
  if (!cartItems.length) {
    return (
      <main>
        <section className="cart-heading"><p className="eyebrow">Your selection</p><h1>Selection</h1></section>
        <section className="empty-cart">
          <p className="eyebrow">Nothing chosen yet</p>
          <h2>Your selection is <em>empty.</em></h2>
          <Link className="button button-gold" href="/shop">Explore timepieces</Link>
        </section>
      </main>
    );
  }
  return (
    <main>
      <section className="cart-heading">
        <p className="eyebrow">Your selection</p>
        <h1>Selection</h1>
        <p>{getItemCount()} piece{getItemCount() === 1 ? "" : "s"} chosen</p>
      </section>
      <section className="cart-layout">
        <div>
          <div className="cart-items-heading"><span>Piece</span><span>Price</span><span>Quantity</span><span>Total</span><span /></div>
          {cartItems.map((item) => (
            <article className="cart-item" key={`${item.id}-${item.size}`}>
              <div className="cart-product">
                <SafeImage src={item.image} alt={item.name} />
                <div><h3>{item.name}</h3><p>Strap size {item.size}</p></div>
              </div>
              <span className="cart-price">Rs {item.price.toLocaleString()}</span>
              <div className="cart-quantity">
                <button type="button" aria-label={`Decrease quantity of ${item.name}`}
                  onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)}>−</button>
                <span>{item.quantity}</span>
                <button type="button" aria-label={`Increase quantity of ${item.name}`}
                  onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}>+</button>
              </div>
              <span className="cart-total">Rs {(item.price * item.quantity).toLocaleString()}</span>
              <button type="button" className="cart-remove" aria-label={`Remove ${item.name}`}
                onClick={() => removeFromCart(item.id, item.size)}><XIcon size={16} /></button>
            </article>
          ))}
          <button type="button" className="clear-cart" onClick={clearCart}>Clear selection</button>
        </div>
        <aside className="order-summary">
          <p className="eyebrow">Summary</p>
          <div className="summary-lines">
            <div><span>Subtotal</span><span>Rs {getTotal().toLocaleString()}</span></div>
            <div><span>Delivery</span><span>Confirmed with you</span></div>
          </div>
          <div className="summary-total"><span>Total</span><span>Rs {getTotal().toLocaleString()}</span></div>
          <Link className="button button-gold" href="/checkout">Send order request <ArrowRightIcon size={15} /></Link>
          <Link className="continue-shopping" href="/shop">Continue exploring</Link>
        </aside>
      </section>
    </main>
  );
}
