"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useCart } from "./CartContext";
import { HeartIcon, MenuIcon, SearchIcon, ShoppingBagIcon, XIcon } from "./Icons";
import { products } from "../data/products";
import SafeImage from "./SafeImage";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const { cartItems, getItemCount, getTotal, removeFromCart, wishlistItems } = useCart();
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen || searchOpen || cartOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen, searchOpen, cartOpen]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key !== "Escape") return;
      setMobileOpen(false);
      setSearchOpen(false);
      setCartOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const normalizedQuery = query.trim().toLowerCase();
  const results = normalizedQuery
    ? products.filter((product) =>
        `${product.name} ${product.collection} ${product.caseMaterial} ${product.dialColor} ${product.tags.join(" ")}`
          .toLowerCase().includes(normalizedQuery)
      ).slice(0, 6)
    : [];

  const links = [
    { label: "Collections", href: "/collections" },
    { label: "Gentlemen", href: "/collections/heritage" },
    { label: "Ladies", href: "/collections/ladies" },
    { label: "Limited Editions", href: "/collections/limited" },
    { label: "The Story", href: "/about" },
    { label: "Client Care", href: "/contact" },
  ];

  return (
    <>
      <div className="announcement-bar"><span>Mechanical timepieces · Eight collections</span><Link href="/collections">Explore</Link></div>
      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <nav className="nav-shell" aria-label="Primary navigation">
          <button className="icon-button mobile-only" type="button" aria-label={mobileOpen ? "Close menu" : "Open menu"} aria-expanded={mobileOpen} onClick={() => setMobileOpen((open) => !open)}>
            {mobileOpen ? <XIcon size={22}/> : <MenuIcon size={22}/>}
          </button>
          <div className="nav-links nav-links-left desktop-only">
            {links.slice(0,3).map((link)=><Link key={link.label} href={link.href}>{link.label}</Link>)}
          </div>
          <Link className="brand-mark" href="/" aria-label="Maison Aurelian home">
            <small>Maison</small><span>Aurelian</span>
          </Link>
          <div className="nav-right">
            <div className="nav-links nav-links-right desktop-only">
              {links.slice(3).map((link)=><Link key={link.label} href={link.href}>{link.label}</Link>)}
            </div>
            <div className="nav-actions">
              <button className="icon-button" type="button" aria-label="Search timepieces" onClick={()=>setSearchOpen(true)}><SearchIcon size={19}/></button>
              <Link className="bag-button" href="/wishlist" aria-label={`Wishlist with ${wishlistItems.length} items`}><HeartIcon size={18} filled={wishlistItems.length>0}/>{wishlistItems.length>0&&<span>{wishlistItems.length}</span>}</Link>
              <button className="bag-button" type="button" aria-label={`Shopping bag with ${getItemCount()} items`} onClick={()=>setCartOpen(true)}><ShoppingBagIcon size={20}/>{getItemCount()>0&&<span>{getItemCount()}</span>}</button>
            </div>
          </div>
        </nav>
        {mobileOpen && (
          <div className="mobile-menu">
            {links.map((link)=><Link key={link.label} href={link.href} onClick={()=>setMobileOpen(false)}><span>{link.label}</span><span aria-hidden="true">→</span></Link>)}
            <Link href="/wishlist" onClick={()=>setMobileOpen(false)}><span>Wishlist</span><span>{wishlistItems.length}</span></Link>
            <Link href="/cart" onClick={()=>setMobileOpen(false)}><span>Selection</span><span>{getItemCount()}</span></Link>
          </div>
        )}
      </header>
      {searchOpen && (
        <div className="search-overlay" role="dialog" aria-modal="true" aria-label="Search timepieces">
          <button className="search-backdrop" type="button" aria-label="Close search" onClick={()=>setSearchOpen(false)} />
          <div className="search-panel">
            <div className="search-panel-heading"><p>Search the maison</p><button className="icon-button" type="button" aria-label="Close search" onClick={()=>setSearchOpen(false)}><XIcon size={22}/></button></div>
            <div className="search-input-wrap"><SearchIcon size={22}/><input autoFocus value={query} onChange={(event)=>setQuery(event.target.value)} placeholder="Try Heritage, chronograph, 40mm..." aria-label="Search timepieces"/></div>
            <div className="search-results">
              {!normalizedQuery && <p className="search-hint">Popular: Heritage · Chronograph · Skeleton · Gold</p>}
              {normalizedQuery && results.length===0 && <p className="search-empty">No timepieces match “{query}”.</p>}
              {results.map((product)=><Link key={product.id} href={`/product/${product.slug}`} onClick={()=>setSearchOpen(false)} className="search-result"><SafeImage src={product.image} alt="" /><div><strong>{product.name}</strong><span>{product.collection} · Rs {product.price.toLocaleString()}</span></div><span aria-hidden="true">→</span></Link>)}
            </div>
          </div>
        </div>
      )}
      {cartOpen && (
        <div className="cart-drawer-overlay" role="dialog" aria-modal="true" aria-label="Shopping bag">
          <button className="cart-drawer-backdrop" type="button" aria-label="Close shopping bag" onClick={()=>setCartOpen(false)} />
          <aside className="cart-drawer">
            <div className="cart-drawer-heading"><p>Selection · {getItemCount()}</p><button className="icon-button" type="button" aria-label="Close shopping bag" onClick={()=>setCartOpen(false)}><XIcon size={22}/></button></div>
            <div className="cart-drawer-items">
              {cartItems.length === 0 ? <p className="search-empty">Your selection is currently empty.</p> : cartItems.map((item)=><article key={`${item.id}-${item.size}`}><SafeImage src={item.image} alt={item.name}/><div><strong>{item.name}</strong><span>Rs {item.price.toLocaleString()} · Qty {item.quantity}</span><button type="button" onClick={()=>removeFromCart(item.id,item.size)}>Remove</button></div></article>)}
            </div>
            {cartItems.length > 0 && <div className="cart-drawer-footer"><div><span>Subtotal</span><strong>Rs {getTotal().toLocaleString()}</strong></div><Link className="button button-gold" href="/cart" onClick={()=>setCartOpen(false)}>View selection</Link><Link className="button button-outline" href="/checkout" onClick={()=>setCartOpen(false)}>Checkout</Link></div>}
          </aside>
        </div>
      )}
    </>
  );
}
