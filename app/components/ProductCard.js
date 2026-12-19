"use client";

import Link from "next/link";
import { HeartIcon, ShoppingBagIcon } from "./Icons";
import { useCart } from "./CartContext";
import SafeImage from "./SafeImage";

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, isInWishlist } = useCart();
  const isWished = isInWishlist(product.id);

  return (
    <article className="product-card">
      <div className="product-card-media">
        <Link className="product-card-image-link" href={`/product/${product.slug}`} aria-label={`View ${product.name}`}>
          <SafeImage src={product.image} alt={`${product.name}, ${product.dialColor} dial`} className="product-card-image" width={800} height={1000} />
          {product.hoverImage && <SafeImage src={product.hoverImage} alt="" aria-hidden="true" className="product-card-image product-card-image-hover" />}
        </Link>

        {product.badge && (
          <span className="product-card-badge">{product.badge}</span>
        )}

        <button
          type="button"
          onClick={() => toggleWishlist(product)}
          className={`product-card-wishlist ${isWished ? "active" : ""}`}
          aria-label={isWished ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          aria-pressed={isWished}
        >
          <HeartIcon size={16} filled={isWished} />
        </button>

        <div className="product-card-actions">
          <button type="button" className="product-card-add" onClick={() => addToCart(product)}>
            <ShoppingBagIcon size={14} />
            Add to selection
          </button>
        </div>
      </div>

      <div className="product-card-copy">
        <Link href={`/product/${product.slug}`} className="product-card-title-link">
          <h3 className="product-card-title">{product.name}</h3>
        </Link>
        <p className="product-card-category">{product.category}</p>
        <div className="product-card-prices">
          <span>Rs {product.price.toLocaleString()}</span>
          {product.oldPrice && <del>Rs {product.oldPrice.toLocaleString()}</del>}
        </div>
      </div>
    </article>
  );
}