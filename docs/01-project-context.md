# 01: Project Context

## The company

- **Name:** Infinite / Infinite Power (انفنيت / انفنيت بور).
- **What it does:** a trading company that imports and supplies electrical home appliances of every kind, plus solar-energy equipment, under **its own brand and its own warranty**.
- **Brand line (from the official banner):** "انفنيت بور شركة تجارية متخصصة في استيراد وتوريد الأجهزة الكهربائية بمختلف أنواعها، تحت علامتها التجارية الخاصة وكفالتها الموثوقة".
- **Current site:** `https://infinite-sy.com`. Its product URLs follow `/products/<id>`.
- **Branches (from the product data):**
  - Aleppo, Al-Aziziyah (العزيزية): شارع سينما أوغاريت، مقابل مدرسة المحبة.
  - Damascus, Al-Qusour (القصور): القصور، شارع الكندي.
- **Current catalog:** 32 products in 5 categories: solar energy (inverters, lithium batteries, panels), air conditioners, kitchen appliances, heating, and cleaning (robot vacuums, cordless vacuum, washing machine). See [18-product-data-import.md](18-product-data-import.md).

## Goal

Build a professional, creative, standout website and online store that:

- works on every device and size (desktop, iPad and tablets, phones of all types);
- sells products with prices and products without prices (sold through WhatsApp contact);
- runs the order lifecycle through the admin panel **and** WhatsApp;
- has Infy (إنفي), an AI assistant that answers customers like an expert salesperson, solar engineer and support technician;
- comes with a complete admin panel that controls everything on the site.

## Market facts and their consequences

| Fact | Consequence for the product |
|---|---|
| Frequent power cuts in Syria make solar a basic need | The solar section is the heart of the site, not one category among many ([08](08-solar-center.md)) |
| Volatile exchange rate; the Syrian pound has been redenominated (verify the current denomination) | Multi-currency with admin-managed rates and per-currency prices ([05](05-currency-and-pricing.md)) |
| International payment gateways are unavailable | Cash on delivery, the Sham Cash e-wallet with receipt upload, and installments ([06](06-checkout-payment-shipping.md)) |
| WhatsApp is the main communication channel | WhatsApp is part of the whole sales cycle, not just a contact button ([10](10-whatsapp-integration.md)) |
| The official WhatsApp Business API is blocked in Syria | Use an unofficial library under strict anti-ban rules |
| Internet is often weak and unstable | The site must be very light and still usable on slow networks; PWA caching ([13](13-notifications-and-pwa.md)) |
| Solar systems are expensive and complex | Customers need advice before buying, which makes Infy central ([11](11-infy-ai-assistant.md)) |
| Own brand and warranty, and serial numbers already exist | A warranty and serial-number system that sets Infinite apart from competitors ([09](09-warranty-and-maintenance.md)) |
| Sales go through dealers as well as direct | A B2B dealer portal is a priority ([16](16-b2b-dealer-portal.md)) |
| Customers live in every governorate | Nationwide shipping through shipping companies ([06](06-checkout-payment-shipping.md)) |
| Load is described in amps (about 220 V) | Infy and the solar calculator accept amps, watts or a list of appliances |

## Users and roles

| Role | Description |
|---|---|
| Visitor | Browses, searches, asks Infy, clicks WhatsApp |
| Customer | Registered (Google, phone with WhatsApp OTP, or created automatically at the first order) |
| Dealer / installer (B2B) | Approved business account with wholesale prices |
| Job applicant | Applies on the careers page |
| Sales staff | Confirm or reject orders and payments from WhatsApp or the admin panel; assigned by governorate |
| Admin roles | Super admin, sales, warehouse, maintenance, content, marketing, HR (careers). Permissions are fine-grained ([12](12-admin-panel.md)) |
| Technician | Site surveys, installation and maintenance tasks |
