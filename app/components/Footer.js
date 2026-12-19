"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRightIcon, MapPinIcon } from "./Icons";

export default function Footer() {
  const [email,setEmail]=useState("");
  const [done,setDone]=useState(false);
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link className="brand-mark brand-mark-light" href="/"><small>Maison</small><span>Aurelian</span></Link>
          <p>Mechanical timepieces shaped by precision, heritage and quiet elegance.</p>
          <div className="footer-socials"><Link href="/contact" aria-label="Visit client care"><MapPinIcon size={18}/></Link><Link href="/shop">Shop</Link><Link href="/faq">FAQ</Link></div>
        </div>
        <div className="footer-column"><p>Collections</p><Link href="/collections/heritage">Heritage</Link><Link href="/collections/chronograph">Chronograph</Link><Link href="/collections/marine">Marine</Link><Link href="/collections/skeleton">Skeleton Atelier</Link><Link href="/collections/limited">Limited Editions</Link></div>
        <div className="footer-column"><p>Maison</p><Link href="/about">The Story</Link><Link href="/about">Craftsmanship</Link><Link href="/collections">Collections</Link><Link href="/contact">Wrist Fit Guide</Link><Link href="/contact">Client Care</Link></div>
        <div className="footer-newsletter"><p className="footer-label">Private letters</p><h3>Notes from the Maison.</h3><p>Receive collection introductions and atelier stories.</p>
          {done ? <small>Thank you. Your registration is noted for this session.</small> : <form onSubmit={(event)=>{event.preventDefault();setDone(true);}}><label className="sr-only" htmlFor="footer-email">Email address</label><input id="footer-email" type="email" required value={email} onChange={(event)=>setEmail(event.target.value)} placeholder="Email address"/><button type="submit" aria-label="Subscribe"><ArrowRightIcon size={18}/></button></form>}
        </div>
      </div>
      <div className="footer-bottom"><span>© Maison Aurelian</span><div><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link><Link href="/shipping">Shipping & Care</Link><Link href="/faq">FAQ</Link></div></div>
    </footer>
  );
}
