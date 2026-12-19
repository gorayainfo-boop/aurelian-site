import Link from "next/link";

export default function NotFound(){
  return <main className="not-found-page"><p className="eyebrow">404 · Maison Aurelian</p><h1>This moment<br/><em>doesn&apos;t exist.</em></h1><p>The page you sought is not part of the current collection.</p><Link className="button button-gold" href="/">Return to the Maison</Link></main>;
}
