import Link from "next/link";
import SafeImage from "../components/SafeImage";
import { localWatchImage } from "../data/localImages";
export const metadata = {
  title: "Our Story",
  description: "The Maison Aurelian point of view — mechanical timepieces shaped by proportion, legibility and quiet elegance.",
  alternates: { canonical: "/about" },
  openGraph: { title: "Our Story | Maison Aurelian", description: "The Maison Aurelian point of view — mechanical timepieces shaped by proportion, legibility and quiet elegance.", url: "/about" },
};

export default function AboutPage() {
  return (
    <main className="watch-story">
      <section className="story-opening">
        <div className="story-opening-copy">
          <p>The Maison</p>
          <h1>Made to outlive<br /><em>the moment.</em></h1>
          <span>Time, Refined.</span>
        </div>
        <div className="story-opening-image">
          <SafeImage src={localWatchImage(202)} alt="Mechanical watch detail in the atelier" priority />
        </div>
      </section>
      <section className="story-introduction">
        <p className="story-dropcap">Maison Aurelian begins with a simple belief: a watch should be felt, not announced. Proportion comes before decoration, legibility before novelty, and every dial is resolved until nothing on it is accidental.</p>
        <aside><span>8</span><p>collections, one philosophy — from the Heritage dress pieces to the openworked Skeleton Atelier.</p></aside>
      </section>
      <section className="story-values">
        <article><span>I</span><h2>Proportion</h2><p>Case sizes are chosen for the wrist, not the photograph. A piece should sit composed, never oversized.</p></article>
        <article><span>II</span><h2>Legibility</h2><p>Markers, hands and dial contrast are resolved so the time reads at a glance, in any light.</p></article>
        <article><span>III</span><h2>Restraint</h2><p>Finishing is measured rather than theatrical. Quiet surfaces, honest materials, no decoration without purpose.</p></article>
        <article><span>IV</span><h2>Longevity</h2><p>Mechanical movements, sapphire crystals and serviceable construction — pieces made to be kept, not replaced.</p></article>
      </section>
      <section className="story-atelier">
        <div className="section-heading"><div><p className="eyebrow">The atelier</p><h2>Details, <em>resolved.</em></h2></div></div>
        <div className="atelier-grid">
          <figure><SafeImage src={localWatchImage(195)} alt="Openworked mechanical movement detail" /><figcaption>The calibre</figcaption></figure>
          <figure><SafeImage src={localWatchImage(194)} alt="Mechanical watch macro detail" /><figcaption>The dial</figcaption></figure>
          <figure><SafeImage src={localWatchImage(203)} alt="Aurelian timepiece in a refined setting" /><figcaption>On the wrist</figcaption></figure>
        </div>
      </section>
      <section className="story-closing">
        <SafeImage src={localWatchImage(217)} alt="Signature mechanical watch in dramatic evening light" />
        <div>
          <p className="eyebrow">Your time, considered</p>
          <h2>Find Your <em>Time.</em></h2>
          <Link className="button button-gold" href="/collections">Explore the Collections</Link>
        </div>
      </section>
    </main>
  );
}
