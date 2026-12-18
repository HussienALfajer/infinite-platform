# 04: Product Page & Media (incl. 360° View)

## 1. Price display modes (admin chooses one per product)

| Mode | Code | What the customer sees | Main actions |
|---|---|---|---|
| Visible price | `visible` | Price in the selected currency plus the secondary-currency hint | "أضف للسلة", "اشترِ الآن" |
| Hidden price | `ask_price` | Badge "اسألنا عن السعر" | **"اطلب عرض سعر عبر واتساب"** |
| Starting from | `starting_from` | "يبدأ من …" (approximate price) | WhatsApp contact or request a quote. Suits solar systems |
| Special offer | `offer` | Old and new price, discount %, **countdown** until the offer ends | Add to cart |

Rules:

- A product in `ask_price` mode may still store an internal price (the current data does this: `inverter-6000` has price 315 but `type: ask-us`). The internal price is **never** exposed to the client, to Infy, to the structured data or to the API.
- Availability is separate from the price mode: `available`, `out_of_stock`, `coming_soon` (with an optional expected date), `discontinued`.
- When the product is `out_of_stock` or `coming_soon`, show **"أعلمني عند التوفر"** (D-11). See [13](13-notifications-and-pwa.md#4-back-in-stock-and-price-alerts).
- One cart can hold priced items **and** quote requests (see [06](06-checkout-payment-shipping.md)).

## 2. Product page content

| ID | Feature | Phase |
|---|---|---|
| PP-01 | Gallery of images and video with zoom (pinch on mobile) | P1 |
| PP-02 | **360° view** (D-03), see section 4 | P1 |
| PP-03 | Product code (SKU) shown and copyable | P1 |
| PP-04 | Structured specification table, from a per-category spec template | P1 |
| PP-05 | Highlights ("mainSpecs" in the current data: title plus short description) shown as icon chips | P1 |
| PP-06 | Downloadable files: catalog, user manual, datasheet (PDF) | P1 |
| PP-07 | **Energy card**: consumption in watts and amps, approximate daily cost, and whether the product suits solar operation ("صديق للطاقة الشمسية"). For solar products, the equivalent: output power, capacity (kWh), panel wattage | P1 |
| PP-08 | Warranty length and terms | P1 |
| PP-09 | **"اسأل إنفي عن هذا المنتج"** opens Infy with the product context | P1 |
| PP-10 | Similar products, plus "frequently bought together" and accessories (for example a voltage stabilizer with a fridge) | P1 |
| PP-11 | **"أعلمني عند انخفاض السعر"** and **"أعلمني عند التوفر"** | P1 |
| PP-12 | Ratings, reviews (with photos), and product Q&A | P1 (Q&A in P2) |
| PP-13 | Share via WhatsApp and other channels | P1 |
| PP-14 | Delivery estimate by governorate (current data: Aleppo 1 day, other governorates 3 days) and the branches that stock it | P1 |
| PP-15 | Cancellation policy line (current: "يمكن إلغاء الطلب قبل الشحن مجاناً.") | P1 |
| PP-16 | Product FAQ (the current data has a FAQ per product) | P1 |
| PP-17 | **Installment calculator** when the product is eligible ([06](06-checkout-payment-shipping.md#6-installments)) | P1 |
| PP-18 | Variants (color, capacity, power) with their own SKU, price and stock | P1 |
| PP-19 | Wholesale price shown to approved dealers ([16](16-b2b-dealer-portal.md)) | P1 |
| PP-20 | "View in your room" (AR) when a 3D model exists | P3 |

## 3. WhatsApp "ask for price" message

The button opens WhatsApp to the **assigned sales staff number** (routing in [10](10-whatsapp-integration.md#4-staff-routing-escalation-and-multi-governorate)) with this prefilled text. The admin can edit it per language; this is the Arabic default:

```
مرحباً فريق انفنيت 👋
أرغب بالاستفسار عن سعر المنتج التالي:

📦 المنتج: {product_name}
🔖 الرمز: {sku}
🔗 الرابط: {product_url}

الاسم: {customer_name}        ← only when signed in
المحافظة: {governorate}       ← when known

بانتظار ردكم، وشكراً لكم.
```

- Every click is logged as a **lead** in the admin, even if the customer never sends the message. It records the product, time, source page, customer if known, device and UTM. See [12](12-admin-panel.md#6-quotes--leads-mini-crm) and the lead follow-up in [10](10-whatsapp-integration.md#6-lead-follow-up-by-infy).
- English sites use an English version of the template.

## 4. 360° view and the 360 Studio

[DECIDED D-03] 360° is in P1.

### 4.1 Customer side

- An interactive spin viewer: drag or swipe to rotate, auto-rotate once on open, zoom, fullscreen, and a "360°" badge on cards and in the gallery.
- Loads lazily and progressively (low-resolution frames first) to respect weak internet. In light mode, show a poster with a "tap to load 360°" button.
- Two content types are supported:
  1. **Image-sequence spin**: N frames around the product.
  2. **3D model** (a GLB-style file): free rotation, plus AR later (P3).

### 4.2 Can a 360° view be made from a few product photos?

The honest answer, which also goes into the owner's expectations:

- A **true 360° spin** needs a **sequence of photos taken around the product** at equal angles, typically 24 to 36 frames (or 72 for very smooth spins), on a turntable or by walking around it. Ordinary marketing photos (front, side, open door) **cannot** be turned into a real spin by code; the result would jump and look broken.
- With **only a few photos (1 to 6)**, the practical route is **AI image-to-3D generation**: a service builds a 3D model from the photos. Quality is good for simple, boxy products (fridge, AC unit, inverter, battery, heater) and weaker for complex or shiny ones. An admin must always review the result before it is published.
- A **turntable video** (product rotating 360°) can be turned into a spin automatically by extracting evenly spaced frames.

### 4.3 Admin "360 Studio" (fully automatic pipeline)

The admin uploads the material, and the system builds the 360° view automatically:

| Mode | Admin uploads | System does automatically |
|---|---|---|
| A: Frame sequence (best quality) | 24 to 72 photos around the product, in any order or named | Sort by name or EXIF time, remove or unify the background, center and align the product, normalize size and exposure, compress into several resolutions, build the spin, generate the poster image |
| B: Turntable video | One video of the product rotating | Detect one full rotation, extract N evenly spaced frames, then run the mode A pipeline |
| C: AI 3D from photos | 1 to 6 photos | Send to an image-to-3D service, receive a 3D model, optimize it for the web, render a preview; **the admin approves or rejects** before publishing |

- Each product shows its 360° status: none, processing, ready for review, published, failed (with the reason).
- The admin can reorder or delete frames, choose the start frame, the rotation direction and the auto-rotate speed.
- Processing runs in the background with a notification when done.
- A photography guide is built into the studio: how to shoot 24 to 36 frames (turntable, fixed camera, plain background, even lighting).
- [OPEN] Which image-to-3D service to use is decided in the technology phase.

## 5. Media rules (all products)

- Images are served in modern formats at several sizes; lazy loading; blur placeholders.
- Automatic background cleanup option for product photos (P2).
- Video: poster image, no autoplay on mobile data, streamed rather than downloaded whole.
- Every image has localized alt text (SEO, see [15](15-seo-and-geo.md)).
