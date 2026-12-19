# 19: Roadmap & Build Order (APPROVED)

Approved by the owner on 2026-12-18 (decisions D-31 to D-35 in [02](02-confirmed-decisions.md)).

## 1. Strategy

- **Demo-first.** The owner (the developer) will present the **customer storefront** to the company first, to win approval and the purchase. The admin panel and the real AI are built **after** the company approves.
- **All P2 features are now pre-launch.** Feature tags in docs 03–18 keep their original P1/P2/P3 labels for traceability, but **P1 and P2 are both built before launch**. Only P3 comes after launch, followed by the mobile app.
- **The demo is built on the real architecture.** The storefront calls the real NestJS API and the real PostgreSQL database; the demo is not throwaway code. During the demo track, the API covers only what the storefront needs.
- **Everything that can be real in the demo is real**: catalog, currency, search, cart, orders, payments with receipt upload, the solar calculator (deterministic code), warranty check with seeded serials, comparisons. **Only Infy is simulated** (scripted scenarios on the real catalog) until stage 10.
- **The demo site is hidden from search engines** (`noindex`, robots disallow, ideally basic auth) on a demo subdomain, so it never competes with `infinite-sy.com` and demo data is never public.

## 2. Data seeding (demo track)

- `data/source-products/` stays untouched (the raw scrape).
- Normalized, corrected seed files live in `data/seed/*.json`: products (with the 14 data issues from [18 §5](18-product-data-import.md#5-data-quality-issues-must-be-fixed-or-confirmed-with-the-owner) fixed or flagged), English translations, categories and sub-categories, currencies and exchange rates, branches, shipping zones and companies, solar packages and calculator parameters, demo serial numbers, service centers, FAQs, guides, governorate pages content, jobs.
- **Idempotent seed scripts**: running them twice creates no duplicates; they upsert by stable keys (slug, SKU, code). They upload media to object storage (SeaweedFS) and generate image variants.
- **Demo-only content** (sample reviews, sample installed projects, sample tickets) is flagged `is_demo = true`, visibly marked as demo where shown, and **deleted before launch** (stage 11). It must never be presented to real customers as genuine.
- From stage 7 on, **the admin panel becomes the source of truth**; the seeds remain for development and tests only.

## 3. Stages

★ = a former P2 feature now included.

### Track A: Demo for the company

| # | Stage | Contents |
|---|---|---|
| **0** | **Foundation** | Monorepo, database schema for storefront domains, design system (tokens, components, light/dark, brand-color lock), i18n AR/EN, auth base, seed JSON plus scripts, media pipeline (★ automatic background cleanup), Contabo server with Coolify, hidden demo subdomain, CI |
| **1** | **Catalog & browsing** | Home, categories with smart filters, smart search with synonyms, product page (4 price modes, energy card, variants, installment calculator), currency switcher plus secondary hint, WhatsApp "ask for price" (real) with lead logging, 360° viewer, back-in-stock and price-drop subscriptions. ★ Product Q&A. ★ Voice search (browser speech recognition) |
| **2** | **Purchase journey** | Account (Google, WhatsApp OTP or a demo fallback), cart, checkout with map pin, COD, Sham Cash QR plus receipt upload, installment application, branch pickup, order tracking, in-site notifications, web push, PWA. ★ Accessory upsell. ★ Abandoned-cart reminders (in-site and push). ★ Additional payment methods. ★ Offline background sync |
| **3** | **Solar, warranty & maintenance** | Ready packages, site-survey request, projects gallery, warranty check and activation by serial or QR. ★ Full solar calculator. ★ "Is my system enough?". ★ "My solar systems" plus maintenance reminders. ★ Energy guide. ★ Maintenance tickets and tracking. ★ Service centers map. ★ Warranty-ending reminders |
| **4** | **Compare, content, B2B, careers** | B2B dealer portal (application, wholesale prices, bulk order, materials, sell-and-activate), careers page and applications, branches and dealers map, static pages and policies, FAQ. ★ Compare page. ★ Full knowledge hub. ★ Governorate landing pages. ★ Programmatic solar-by-load pages |
| **5** | **Infy demo (simulated)** | The full chat UI with the code-animated mascot ([21 §8](21-tech-stack.md#8-infy-mascot-animation-no-rive)), product cards, add-to-cart from chat. A **mock model provider** plays scripted scenarios on the real catalog: solar consultation (real numbers from `packages/solar`), product recommendation, warranty check, order tracking. ★ Compare summary. ★ Self-diagnosis. ★ Error-code image diagnosis. ★ Voice input. ★ Lead follow-up message preview. The chat interface is identical to the real one, so stage 10 swaps only the provider |
| **6** | **Demo polish** | Performance on weak networks, real-device test matrix, final motion and micro-interactions, a demo script for the meeting; optional live demo of an order arriving on the sales manager's WhatsApp with the Poll (test number) |

**→ Presentation to the company. The company approves → Track B.**

### Track B: After the company approves

| # | Stage | Contents |
|---|---|---|
| **7** | **Admin foundation & catalog** | Admin app, roles and permissions, 2FA, activity log; products, variants, price matrix, currencies and rates, categories and attributes, 360 Studio, media, content and homepage builder, SEO tools, translations. The admin replaces the seeds |
| **8** | **Operations & WhatsApp** | Orders, receipts review, shipping companies, zones, labels, COD reconciliation, installment plans, applications and ledger; the full WhatsApp gateway (Polls, commands, customer messages, routing, escalation, all anti-ban rules, health, failover). ★ Additional payment methods management. ★ Abandoned-cart campaigns |
| **9** | **Remaining admin** | Solar (surveys, projects, technicians, packages, calculator parameters), warranty and serials, B2B (applications, tiers, price lists, credit), careers, leads and quotes CRM, customers, marketing, reports. ★ Maintenance tickets, technicians and centers. ★ Frequent-faults report |
| **10** | **Real Infy** | DeepSeek via the AI SDK, embeddings service, RAG over pgvector, tools, guardrails in code, the Arabic evaluation set, knowledge-base admin and unanswered questions. ★ Image understanding. ★ Real voice input. ★ Self-diagnosis. ★ Compare summary. ★ Lead follow-up (with review queue). ★ AI receipt reading |
| **11** | **Launch** | Complete SEO and GEO, 301 redirects from the old site, delete demo data, security review, backups and restore test, monitoring, production cut-over. ★ Google Merchant Center feed |

### After launch

- **P3**: loyalty and referrals, Infy on WhatsApp, AR "view in your room", shipping-company integrations, advanced reports, additional languages.
- **Mobile app** (Expo) for the App Store and Google Play.

## 4. Workflow inside every stage (design-first, confirmed)

1. **Design** the stage's screens in **Figma** (mobile first, then tablet and desktop; Arabic RTL and English LTR; light and dark), built from the stage-0 design system. The owner reviews and approves.
2. **API contract**: derive the endpoints and Zod schemas from the approved screens (OpenAPI).
3. **Backend**: schema and migrations, seeds, endpoints, tests.
4. **Frontend**: implement the screens from Figma (Figma connector), wired to the API.
5. **Verify**: unit and E2E tests (AR/EN, RTL/LTR, light/dark, mobile), a real-device check, then deploy to the demo server.
6. **Close the stage**: commit, push, and update the docs if anything changed.

Stage 0 designs the **design system** in Figma first (color tokens sampled from the logo, Arabic and Latin typography, core components, light and dark variables, Infy mascot states), and its variables map 1:1 to the code tokens in `packages/ui`.

Backend work that does not depend on screens (schema for well-specified domains, seeds, infrastructure) may run in parallel with design.

## 5. Stage 0 progress

| Item | Status |
|---|---|
| Design system in Figma (tokens, Light/Dark, typography, core components, Infy) | v0.4 with Solar icons, the full button system, four product card components, brand-navy dark theme and synchronized UI tokens ([22](22-design-system.md)) |
| Monorepo (pnpm + Turborepo), shared TypeScript config | Done |
| `packages/pricing`, `solar`, `i18n`, `validation`, `ui` (tokens) | Done, with unit tests |
| Database schema for storefront domains + auth tables, first migrations | Done (`packages/db`) |
| Seed JSON (32 products, EN translations marked `machine`, data fixes) + idempotent seed scripts + media upload | Done; data corrections in [18 §6](18-product-data-import.md#6-corrections-applied-d-38) |
| Storefront skeleton: `/ar` and `/en`, RTL/LTR, light/dark/auto, brand-color protection, `noindex`, demo banner, 301 from `/products/<id>` | Done (`apps/web`) |
| API skeleton: health, catalog (hidden prices never exposed), Swagger, rate limiting, Better Auth base | Done (`apps/api`) |
| CI (format, migrate, seed, typecheck, test, build) | Done (`.github/workflows/ci.yml`) |
| ESLint configuration | Pending |
| Media pipeline in the worker (image variants, background cleanup) | Pending (moved into Stage 1, where product pages first need it) |
| Contabo VPS with Coolify, demo subdomain, deploys | Pending: needs the server and the domain ([20 Q-20](20-open-questions.md)) |
| Object storage: SeaweedFS (D-36), public-read `media` bucket | Done (`docker-compose.dev.yml`, `infra/seaweedfs/`) |
| SYP rate and rounding (D-37) | Done |
