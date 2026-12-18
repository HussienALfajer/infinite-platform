# 08: Solar Center (the strongest section)

The solar center is the heart of the site (see [01](01-project-context.md)). It is tightly linked to Infy ([11](11-infy-ai-assistant.md)) and to the catalog.

## 1. Features

| ID | Feature | Phase |
|---|---|---|
| SOL-01 | **Interactive "design your system" calculator** | P1 (simple version) / P2 (full) |
| SOL-02 | **Ready packages**: small apartment, medium house, shop, agricultural pump; each a bundle of real products with a combined price or "ask for price" | P1 |
| SOL-03 | **"هل تكفي منظومتي؟"**: someone who already owns a system enters its components and learns what it can run. This also attracts customers of competitors | P2 |
| SOL-04 | **Site survey request**: location (map pin), photos, roof area, notes, preferred time | P1 |
| SOL-05 | **Projects gallery**: photos, details and governorate of each project | P1 |
| SOL-06 | **Energy guide**: lithium vs gel batteries, inverter types, panel care | P2 |
| SOL-07 | Periodic maintenance reminders for installed systems (for example "time to clean your panels") | P2 |

## 2. Calculator specification (SOL-01)

### Inputs (any combination)

- **Pick appliances from an illustrated list** (fridge, AC, washing machine, lights, water pump, TV, router, fan, heater, …) with quantity and **hours of use in the day and at night**. Each appliance type has an editable default wattage.
- Or **enter amps directly**: daytime amps and night-time amps with hours. Example: 19 A in the day, 2 A at night for 9 hours. Assume about 220 V (configurable).
- Optional: budget, preferred battery type, roof area, governorate (peak sun hours differ), hours of grid power per day, and expected future expansion.

### Output

- Required **panel count and total kWp**, **inverter size (kW)** and **battery capacity (kWh)**.
- A **ready bundle of real Infinite products** that meets the need, with the price (or "ask for price"), plus "add the whole system to cart" and "request a free site survey".
- A plain-language explanation and an option to "continue with Infy".
- Save, share (link) and download as PDF.

### Worked example (how Infy and the calculator should answer)

> Daytime load is about 4.2 kW (19 A × 220 V) and night use is about 4 kWh (2 A × 220 V × 9 h). Suggested system:
> ☀️ 12 panels of 580 W (about 7 kWp), enough for the daytime load plus charging the battery
> ⚡ a 6 kW inverter
> 🔋 a 5 kWh lithium battery, covering the night with a safety margin

The numbers above are illustrative. **All formulas and factors are admin-managed** with the technical team ([12](12-admin-panel.md#8-solar-projects)): system voltage, peak sun hours per governorate, loss factors, battery depth of discharge by chemistry, inverter surge margin, panel derating, and rounding to the product sizes actually in stock.

### Admin-side solar data

- Appliance library (name AR/EN, icon, default watts, surge factor).
- Calculation parameters (above).
- Package definitions (a bundle of products plus quantities).
