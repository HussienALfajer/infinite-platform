# 02: Confirmed Owner Decisions

These are the owner's decisions after reviewing the original analysis. They **override** the analysis wherever the two differ. Each decision points to the doc that specifies it in detail.

| ID | Decision | Detail |
|---|---|---|
| D-01 | **Currency display:** a currency switcher in the header, and every price also shows the equivalent in a second currency in smaller text under the main price (owner asked for the best option; this is the recommended combination). The default currency is set by the admin. | [05](05-currency-and-pricing.md) |
| D-02 | **Multiple currencies are managed in the admin.** Each product can have an explicit price per currency; when it does not, the price is converted from the base price at the admin-set exchange rate. | [05](05-currency-and-pricing.md) |
| D-03 | **360° product view from day one**, plus an automatic way for the admin panel to build the 360° view from uploaded images. | [04](04-product-page-and-media.md#4-360-view-and-the-360-studio) |
| D-04 | **AI follow-up of leads:** after a configurable delay, Infy sends a suitable personalized message to a potential customer (for example, the product they wanted is available, or its price). | [10](10-whatsapp-integration.md#6-lead-follow-up-by-infy) |
| D-05 | **Map pin at checkout:** the customer can set the delivery location on a map. | [06](06-checkout-payment-shipping.md) |
| D-06 | **Payment methods at launch:** cash on delivery, and **Sham Cash (شام كاش)** by showing a QR code, after which the customer uploads the transfer receipt. The receipt goes to the sales manager's WhatsApp and to the admin panel. **Payment is confirmed by the sales manager (WhatsApp) or by the admin panel.** | [06](06-checkout-payment-shipping.md), [10](10-whatsapp-integration.md) |
| D-07 | **Installments are included from the start.** | [06](06-checkout-payment-shipping.md#6-installments) |
| D-08 | **Careers page: yes.** | [03](03-storefront-pages.md#11-careers-page) |
| D-09 | **Languages:** Arabic as the primary language and English from the start, with the ability to add more languages later. | [14](14-i18n-and-theming.md) |
| D-10 | **Notifications:** in-site notifications plus complete, professional push notifications that arrive **even when the site is closed**, including for the installed PWA. | [13](13-notifications-and-pwa.md) |
| D-11 | **"Notify me when available"** button for products that are unavailable or coming soon. | [04](04-product-page-and-media.md), [13](13-notifications-and-pwa.md) |
| D-12 | **Dark mode now**, done professionally. | [14](14-i18n-and-theming.md) |
| D-13 | **The site's colors must stay as designed whatever the phone's dark mode does.** Some mobile browsers recolor sites when the phone is in dark mode; that must not change our colors. (The concern is the colors, not having a dark mode.) | [14](14-i18n-and-theming.md#3-protect-brand-colors-from-browser-forced-dark-mode) |
| D-14 | **Very professional, complete SEO and GEO** (generative engine optimization). | [15](15-seo-and-geo.md) |
| D-15 | **The sales manager acts on orders with a WhatsApp Poll** (confirm, reject or contact the customer). | [10](10-whatsapp-integration.md) |
| D-16 | **Shipping covers all governorates** through a shipping company (or companies), not in-house couriers. | [06](06-checkout-payment-shipping.md#7-shipping) |
| D-17 | **One sales manager today, but build for many staff across many governorates**, very professionally. | [10](10-whatsapp-integration.md#4-staff-routing-escalation-and-multi-governorate), [12](12-admin-panel.md) |
| D-18 | **Serial numbers exist** for the devices and are the base of the warranty system. | [09](09-warranty-and-maintenance.md) |
| D-19 | **The B2B dealer and agent portal is a priority** (moved into P1). | [16](16-b2b-dealer-portal.md) |
| D-20 | **Product data source:** `data/source-products/` (JSON, Excel, images, videos). | [18](18-product-data-import.md) |
| D-21 | Infy starts **on the website only**; WhatsApp comes later. | [11](11-infy-ai-assistant.md) |
| D-22 | Customer accounts: created at order time, Google sign-in, order tracking, cart and the rest. | [07](07-customer-account-and-tracking.md) |
| D-23 | ~~Technology is not chosen yet.~~ **Superseded by D-24.** The anti-ban rules apply to whichever WhatsApp library is used. | — |
| D-24 | **Technology stack approved** as documented. | [21](21-tech-stack.md) |
| D-25 | The owner asked about the new **Vercel UI SDK**. Decision: keep **shadcn/ui** (plus Vercel **AI Elements** for the Infy chat) now. UI SDK is an early beta of interaction behaviors without styled components; re-evaluate when it is stable. | [21 §16](21-tech-stack.md#16-considered-and-not-adopted-for-now) |
| D-26 | **No Rive** (the owner has no experience with it). The Infy mascot is animated in code: SVG face expressions plus Motion over the official pose images. Claude builds it. | [21 §8](21-tech-stack.md#8-infy-mascot-animation-no-rive) |
| D-27 | **AI models: DeepSeek V4** (Flash for chat and tools, Pro for hard reasoning, Flash Vision for images), chosen for cost and quality. Google or Anthropic models only as fallbacks, if available to the company in Syria. Final choice is confirmed by an Arabic evaluation set before launch. | [21 §9](21-tech-stack.md#9-ai-layer-infy) |
| D-28 | **Cloudflare R2 is blocked in Syria.** Files are stored on the project's own server (S3-compatible). The server is SeaweedFS (D-36). | [21 §7](21-tech-stack.md#7-data), [§11](21-tech-stack.md#11-hosting--infrastructure) |
| D-29 | **WhatsApp library: Baileys**, isolated in its own gateway process behind a swappable interface. | [21 §10](21-tech-stack.md#10-whatsapp-baileys-in-an-isolated-gateway) |
| D-30 | **Hosting: a dedicated Contabo VPS for this project**, with Docker and Coolify. | [21 §11](21-tech-stack.md#11-hosting--infrastructure) |
| D-31 | **Demo-first strategy:** build the customer storefront first, to present it to the company and win the purchase. The admin panel and the real AI are built after the company approves. The demo uses the real architecture (not throwaway code) and is hidden from search engines. | [19 §1](19-roadmap.md#1-strategy) |
| D-32 | **Initial data via seed scripts and JSON** (`data/seed/`), idempotent. Demo-only content is flagged and deleted before launch. The admin becomes the source of truth from stage 7. | [19 §2](19-roadmap.md#2-data-seeding-demo-track) |
| D-33 | **All former P2 features are built before launch.** Only P3 and the mobile app come after launch. | [19](19-roadmap.md) |
| D-34 | **Build order: 12 stages (0–11).** Track A (0–6) is the demo; Track B (7–11) runs after approval. Infy is simulated with a mock provider in stage 5 and becomes real in stage 10. | [19 §3](19-roadmap.md#3-stages) |
| D-35 | **Design-first workflow in every stage:** Figma design (owner has a full Figma seat; Figma connector available) → API contract → backend → frontend → verify. Confirmed by the owner. The Stage 0 design system is in [22](22-design-system.md). | [19 §4](19-roadmap.md#4-workflow-inside-every-stage-design-first-confirmed) |
| D-36 | **Object storage: SeaweedFS** (Apache-2.0, actively maintained, S3-compatible) on the project server, replacing MinIO after its end of life. Same image in development and production; code uses only the S3 API. The public `media` bucket allows anonymous read only (no listing, no anonymous write). The owner delegated the choice ("choose what is correct and professional"). | [21 §7](21-tech-stack.md#7-data) |
| D-37 | **New Syrian pound (two zeros removed):** stores price at the market selling rate, **158.5 SYP per USD** on 2026-12-18 (the central bank bulletin of 2026-12-17 was 134.5), and SYP prices **round up to the nearest 100**, no decimals. The admin updates the rate as the market moves (rate history kept). The owner delegated the values. | [05 §2](05-currency-and-pricing.md#2-currency-management-admin) |
| D-39 | **Icons: Solar** by 480 Design (CC BY 4.0) across the whole site, in three styles with one job each: Linear for the interface, Bold ("Filled") for active and selected states, Bold Duotone for categories, trust points and other highlight moments. Icons are vendored as SVG into the repository at build time, never loaded from a CDN at runtime; 480 Design is credited on the About page. Confirmed by the owner on 2026-12-19. | [21 §4](21-tech-stack.md#4-storefront-nextjs-16--react-19), [22 §8](22-design-system.md#8-icons-v04) |
| D-38 | **Product data corrections:** all 16 flagged products are corrected so nothing is left contradictory and nothing is invented; each fix is recorded in the product's `dataFixes`. Prices of ask-price and coming-soon products stay hidden (stored as internal price). Warranties with no duration show the company's wording, never an invented duration. The owner delegated the choices. | [18 §6](18-product-data-import.md#6-corrections-applied-d-38) |
