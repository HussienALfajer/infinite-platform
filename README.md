# Infinite Platform — انفنيت

Website, online store, admin panel and the **Infy (إنفي)** AI assistant for **Infinite / Infinite Power (انفنيت)**, a Syrian company that supplies electrical home appliances and solar-energy equipment under its own brand and warranty.

**Status:** the specification and technology stack are approved, and the next step is project setup.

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
