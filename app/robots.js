const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://maisonaurelian.example";

export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/cart", "/wishlist", "/checkout"],
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
