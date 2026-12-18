# 18: Existing Product Data & Import Rules

Source folder: `data/source-products/` (scraped from `https://infinite-sy.com` on 2026-12-18).

## 1. Files

| File | Content |
|---|---|
| `products.json` | Array of **32** products (the full structure is below) |
| `infinite-sy-products.xlsx` | Sheets: `المنتجات` (32 rows × 20 columns), `المواصفات التفصيلية` (spec rows: product, code, category, key, value), `روابط الصور` (local path ↔ original URL), `ملخص` (summary per category) |
| `images/<product-id>/NN.(jpg\|png\|webp)` | 112 images, 1 to 6 per product |
| `videos/*.mp4` | 9 videos (some are shared by a category, for example `inverters.mp4`, `felicity-batteries.mp4`) |

## 2. JSON product shape

```jsonc
{
  "id": "inverter-2500",              // slug, also the current URL /products/<id>
  "type": "available|ask-us|soon",    // mixes availability and price mode, see mapping
  "category": { "id": "solar", "name": "طاقة شمسية", "image": "<url>" },
  "code": "X5",                       // SKU
  "name": "انفرتر 2500kw",
  "description": "…",
  "originalPrice": 185, "price": 185, // USD; 0 when there is no public price
  "rating": 0, "ratingCount": 0,
  "images": ["<remote urls>"], "video": "<remote url>",
  "specifications": [{ "key": "…", "value": "…" }],
  "delivery": { "aleppo": "1 يوم", "other": "3 أيام" },
  "guarantee": "سنتان",
  "cancellationPolicy": "يمكن إلغاء الطلب قبل الشحن مجاناً.",
  "stores": [{ "id": "aleppo", "name": "العزيزية", "city": "حلب", "address": "…" }, { "id": "damascus", … }],
  "comments": [], "faq": [{ "question": "…", "answer": "…" }],
  "mainSpecs": [{ "title": "…", "desc": "…" }],
  "url": "https://infinite-sy.com/products/<id>",
  "local_images": ["images/<id>/01.jpg", …], "local_video": "videos/….mp4",
  "status_ar": "متوفر|اسألنا عن السعر|قريباً",
  "currency": "USD"
}
```

## 3. Catalog summary

| Category (id) | Products | Available | Ask price | Coming soon |
|---|---|---|---|---|
| طاقة شمسية (`solar`) | 20 | 4 | 15 | 1 |
| مكيفات (`ac`) | 2 | 2 | 0 | 0 |
| أجهزة مطبخ (`kitchen`) | 3 | 3 | 0 | 0 |
| أجهزة تدفئة (`heating`) | 2 | 2 | 0 | 0 |
| أجهزة تنظيف (`cleaning`) | 5 | 4 | 0 | 1 |
| **Total** | **32** | **15** | **15** | **2** |

Solar includes 6 inverters (2.5 to 11 kW), 10 lithium batteries (Felicity FLA and Must, 24 V and 48 V) and 4 panels (Jinko 725W, Longi Himo X10 650W, Trina 710W, Risen 700W). Suggested sub-categories: inverters, batteries, panels.

## 4. Import mapping

| Source | Target |
|---|---|
| `type: available` | availability `available`, price_mode `visible` (or `offer` when `originalPrice > price`) |
| `type: ask-us` | availability `available`, price_mode `ask_price`; keep any non-zero `price` as the **internal** price (never public) |
| `type: soon` | availability `coming_soon`, price_mode `visible` when price > 0, otherwise `ask_price` |
| `price` / `originalPrice` | base price in USD; when `originalPrice > price`, it is the compare-at (old) price |
| `code` | SKU |
| `id` | slug plus a 301 redirect from `/products/<id>` |
| `guarantee` | warranty months plus terms text ("سنتان" → 24; "7 سنوات" → 84; "سنة واحدة" → 12; "3 سنوات ضمان شامل" → 36 + "شامل"; "كفالة شاملة" / "غير محدد" → needs owner input) |
| `delivery` | default shipping-zone estimates (Aleppo 1 day, others 3 days) |
| `stores` | Branch entities (shared by all products) |
| `specifications` | spec values, mapped to the category spec template |
| `mainSpecs` | highlights |
| `faq` | product FAQ (many entries are the same per category: deduplicate into category FAQs) |
| `local_images` / `local_video` | media upload; the first image is the main image |
| Arabic only | English translations must be created (AI-suggested, then reviewed) |

## 5. Data-quality issues found in the source

Items 1–7 are corrected in the seed (see §6). The rest are content gaps handled in later stages.

1. **Inverter power units are wrong**: names say "2500kw", "4000kw", "6000kw" and so on, but they are 2.5 kW, 4 kW, 6 kW inverters (2500 W). Normalize to W or kW.
2. `inverter-4000` description says "كرت الشمسي 5000kw" while the name says 4000: confirm.
3. `felicity-fla-24100` guarantee is `"7 سنوات2"` (typo).
4. `felicity-fla-24200` guarantee is 10 years while the other Felicity batteries have 7: confirm.
5. `inverter-6000` is `ask-us` but has a price of 315 and an original price of 325: confirm whether the price should be public.
6. `inverter-11000-max` is `soon` but has a price of 600.
7. Warranty values "كفالة شاملة" and "غير محدد" (panels) have no duration.
8. Every product has `rating: 0` and empty `comments`, so reviews start empty.
9. Most products have only 1 spec (color). Spec templates must be filled in (especially the energy data needed by the calculator and Infy).
10. Some products have a single image, and none have 360° frames yet.
11. The category `image` URLs point to the old site (one is `battery.jpg` for the solar category).
12. Product names mix Arabic and English and are inconsistent ("لوح" vs "لوحة").
13. Kitchen category items "ليزرية" are induction cookers. Add synonyms for search.
14. Every product lists both branches. Confirm the actual stock per branch.

## 6. Corrections applied (D-38)

`packages/db/scripts/build-seed.ts` applies these rules and logs each one in the product's `dataFixes` field (`data/seed/products.json`). Nothing is invented: when the source has no fact, the product shows neutral company wording instead.

| Product(s) | Source problem | Correction |
|---|---|---|
| All 6 inverters | Name says "2500kw" (W written as kW) | Name and description in kW: "انفرتر 2.5 كيلوواط" |
| All inverters | Description says "كرت الشمسي 5000kw" | "شاحن شمسي حتى 5 كيلوواط"; feature list uses Arabic commas |
| `inverter-4000` | Charger 5 kW vs inverter 4 kW looked contradictory | Not a contradiction: 4 kW is the AC output and 5 kW the solar charger (PV input) limit. The description now says so explicitly |
| `inverter-6000` | Ask-price, but carries 315 | Stays "ask via WhatsApp" as on the current site; 315 kept as internal price for staff only |
| `inverter-11000-max` | Coming soon, but shows 600 | Price hidden until arrival ("notify me when available"); 600 kept as internal price |
| `felicity-fla-24100` | Warranty "7 سنوات2" | 7 years (84 months) |
| `felicity-fla-24200` | 10 years vs 7 for other Felicity batteries | 10 years kept: the product's own description states it |
| 4 solar panels | Warranty "غير محدد" | "حسب ضمان الشركة المصنّعة، اسألنا عن التفاصيل" (no duration shown) |
| `heater-2`, `heater-all`, `gas-heater`, `laundry-machine` | Warranty "كفالة شاملة" without duration | Shown as "كفالة شاملة" without a duration |

The company can later replace any of these from the admin (stage 7): for example real panel warranty durations or a public price for `inverter-6000`.
