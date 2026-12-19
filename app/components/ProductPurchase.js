"use client";

import { useState } from "react";
import SafeImage from "./SafeImage";
import { useCart } from "./CartContext";
import { HeartIcon, ShoppingBagIcon, CheckIcon, RefreshIcon, ShieldIcon } from "./Icons";

export default function ProductPurchase({ product }) {
  const { addToCart, toggleWishlist, isInWishlist } = useCart();
  const [image, setImage] = useState(product.image);
  const [size, setSize] = useState("M");
  const [quantity, setQuantity] = useState(1);
  const wished = isInWishlist(product.id);
  const images = product.images?.length ? product.images : [product.image];

  return (
    <section className="product-detail">
      <div className="product-gallery">
        <div className="product-main-image">
          <SafeImage src={image} alt={`${product.name}, ${product.dialColor} dial`} priority />
          {product.badge && <span className="product-badge">{product.badge}</span>}
        </div>
        <div className="product-thumbnails">
          {images.map((src, index) => (
            <button key={src + index} type="button" className={image === src ? "active" : ""}
              aria-label={`View image ${index + 1} of ${product.name}`} aria-pressed={image === src}
              onClick={() => setImage(src)}>
              <SafeImage src={src} alt="" aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>
      <div className="product-info">
        <p className="eyebrow">{product.collection}</p>
        <h1>{product.name}</h1>
        <div className="product-price">
          <span>Rs {product.price.toLocaleString()}</span>
          {product.oldPrice && <del>Rs {product.oldPrice.toLocaleString()}</del>}
          <p>{product.availability}</p>
        </div>
        <p className="product-description">{product.longDescription}</p>
        <div className="product-option">
          <div><span>Strap size</span><span>{size}</span></div>
          <div className="size-options" role="group" aria-label="Strap size">
            {["S", "M", "L"].map((option) => (
              <button key={option} type="button" className={size === option ? "active" : ""}
                aria-pressed={size === option} onClick={() => setSize(option)}>{option}</button>
            ))}
          </div>
        </div>
        <div className="product-option">
          <div><span>Quantity</span></div>
          <div className="quantity-control">
            <button type="button" aria-label="Decrease quantity" onClick={() => setQuantity((q) => Math.max(1, q - 1))}>−</button>
            <span aria-live="polite">{quantity}</span>
            <button type="button" aria-label="Increase quantity" onClick={() => setQuantity((q) => Math.min(9, q + 1))}>+</button>
          </div>
        </div>
        <div className="product-purchase">
          <button type="button" className="button button-gold" onClick={() => addToCart(product, size, quantity)}>
            <ShoppingBagIcon size={15} /> Add to selection
          </button>
          <button type="button" className="button button-outline" onClick={() => toggleWishlist(product)} aria-pressed={wished}>
            <HeartIcon size={15} filled={wished} /> {wished ? "Saved" : "Save to wishlist"}
          </button>
        </div>
        <div className="product-promises">
          <div><CheckIcon size={16} /><span>Full specifications listed below</span></div>
          <div><ShieldIcon size={16} /><span>Order confirmed personally before dispatch</span></div>
          <div><RefreshIcon size={16} /><span>Care guidance included with the piece</span></div>
          <div><HeartIcon size={16} /><span>Questions answered via Client Care</span></div>
        </div>
      </div>
    </section>
  );
}
