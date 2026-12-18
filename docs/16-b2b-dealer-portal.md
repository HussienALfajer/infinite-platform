# 16: B2B Dealer & Installer Portal

[DECIDED D-19] **Priority: P1.**

## 1. Dealer side

| ID | Feature |
|---|---|
| B2B-01 | **"Become a dealer" application**: business name, owner, phone (WhatsApp), governorate and city, type (dealer, shop, solar installer, contractor), commercial register number and document upload, shop location (map pin), shop photos |
| B2B-02 | Admin approval; status notifications (submitted, approved, rejected, needs documents) |
| B2B-03 | **Wholesale prices visible after sign-in**, by tier (for example silver, gold, platinum); retail prices are still shown for reference |
| B2B-04 | Minimum order quantities and quantity price breaks |
| B2B-05 | **Quick bulk order**: enter SKUs and quantities in a table, or upload a CSV/Excel file; reorder past orders |
| B2B-06 | **Quote requests for large quantities** |
| B2B-07 | Dealer dashboard: orders, invoices, account statement, payments, outstanding balance |
| B2B-08 | Payment terms per dealer (prepaid, COD, credit limit with due days); admin-configured |
| B2B-09 | **Marketing materials**: download product images, videos, catalogs, price lists (PDF/Excel), logo files |
| B2B-10 | **Sell-and-activate warranty**: the dealer enters the serial number and the end customer's phone when selling, which activates the warranty and adds the customer to the database |
| B2B-11 | **Assigned account manager** with a direct WhatsApp button |
| B2B-12 | Appears on the public **approved dealers map** (opt-in) |
| B2B-13 | Installer program: installers can request site surveys or projects for their clients and get installer pricing on solar components |
| B2B-14 | Dealer-specific notifications (new price list, new stock, offers) |

## 2. Admin side

- Dealer applications queue and review.
- Dealer tiers and **price lists**: an explicit per-product price per currency, or a tier percentage off retail ([05](05-currency-and-pricing.md)).
- Dealer orders (separate filter, routed to the account manager).
- Credit limits, statements and payments.
- Dealer performance report: sales by dealer and governorate, warranty activations.
- Marketing materials library.
- Dealer map visibility.
