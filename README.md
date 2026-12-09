# AI Career Blueprint — Landing Page

High-converting landing page for the **AI Career Blueprint** e-book.
Stack: React 18 · TypeScript · Vite · Tailwind CSS · Lucide · Framer Motion (LazyMotion).

All purchase buttons link to the official Whop product page (new tab), defined once in `src/config.ts`.

## Commands

```bash
npm install
npm run dev          # local dev server
npm run build        # type-check + production build → dist/
npm run preview      # serve the production build
npm run lint         # ESLint
npm run check:links  # server-renders the page and verifies every link / Whop CTA
```

Deploy: upload `dist/` to any static host (Netlify, Vercel, Cloudflare Pages, Whop-linked domain, etc.).

## Analytics (Google Ads & Meta Pixel)

- **Google tag** (GTM container `GTM-T2P39WPT`) is installed in `index.html`.
- **Meta Pixel** (`4124097951226791`) is installed in `index.html` and fires `PageView` + `ViewContent` on page load.
- Every Whop CTA click calls `trackCheckoutClick(location)` in `src/lib/analytics.ts`, which notifies both platforms:
  - Google `dataLayer`: `{ event: "begin_checkout", cta_location, link_url, item_name }` (use a **Custom Event** trigger `begin_checkout` in GTM).
  - Meta Pixel: `fbq("track", "InitiateCheckout", { content_name, content_type: "product", content_category: "E-book", num_items: 1, cta_location })`.
- New purchase buttons must use `<CTAButton location="…">` so they are tracked automatically.

## ⚠️ Before going live

1. **Replace the placeholder cover.** `src/assets/cover.svg` is a brand-matched placeholder, *not* the original cover.
   Add the real cover (e.g. `src/assets/cover.webp`, 2:3 ratio, ~800×1200) and update the import in `src/config.ts`
   (also update `COVER.width/height`). Then regenerate the social image: `bash scripts/make-og.sh src/assets/cover.webp`.
2. **Real chapters / page previews (optional).** If you add the PDF, the "What You'll Get" steps (`src/content.ts`) and
   the Preview section can be updated with authentic chapter titles and page screenshots.
3. **Domain known?** Add `<link rel="canonical">` and make `og:image` / `twitter:image` absolute URLs in `index.html`.
4. **Legal pages.** Add Privacy / Terms links to `src/sections/Footer.tsx` only if real pages exist.

## Structure

> **"What's Inside the eBook"** lives in `src/sections/InsideEbook.tsx` (`#whats-inside`). All its copy is at the top of that file;
> change the closing button label via `CTA_LABEL`. Its CTA uses `CTAButton variant="electric"` (tracked as `inside_ebook`).

```
src/
  config.ts            WHOP_URL + cover image (single source of truth)
  content.ts           All section copy (problems, benefits, audiences, FAQ…)
  components/          CTAButton, BookMockup (CSS 3D), Navbar, StickyMobileCTA, Accordion, Reveal, SectionHeading, Logo
  sections/            Hero → Problem → Solution → InsideEbook → WhatYouGet → Audience → WhyNow → Preview → FAQ → FinalCTA → Footer
scripts/
  check-links.mjs      Link audit (exact Whop URL, target=_blank, rel=noopener, no broken anchors)
  render.tsx           SSR render used by the link audit
  make-og.sh           Builds public/og-image.png (1200×630) from the cover
```
