# Maison Aurelian

Luxury mechanical watch storefront — *Time, Refined.*
Built with Next.js (App Router), React and Tailwind CSS.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Checks

```bash
npm run lint
npm run build
```

## Production / SEO

- Set `NEXT_PUBLIC_SITE_URL` to the real domain (for example
  `https://www.maisonaurelian.com`) in Vercel before going live.
  Canonical URLs, Open Graph, `robots.txt` and `sitemap.xml` all read it.
- After the domain is live, add the site to Google Search Console and
  submit `sitemap.xml` so Google can index the pages and report impressions.
