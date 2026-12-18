# 17: Domain Model (technology-neutral)

Entities and relations at a conceptual level. Field lists are indicative. Every user-facing text field is **translatable** (a value per language).

## Catalog

- **Category**: tree (parent), name*, slug*, icon, image, spec template, filter attributes, SEO*.
- **Brand**.
- **Product**: sku, name*, slug*, description*, category, brand, highlights*, spec values, energy data (watts, amps, solar-suitable, kW, kWh, panel W), warranty (months plus terms*), cancellation policy*, FAQ*, media, 360 asset, documents, **price_mode** (`visible | ask_price | starting_from | offer`), **availability** (`available | out_of_stock | coming_soon | discontinued`), expected date, base price, internal price, offer window, installment eligibility, related, accessories, publish state, SEO*.
- **Variant**: product, attributes, sku, prices, stock.
- **ProductPrice**: product or variant × currency × price list (retail or dealer tier); `manual` or `auto`.
- **Media / Media360**: type (`frames | model3d`), frames, source (`frames | video | ai`), status (`none | processing | review | published | failed`).
- **Stock**: variant × location (branch or warehouse).

## Money

- **Currency**: code, name*, symbol, decimals, rounding rule, symbol position, active, is_base.
- **ExchangeRate**: currency, rate vs base, effective_from, set_by (with history).

## Customers & B2B

- **Customer**: name, phone (WhatsApp), email, Google link, preferred language, currency and theme, WhatsApp opt-in (and opt-out time), segments.
- **Address**: governorate, area, details, lat/lng.
- **Dealer**: business info, documents, tier, credit terms, account manager, map visibility, status.
- **Wishlist**, **StockAlert / PriceAlert** subscriptions (channel), **Review**.

## Orders

- **Cart / CartItem** (priced items or quote items).
- **Order**: number, customer, currency, **rate snapshot**, lines (price in the order currency plus the base equivalent), totals, shipping method (company or branch pickup), shipping fee, governorate, address snapshot, installation requested, assigned staff, **status**, **payment_status**, payment method, notes (internal and customer), timeline events.
- **PaymentReceipt**: order, file, fingerprint, amount claimed, status, reviewed_by, channel.
- **Shipment**: shipping company, tracking number, COD amount, settlement status.
- **Quote**: from an ask-price request or a dealer; lines, currency, PDF, status, converted order.
- **Lead**: source, product, customer or phone, status, follow-ups.

### Order status machine

```
new → awaiting_confirmation → confirmed → preparing → shipped → delivered
                    │              │           │
                    ├→ rejected    ├→ cancelled ├→ cancelled
                    └→ contacting_customer → (confirmed | rejected)
delivered → return_requested → returned
ready_for_pickup (branch pickup, instead of shipped) → delivered
```

### Payment status

```
unpaid (COD) → collected → settled (shipping company settled with us)
awaiting_receipt → under_review → paid | rejected (→ awaiting_receipt) | amount_mismatch
installment: application_submitted → under_review → (needs_documents) → approved | rejected → active → completed | overdue
```

## Installments

- **InstallmentPlan**: months, down payment %, markup, min/max amount, eligibility, guarantor required, currency rules, active dates.
- **InstallmentApplication**: customer, order, personal and financial data, documents (sensitive), guarantor, status, reviewer.
- **InstallmentSchedule / InstallmentPayment**.

## Solar

- **ApplianceType** (default watts, surge factor), **SolarParameters**, **SolarPackage** (products × quantities), **SiteSurvey**, **SolarProject** (stages, technician), **InstalledSystem** (components, maintenance dates).

## Warranty & maintenance

- **SerialNumber**: serial, product, batch, sale channel, sold_to, dealer, warranty start and end, status.
- **WarrantyActivation**, **MaintenanceTicket** (device, issue, media, status, technician, center), **ServiceCenter**, **Technician**.

## WhatsApp & notifications

- **WaNumber**: role (`notifications | backup | staff | marketing`), status, health, warm-up stage.
- **WaTemplate**: key, language, variants.
- **WaMessage**: queue item: to, template, payload, status, attempts, sent_at, poll id.
- **StaffMember**: user, WhatsApp number, governorates, hours, limits, escalation order.
- **Notification**: user, type, channels, read state.
- **PushSubscription**.

## Infy

- **Conversation / Message** (with product cards and attachments), **KnowledgeArticle**, **UnansweredQuestion**, **AnswerRating**, **HandoverRequest**.

## Content, careers, admin

- **Page**, **Article**, **FAQ**, **Banner**, **HomepageSection**, **Branch**, **ProjectShowcase**, **Redirect**, **SeoMeta**.
- **Job**, **JobApplication** (CV, status, notes).
- **AdminUser**, **Role**, **Permission**, **ActivityLog**, **SensitiveAccessLog**.
- **Language** (code, name, direction, digit style, default currency).
- **Coupon**, **Campaign**.

`*` = translatable.
