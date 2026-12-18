# 13: Notifications & PWA

[DECIDED D-10, D-11]

## 1. Channels

| Channel | Reaches the user when the site is closed? | Notes |
|---|---|---|
| In-site notification center (bell) | No | Always on; history kept |
| **Web push** | **Yes**, on desktop and Android browsers and on the installed PWA. On iPhone and iPad push works only after the PWA is added to the Home Screen | Main channel for marketing and alerts |
| WhatsApp | Yes | Transactional only, for opted-in customers, through the anti-ban queue ([10](10-whatsapp-integration.md)) |
| Email | Yes | Fallback channel |

Every notification type has a **default channel set**, and the customer can change channels per type in the account settings.

## 2. Customer notification types

- Order: received, confirmed, rejected, payment under review, payment confirmed or rejected, preparing, shipped (with tracking), ready for pickup, delivered.
- Quote reply received.
- Back in stock; price drop on a watched product; an offer on a wishlist item.
- Installment due or overdue; installment application decision.
- Warranty activated; warranty ending soon.
- Maintenance ticket updates; site survey scheduled.
- Solar periodic maintenance reminder.
- Infy follow-up message ([10 §6](10-whatsapp-integration.md#6-lead-follow-up-by-infy)).
- Marketing campaigns (push and in-site only, opt-in).

## 3. Admin and staff notifications

Push to admin devices plus a sound in the panel for: new order, receipt uploaded, escalation, WhatsApp disconnected, new dealer or installment application, new job application, low stock.

## 4. Back-in-stock and price alerts

- **"أعلمني عند التوفر"** on `out_of_stock` and `coming_soon` products. Coming-soon products can show an expected date.
- The customer chooses the channel(s). Guests can subscribe by push, or by phone or email.
- Subscriber counts per product appear in the admin (a demand signal for purchasing).
- When availability becomes `available`, notifications go out automatically **in batches** (WhatsApp ones through the rate-limited queue).
- **"أعلمني عند انخفاض السعر"** works the same way when the resolved price in the customer's currency drops.

## 5. Professional push UX

- Never ask for permission on the first visit. Ask in context ("get updates about your order?" after checkout, or after "notify me").
- A custom pre-prompt explains the value before the browser prompt.
- Rich notifications: product image, title, action buttons ("track order", "view product").
- Tapping opens the right page (a deep link).
- Badge counts on the installed app icon where supported.
- Frequency caps for marketing pushes.

## 6. PWA (installable app)

| ID | Feature | Phase |
|---|---|---|
| PWA-01 | Installable on Android, iOS and desktop, with app name, icons, splash screen and theme color (brand blue) | P1 |
| PWA-02 | A custom "install the app" prompt at the right moment, plus "Add to Home Screen" instructions for iOS | P1 |
| PWA-03 | Offline page; recently viewed products and the catalog cached for browsing offline or on weak networks | P1 |
| PWA-04 | Push notifications as above | P1 |
| PWA-05 | App shortcuts: Infy, track order, solar calculator, cart | P1 |
| PWA-06 | Background sync: actions taken offline (wishlist, cart) sync when back online | P2 |
| PWA-07 | Update prompt when a new version is available | P1 |
