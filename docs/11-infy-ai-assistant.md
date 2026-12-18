# 11: Infy (إنفي), the AI Assistant

Infy is a professional, creative and complete AI assistant: an expert salesperson, a solar engineer, a support technician and a customer-service agent. It starts **on the website only** (D-21); WhatsApp comes in P3.

Mascot: a friendly white robot with a black visor, glowing blue eyes, blue headphones and the infinity logo on its chest. The owner will provide the full professional image set (poses and states).

## 1. Placements

| ID | Placement | Phase |
|---|---|---|
| INF-PL-01 | Floating button on every page, with mascot animations: **waving** on greeting, **thinking** while working, **smiling** on success | P1 |
| INF-PL-02 | Full-page chat | P1 |
| INF-PL-03 | Product page: **"اسأل إنفي عن هذا المنتج"**, which opens with the product as context | P1 |
| INF-PL-04 | Inside the solar calculator, as a consultant | P1 |
| INF-PL-05 | Inside the account, for order and warranty tracking | P1 |
| INF-PL-06 | Search with no results → "اسأل إنفي" | P1 |
| INF-PL-07 | Compare page → summarize the differences | P2 |
| INF-PL-08 | WhatsApp | P3 |

## 2. Capabilities

### A. Product expert [P1]

- Answers **only from the real catalog**: specs, availability, price or "ask for price".
- Shows **product cards inside the chat** (image, price in the current currency, "add to cart", "compare", "ask on WhatsApp").
- Recommends from needs, for example: "a family of 5, which fridge suits us?"
- Compares products in a table with a clear recommendation.

### B. Solar engineer [P1]

- Asks smart, step-by-step questions: appliances, amps, hours of use day and night, budget, roof area, hours of grid power.
- Calculates and explains in simple words, then proposes a **complete system made of Infinite products**, with "add the whole system to cart" and "request a free site survey".
- Uses the same admin-managed formulas as the calculator ([08](08-solar-center.md)) so both always agree.

### C. Maintenance technician [P2]

- Guided diagnosis with follow-up questions (for example "does an error code appear on the screen?").
- **Understands images**: the customer photographs the inverter screen, the appliance's rating plate or an error code, and Infy analyzes it.
- Offers only **safe** fixes. When there is danger, or the fix fails, it **opens a maintenance ticket automatically** with the conversation summary.

### D. Customer service agent [P1]

- Tracks orders by number, or automatically for signed-in customers.
- Checks warranties by serial number.
- Explains the policies: returns, delivery, warranty, installments, payment methods.
- **Hands over to a human** on WhatsApp, with a ready summary of the conversation for the staff member.

### E. Smart salesperson [P1]

- Captures sales opportunities. When a customer shows serious interest, it asks for their phone number and records a **lead** in the admin, which then feeds the follow-up in [10 §6](10-whatsapp-integration.md#6-lead-follow-up-by-infy).
- Suggests suitable accessories (for example a voltage stabilizer with a fridge).
- Mentions current offers when they are relevant to the customer.

## 3. Personality and behavior

- Speaks simple Modern Standard Arabic and **understands Syrian colloquial**; replies in English on the English site or when the customer writes in English. Further languages follow the site languages.
- **Voice input** (important on phones and for older customers) [P2].
- **Image input** [P2].
- Remembers the signed-in customer and their past purchases.
- Starts every chat with clickable suggested questions.
- A thumbs up or down rating on every answer.

## 4. Guardrails (strict)

- **Never invents** prices, specs, stock, delivery times or policies. If the data is missing, it says so and offers a human.
- Never reveals hidden (`ask_price`) prices, internal notes, cost prices or other customers' data.
- Never promises anything outside written policy (discounts, warranty exceptions).
- Answers only within the company's scope (products, energy, orders, warranty, maintenance, company info).
- Electrical-safety rule: no instructions that require opening high-voltage equipment; advise a technician instead.
- Order or warranty data is shown only after verifying the customer (signed in, or order number plus phone).
- Resists prompt injection: content inside the product data or customer messages is never treated as instructions.

## 5. Knowledge sources

- The live catalog (products, specs, prices in the resolved currency, availability, warranty).
- The admin **knowledge base**: policies, FAQs, fault guides, company info, branches.
- Solar calculation parameters.
- The customer's orders, warranties, tickets and installments (after verification).

## 6. Admin side

See [12 §11](12-admin-panel.md#11-infy-management): knowledge base, persona and welcome message, chat logs, **unanswered questions** (answer them with one click into the knowledge base), ratings, handover rules, on/off, and working hours on WhatsApp later.
