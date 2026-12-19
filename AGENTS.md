# Project instructions

## Overview
- This is a Next.js 16 App Router storefront for **Maison Aurelian**, an independent luxury watch house.
- Use JavaScript/JSX and preserve the existing App Router structure.
- Product data is static: `app/data/products.js`.
- Collection data is static: `app/data/collections.js`.
- Shared navigation, footer, cart state, image rendering and providers live in `app/components/`.

## Commands
- `npm run dev`
- `npm run lint`
- `npm run build`
- `npm run start`

## Brand and content
- Brand: Maison Aurelian
- Tagline: Time, Refined.
- Palette: midnight `#0B0C0E`, forest `#10201C`, champagne `#C8A96A`, soft gold `#E2CB94`, ivory `#F6F2EA`.
- Typography: Cormorant Garamond for display and Manrope for interface copy.
- Do not restore fashion/apparel terminology or old brand references.
- Do not present fictional awards, real third-party watch brands or fake customer endorsements as facts.

## Data conventions
- Keep each product and collection in the existing data modules.
- New products require id, slug, name, collection, price, descriptions, four images, hoverImage, case specifications, movement, water resistance, availability and tags.
- New collections require a slug, title, tagline, description, cover, alt text, accent and gallery.
- Internal navigation must use `next/link`.
- Preserve existing `/product/[id]` and `/collections/[slug]` routes and support both legacy IDs and slugs for product links.

## Components
- Use `SafeImage` for graceful image fallback behavior.
- Use `CartContext` for selection state.
- Keep selection persistence under `maison_aurelian_selection`.
- All modals and menus require accessible labels, keyboard-dismissable behavior and locked background scroll where appropriate.
- Respect `prefers-reduced-motion`.

## Validation
- Run `npm run lint` after application changes.
- Run `npm run build` after routes, data or framework changes.
- Check desktop, tablet and mobile viewports and verify all routes, forms, filters, sorting and image fallbacks.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, from this file's directory run `npx --no-install next internal agent-feedback-instructions` once without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->
