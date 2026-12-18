# 15: SEO & GEO (Generative Engine Optimization)

[DECIDED D-14] Very professional, complete and comprehensive.

## 1. Technical SEO

- Pages are rendered on the server (fully crawlable HTML). Fast Core Web Vitals on mid-range phones over slow networks.
- Clean, readable, stable URLs per language: `/ar/products/{slug}`, `/en/products/{slug}`, `/ar/category/{slug}`.
- **Migration from the current site**: keep `/products/{id}` working or 301-redirect it to the new URLs. Redirect every old URL; no SEO loss.
- `hreflang` (ar, en, x-default), canonical tags, pagination and filter-URL rules (filters `noindex` or canonical except curated SEO filter pages).
- XML sitemaps: products, categories, pages, articles, jobs, images and videos; split and auto-updated; robots.txt.
- **Metadata per page and language**: title, description, Open Graph and Twitter cards with the product image, price and availability, so WhatsApp and Facebook shares look polished.
- Image SEO: descriptive file names, localized alt text, modern formats, sizes.
- Breadcrumbs everywhere.
- Correct 404 and 410 behavior; a 404 monitor with one-click redirects in the admin.
- Internal linking: related products, category ↔ guides ↔ products, solar packages ↔ components.

## 2. Structured data (schema.org JSON-LD)

| Page | Types |
|---|---|
| All | `Organization` (logo, social, contact), `WebSite` with `SearchAction` |
| Branches | `LocalBusiness` / `Store` per branch (address, geo, hours, phone) |
| Product | `Product` + `Offer` (price, currency, availability) for visible prices; **no price** for `ask_price` (availability and seller only); `AggregateRating` and `Review`; `Brand`; `warranty`; `VideoObject`; `3DModel` when present |
| Category | `CollectionPage` + `ItemList`, `BreadcrumbList` |
| FAQ / product FAQ | `FAQPage` |
| Articles and guides | `Article` / `HowTo`, with author and organization |
| Careers | `JobPosting` |
| Solar packages | `Product` / `ProductGroup` or an `ItemList` of components |

Each language version carries its own structured data. Validated automatically in CI and previewable in the admin.

## 3. Local SEO

- Google Business Profile for each branch, with name, address and phone consistent everywhere.
- **Governorate landing pages**, for example "طاقة شمسية في حلب", "إنفرتر في دمشق", "توصيل أجهزة كهربائية إلى حمص": real content, delivery info, nearby dealers and projects in that governorate.
- Approved dealer pages (from B2B) strengthen local presence.

## 4. Content SEO

- Knowledge hub: buying guides, comparisons, "how many panels do I need for X amps", troubleshooting, energy-saving tips.
- **Programmatic pages** where they bring real value: solar system pages by load ("منظومة لتشغيل 10 أمبير"), with calculator results and matching packages.
- Product descriptions are unique (not copied from the manufacturer), in both languages.
- Keyword research for Syrian Arabic and colloquial terms (براد/ثلاجة, ليزرية, انفرتر, لوح).

## 5. GEO (being cited by AI assistants and AI search)

- **Clear, factual, quotable content**: short direct answers at the top of guides, spec tables, explicit numbers (wattage, kWh, warranty months), and a "last updated" date.
- **Entity consistency**: one canonical name set (Infinite / انفنيت / Infinite Power / انفنيت بور), the same description, logo and contacts everywhere (site, social, Google Business Profile, directories). `Organization` schema with `sameAs` links.
- **An `llms.txt`** (and an optional `llms-full.txt`) that summarizes the company, categories, policies and key pages for AI crawlers.
- **AI crawler policy** in robots.txt: allow the major AI and search crawlers. [OPEN] Owner confirmation of the list.
- Q&A-shaped content: FAQs per product and category, comparison pages, "best for" guidance, and solar sizing explanations with worked examples.
- Policy pages (warranty, returns, delivery, installments) written in a clear, structured way, so assistants can answer "does Infinite offer installments?" correctly.
- Original data assets: anonymized statistics such as the most common system sizes or the average consumption of appliances, which invite citations.
- Track AI-search visibility (manual checks or a tool) as a recurring report.

## 6. Admin SEO tools

- Per-page and per-language meta fields with live Google and social previews.
- An SEO score per product (missing alt text, short description, missing translation, missing structured-data fields).
- Redirect manager (301/302), with CSV import for the migration.
- 404 log.
- Sitemap regeneration and status.
- Structured-data preview and validation.
- Editors for `llms.txt` and robots.
- Google Merchant Center product feed (visible-price products only) [P2].
