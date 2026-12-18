# 03: Storefront Pages (Customer Side)

Product page: [04](04-product-page-and-media.md). Checkout: [06](06-checkout-payment-shipping.md). Account: [07](07-customer-account-and-tracking.md). Solar: [08](08-solar-center.md). Warranty: [09](09-warranty-and-maintenance.md). B2B: [16](16-b2b-dealer-portal.md).

## Global layout (every page)

| ID | Feature | Phase |
|---|---|---|
| SF-GLB-01 | Header: logo, search, **currency switcher** (D-01), **language switcher** (AR/EN, more later), **light/dark toggle** (D-12), account, cart with count, notifications bell | P1 |
| SF-GLB-02 | Main navigation with categories (mega menu on desktop, drawer on mobile) | P1 |
| SF-GLB-03 | **Floating WhatsApp button** | P1 |
| SF-GLB-04 | **Floating Infy button** with the mascot and its states (waving, thinking, happy) | P1 |
| SF-GLB-05 | Footer: company info, branches, policies, social links, newsletter or push opt-in, careers link, dealer portal link | P1 |
| SF-GLB-06 | Fully responsive on all phones, tablets and desktops; mobile-first; RTL and LTR | P1 |
| SF-GLB-07 | **Light mode for weak internet**: lighter images, no autoplay video, minimal animation, automatic on slow connections or when the data-saver setting is on, plus a manual toggle | P1 |
| SF-GLB-08 | In-site notification center (bell) | P1 |
| SF-GLB-09 | Beautiful sharing on WhatsApp and Facebook (image, title and price preview) for every product and page | P1 |
| SF-GLB-10 | Cookie and privacy notice with privacy-preserving defaults | P1 |

## 1. Home page

| ID | Feature | Phase |
|---|---|---|
| SF-HOME-01 | Animated hero banner for offers and campaigns, managed from the admin | P1 |
| SF-HOME-02 | Prominent solar entry: **"صمّم منظومتك خلال دقيقة"** leading to the solar calculator | P1 |
| SF-HOME-03 | Infy entry with suggested clickable questions, for example "اسألني عن أي جهاز" | P1 |
| SF-HOME-04 | Main categories with icons | P1 |
| SF-HOME-05 | Dynamic sections: best sellers, new arrivals, **limited-time offers with countdown**, ready solar packages | P1 |
| SF-HOME-06 | Trust bar: official warranty, delivery to all governorates, cash on delivery, approved maintenance | P1 |
| SF-HOME-07 | Customer reviews and photos of real installed systems | P1 |
| SF-HOME-08 | Latest articles and tips | P2 |
| SF-HOME-09 | Section order and visibility controlled by the admin homepage builder ([12](12-admin-panel.md)) | P1 |

## 2. Category and shop pages

| ID | Feature | Phase |
|---|---|---|
| SF-CAT-01 | **Smart filters that change per category.** Fridges: capacity, number of doors, consumption, "solar compatible". Panels: wattage, type, efficiency. Inverters: power, phases, battery voltage. Batteries: voltage, capacity (kWh), chemistry | P1 |
| SF-CAT-02 | **Filter by power consumption** (useful for anyone on solar) | P1 |
| SF-CAT-03 | Filter "has price" vs "ask for price", and filter by availability (available, coming soon, out of stock) | P1 |
| SF-CAT-04 | Sort by price, newest, best selling, lowest consumption | P1 |
| SF-CAT-05 | Grid or list view; quick add to cart, quick add to compare, quick add to wishlist | P1 |
| SF-CAT-06 | Product card shows the price in the selected currency plus the secondary-currency hint, or the "ask for price" badge, or "coming soon"; plus the energy badge | P1 |
| SF-CAT-07 | Pagination or infinite scroll that stays SEO-safe (crawlable page URLs) | P1 |

## 3. Smart search

| ID | Feature | Phase |
|---|---|---|
| SF-SRCH-01 | Instant suggestions while typing, with thumbnails | P1 |
| SF-SRCH-02 | **Tolerates spelling mistakes, synonyms and Syrian colloquial words**: "براد" finds "ثلاجة", "لوح" finds "ألواح شمسية", "انفرتر" finds "إنفرتر", and Arabic and English names match each other | P1 |
| SF-SRCH-03 | Search by product code (SKU, for example `X5`) | P1 |
| SF-SRCH-04 | No results: suggest **"اسأل إنفي"** with the query prefilled | P1 |
| SF-SRCH-05 | **Voice search** (very useful on phones) | P2 |
| SF-SRCH-06 | Searches with no results are logged for the admin (demand signal) | P1 |

## 4. Compare

| ID | Feature | Phase |
|---|---|---|
| SF-CMP-01 | Compare 2 to 4 products side by side, with the differences highlighted | P2 (basic version in P1 if time allows) |
| SF-CMP-02 | Mark the best value for each attribute | P2 |
| SF-CMP-03 | **"دع إنفي يلخص لي الفرق"**: Infy summarizes the comparison and gives a recommendation | P2 |
| SF-CMP-04 | Shareable comparison URL | P2 |

## 5. Order tracking page (public)

See [07](07-customer-account-and-tracking.md#3-order-tracking). Tracking works without signing in, using the order number and phone number.

## 6. Solar center

See [08](08-solar-center.md).

## 7. Warranty and maintenance pages

See [09](09-warranty-and-maintenance.md).

## 8. Branches and approved dealers

| ID | Feature | Phase |
|---|---|---|
| SF-BR-01 | Branches on a map with address, hours, phone, WhatsApp and directions (Aleppo Al-Aziziyah, Damascus Al-Qusour) | P1 |
| SF-BR-02 | **Approved dealers map** with a governorate filter (data from the B2B portal) | P1 |
| SF-BR-03 | Approved maintenance centers on the map | P2 |

## 9. Knowledge hub

| ID | Feature | Phase |
|---|---|---|
| SF-KH-01 | Articles, tips, videos, user manuals (also a GEO asset, see [15](15-seo-and-geo.md)) | P2 (structure in P1) |
| SF-KH-02 | FAQ page, grouped, searchable, with FAQ structured data | P1 |
| SF-KH-03 | Energy guide: lithium vs gel batteries, inverter types, panel care | P2 |

## 10. Static and company pages

| ID | Feature | Phase |
|---|---|---|
| SF-ST-01 | About us and the brand story | P1 |
| SF-ST-02 | Contact us (form, WhatsApp, phones, branches) | P1 |
| SF-ST-03 | Policies: warranty, returns, delivery, privacy, terms, installments terms | P1 |
| SF-ST-04 | Projects gallery (installed systems), also in [08](08-solar-center.md) | P1 |

## 11. Careers page

[DECIDED D-08]

| ID | Feature | Phase |
|---|---|---|
| SF-JOB-01 | Job listings: title, department, governorate or branch, type (full-time or part-time), description, requirements, closing date | P1 |
| SF-JOB-02 | Filter by department and governorate | P1 |
| SF-JOB-03 | Job detail page with an **apply form**: name, phone, email, governorate, CV upload (PDF or image), cover note, optional portfolio link | P1 |
| SF-JOB-04 | "General application" when no listing fits | P1 |
| SF-JOB-05 | Confirmation to the applicant (in-site, plus email if given) | P1 |
| SF-JOB-06 | `JobPosting` structured data so jobs appear in Google Jobs | P1 |
| SF-JOB-07 | Admin management: [12](12-admin-panel.md#17-careers) | P1 |

## 12. B2B entry

The "become a dealer" page and dealer sign-in: [16](16-b2b-dealer-portal.md).
