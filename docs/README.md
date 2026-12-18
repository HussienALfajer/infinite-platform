# Infinite: Product Specification Index

Status: **features, interfaces, technology stack and build order approved; Stage 0 design system in review** (see [21](21-tech-stack.md)).
Date of spec: 2026-12-18. Owner language: Arabic.

## How to read these docs

- Every feature has a stable ID (for example `SF-HOME-03`) so tasks, commits and tests can reference it.
- Phase tags: **[P1]** and **[P2]** are both built **before launch** (D-33); **[P3]** comes after launch. The build order is 12 stages (0–11) in [19-roadmap.md](19-roadmap.md).
- **[DECIDED]** marks an owner decision that overrides the original analysis.
- **[OPEN]** marks something still to decide. The full list is in [20-open-questions.md](20-open-questions.md).
- Arabic text inside code blocks (message templates, labels) is real copy and is meant to be used as written. Admins can edit all templates later.

## Documents

| # | Document | Covers |
|---|---|---|
| 01 | [Project context](01-project-context.md) | Business, Syrian market facts and their consequences |
| 02 | [Confirmed decisions](02-confirmed-decisions.md) | Every owner decision, the single source of truth |
| 03 | [Storefront pages](03-storefront-pages.md) | Home, catalog, search, compare, static pages, branches, careers, knowledge hub, global features |
| 04 | [Product page & media (incl. 360°)](04-product-page-and-media.md) | Product page, price modes, energy card, 360° studio |
| 05 | [Currency & pricing](05-currency-and-pricing.md) | Multi-currency, exchange rates, per-currency prices, rounding |
| 06 | [Cart, checkout, payment, shipping, installments](06-checkout-payment-shipping.md) | Checkout, map pin, cash on delivery, Sham Cash QR and receipts, installments, shipping companies |
| 07 | [Customer account & order tracking](07-customer-account-and-tracking.md) | Sign-in (Google, WhatsApp OTP), account sections, tracking |
| 08 | [Solar center](08-solar-center.md) | Solar sizing calculator, packages, "is my system enough", site surveys, projects |
| 09 | [Warranty & maintenance](09-warranty-and-maintenance.md) | Serial numbers, QR on boxes, warranty activation, maintenance tickets |
| 10 | [WhatsApp integration](10-whatsapp-integration.md) | Order flow with Polls, payment confirmation, customer messages, lead follow-up, anti-ban rules |
| 11 | [Infy AI assistant](11-infy-ai-assistant.md) | Placements, capabilities, solar engineering, guardrails |
| 12 | [Admin panel](12-admin-panel.md) | Every admin module |
| 13 | [Notifications & PWA](13-notifications-and-pwa.md) | Push notifications (also when the site is closed), back-in-stock, installable app |
| 14 | [i18n & theming](14-i18n-and-theming.md) | Arabic, English and more; dark mode; protecting brand colors from forced dark |
| 15 | [SEO & GEO](15-seo-and-geo.md) | Technical SEO, structured data, local SEO, AI-search optimization |
| 16 | [B2B dealer portal](16-b2b-dealer-portal.md) | Dealers, installers, wholesale pricing (priority) |
| 17 | [Domain model](17-domain-model.md) | Entities, relationships, status machines |
| 18 | [Product data import](18-product-data-import.md) | The existing JSON and Excel files, quality issues, import mapping |
| 19 | [Roadmap & build order](19-roadmap.md) | Demo-first strategy, seeding, the 12 stages, per-stage workflow |
| 20 | [Open questions](20-open-questions.md) | What is still undecided |
| 21 | [Technology stack](21-tech-stack.md) | Approved stack, architecture, repo layout, hosting, AI, WhatsApp |
| 22 | [Design system](22-design-system.md) | Figma file, brand colors, variables (Light/Dark), typography, core components, Infy face states |
| A | [Original analysis (Arabic, verbatim)](appendix-a-original-analysis-ar.md) | The original analysis and the owner's comments, word for word |

## Glossary

| Arabic | English used in code and docs |
|---|---|
| انفنيت / انفنيت بور | Infinite / Infinite Power (brand) |
| إنفي | Infy (AI assistant) |
| مدير المبيعات | Sales manager / sales staff |
| اطلب السعر / اسألنا عن السعر | Ask for price (`ask_price`) |
| قريباً | Coming soon (`coming_soon`) |
| منظومة طاقة شمسية | Solar system / solar package |
| إنفرتر | Inverter |
| ألواح | Solar panels / PV modules |
| معاينة | Site survey |
| كفالة | Warranty |
| الرقم التسلسلي | Serial number |
| شام كاش | Sham Cash (local e-wallet) |
| الدفع عند الاستلام | Cash on delivery (COD) |
| تقسيط | Installments |
| وكيل / تاجر | Dealer (B2B) |
| فني تركيب | Installer / technician |
| محافظة | Governorate |
| أمبير | Ampere. In Syria people describe loads in amps at about 220 V |
