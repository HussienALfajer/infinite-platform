# 12: Admin Panel

The admin panel controls **everything** on the site. It is responsive (staff use it on phones), available in Arabic and English, and has light and dark themes.

## 1. Dashboard

- Sales for today, this week and this month (in any currency), orders by status, and **pending orders that need action**.
- WhatsApp clicks and quote requests.
- Infy chats today, and **questions Infy could not answer**.
- Alerts: low stock, late orders, **WhatsApp connection down**, open maintenance tickets, receipts waiting for review, installment applications waiting, overdue installments, new dealer applications, new job applications.
- Best sellers, and **most viewed but not bought** (a signal to review the price).
- Top searches and searches with no results.
- Back-in-stock subscribers per product (a demand signal).

## 2. Products

- Create, edit, delete and duplicate products. States: draft, published, hidden, scheduled.
- **Price display mode** per product: `visible`, `ask_price`, `starting_from`, `offer` (with start and end dates and a countdown).
- **Availability**: available, out of stock, coming soon (with an expected date), discontinued.
- **Price matrix per currency** (manual or automatic from the rate), see [05](05-currency-and-pricing.md).
- SKU, barcode, model.
- **Spec templates per category** (a fridge has different fields from an inverter).
- **Energy data**: watts, amps, suitable for solar, plus solar-specific fields (kW, kWh, panel W). Used by Infy, the filters and the calculator.
- Images, video, PDFs, and the **360 Studio** ([04 §4](04-product-page-and-media.md#4-360-view-and-the-360-studio)).
- Variants (color, capacity, power), each with its own SKU, price and stock.
- Stock per branch or warehouse.
- Related products, accessories, "frequently bought together".
- Warranty (months plus terms), cancellation policy, product FAQ, highlights.
- Installment eligibility.
- Dealer (wholesale) prices.
- Translations per language, with a missing-translation indicator and AI-suggested translations.
- SEO fields per language, with an SEO score ([15](15-seo-and-geo.md)).
- **Bulk import and export from Excel/CSV** (matching the current Excel structure, see [18](18-product-data-import.md)).

## 3. Categories, brands, attributes

- A multi-level category tree with icons, images, SEO fields and translations.
- Brands.
- Attributes and filter definitions per category.

## 4. Pricing and currency

See [05](05-currency-and-pricing.md): currencies, exchange rates with history and scheduling, rounding rules, bulk price changes, price history, and dealer price lists.

## 5. Orders

- List with strong filters: status, payment status, date, governorate, staff, payment method, shipping company, currency.
- Order detail with a **timeline of everything that happened**, including WhatsApp actions, who did each one and when.
- Change status (the customer message is sent automatically).
- Assign or reassign the staff member.
- Enter the shipping company and tracking number; print the invoice, packing slip and waybill.
- Internal notes the customer cannot see.
- Edit the order: add or remove products, change the address.
- **Payment receipts review**: view the receipt, then confirm, reject or flag an amount mismatch.
- Attach serial numbers at dispatch (activates the warranty on delivery).
- Returns, exchanges and refunds.

## 6. Quotes & leads (mini CRM)

- Every "ask for price" click and every lead captured by Infy.
- A pipeline board: new → contacted → quote sent → won or lost (with the reason).
- **Create a formal quotation (PDF)** in any currency, send it to the customer, and convert it to an order with one click.
- Follow-up reminders for staff.
- **Infy follow-up settings and review queue** ([10 §6](10-whatsapp-integration.md#6-lead-follow-up-by-infy)).

## 7. Customers

- A full profile: orders, devices, warranties, Infy chats, tickets, installments, payments, leads, notification preferences.
- Segments: new, repeat, dealer, high value; custom segments.
- Block, notes, merge duplicates.

## 8. Solar projects

- Site survey requests and visit scheduling.
- Technicians and task assignment.
- Project stages: survey → quote → confirmed → installation → handover.
- Installed systems registry and periodic maintenance dates.
- **Ready packages** management.
- **Calculator parameters**: appliance library, voltage, peak sun hours per governorate, loss factors, depth of discharge by battery chemistry, inverter margin.
- Projects gallery content.

## 9. Warranty & maintenance

- **Serial-number registry** (import from Excel), with lookup.
- Warranty activation requests and their review.
- Maintenance tickets: received → diagnosis → repair → delivery.
- Maintenance centers and technicians.
- **Most frequent faults per product** report.
- QR code generation for boxes (batch printable labels).

## 10. WhatsApp center

- Connection status and **linking a number by QR scan**, for the main and backup notifications numbers.
- Numbers and roles; the **authorized staff numbers** allowed to answer Polls and send commands.
- **Template editor** with variables, language versions and wording variants.
- **Protection settings**: hourly and daily caps, random delay range, warm-up schedule, quiet hours.
- Message log (sent, delivered, read, failed) and the live queue.
- The opt-out list.
- Health monitoring and failover; an instant admin alert on disconnect.

## 11. Infy management

- **Knowledge base**: policies, FAQs, fault guides, company information.
- Persona, tone and welcome message per language; suggested starter questions.
- All chat logs, searchable, with a link to the customer.
- **Unanswered questions**, with one-click "add an answer to the knowledge base".
- Answer ratings.
- Handover-to-human rules.
- On or off; working hours on WhatsApp (P3).
- Lead follow-up settings (also in section 6).

## 12. Marketing

- Coupons of every type: percentage, fixed amount, free shipping, single use, per customer, per currency, per category.
- Timed offers and countdowns.
- Banners and where they appear.
- Loyalty and referrals (P3).
- **Push notification campaigns** (instead of WhatsApp, to protect the number), with segments and scheduling.
- Review moderation.
- Abandoned carts.

## 13. Content

- **Homepage builder**: order, show or hide sections, and their content.
- Articles and blog; knowledge hub; videos.
- Static pages and FAQs.
- Projects gallery.
- Branches and their info.
- Translations for every content type.

## 14. Shipping & payment settings

- Shipping companies, zones and rates by governorate, size or weight classes, free-shipping rules, delivery times.
- **COD reconciliation** per shipping company.
- Branch pickup settings.
- Payment methods: enable or disable; **Sham Cash QR codes and account details per currency**; receipt deadlines; auto-cancel rules.
- **Installment plans, the application review queue and the installment ledger** ([06 §6](06-checkout-payment-shipping.md#6-installments)).

## 15. B2B dealers

See [16](16-b2b-dealer-portal.md): applications, tiers, price lists, dealer orders, account managers, dealer map.

## 16. Reports

- Sales by period, category, governorate, staff, currency and payment method.
- Product performance: views → add to cart → purchase.
- **Sales team performance**: average response time to orders, acceptance and rejection rates.
- Infy performance: chats, sales it contributed to, follow-up conversions.
- WhatsApp: messages sent and failed, opt-outs, number health.
- Maintenance and faults.
- Installments: active, collected, overdue.
- Export to Excel and PDF.

## 17. Careers

- Job listings: create, edit, publish, close; department, governorate or branch, type, description, requirements, closing date; translations.
- Applications inbox: CV viewer, status (new → shortlisted → interview → offer → hired or rejected), notes, rating, filters.
- Notifications on new applications.

## 18. Staff, roles and security

- Ready roles: super admin, sales, warehouse, maintenance, content, marketing, HR, finance (installments and payments), plus custom roles with **fine-grained permissions per module and action**.
- **Sales staff configuration**: WhatsApp number, governorates, working hours, load limits, escalation chain ([10 §4](10-whatsapp-integration.md#4-staff-routing-escalation-and-multi-governorate)).
- **Activity log**: who did what and when, including WhatsApp actions.
- Two-factor authentication for admins.
- Sensitive-data access log (ID documents, installment data).

## 19. General settings

- Company info, contacts, social links, branches.
- Languages (add a language, set the default) and currencies.
- Theme settings (brand colors are locked; dark-mode palette).
- SEO and GEO global settings ([15](15-seo-and-geo.md)).
- Maintenance mode for the site.
- Backups and data export.
