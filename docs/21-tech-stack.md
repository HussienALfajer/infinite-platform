# 21: Technology Stack (APPROVED)

Approved by the owner on 2026-12-18, after one review round (decisions D-24 to D-30 in [02](02-confirmed-decisions.md)). Use exactly this stack. Changing any layer needs the owner's approval, and the change must be recorded here.

## 1. Drivers

| Requirement | Technical consequence |
|---|---|
| Professional SEO and GEO | Server-rendered pages |
| Weak Syrian internet | Small JS bundles, modern image formats, aggressive caching, PWA |
| Store apps later | A standalone API that serves web, admin and mobile; one language end to end |
| Unofficial WhatsApp | An isolated WhatsApp gateway process behind a strict queue |
| Many delayed jobs (escalation, follow-ups, reminders, batches) | A durable job queue with scheduling |
| Infy | A provider-agnostic AI layer, semantic search, and **deterministic** solar math in code |
| Money and multi-currency | A relational database with exact decimals |
| Large future growth | A modular monolith whose modules can be extracted into services later |
| Sanctions and blocks (Cloudflare R2 is blocked in Syria) | Self-hosted where possible; every external service sits behind an interface and has a fallback |

## 2. Architecture

```
            (optional CDN/DNS, see §11)
 Mobile app (later)     Storefront + PWA          Admin panel
 Expo / React Native    Next.js (SSR/ISR)         Next.js (separate app)
          └──────────────────┬──────────────────────────┘
                             ▼
                 Main API: NestJS (TypeScript), modular monolith
   catalog · pricing/currency · orders · payments · shipping · customers · b2b
   warranty · solar · infy · notifications · cms · careers · seo · auth/rbac
                             │
   ┌──────────┬──────────┬───┴────────┬──────────────┬──────────────┬───────────────┐
   ▼          ▼          ▼            ▼              ▼              ▼               ▼
PostgreSQL  Redis     Meilisearch  WhatsApp       Worker      SeaweedFS (S3 API)  Embeddings
+ pgvector  + BullMQ  (search)     gateway        (media, 360,    on the server   service
                                   (Baileys)      PDF, jobs)                      (self-hosted)
```

## 3. Language & repository

- **TypeScript everywhere** (strict mode).
- **Monorepo: pnpm workspaces + Turborepo.**

Planned layout:

```
apps/
  web/          Next.js storefront + PWA
  admin/        Next.js admin panel
  api/          NestJS main API
  wa-gateway/   WhatsApp gateway (Baileys), isolated process
  worker/       Background jobs: media, 360, video, PDF, imports, schedules
  mobile/       Expo app (later phase)
packages/
  ui/           Shared design system (shadcn/ui-based components, tokens, themes)
  db/           Prisma schema, migrations, seed (incl. product import)
  validation/   Zod schemas shared by every app
  api-client/   Typed client generated from the API's OpenAPI spec
  i18n/         Translation keys and messages, locale utilities (RTL/LTR, digits)
  pricing/      Currency resolution, rounding, money math (shared web/api/mobile)
  solar/        Deterministic solar sizing engine (shared by calculator, Infy, API)
  config/       Shared tsconfig, eslint, prettier
data/source-products/   Original scraped catalog (read-only input for the import)
docs/                   Specification
```

## 4. Storefront: Next.js 16 + React 19

- App Router, React Server Components, SSR/ISR with on-demand revalidation when a product, price or exchange rate changes.
- **Tailwind CSS v4** with logical properties (`ms-`, `pe-`, …) for RTL and LTR.
- **shadcn/ui** for components (D-25). **AI Elements** (Vercel, built on shadcn/ui) for Infy's chat UI.
- **Icons: Solar** (480 Design, CC BY 4.0; D-39). The SVGs are copied into `packages/ui` at build time (for example from the `@iconify-json/solar` data package) and rendered as inline React components that use `currentColor`, so no icon is fetched from a CDN at runtime. Attribution to 480 Design appears on the About page. Adding the build-time package is part of Stage 1.
- **Motion** for transitions and the Infy mascot animation (D-26, §8).
- **next-intl**: locale-prefixed routes (`/ar`, `/en`, more later), messages in `packages/i18n`.
- **next-themes** plus the `color-scheme` declaration for light, dark and auto, with no flash of the wrong theme and protection against forced dark ([14](14-i18n-and-theming.md)).
- **Serwist** for the service worker; **Web Push with VAPID** (the `web-push` library), self-hosted, **no Firebase dependency**.
- **Leaflet + OpenStreetMap** tiles for the checkout pin and the branch and dealer maps. Self-hosted geocoding (Photon or Nominatim) can be added if needed.
- 360°: a lightweight custom frame-spin component; **`<model-viewer>`** for GLB models and AR later.
- **schema-dts** for typed JSON-LD; Next.js Metadata API and sitemaps.

## 5. Admin: a separate Next.js 16 app

- Its own app and subdomain. It shares `packages/ui`, `validation` and `api-client`.
- **TanStack Table** (large data grids), **React Hook Form + Zod** (forms), **Socket.IO client** (live orders and sound alerts), **TanStack Query** (data fetching and caching).
- Custom-built, with no headless CMS (Payload or Strapi rejected): the admin is an operations system (WhatsApp center, Polls, CRM, installments, warranty, B2B), not a content editor.

## 6. API: NestJS (modular monolith)

- One NestJS module per domain (see the architecture above). Modules talk through services and internal events, never through each other's tables directly, so any module can be extracted later.
- **OpenAPI** generated from the controllers; `packages/api-client` is generated from it for web, admin and mobile.
- **CASL** for fine-grained permissions (role × module × action, plus field-level rules for sensitive data).
- **Socket.IO gateway** for realtime admin events.
- **Zod** validation at every boundary (shared schemas).
- Rate limiting, audit log, sensitive-access log.

## 7. Data

| Concern | Choice |
|---|---|
| Database | **PostgreSQL** (latest stable). JSONB for translations and category-specific specs |
| Vectors | **pgvector** in the same database (Infy RAG) |
| ORM / migrations | **Prisma** |
| Money | `numeric` columns plus a decimal library; never floats. Order lines store the currency, the price, the base equivalent and the rate snapshot |
| Cache / queues / schedules | **Redis + BullMQ**: the WhatsApp send queue (random delays, hourly and daily caps, warm-up, quiet hours, retries with backoff), escalation timers, Infy follow-ups, installment reminders, back-in-stock batches, media jobs |
| Store search | **Meilisearch**: instant search, typo tolerance, Arabic/colloquial **synonyms**, facets |
| Files | **SeaweedFS** (S3-compatible, Apache-2.0) on the project server (D-28, D-36). Code uses only the S3 API, so moving later to another S3 provider is a config change |
| Excel import/export | **ExcelJS** |
| PDFs (invoices, quotes, solar reports) | **Gotenberg** (HTML to PDF with headless Chromium), which renders Arabic correctly |

## 8. Infy mascot animation (no Rive)

[DECIDED D-26] The owner has no Rive experience, so the mascot is animated **in code**, which Claude can build and maintain:

- The robot body comes from the owner's official images (several poses: waving, standing, pointing). The **visor face (eyes and expressions) is rebuilt as SVG** and layered on the head, so expressions are code: blink, happy arcs, thinking (moving dots), talking, surprised, sad and error.
- **Motion** drives idle floating, a gentle hover bob, pose cross-fades, the wave and the state transitions. CSS handles the glow on the eyes, headphones and base.
- States map to the chat: `idle`, `greeting`, `listening`, `thinking`, `answering`, `success`, `error`.
- Lightweight: no video, no heavy runtime. Respects reduced-motion and the weak-internet light mode.
- Optional later: a designer can supply Lottie animations for special moments without changing the state API.

## 9. AI layer (Infy)

[DECIDED D-27]

- **Vercel AI SDK** in the API: streaming, tool calling, structured output; **provider-agnostic**, so models are swapped by configuration.
- **Model routing is configured in the admin** (per task):

| Task | Primary | Notes |
|---|---|---|
| Chat, tools, sales and support | **DeepSeek V4 Flash** | Low cost, supports tool calling |
| Hard reasoning (complex solar consultations, long comparisons) | **DeepSeek V4 Pro** | Used only when needed |
| Image understanding (error codes, rating plates, receipts) | **DeepSeek V4 Flash Vision** (experimental at time of writing) | Needs a fallback vision model if it changes |
| Fallback / alternative | Google Gemini or Anthropic Claude, **only if available to the company in Syria** (both restrict regions; Syria was not confirmed in their lists) | Configured as a fallback through the same SDK |

- **Before launch, build an Arabic evaluation set** (MSA plus Syrian colloquial questions about products, solar sizing, warranty and policies) and pick the models by measured quality and cost, not by assumption.
- **Embeddings**: a **self-hosted multilingual embedding model** (for example the BGE-M3 class) in a small service, so Arabic semantic search does not depend on another external provider.
- **RAG** over the catalog and the knowledge base using pgvector, plus **tools**: `searchProducts`, `getProduct`, `compareProducts`, `solarSize` (calls `packages/solar`, never LLM arithmetic), `orderStatus`, `warrantyCheck`, `createLead`, `handoffToHuman`.
- Speech-to-text for voice input (P2): self-hosted Whisper-class or provider, decided at P2.
- The guardrails in [11](11-infy-ai-assistant.md) are enforced in code (tool-only data access, verification before showing order data), not only in the prompt.
- Before using a provider in production, verify its terms and region support for the company.

## 10. WhatsApp: Baileys in an isolated gateway

[DECIDED D-29]

- **Baileys** (WebSocket multi-device, no browser), TypeScript, supports Polls. **Pin an exact version.** v7 introduced breaking changes; upgrade only after testing on a staging number.
- Runs as its **own process/container** (`apps/wa-gateway`). If it crashes or restarts, the site is unaffected.
- Behind an internal **`WhatsAppTransport` interface** (send text, media, poll; receive messages, poll votes; connection status). The library can be replaced (for example by Evolution API) without touching business code.
- Session credentials are stored encrypted in Postgres or Redis; numbers are linked by QR in the admin.
- **All sends go through the BullMQ queue**, which enforces every anti-ban rule ([10 §7](10-whatsapp-integration.md#7-anti-ban-rules-mandatory)).
- Rejected: whatsapp-web.js (a headless Chrome per number, too heavy).

## 11. Hosting & infrastructure

[DECIDED D-28, D-30]

- **A dedicated Contabo VPS for this project** (separate from the owner's other servers).
- Everything runs in **Docker** containers, deployed and managed with **Coolify** on that server (Git-based deploys from GitHub, automatic TLS, environment secrets, scheduled backups).
- **Reverse proxy** with automatic HTTPS, HTTP/2 or 3, Brotli compression and long-lived cache headers for hashed assets and media.
- **Media** in SeaweedFS on the same server, served through the proxy with caching.
- **Backups**: continuous PostgreSQL backups (WAL-G class) plus a mirror of the object store to **off-server storage** (for example Contabo Object Storage in another region), with periodic restore tests.
- **CDN**: [OPEN] whether a CDN/DNS proxy (Cloudflare or another) is usable for this account. The platform must perform well **without** one: optimized assets, caching headers, PWA caching.
- Growth path: a separate database server → more app servers behind a load balancer → container orchestration only when really needed.
- Environments: `production`, `staging` (with its own WhatsApp test number), local dev via Docker Compose.

## 12. Auth

- **Better Auth**: Google OAuth, phone with **WhatsApp OTP** (email OTP fallback), multi-device sessions, admin 2FA, separate dealer accounts. Works with Expo for the future mobile app.

## 13. Mobile app (later phase)

- **Expo (React Native) + Expo Router**, built and submitted with **EAS Build/Submit** to the App Store and Google Play; over-the-air updates.
- Reuses `validation`, `api-client`, `i18n`, `pricing` and `solar` from the monorepo.
- Push through Expo Notifications.
- [OPEN] Apple and Google developer accounts for the company.

## 14. Quality, observability, security

| Concern | Choice |
|---|---|
| Unit / integration tests | **Vitest** |
| End-to-end | **Playwright** (AR and EN, RTL and LTR, light and dark, mobile viewports) |
| CI/CD | **GitHub Actions** (lint, typecheck, test, build), with deploys through Coolify |
| Errors | **Sentry** (or self-hosted GlitchTip if Sentry is unavailable) |
| Uptime | **Uptime Kuma**, including a WhatsApp connection check |
| Analytics | **Umami** (self-hosted, privacy-friendly) |
| Dependencies | **Renovate** |
| Security | Zod at every boundary, rate limiting, CASL permissions, encrypted storage for ID documents and installment data in a separate private bucket with short-lived signed URLs, audit logs, secrets only in environment variables |

## 15. Performance budget

- LCP < 2.5 s on a mid-range phone over a slow 3G/4G connection.
- First-load JS < 150 KB gzipped on storefront pages.
- INP < 200 ms.
- Product and category pages served from cache; images in AVIF or WebP with responsive sizes.
- Offline browsing of recently viewed products through the PWA.

## 16. Considered and not adopted (for now)

| Option | Decision |
|---|---|
| **Vercel UI SDK** (`@ui-sdk/*`, Vercel Labs) | Not adopted now (D-25). It is a 0.1 beta that provides interaction behaviors (keyboard, focus, popups, drag-and-drop) without styled components. Too early as the foundation for a production store. Re-evaluate when stable. The UI layer is isolated in `packages/ui`, so a later adoption stays local |
| Rive | Not adopted (D-26): code-driven SVG and Motion instead |
| Cloudflare R2 | Blocked in Syria → own S3 storage on our server (D-28), SeaweedFS (D-36) |
| MinIO | Upstream archived in 2026, no more security fixes → SeaweedFS (D-36) |
| Vercel hosting | Self-hosted on Contabo instead (cost, control, regional risk) |
| Payload / Strapi | Custom admin (see §5) |
| Firebase (push) | Self-hosted Web Push (regional risk) |
| Google Maps | Leaflet + OpenStreetMap |
| Elasticsearch | Meilisearch is enough and much lighter |
| Microservices from day one | Modular monolith first |

## 17. Versions

Use the latest stable version of every dependency at project setup and record the exact versions in the lockfile.

Versions pinned at setup (2026-12-18):

| Package | Version | Note |
|---|---|---|
| Node.js / pnpm | 24 / 12.4 | |
| TypeScript | 6.0.x | 7.x (native compiler) is out, but typescript-eslint and the NestJS CLI still require `< 6.1`; move to 7 when the ecosystem supports it |
| Next.js / React | 16.5 / 19.3 | |
| next-intl / next-themes | 4.17 / 0.4 | |
| Tailwind CSS | 4.3 | |
| NestJS | 12.7 | |
| Prisma | 7.10 | `prisma` 8 is tagged `latest` on npm but is still a release candidate, so 7.10 (stable) is used, with the `@prisma/adapter-pg` driver adapter |
| Zod | 4.6 | |
| Better Auth | 1.7 | |
| Vitest | 5.1 | |
| Turborepo | 2.11 | |

Object storage: SeaweedFS `chrislusf/seaweedfs:4.58` (D-36). Known at the time of writing: Next.js 16.x (active LTS), React 19.x, Baileys 7.0.x, DeepSeek V4 models. Never use beta or RC packages in production code paths without the owner's approval.
