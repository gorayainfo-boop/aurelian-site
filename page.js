"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { products } from "./data/products";
import { collections } from "./data/collections";
import ProductCard from "./components/ProductCard";
import SafeImage from "./components/SafeImage";
import { ArrowRightIcon, HeartIcon, RefreshIcon, ShieldIcon, TruckIcon } from "./components/Icons";
import { localWatchImage } from "./data/localImages";

const imageUrl = (id, width = 1800, offset = 0) => {
  void width;
  return localWatchImage(id, offset);
};

function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("visible"));
    }, { threshold: 0.12 });
    ref.current?.querySelectorAll(".reveal").forEach((element)=>observer.observe(element));
    return ()=>observer.disconnect();
  }, []);
  return ref;
}

export default function HomePage() {
  const pageRef=useReveal();
  const [newsletterDone,setNewsletterDone]=useState(false);
  const [email,setEmail]=useState("");
  const [trend,setTrend]=useState("Dress");
  const newArrivals=products.filter((product)=>product.isNew).slice(0,5);
  const bestSellers=products.filter((product)=>product.isBestSeller).slice(0,4);
  const featured=products[41];
  const campaignFilms=[
    {
      title:"Quiet confidence",
      chapter:"01 · On the wrist",
      src:"/videos/atelier-portrait.mp4",
      poster:"/videos/atelier-portrait.jpg",
      orientation:"wide",
      description:"A suited gentleman checking the time on his wristwatch.",
      credit:"https://mixkit.co/free-stock-video/elegant-man-in-suit-checks-the-time-on-his-luxurious-28888/",
    },
    {
      title:"After hours",
      chapter:"02 · After hours",
      src:"/videos/aurelian-moment.mp4",
      poster:"/videos/aurelian-moment.jpg",
      orientation:"wide",
      description:"A man in a leather jacket checks his wristwatch while texting.",
      credit:"https://mixkit.co/free-stock-video/young-man-texting-at-a-club-347/",
    },
    {
      title:"The calibre within",
      chapter:"03 · In motion",
      src:"/videos/mechanical-heart.mp4",
      poster:"/videos/mechanical-heart.jpg",
      orientation:"portrait",
      description:"The gears of a mechanical watch moving in close-up.",
      credit:"https://mixkit.co/free-stock-video/machinery-of-a-very-close-watch-3673/",
    },
  ];

  const trendGroups={
    Dress: products.filter((p)=>p.collection==="The Heritage Collection"&&!newArrivals.includes(p)&&!bestSellers.includes(p)),
    Sport: products.filter((p)=>p.collection==="Chronograph Series"&&!newArrivals.includes(p)&&!bestSellers.includes(p)),
    Skeleton: products.filter((p)=>p.collection==="Skeleton Atelier"&&!newArrivals.includes(p)&&!bestSellers.includes(p)),
    Gold: products.filter((p)=>p.collection==="Gold & Rose Gold Reserve"&&!newArrivals.includes(p)&&!bestSellers.includes(p)),
  };

  return (
    <div ref={pageRef}>
      <section className="home-hero watch-hero">
        <div className="hero-copy reveal">
          <p className="eyebrow">Maison Aurelian · Est. MMXI</p>
          <h1>Time,<br/><em>Refined.</em></h1>
          <p className="hero-lead">Mechanical timepieces shaped by precision, heritage and quiet elegance.</p>
          <div className="hero-actions"><Link className="button button-gold" href="/collections">Explore Collections <ArrowRightIcon size={16}/></Link><Link className="button button-outline-light" href="/about">Our Story</Link></div>
          <div className="hero-scroll"><span>Discover</span><i/></div>
        </div>
        <div className="hero-visual reveal"><SafeImage src={imageUrl(193,2200)} alt="Luxury mechanical watch with a composed black dial and polished case" priority/><div className="hero-edition"><span>01</span><strong>Aurelian No. 38</strong></div></div>
      </section>

      <section className="watch-marquee" aria-label="Brand principles"><div><span>Precision</span><i/> <span>Heritage</span><i/> <span>Craftsmanship</span><i/> <span>Timelessness</span><i/> <span>Discretion</span></div></section>

      <section className="campaign watch-campaign">
        <div className="campaign-image reveal"><SafeImage src={imageUrl(194,1800)} alt="Mechanical watch macro with polished metal and detailed dial"/></div>
        <div className="campaign-copy reveal"><p className="eyebrow">The first measure</p><h2>A watch should be<br/><em>felt, not announced.</em></h2><p>The Aurelian point of view is composed through proportion, movement and the quiet confidence of a well-made object.</p><Link className="text-link text-link-light" href="/collections/heritage">Explore Heritage <ArrowRightIcon size={15}/></Link></div>
      </section>

      <section className="product-section">
        <div className="section-heading reveal"><div><p className="eyebrow">Arriving at the Maison</p><h2>New <em>Arrivals.</em></h2></div><Link className="text-link" href="/collections">View all collections <ArrowRightIcon size={15}/></Link></div>
        <div className="product-grid watch-product-grid">{newArrivals.map((product)=><div className="reveal" key={product.id}><ProductCard product={product}/></div>)}</div>
      </section>

      <section className="collections-bento">
        <div className="section-heading reveal"><div><p className="eyebrow">The Collections</p><h2>Eight expressions.<br/><em>One philosophy.</em></h2></div></div>
        <div className="watch-bento">
          {collections.map((collection,index)=><Link href={`/collections/${collection.slug}`} className={`watch-bento-card watch-bento-card-${index+1} reveal`} key={collection.slug}><SafeImage src={collection.cover} alt={collection.coverAlt}/><div><p>{collection.tagline}</p><h3>{collection.category}</h3><span>Discover <ArrowRightIcon size={14}/></span></div></Link>)}
        </div>
      </section>

      <section className="best-section">
        <div className="section-heading reveal"><div><p className="eyebrow">Maison favourites</p><h2>Considered <em>Choices.</em></h2></div></div>
        <div className="product-grid">{bestSellers.map((product)=><div className="reveal" key={product.id}><ProductCard product={product}/></div>)}</div>
      </section>

      {featured && <section className="featured-timepiece">
        <div className="featured-specs spec-left"><div><span>I</span><p>38mm case</p></div><div><span>II</span><p>Automatic calibre</p></div></div>
        <div className="featured-timepiece-image reveal"><SafeImage src={featured.image} alt={`${featured.name} with a polished case and ${featured.dialColor} dial`}/><i className="featured-dial-line"/></div>
        <div className="featured-timepiece-copy reveal"><p className="eyebrow">The Signature</p><h2>{featured.name}</h2><p>{featured.longDescription}</p><dl><div><dt>Case</dt><dd>{featured.caseMaterial}</dd></div><div><dt>Reserve</dt><dd>{featured.powerReserve}</dd></div><div><dt>Crystal</dt><dd>{featured.crystal}</dd></div></dl><Link className="button button-gold" href={`/product/${featured.slug}`}>Discover <ArrowRightIcon size={16}/></Link></div>
        <div className="featured-specs spec-right"><div><span>III</span><p>Sapphire crystal</p></div><div><span>IV</span><p>{featured.waterResistance}</p></div></div>
      </section>}

      <section className="movement-section">
        <div className="movement-image reveal"><SafeImage src={imageUrl(195,1800)} alt="Openworked mechanical movement with visible bridges and gears"/></div>
        <div className="movement-copy reveal"><p className="eyebrow">The calibre within</p><h2>Built for <em>precision.</em></h2><p>Automatic movements are selected for consistent rhythm, measured finishing and a clear relationship between every visible component.</p><div className="movement-stats"><div><strong>28,800</strong><span>Vibration / hour</span></div><div><strong>72h</strong><span>Power reserve</span></div><div><strong>316L</strong><span>Steel</span></div><div><strong>Sapphire</strong><span>Crystal</span></div></div></div>
      </section>

      <section className="motion-editorial">
        <div className="section-heading reveal">
          <div><p className="eyebrow">The watch, in motion</p><h2>Time in <em>motion.</em></h2></div>
          <p className="motion-editorial-intro">A closer look at the moments, people and mechanisms that give a timepiece its character.</p>
        </div>
        <div className="watch-film-grid">
          {campaignFilms.map((film)=>(
            <article className="watch-film-card" key={film.src}>
              <div className={`watch-film-frame watch-film-frame-${film.orientation}`}>
                <video controls preload="none" poster={film.poster} aria-label={film.description} playsInline>
                  <source src={film.src} type="video/mp4"/>
                  Your browser does not support video playback.{" "}
                  <a href={film.credit} target="_blank" rel="noreferrer">View the original film.</a>
                </video>
              </div>
              <div className="watch-film-caption">
                <div><p className="eyebrow">{film.chapter}</p><h3>{film.title}</h3></div>
                <a href={film.credit} target="_blank" rel="noreferrer">Film credit</a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="editorial-gallery">
        <div className="section-heading reveal"><div><p className="eyebrow">On the wrist</p><h2>Editorial <em>Studies.</em></h2></div></div>
        <div className="watch-gallery">{Array.from({length:6},(_,index)=>index).map((index)=><figure className={`watch-gallery-${index+1} reveal`} key={index}><SafeImage src={imageUrl(196+index,1200)} alt={`Luxury watch editorial detail ${index+1}`}/><figcaption>Study {String(index+1).padStart(2,"0")}</figcaption></figure>)}</div>
      </section>

      <section className="story-preview">
        <div className="story-preview-copy reveal"><p className="eyebrow">The Maison</p><h2>Made to outlive<br/><em>the moment.</em></h2><p>Our story begins with a belief that an object can carry memory, discipline and a sense of place.</p><Link className="text-link" href="/about">Read The Story <ArrowRightIcon size={15}/></Link></div>
        <div className="story-preview-image reveal"><SafeImage src={imageUrl(202,1600)} alt="Watchmaker tools and a mechanical movement in the atelier"/></div>
      </section>

      <section className="lifestyle-band"><SafeImage src={imageUrl(203,2200)} alt="Refined lifestyle setting with a luxury wristwatch"/><blockquote>“Time is not merely kept. It is given a form.”</blockquote></section>

      <section className="seasonal-reserve">
        <div className="seasonal-reserve-copy reveal"><p className="eyebrow">The Winter Reserve</p><h2>An edition for<br/><em>the long nights.</em></h2><p>Deep dials, warm precious-metal cases and a numbered presentation series.</p><Link className="button button-gold" href="/collections/limited">Enter the Reserve <ArrowRightIcon size={16}/></Link></div>
        <SafeImage src={imageUrl(204,1800)} alt="Limited edition watch presented on a dark, refined surface"/>
      </section>

      <section className="trend-section">
        <div className="section-heading reveal"><div><p className="eyebrow">Trending in the Maison</p><h2>Choose a <em>character.</em></h2></div></div>
        <div className="trend-tabs" role="tablist">{Object.keys(trendGroups).map((name)=><button type="button" role="tab" aria-selected={trend===name} className={trend===name?"active":""} onClick={()=>setTrend(name)} key={name}>{name}</button>)}</div>
        <div className="product-grid">{trendGroups[trend].map((product)=><div className="reveal" key={product.id}><ProductCard product={product}/></div>)}</div>
      </section>

      <section className="category-strip">{[{label:"Gentlemen",slug:"heritage",slot:205},{label:"Ladies",slug:"ladies",slot:206},{label:"Limited",slug:"limited",slot:207},{label:"Accessories",slug:"accessories",slot:208}].map((item)=><Link href={`/collections/${item.slug}`} key={item.slug}><SafeImage src={imageUrl(item.slot,1000)} alt={`${item.label} watch collection`}/><span>{item.label}</span></Link>)}</section>

      <section className="favourites-section"><div className="section-heading reveal"><div><p className="eyebrow">Private reflections</p><h2>Worn with <em>meaning.</em></h2></div></div><div className="quote-grid">{[["“Composed, legible and beautifully resolved.”","Amir · Lahore"],["“A piece that feels personal without asking for attention.”","Sara · Karachi"],["“Every detail appears intentional.”","Daniel · London"]].map(([quote,name])=><blockquote key={name}><p>{quote}</p><cite>{name}</cite></blockquote>)}</div></section>

      <section className="philosophy-section"><p className="eyebrow">The Aurelian Philosophy</p><h2>We measure time in<br/><em>moments worth keeping.</em></h2><i/></section>

      <section className="services-strip">{[[ShieldIcon,"Two-year warranty","Defined care and service"],[TruckIcon,"Secure delivery","Insured private shipment"],[HeartIcon,"Private viewing","An appointment at the Maison"],[RefreshIcon,"Watch care","Guidance for lasting use"]].map(([Icon,title,text])=>{const I=Icon;return <article key={title}><I size={20}/><div><h3>{title}</h3><p>{text}</p></div></article>})}</section>

      <section className="social-gallery"><div><p className="eyebrow">@maisonaurelian</p><h2>In <em>focus.</em></h2></div>{Array.from({length:8},(_,index)=>index).map((index)=><SafeImage src={imageUrl(209+index,700)} alt={`Maison Aurelian watch detail ${index+1}`} key={index}/>)}</section>

      <section className="newsletter-section"><div className="newsletter-copy reveal"><p className="eyebrow">Private letters</p><h2>Notes from<br/><em>the atelier.</em></h2></div>{newsletterDone?<p className="newsletter-success">Your registration is noted for this session.</p>:<form className="newsletter-form reveal" onSubmit={(event)=>{event.preventDefault();setNewsletterDone(true);}}><label htmlFor="newsletter-email">Email address</label><div><input id="newsletter-email" type="email" required value={email} onChange={(event)=>setEmail(event.target.value)} placeholder="you@example.com"/><button type="submit" aria-label="Subscribe"><ArrowRightIcon size={19}/></button></div></form>}</section>

      <section className="final-watch-cta"><SafeImage src={imageUrl(217,2200)} alt="Signature mechanical watch in dramatic evening light" priority/><div><p className="eyebrow">Your time, considered</p><h2>Find Your <em>Time.</em></h2><Link className="button button-gold" href="/collections">Explore the Collections <ArrowRightIcon size={16}/></Link></div></section>
    </div>
  );
}
