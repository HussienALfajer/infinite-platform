# 06: Cart, Checkout, Payment, Installments & Shipping

## 1. Cart

| ID | Feature | Phase |
|---|---|---|
| CO-CART-01 | Cart saved to the account and synced between phone and desktop; a guest cart is merged at sign-in | P1 |
| CO-CART-02 | **One cart can hold priced items and quote requests** (`ask_price` items). Quote items go to sales as a quote request in the same order flow | P1 |
| CO-CART-03 | Coupon codes | P1 |
| CO-CART-04 | Shipping fee calculated automatically by governorate (and size or weight class) | P1 |
| CO-CART-05 | **"أحتاج تركيب"** option for solar systems and ACs (adds an installation request) | P1 |
| CO-CART-06 | Upsell of accessories (for example a stabilizer) | P2 |
| CO-CART-07 | Abandoned-cart reminders ([10](10-whatsapp-integration.md#6-lead-follow-up-by-infy), [13](13-notifications-and-pwa.md)) | P2 |

## 2. Checkout (few steps)

**Address → delivery → payment → confirm.**

1. **Address**
   - Customer name and phone (WhatsApp number). The account is created automatically if the customer has none (see [07](07-customer-account-and-tracking.md)).
   - Governorate, then area or city, then a detailed address.
   - **Map pin** [DECIDED D-05]: "use my current location", a draggable pin, and search on the map. Latitude and longitude are saved with the address and shown to staff and the shipping company. The pin is optional when the customer has no GPS or denies permission.
   - Saved addresses for returning customers.
2. **Delivery**
   - Shipping by the shipping company (fee and estimated time from the shipping rules).
   - **Pick up from a branch** (Aleppo Al-Aziziyah, Damascus Al-Qusour), free.
   - Installation request, when relevant.
3. **Payment**: see section 4.
4. **Confirm**
   - Order summary in the selected currency, with the secondary-currency hint.
   - **Explicit opt-in checkbox for WhatsApp notifications** about this order. This is required by the anti-ban rules ([10](10-whatsapp-integration.md#7-anti-ban-rules-mandatory)), and checked by default only if local law and policy allow.
   - Accept terms (installment terms when relevant).
5. **Thank-you page**: order number, the next steps, **"تابع طلبك"**, a button to enable push notifications, and a button to "activate WhatsApp updates" that opens a chat with the notifications number and a prefilled code (the customer starts the conversation, which reduces ban risk).

## 3. Order and payment statuses

Defined in [17](17-domain-model.md#order-status-machine). The order status and the payment status are separate fields.

## 4. Payment methods (launch)

[DECIDED D-06]

### 4.1 Cash on delivery (COD)

- Default method. Collected by the shipping company, or at the branch for pickup.
- **COD reconciliation** in the admin: the amounts each shipping company collected, what it has settled, and what is still owed ([12](12-admin-panel.md#14-shipping--payment-settings)).

### 4.2 Sham Cash (شام كاش) QR with receipt upload

Flow:

1. The customer picks Sham Cash and sees:
   - the **Sham Cash QR code** for the order currency (the admin manages one QR per currency or account),
   - the account name and number (copyable),
   - the **exact amount** and the **order reference** to type in the transfer note,
   - step-by-step instructions (in AR and EN).
2. The customer pays in the Sham Cash app, then **uploads the receipt** (image or PDF; camera capture on mobile) right away or later from "طلباتي".
3. The payment status becomes **`under_review`**.
4. The receipt is sent **as an image to the assigned sales staff's WhatsApp**, with the order summary and a **Poll**:
   ```
   🧾 إيصال دفع — طلب #1024
   👤 أحمد الخطيب | المبلغ المطلوب: 575 $
   💳 شام كاش
   ```
   Poll options: `✅ تأكيد الدفع` / `❌ رفض الإيصال` / `⚠️ المبلغ غير مطابق`
5. The receipt also appears in the admin panel (order page and a "payments to review" queue) with the same three actions.
6. **Confirmation by the sales manager (Poll) or by an admin**, whichever comes first; the other side updates instantly. The action log records who did it.
7. The customer is notified: payment confirmed, or rejected with the reason and a re-upload link.
8. Deadlines: if no receipt is uploaded within X hours (configurable), send a reminder; after Y hours, auto-cancel or switch to COD (an admin setting).
9. Fraud safeguards: the same receipt image cannot be used twice (image fingerprint), and the amount on the receipt is checked (manually, with an optional AI read of the receipt in P2).

### 4.3 Future methods

Other local wallets and bank transfer, configurable from the admin without code changes (P2).

## 5. Payment confirmation rules

- Only authorized staff numbers (WhatsApp) and admins with the permission can confirm payments.
- Confirming a payment moves the order forward automatically (configurable).

## 6. Installments

[DECIDED D-07] P1.

### 6.1 Customer side

- An **installment calculator** on the product page, in the cart and at checkout: choose a plan and see the down payment, the monthly amount, the number of months, the total and the difference from the cash price.
- Badge "متاح بالتقسيط" on eligible products and cards, plus an installment filter.
- **Installment application** at checkout:
  - personal data, national ID number and photo of the ID (front and back), address with the map pin, job and monthly income, employer,
  - guarantor data if the plan requires one,
  - supporting documents upload,
  - acceptance of the installment terms.
- Application status in the account: submitted, under review, needs documents, approved, rejected.
- After approval: an **installment schedule** (due dates and amounts), payment history, and the outstanding balance.
- Reminders before each due date and on overdue dates (push, in-site, WhatsApp within the anti-ban limits).
- Installments can be paid through the normal payment methods (Sham Cash receipt, or cash at a branch).

### 6.2 Admin side

- **Installment plans**: name, number of months, down payment %, markup % or fixed fee, minimum and maximum order amount, eligible categories or products, whether a guarantor is required, active dates, and per-currency rules.
- An **application review queue** with documents, approve or reject with a reason, request more documents, and staff notes.
- An **installment ledger** per customer: schedule, payments received, overdue list, collection notes.
- Reports: active contracts, collections, overdue amounts.
- **Security**: ID images and financial data are sensitive. Encrypted storage, strictly limited access (dedicated permission), an access log, and retention rules.
- [OPEN] The actual installment policy (who finances it, the terms) and whether a finance partner is involved; the system must support both in-house and partner plans.

## 7. Shipping

[DECIDED D-16] All governorates, through shipping companies, not in-house couriers.

| ID | Feature | Phase |
|---|---|---|
| CO-SHIP-01 | **Shipping companies** managed in the admin: name, contact, tracking URL pattern, governorates covered | P1 |
| CO-SHIP-02 | **Shipping zones and rates** per governorate (and area if needed): fee by size or weight class (small appliances vs fridges, ACs and panels), free-shipping thresholds, estimated days | P1 |
| CO-SHIP-03 | Hand-over to shipping: staff enter the **shipping company and tracking number** in the admin or with a WhatsApp command; the customer gets the tracking link | P1 |
| CO-SHIP-04 | Printable shipping label or waybill and packing slip | P1 |
| CO-SHIP-05 | COD amount reconciliation per shipping company | P1 |
| CO-SHIP-06 | Branch pickup with a "ready for pickup" notification | P1 |
| CO-SHIP-07 | Integration with shipping company systems, if any offer one, for automatic status updates | P3 |
