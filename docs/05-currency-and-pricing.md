# 05: Currency & Pricing

[DECIDED D-01, D-02]

## 1. Display (recommended option, approved)

- **A currency switcher in the header.** The choice is remembered per device and per account.
- **The main price is shown in the selected currency, with the equivalent in the second currency in smaller text under it**, for example:
  ```
  8,500,000 ل.س
  ≈ $575
  ```
  The secondary hint can be turned off in the admin.
- The **default currency** for new visitors is set by the admin (the current data is in USD). The default can also be set per language.
- Number formatting per locale: thousands separators, Arabic-Indic or Western digits (an admin setting), and the currency symbol on the correct side for RTL and LTR.

## 2. Currency management (admin)

- Add or edit currencies: code (USD, SYP, …), name per language, symbol, decimal places, symbol position, **rounding rule** (for example round SYP to the nearest 1,000 or 500, USD to whole numbers or .99), and active or inactive.
- **One base currency** (USD recommended, matching the data). Every product has a base price in it.
- **Exchange rates**: the admin sets the rate of each currency against the base currency. Every change is logged in a rate history with time and user. Rates can be scheduled to take effect later.
- **Currency redenomination support**: the Syrian pound was redenominated (two zeros removed). Current values (D-37): new pound, 158.5 SYP per USD (market selling rate, 2026-12-18), rounded up to the nearest 100. The currency definition must allow changing the code, symbol and scale without touching product data.
- Which currencies each payment method accepts (for example Sham Cash in USD and SYP, each with its own QR).

## 3. Product price resolution

For product P, variant V and currency C:

1. If P/V has an **explicit price in C** → use it.
2. Otherwise → `base_price × rate(C)`, then apply C's **rounding rule**.
3. Discounts and offers can be set per currency or as a percentage (percentages apply after conversion).
4. Dealer price lists (B2B) follow the same resolution: an explicit per-currency dealer price, otherwise a converted base dealer price, otherwise a tier percentage off retail.

The admin product form shows a **price matrix**: each currency in a row, with "auto (from rate)" or "manual" and a live preview of the computed value.

## 4. Orders and currency

- An order is placed **in the currency the customer selected**, and the order stores a **snapshot**: each line's price in that currency, the base-currency equivalent, and the exchange rate used. Later rate changes never alter past orders.
- Invoices show the order currency (and optionally the equivalent).
- Reports can convert to any currency (at the historical rate or the current rate, the admin chooses).

## 5. Bulk price tools (admin)

- Bulk price change by percentage or fixed amount, filtered by category, brand or tag, with a preview before applying.
- Price history per product (all currencies).
- CSV/Excel import and export of prices.

## 6. Infy and prices

Infy quotes prices only from the resolved price in the customer's current currency, never invents a price, and never reveals hidden (`ask_price`) prices.
