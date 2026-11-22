# Furqan Electric & Solar Energy System (SMC) Private Limited

Premium corporate front-end website for an electrical products, solar energy and manufacturing company.
Built as a static React SPA — no backend, no database, no paid services required.

---

## Tech Stack

| Concern            | Choice                                                        |
| ------------------ | ------------------------------------------------------------- |
| Framework          | React 19 + TypeScript 5.9                                     |
| Build tool         | Vite 7                                                        |
| Styling            | Tailwind CSS v4 (`@tailwindcss/vite`)                         |
| Components         | shadcn/ui-style primitives (Radix UI + CVA + tailwind-merge)  |
| Animation          | Motion (`motion/react`), GSAP + ScrollTrigger, Lenis          |
| Carousel           | Embla Carousel React                                          |
| Forms              | React Hook Form + Zod + `@hookform/resolvers`                 |
| Icons              | Lucide React                                                  |
| Routing            | React Router DOM 7                                            |
| SEO                | Route-aware metadata and sitemap generation                   |

---

## Getting Started

```bash
npm install       # install dependencies
npm run dev       # start dev server (default http://localhost:5173)
npm run typecheck # TypeScript only
npm run sitemap   # regenerate public/sitemap.xml from data files
npm run build     # typecheck + sitemap + production build to dist/
npm run preview   # serve the production build locally
```

The production build pipeline is fixed:

```
tsc -b --noEmit  →  node scripts/generate-sitemap.mjs  →  vite build
```

---

## Project Structure

```
src/
  components/
    brand/        Official company logo lockup
    layout/       AnnouncementBar, Navbar wrapper, Footer, BackToTop, PageHeader, Layout
    navigation/   Navbar (desktop + mobile menu)
    motion/       Reveal wrapper (scroll-triggered entrances)
    products/     ProductCard, CategoryCard, ProductCarousel, ProductExplorer
    sections/     Homepage + page sections (Hero, product ranges, company intro, …)
    seo/          Route-aware SEO metadata component
    ui/           button, badge, form, smart-image, lightbox, section-texture, section-heading
  config/         site.ts (brand, contact, navigation, announcement)
  data/           products.ts (catalogue), company.ts (categories, capabilities, …)
  hooks/          useInView, useSmoothScroll, useScrollProgress
  lib/            contact.ts (tel / WhatsApp / mailto helpers), utils.ts, icons.ts
  pages/          HomePage, AboutPage, ProductsPage, ProductDetailPage,
                  ManufacturingPage, WhyUsPage, GalleryPage, ContactPage, NotFoundPage
  styles/         index.css (Tailwind v4 theme, brand tokens)
scripts/          generate-sitemap.mjs
functions/        [[path]].js — Cloudflare Pages SPA fallback
public/           images/, favicon.svg, robots.txt, sitemap.xml
```

---

## Pages & Routes

| Route                | Page                                                       |
| -------------------- | ---------------------------------------------------------- |
| `/`                  | Home — 14 sections (announcement → CTA → gallery → footer) |
| `/about`             | About Us                                                   |
| `/products`          | Products — category filter + search                        |
| `/products/:slug`    | Product Details (dynamic template for all 12 products)     |
| `/manufacturing`     | Manufacturing capabilities                                 |
| `/why-us`            | Why Choose Us                                              |
| `/gallery`           | Gallery with lightbox                                      |
| `/contact`           | Direct phone, WhatsApp and location details                  |
| `*`                  | 404 Not Found                                              |

Sitemap output: **19 URLs** (7 static routes + 12 product detail pages).

---

## Brand System

Tokens live in `src/styles/index.css` (`@theme`). Do not change without design approval:

| Token                 | Value     |
| --------------------- | --------- |
| `--color-navy`        | `#103B63` |
| `--color-electric`    | `#168AC5` |
| `--color-solar`       | `#F5C928` |
| `--color-slate-ink`   | `#172B3A` |
| `--color-mist`        | `#F5F7FA` |
| `--color-hairline`    | `#DDE5EE` |

Typography: **Inter** (with system-ui fallback stack).

---

## Editing Content (no code knowledge required)

1. **Contact details, address, socials, announcement** → `src/config/site.ts`
   The phone and WhatsApp number are set to +92 308 2338012. Verify the street address and email details before launch.
2. **Products, categories, specs, images** → `src/data/products.ts` (each product has `slug`, `name`, `category`, `model`, `description`, `specs`, `image`).
3. **Company content** (capabilities, quality points, gallery) → `src/data/company.ts`.

After editing products, run `npm run sitemap` (or `npm run build`) so `public/sitemap.xml` stays in sync.

### Images

Product catalogue imagery is served from `public/images/products/` as optimized WebP files. The solar inverter images identify Deye and Sorotec reference products; other photos are illustrative references and may not depict the exact model supplied. These are not photographs of Furqan Electric inventory or manufactured products. Original full-resolution source files are local-only and excluded from Git; the optimized files used by the site are committed.

Keep the existing SVG files for vector product illustrations, technical details and interface graphics. Facility and gallery stock photography is illustrative, not company documentation. Replace it with verified company photographs when available.

### Logo

The official logo is `public/images/logo.png` and is rendered through `src/components/brand/Logo.tsx`. Preserve its proportions; do not stretch or recolour it.

---

## Deployment — Cloudflare Pages

The site is a client-side-routed SPA, so deep links need a catch-all rewrite.

**Build settings**

| Setting                | Value           |
| ---------------------- | --------------- |
| Framework preset       | Vite            |
| Build command          | `npm run build` |
| Build output directory | `dist`          |
| Node version           | 20 or 22        |

**SPA fallback** — `functions/[[path]].js` already serves `index.html` for any non-asset request, so `/products/solar-inverter-10kw` works on a hard refresh. No `_routes.json` or dashboard rewrite rule is needed.

**Environment variables** — none required. `src/config/site.ts` holds the canonical `url` used to build absolute Open Graph URLs and the sitemap; set it to the final production domain before building.

**Deploy via Git**

```bash
git add -A && git commit -m "deploy" && git push
# Cloudflare dashboard → Pages → Connect to Git → select repo
# Build command: npm run build | Output: dist
```

**Deploy via CLI**

```bash
npm run build
npx wrangler pages deploy dist --project-name furqan-electric-solar
```

Other static hosts (Netlify, Vercel, GitHub Pages) work too — just add the equivalent SPA rewrite to `index.html`.

---

## Pre-Launch Checklist

- [ ] Verify sales email and street address in `src/config/site.ts`
- [ ] Replace placeholder product model numbers and specifications in `src/data/products.ts`
- [ ] Replace illustrative stock imagery with verified company product and facility photographs
- [ ] Set the real social profile URLs in `src/config/site.ts`
- [ ] Point `url` in `src/config/site.ts` at the production domain and run `npm run build`
- [ ] Submit `sitemap.xml` in Google Search Console

---

## Accessibility & Performance Notes

- Semantic landmarks (`header`, `nav`, `main`, `footer`), skip link and visible focus rings.
- All interactive icons are `aria-hidden`; nav toggle exposes `aria-expanded` / `aria-controls`.
- Images are lazy-loaded below the fold with reserved aspect ratios (no layout shift).
- Motion respects `prefers-reduced-motion`; Lenis smooth scroll is disabled for reduced-motion users.
- No runtime data fetching — the whole site is statically rendered markup shipped from one HTML entry plus hashed assets.
