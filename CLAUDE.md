# Infinite (انفنيت) — E-commerce Website, Store & Admin Panel

This repository will hold the website, online store and admin panel for **Infinite / Infinite Power (انفنيت / انفنيت بور)**, a Syrian trading company that imports and supplies electrical home appliances and solar-energy equipment under its own brand and warranty.

**Current phase: Stage 0 (foundation) in progress.** Done: design system v0.1 in Figma, monorepo, shared packages, database schema, seeds, web and API skeletons, CI. Remaining: see [docs/19-roadmap.md §5](docs/19-roadmap.md#5-stage-0-progress).

Local development: see "Development" in [README.md](README.md).

Build order (see [docs/19-roadmap.md](docs/19-roadmap.md)): **Track A, the demo storefront for the company (stages 0–6)**, then, after the company approves, **Track B: admin, WhatsApp operations, real Infy, launch (stages 7–11)**. In Track A, data comes from idempotent seed scripts (`data/seed/`), Infy is simulated with a mock provider, and the demo site is `noindex`. In every stage: Figma design → API contract → backend → frontend → verify → commit and push.

The approved stack is in [docs/21-tech-stack.md](docs/21-tech-stack.md). Use it exactly. Do not add or swap frameworks, libraries or services without the owner's approval, and record any approved change there.

Stack at a glance: TypeScript monorepo (pnpm + Turborepo) · Next.js 16 storefront + PWA and a separate Next.js admin · NestJS API (modular monolith) · PostgreSQL + pgvector (Prisma) · Redis + BullMQ · Meilisearch · SeaweedFS (S3 API) on the server · Baileys in an isolated WhatsApp gateway · Vercel AI SDK with DeepSeek V4 (provider-agnostic) for Infy · Better Auth · Tailwind v4 + shadcn/ui + Motion · next-intl · Docker + Coolify on a dedicated Contabo VPS · Expo for the future mobile app.

## Read before working

All requirements live in [`docs/`](docs/README.md). Start with:

1. [docs/README.md](docs/README.md): index and how the docs are organized.
2. [docs/02-confirmed-decisions.md](docs/02-confirmed-decisions.md): decisions the owner made. These override anything else, including the original analysis.
3. The feature doc for the area you are touching.
4. [docs/19-roadmap.md](docs/19-roadmap.md): the build order (12 stages, demo-first) and the per-stage workflow.
5. [docs/21-tech-stack.md](docs/21-tech-stack.md): the approved technology stack and repository layout.

[docs/appendix-a-original-analysis-ar.md](docs/appendix-a-original-analysis-ar.md) keeps the original Arabic analysis and the owner's comments word for word. The numbered docs are the normalized, authoritative version of the same content.

## Product data

- `data/source-products/products.json`: 32 products scraped from the current site `https://infinite-sy.com` (2026-12-18).
- `data/source-products/infinite-sy-products.xlsx`: the same data in sheets (products, detailed specs, image links, summary).
- `data/source-products/images/<product-id>/NN.ext` and `data/source-products/videos/*.mp4`: local media.
- Structure, data-quality problems and import rules: [docs/18-product-data-import.md](docs/18-product-data-import.md).

## Non-negotiable product rules

- **Arabic first (RTL), English from day one (LTR)**, and new languages addable later without code changes.
- **Mobile first.** Must work well on every phone, tablet and desktop size, and on slow, unreliable Syrian internet.
- **Multi-currency.** Products have a base price, optional explicit per-currency prices, and fall back to exchange-rate conversion. See [docs/05-currency-and-pricing.md](docs/05-currency-and-pricing.md).
- **Four price display modes per product:** visible price, hidden price ("ask via WhatsApp"), "starting from", and special offer.
- **WhatsApp runs through an unofficial library**, because the official WhatsApp Business API is unavailable in Syria. Every outgoing message goes through a rate-limited queue that follows the anti-ban rules in [docs/10-whatsapp-integration.md](docs/10-whatsapp-integration.md#7-anti-ban-rules-mandatory). Never send WhatsApp messages directly or in bulk.
- **Sales staff confirm orders and payments from WhatsApp with a Poll** (one tap), and the admin panel mirrors every action both ways.
- **Build for several sales staff and several governorates**, although there is only one sales manager today.
- **Infy (إنفي), the AI assistant, must never invent prices, specs, stock or policies.** It answers only from the catalog, the knowledge base and live order or warranty data.
- **Brand colors must not be altered by browser forced-dark modes.** The site has its own light and dark themes. See [docs/14-i18n-and-theming.md](docs/14-i18n-and-theming.md).
- **Solar sizing math lives in code (`packages/solar`)**, never in LLM output. Infy calls it as a tool.
- **Money is never a float.** Use exact decimals, and snapshot the currency rate on every order.
- **Every external service sits behind an interface with a fallback** (AI provider, WhatsApp library, storage, maps), because of regional blocks in Syria.
- **Keep the URLs of the current site** (`/products/<id>`) or 301-redirect them, so existing SEO is not lost.

## Language conventions

- Code, comments, docs, commit messages and prompts for other agents: **English**.
- Every user-facing string: Arabic plus English, stored as translatable content, never hard-coded in one language.
- Talk to the owner in Arabic.

## Brand

- Logo: blue infinity mark with the Arabic wordmark "انفنيت" or the Latin "INFINITE". The brand blue is `#00639C` and the light blue `#D4E9FD`, both sampled from the official files. Design tokens, fonts and components are in [docs/22-design-system.md](docs/22-design-system.md) and the Figma file it links.
- Infy mascot: a friendly white robot with a black visor, glowing blue eyes, blue headphones and the infinity logo on its chest. The owner will supply the official image set.
