import "./globals.css";
import Providers from "./components/Providers";
import { Cormorant_Garamond, Manrope } from "next/font/google";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-cormorant",
  display: "swap",
});
const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-manrope",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://maisonaurelian.example";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Maison Aurelian | Luxury Mechanical Watches — Time, Refined.",
    template: "%s | Maison Aurelian",
  },
  description:
    "Maison Aurelian creates considered mechanical timepieces — dress watches, chronographs and skeleton atelier pieces guided by precision, heritage and quiet elegance.",
  keywords: [
    "luxury watches",
    "mechanical timepieces",
    "dress watches",
    "chronograph watches",
    "skeleton watches",
    "Maison Aurelian",
  ],
  authors: [{ name: "Maison Aurelian" }],
  creator: "Maison Aurelian",
  publisher: "Maison Aurelian",
  category: "shopping",
  alternates: { canonical: "/" },
  icons: { icon: "/icon.svg" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Maison Aurelian",
    title: "Maison Aurelian | Time, Refined.",
    description:
      "Independent watchmaking shaped by precision, heritage and quiet elegance.",
    images: [
      {
        url: "https://images.pexels.com/photos/13873889/pexels-photo-13873889.jpeg?auto=compress&cs=tinysrgb&w=1200",
        alt: "Maison Aurelian skeleton mechanical watch",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Maison Aurelian | Time, Refined.",
    description:
      "Independent watchmaking shaped by precision, heritage and quiet elegance.",
    images: ["https://images.pexels.com/photos/13873889/pexels-photo-13873889.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "Maison Aurelian",
      url: siteUrl,
      logo: `${siteUrl}/icon.svg`,
      slogan: "Time, Refined.",
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: "Maison Aurelian",
      url: siteUrl,
      publisher: { "@id": `${siteUrl}/#organization` },
      inLanguage: "en",
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${cormorant.variable} ${manrope.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
