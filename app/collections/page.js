import Link from "next/link";
import { collections } from "../data/collections";
import SafeImage from "../components/SafeImage";
import { ArrowRightIcon } from "../components/Icons";
export const metadata = {
  title: "Collections",
  description: "Eight Maison Aurelian collections — Heritage, Ladies, Chronograph, Marine, Skeleton Atelier, Gold Reserve, Limited Editions and Accessories.",
  alternates: { canonical: "/collections" },
  openGraph: { title: "Collections | Maison Aurelian", description: "Eight Maison Aurelian collections — Heritage, Ladies, Chronograph, Marine, Skeleton Atelier, Gold Reserve, Limited Editions and Accessories.", url: "/collections" },
};

export default function CollectionsPage() {
  return (
    <main className="collections-index watch-collections-index">
      <section className="collections-index-hero">
        <p className="eyebrow">The Collections</p>
        <h1>Eight expressions.<br /><em>One philosophy.</em></h1>
        <p>Each collection begins with proportion and legibility, then finds its own character.</p>
      </section>
      <section className="collections-index-grid">
        {collections.map((collection) => (
          <Link key={collection.slug} href={`/collections/${collection.slug}`} className="collection-index-card">
            <SafeImage src={collection.cover} alt={collection.coverAlt} className="collection-index-image" />
            <div className="collection-index-copy">
              <span>{collection.tagline}</span>
              <h2>{collection.title}</h2>
              <p>{collection.description}</p>
              <span className="collection-index-link">Discover <ArrowRightIcon size={14} /></span>
            </div>
          </Link>
        ))}
      </section>
      <section className="collections-index-note">
        <p className="eyebrow">Not sure where to begin?</p>
        <h2>Start with <em>the whole Maison.</em></h2>
        <Link className="button button-gold" href="/shop">Shop all timepieces</Link>
      </section>
    </main>
  );
}
