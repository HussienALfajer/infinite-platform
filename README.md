# Infinite Platform — انفنيت

Website, online store, admin panel and the **Infy (إنفي)** AI assistant for **Infinite / Infinite Power (انفنيت)**, a Syrian company that supplies electrical home appliances and solar-energy equipment under its own brand and warranty.

**Status:** Stage 0 (foundation) in progress. See [docs/19-roadmap.md](docs/19-roadmap.md#5-stage-0-progress).

## Development

Requirements: Node.js 24, pnpm 12, Docker.

```bash
cp .env.example .env
pnpm install
pnpm infra:up        # PostgreSQL + pgvector, Redis, Meilisearch, S3 storage (docker-compose.dev.yml)
pnpm db:migrate      # apply Prisma migrations
pnpm db:seed         # load data/seed/*.json and upload product media (idempotent)
pnpm --filter @infinite/api build && pnpm --filter @infinite/api start   # API on :4000, docs at /docs
pnpm --filter @infinite/web dev                                          # storefront on :3000 (/ar, /en)
```

Other commands: `pnpm test`, `pnpm typecheck`, `pnpm build`, `pnpm format`, and `pnpm seed:build` (regenerates `data/seed/` from `data/source-products/` plus `data/seed/i18n/en.json`).

| Path | Contents |
|---|---|
| `apps/web` | Next.js 16 storefront (next-intl, next-themes, Tailwind v4) |
| `apps/api` | NestJS API: health, catalog, Better Auth at `/api/auth`, Swagger at `/docs` |
| `packages/db` | Prisma schema and migrations, seed builder and seed loader |
| `packages/pricing` | Exact decimal money math and price resolution |
| `packages/solar` | Deterministic solar sizing engine |
| `packages/i18n` | Locales, messages (AR/EN), direction and digit helpers |
| `packages/validation` | Shared Zod schemas |
| `packages/ui` | Design tokens from Figma (`tokens.css`) |
| `packages/config` | Shared TypeScript configs |

- Specification: [docs/](docs/README.md)
- Owner decisions: [docs/02-confirmed-decisions.md](docs/02-confirmed-decisions.md)
- Roadmap: [docs/19-roadmap.md](docs/19-roadmap.md)
- Source product data (32 products, scraped from infinite-sy.com): [data/source-products/](data/source-products/). The videos are stored with Git LFS.
- Technology stack: [docs/21-tech-stack.md](docs/21-tech-stack.md)
- Instructions for Claude Code: [CLAUDE.md](CLAUDE.md)

## Highlights

- Arabic (RTL) first, English from day one, and more languages later.
- Multi-currency with per-currency prices and exchange-rate fallback.
- Four price modes, including "ask for price via WhatsApp".
- A WhatsApp order cycle where sales staff confirm orders and payments with one-tap Polls.
- Cash on delivery, Sham Cash QR with receipt upload, and installments.
- Solar center with a system-sizing calculator; a warranty system built on serial numbers and QR codes.
- 360° product views generated automatically in the admin.
- B2B dealer portal, PWA with push notifications, dark mode that keeps the brand colors, and full SEO and GEO.
