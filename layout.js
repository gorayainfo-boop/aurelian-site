import "./globals.css";
import Providers from "./components/Providers";

export const metadata = {
  metadataBase: new URL("https://maisonaurelian.example"),
  title: "Maison Aurelian | Time, Refined.",
  description: "Maison Aurelian creates considered mechanical timepieces guided by precision, heritage and quiet elegance.",
  keywords: ["luxury watches", "mechanical timepieces", "dress watches", "chronographs", "Maison Aurelian"],
  icons: { icon: "/icon.svg" },
  openGraph: {
    title: "Maison Aurelian | Time, Refined.",
    description: "Independent watchmaking shaped by precision, heritage and quiet elegance.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}