# 20: Open Questions

To settle with the owner before or during the technology phase.

| # | Question | Affects |
|---|---|---|
| Q-01 | ~~Technology stack~~ **Resolved** by [21](21-tech-stack.md). Still open: the image-to-3D service (decide at implementation) and speech-to-text (P2) | [21](21-tech-stack.md) |
| Q-18 | Is a CDN/DNS proxy (Cloudflare or another) usable for this account, given that R2 is blocked in Syria? The platform must perform well without one | [21 §11](21-tech-stack.md#11-hosting--infrastructure) |
| Q-19 | DeepSeek API access and payment for the company; confirm which fallback provider (Google, Anthropic, other) is legally available | [21 §9](21-tech-stack.md#9-ai-layer-infy) |
| Q-20 | Specs of the dedicated Contabo VPS (CPU, RAM, disk) and the off-server backup target | [21 §11](21-tech-stack.md#11-hosting--infrastructure) |
| Q-21 | **Object storage after MinIO's end of life.** Upstream MinIO stopped publishing community images in 2025 and archived the repository in 2026, so it no longer receives security fixes. Options: (a) keep MinIO from a community build (pgsty/minio, used for local dev now) and accept self-patching; (b) move to SeaweedFS or Garage (both S3-compatible, actively maintained). Code uses only the S3 API, so either is a configuration change. Owner decision needed before Stage 11 | [21 §7](21-tech-stack.md#7-data) |
| Q-22 | **Syrian pound after redenomination:** the official rate against USD and the rounding step. The seed uses placeholder values (rate 120, round up to 10) flagged `needsConfirmation` | [05 §2](05-currency-and-pricing.md#2-currency-management-admin) |
| Q-23 | The 16 products with open data issues (listed in each product's `reviewNotes` in `data/seed/products.json`), in particular warranties without a duration, the 4000 W inverter description, and ask-price products that carry a price | [18 §5](18-product-data-import.md#5-data-quality-issues-must-be-fixed-or-confirmed-with-the-owner) |
| Q-02 | Default currency for new visitors (USD or SYP), and the current official Syrian pound denomination and its rounding rules | [05](05-currency-and-pricing.md) |
| Q-03 | Installment policy: who finances it (in-house or a partner), plans, markup, guarantor rules, required documents | [06](06-checkout-payment-shipping.md#6-installments) |
| Q-04 | Which shipping companies, their rates per governorate, and whether they offer any tracking system | [06](06-checkout-payment-shipping.md#7-shipping) |
| Q-05 | Sham Cash: one account or several, currencies accepted, the QR images and account details | [06](06-checkout-payment-shipping.md) |
| Q-06 | Is the sales manager's number linked to the system (to see incoming chats and match leads), or does it stay a normal phone? | [10](10-whatsapp-integration.md) |
| Q-07 | Escalation timings, working hours and quiet hours | [10](10-whatsapp-integration.md) |
| Q-08 | Infy lead follow-up: auto-send or review queue at launch; delays per trigger | [10 §6](10-whatsapp-integration.md#6-lead-follow-up-by-infy) |
| Q-09 | Confirm that Google sign-in and the chosen maps provider work reliably for users in Syria | [07](07-customer-account-and-tracking.md), [06](06-checkout-payment-shipping.md) |
| Q-10 | Dealer tiers, discount levels, credit terms | [16](16-b2b-dealer-portal.md) |
| Q-11 | Solar calculation parameters approved by the technical team (voltage, sun hours per governorate, losses, DoD) | [08](08-solar-center.md) |
| Q-12 | Fixes to the product data issues listed in [18 §5](18-product-data-import.md#5-data-quality-issues-must-be-fixed-or-confirmed-with-the-owner) | [18](18-product-data-import.md) |
| Q-13 | The AI crawler allow-list for GEO | [15](15-seo-and-geo.md) |
| Q-14 | Domain: keep `infinite-sy.com`? | [15](15-seo-and-geo.md) |
| Q-15 | The official Infy image set (poses and states) and the official brand color values and fonts | [11](11-infy-ai-assistant.md), [14](14-i18n-and-theming.md) |
| Q-16 | Return and refund policy details; warranty terms text | [03](03-storefront-pages.md) |
| Q-17 | Product photography for 360°: will the company shoot frame sequences or turntable videos, or rely on AI 3D from photos? | [04](04-product-page-and-media.md#4-360-view-and-the-360-studio) |
