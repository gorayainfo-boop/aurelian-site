import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "../../data/products";
import ProductCard from "../../components/ProductCard";
import ProductPurchase from "../../components/ProductPurchase";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://maisonaurelian.example";
const availabilityMap = {
  "In stock": "https://schema.org/InStock",
  "Low stock": "https://schema.org/LimitedAvailability",
  "Made to order": "https://schema.org/PreOrder",
};

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) return { title: "Timepiece not found" };
  return {
    title: product.name,
    description: product.description,
    alternates: { canonical: `/product/${product.slug}` },
    openGraph: {
      title: `${product.name} | Maison Aurelian`,
      description: product.description,
      url: `/product/${product.slug}`,
      images: [product.image],
    },
  };
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) notFound();
  const related = products
    .filter((item) => item.collection === product.collection && item.id !== product.id)
    .slice(0, 4);
  const specs = [
    ["Collection", product.collection],
    ["Category", product.category],
    ["Case size", product.caseSize],
    ["Case material", product.caseMaterial],
    ["Dial", product.dialColor],
    ["Movement", product.movementType],
    ["Power reserve", product.powerReserve],
    ["Crystal", product.crystal],
    ["Water resistance", product.waterResistance],
    ["Strap", product.strapType],
    ["Availability", product.availability],
  ];
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.images.map((src) => `${siteUrl}${src}`),
    brand: { "@type": "Brand", name: "Maison Aurelian" },
    category: product.category,
    offers: {
      "@type": "Offer",
      url: `${siteUrl}/product/${product.slug}`,
      priceCurrency: "PKR",
      price: product.price,
      availability: availabilityMap[product.availability] || "https://schema.org/InStock",
    },
  };
  return (
    <main className="product-detail-page">
      <script type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <nav className="product-breadcrumb" aria-label="Breadcrumb">
        <Link href="/">Home</Link><span aria-hidden="true">/</span>
        <Link href="/shop">Shop</Link><span aria-hidden="true">/</span>
        <span aria-current="page">{product.name}</span>
      </nav>
      <ProductPurchase product={product} />
      <section className="product-specs">
        <p className="eyebrow">Specifications</p>
        <h2>Measured, <em>exactly.</em></h2>
        <dl>
          {specs.map(([term, value]) => (
            <div key={term}><dt>{term}</dt><dd>{value}</dd></div>
          ))}
        </dl>
      </section>
      <section className="product-accordions">
        <article>
          <h2>About this piece</h2>
          <p>{product.longDescription}</p>
        </article>
        <article>
          <h2>Ordering</h2>
          <p>Add the piece to your selection and send an order request at checkout. Every request is confirmed personally — availability, delivery details and payment are agreed with you directly before anything is dispatched.</p>
        </article>
        <article>
          <h2>Care</h2>
          <p>Keep the piece away from strong magnets and harsh chemicals, wipe the case with a soft dry cloth, and have the movement serviced by a qualified watchmaker at the intervals advised for your calibre.</p>
        </article>
      </section>
      {related.length > 0 && (
        <section className="related-products">
          <div className="section-heading">
            <div><p className="eyebrow">{product.collection}</p><h2>Consider <em>also.</em></h2></div>
            <Link className="text-link" href="/shop">View all timepieces</Link>
          </div>
          <div className="product-grid">
            {related.map((item) => <ProductCard key={item.id} product={item} />)}
          </div>
        </section>
      )}
    </main>
  );
}
