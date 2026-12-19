import Link from "next/link";
import { notFound } from "next/navigation";
import { collections } from "../../data/collections";
import { products } from "../../data/products";
import CollectionProducts from "../../components/CollectionProducts";
import SafeImage from "../../components/SafeImage";
import { ArrowRightIcon } from "../../components/Icons";

export function generateStaticParams() {
  return collections.map((collection) => ({ slug: collection.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const collection = collections.find((item) => item.slug === slug);
  if (!collection) return { title: "Collection not found" };
  return {
    title: collection.title,
    description: collection.description,
    alternates: { canonical: `/collections/${collection.slug}` },
    openGraph: {
      title: `${collection.title} | Maison Aurelian`,
      description: collection.description,
      url: `/collections/${collection.slug}`,
      images: [collection.cover],
    },
  };
}

export default async function CollectionPage({ params }) {
  const { slug } = await params;
  const collection = collections.find((item) => item.slug === slug);
  if (!collection) notFound();
  const pieces = products.filter((product) => product.collection === collection.title);
  return (
    <main>
      <nav className="collection-breadcrumb" aria-label="Breadcrumb">
        <Link href="/">Home</Link><span aria-hidden="true">/</span>
        <Link href="/collections">Collections</Link><span aria-hidden="true">/</span>
        <span aria-current="page">{collection.category}</span>
      </nav>
      <section className="collection-hero">
        <div className="collection-hero-copy">
          <p className="eyebrow">{collection.tagline}</p>
          <h1>{collection.title}</h1>
          <p className="collection-hero-intro">{collection.description}</p>
          <p>{pieces.length} pieces in this collection, each listed with its full specifications and price in Rs.</p>
          <a className="button button-gold" href="#collection-pieces">View the pieces <ArrowRightIcon size={15} /></a>
        </div>
        <div className="collection-hero-image">
          <SafeImage src={collection.cover} alt={collection.coverAlt} priority />
          <span>{collection.category}</span>
        </div>
      </section>
      <section className="collection-image-story">
        <div className="collection-story-heading">
          <p className="eyebrow">In detail</p>
          <h2>Studies from <em>{collection.category}.</em></h2>
        </div>
        <div className="collection-story-gallery">
          {collection.gallery.map((src, index) => (
            <figure key={src + index}>
              <SafeImage src={src} alt={`${collection.title} detail ${index + 1}`} />
              <figcaption>Study {String(index + 1).padStart(2, "0")}</figcaption>
            </figure>
          ))}
        </div>
      </section>
      <CollectionProducts products={pieces} />
      <section className="collection-closing">
        <div>
          <p className="eyebrow">Continue</p>
          <h2>Explore <em>another expression.</em></h2>
        </div>
        <Link className="button button-gold" href="/collections">All collections <ArrowRightIcon size={15} /></Link>
      </section>
    </main>
  );
}
