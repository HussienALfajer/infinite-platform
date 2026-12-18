# 10: WhatsApp Integration

The official WhatsApp Business API is blocked in Syria, so the system uses an **unofficial WhatsApp library** (chosen in the technology phase). WhatsApp is part of the whole sales cycle: quote requests, new orders, order and payment confirmation, customer updates, OTP and lead follow-up.

## 0. Numbers and roles

| Number | Purpose |
|---|---|
| **Notifications number** (system, linked to the library) | OTPs, order updates to customers, alerts to staff, Polls |
| **Backup notifications number** | Takes over automatically if the main number is disconnected or banned |
| **Sales staff numbers** | Receive staff alerts and answer Polls; the targets of "ask for price" chats |
| Marketing number (optional, separate) | Never the notifications number. Bulk marketing is not sent from the system numbers |

[OPEN] Whether the sales manager's number is also linked to the system (so the system can see incoming customer chats and match them to leads), or stays a normal phone. See section 6.

## 1. New order → sales staff

When an order is placed:

- The admin panel gets it instantly, with a sound alert and a push to admin devices.
- The **assigned sales staff** member (section 4) receives this message on WhatsApp:

```
🔔 طلب جديد #1024

👤 أحمد الخطيب | 0944xxxxxx
📍 دمشق - المزة  (📌 موقع على الخريطة: {map_link})
📦 المنتجات:
 • براد 18 قدم (INF-RF-1802) × 1 — 8,500,000 ل.س
 • منظم كهرباء (INF-ST-05) × 1 — 450,000 ل.س
💰 الإجمالي: 8,950,000 ل.س
💳 الدفع: عند الاستلام
🚚 التوصيل: شركة الشحن — دمشق
📝 ملاحظة: الرجاء التوصيل بعد الساعة 4
```

followed immediately by a **WhatsApp Poll** [DECIDED D-15]:

```
طلب #1024 — اختر الإجراء:
◯ ✅ تأكيد الطلب
◯ ❌ رفض الطلب
◯ 📞 سأتواصل مع الزبون أولاً
```

## 2. Staff actions from WhatsApp

### 2.1 Poll (primary)

- One tap. The system maps the vote to the order through the Poll's message ID.
- **Reject** → the system sends a second Poll with reasons:
  `نفاد المخزون` / `المنطقة خارج التغطية` / `بيانات غير صحيحة` / `أخرى` (when "أخرى" is chosen, the next text reply is taken as the reason). The reason reaches the customer in polite wording.
- **Contact first** → the order is marked "contacting customer", the escalation timer pauses, and a follow-up Poll (confirm or reject) is sent after X minutes.
- A Poll answered from a number that is not authorized is ignored and logged.
- Changing a vote after the order has moved on does nothing. Staff get "this order was already confirmed by {name}".

### 2.2 Text commands (fallback and extras)

| Command | Effect |
|---|---|
| `تأكيد 1024` | Confirm the order |
| `رفض 1024 <سبب>` | Reject with a reason |
| `حالة 1024` | Get the order status |
| `دفع 1024` | Confirm the payment |
| `شحن 1024 <شركة> <رقم التتبع>` | Mark as handed to the shipping company and attach tracking |
| `سُلّم 1024` | Mark as delivered |
| `ملخص اليوم` | Today's sales summary (orders, revenue, pending) |
| `مساعدة` | List the commands |

Replying with a number (1, 2 or 3) to the order message itself, using WhatsApp's reply feature, works as well.

### 2.3 Secure quick-action link (fallback)

Each staff message can carry a signed, expiring link to a mobile mini-page with big buttons and a reason field. It is used when Polls fail on a device.

### 2.4 Sync

Every action taken from WhatsApp shows instantly in the admin panel, and the reverse is true too. Every action is logged with actor, channel (WhatsApp or panel) and time.

## 3. Payment receipts

See [06 §4.2](06-checkout-payment-shipping.md#42-sham-cash-شام-كاش-qr-with-receipt-upload). The receipt image plus a Poll `✅ تأكيد الدفع / ❌ رفض الإيصال / ⚠️ المبلغ غير مطابق` goes to the assigned staff member. Confirmation can come from WhatsApp **or** the admin panel.

## 4. Staff routing, escalation and multi-governorate

[DECIDED D-17] One sales manager today; build for many.

- **Sales staff entity**: name, WhatsApp number (authorized for commands), assigned governorates, working hours, active or on leave, maximum open orders, and role (sales, payment confirmation, both).
- **Routing**: by the order's governorate, then round-robin or least-loaded among eligible staff, then a default fallback staff member. Dealer orders can route to an account manager.
- **"Ask for price" routing**: the WhatsApp button targets the staff number responsible for the customer's governorate when it is known, otherwise the default.
- **Escalation**: if there is no response within X minutes (admin setting, for example 10), send a reminder. After Y more minutes, reassign to the next staff member and alert the supervisor. Outside working hours, queue until the next shift and tell the customer the expected response time.
- **Daily summary** to management on WhatsApp (configurable time).

## 5. Customer messages

The customer must have opted in ([06](06-checkout-payment-shipping.md)). Messages are sent in the customer's language, with templates and variables editable in the admin.

| Trigger | Example (AR) |
|---|---|
| Order received | "شكراً لثقتك بانفنيت 💙 استلمنا طلبك رقم #1024 وسيتم تأكيده قريباً" |
| Confirmed | "تم تأكيد طلبك ✅ موعد التوصيل المتوقع: {date}" |
| Payment receipt received | "استلمنا إيصال الدفع لطلبك #1024 وهو قيد المراجعة 🧾" |
| Payment confirmed | "تم تأكيد الدفع ✅ شكراً لك" |
| Payment rejected | Polite reason plus a link to re-upload |
| Preparing | "طلبك قيد التجهيز والفحص 🔧" |
| Handed to shipping | "طلبك في الطريق 🚚 شركة الشحن: {company} — رقم التتبع: {tracking}" |
| Ready for branch pickup | "طلبك جاهز للاستلام من فرع {branch} 🏬" |
| Delivered | "تم التسليم 🎉 كفالتك فُعّلت تلقائياً حتى {warranty_end}" plus a rating link |
| Rejected | A polite apology with the reason and a suggested alternative product |
| One week after delivery | "كيف تجربتك مع جهازك؟" plus a usage tip |
| Before warranty ends | A reminder plus an extended-warranty offer if available |
| Solar periodic maintenance | "حان موعد تنظيف ألواحك الشمسية ☀️" |
| Installment due or overdue | A reminder with the amount and due date |
| Back in stock / price drop | Only for subscribers who chose WhatsApp |

Every template has several wording variants (anti-ban rule 8). Links are added only when needed.

## 6. Lead follow-up by Infy

[DECIDED D-04] After a configurable delay, Infy sends a personalized, professional follow-up to a potential customer.

### 6.1 Lead sources

| Source | Customer known? |
|---|---|
| Click on "ask for price" or the WhatsApp button while **signed in** | Yes |
| A message actually received on a system-linked staff number with the product code | Yes (phone) |
| Infy chat where the customer showed interest and left a phone number | Yes |
| Abandoned cart (signed in) | Yes |
| Back-in-stock or price-drop subscription | Yes |
| Repeated views of a product while signed in | Yes |
| Anonymous click (not signed in, message not seen by the system) | **No**: logged for analytics only, cannot be followed up |

### 6.2 Behavior

- Delay per trigger (admin setting, for example 2 hours after a WhatsApp click without an order, 24 hours after an abandoned cart).
- Infy writes the message from live data: product name, **current** availability, **current** price in the customer's currency (or "a sales advisor will send you the best price" for `ask_price` items), a relevant tip or offer, and one clear call to action. Example tone:
  > "مرحباً أحمد 👋 أنا إنفي من انفنيت. لاحظت اهتمامك بـ انفرتر 6200 — ما زال متوفراً حالياً، وإذا أحببت أساعدك باختيار البطارية المناسبة له أو أوصلك مباشرة بمستشار المبيعات 🙂"
- **Modes**: auto-send, or **review queue** (staff approve or edit before sending; recommended at launch).
- At most N follow-ups per lead (default 1, maximum 2). Stop at once if the customer replies, orders or opts out.
- Quiet hours (no messages at night) and anti-ban limits apply.
- Channel priority is configurable: push or in-site first, WhatsApp only for customers who opted in.
- Results are tracked: sent → replied → converted, per trigger, for reporting.

## 7. Anti-ban rules (mandatory)

These apply whichever library is chosen. They are implemented in the **message queue** and cannot be bypassed by any feature.

1. **A dedicated notifications number**, separate from the sales manager's personal number and from any marketing number.
2. **Warm up the number**: 1 to 2 weeks of normal use before automated sending, then raise the daily volume gradually (the queue enforces a warm-up schedule).
3. **A complete WhatsApp Business profile**: logo, name, description, address.
4. **Message only customers who opted in** (at order or sign-up). The **"إيقاف"** keyword (and "stop") unsubscribes at once.
5. **Transactional messages only** from the system numbers; no bulk marketing.
6. **A send queue with random delays** between messages (for example 4 to 15 seconds), and a simulated "typing…" state before each message.
7. **Hourly and daily caps** set in the admin.
8. **Varied wording**: several variants per template instead of identical text.
9. **Check that the number exists on WhatsApp** before sending; never message invalid numbers.
10. **Encourage the customer to start the chat** (the "activate WhatsApp updates" button with a prefilled code). Customer-initiated chats sharply reduce ban risk.
11. **No links in the first message** to a new contact.
12. **Connection health monitoring** with an admin alert on disconnect, and **automatic failover to the backup number**.
13. **Fallback channels** when WhatsApp fails: in-site notification, then email, then browser push.
14. **No groups** and no automatic adding to groups.
15. Quiet hours: no automated messages at night (configurable), except OTPs.
16. Retries with backoff, never instant repeated resends. Permanent failures are marked and reported.

## 8. OTP over WhatsApp

Used for phone sign-in ([07](07-customer-account-and-tracking.md)). OTPs skip the quiet hours but still respect rate limits, with per-number and per-IP throttling. The fallback is email OTP.

## 9. Infy on WhatsApp

P3 ([11](11-infy-ai-assistant.md)). The website comes first.
