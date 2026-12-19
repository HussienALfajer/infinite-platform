# 22: Design System (Stage 0, v0.4)

The single source of design truth is the Figma file **Infinite — Design System**:
<https://www.figma.com/design/DyXgfseE28ojrSA86lVDxl>

The v0.4 Figma library and `packages/ui/src/tokens.css` share 153 variables, plus `icon/current`, which code expresses as `currentColor`. The storefront consumes these design tokens. The component examples in this file describe the Figma library. Application components follow the [implementation roadmap](19-roadmap.md).

## 1. File structure

| Page | Contents |
|---|---|
| Cover | Official logo, bilingual identity, linked Infy greeting |
| Foundations | 53 semantic swatches per theme, 17 bilingual type specimens, spacing, radius and elevation guides |
| Button | `Button` set: Variant (Primary, Secondary, Ghost, Danger, Inverse, WhatsApp, WhatsApp Secondary) × Size (Small, Medium, Large) × State (Default, Hover, Pressed, Focus, Loading, Disabled), plus Success for Primary = 129. Properties: `Label`, `Success label`, `Leading icon` / `Leading icon type`, `Trailing icon` / `Trailing icon type`. `Icon Button` set: Variant (Primary, Secondary, Ghost, Overlay, WhatsApp) × Size × State (Default, Hover, Pressed, Focus, Disabled, Selected) = 90, property `Icon`. A guide shows every variant and state in both themes. |
| Badge | `Badge` set: Tone (Success, Brand, Neutral, Danger, Warning), text `Label`, boolean `Show dot` |
| Input | `Input` set: State (Default, Focus, Error, Disabled, Filled, Success), label, value, helper visibility, separate error and success copy |
| Price Tag | `Price Tag` set: Mode (Visible, Starting From, Offer, Hidden), price, optional equivalent, previous price, optional prefix, request label and optional note |
| Product Card | `Product Card` set: Type (Priced, Starting From, Offer, Ask Price, Coming Soon, Sold Out) × Direction (RTL, LTR) = 12. Nested Badge, Price Tag, Button and Icon Button instances, swappable photo and optional shortcuts. `Product Card Compact` (8 variants) for the two-column phone grid, `Product Card Featured` (RTL, LTR) for hero rows, `Product Card Skeleton` (Regular, Compact) for loading. |
| Infy | `Infy Face` set: State (Idle, Greeting, Listening, Thinking, Answering, Success, Error) |
| Icons | Solar (D-39): 35 Linear icons, 9 `… Filled` icons (Bold) and 14 `Icon/Duo/*` icons (Bold Duotone), plus `Icon/WhatsApp` and `Spinner`. `Feature Icon` set: Tone (Brand, Solar, Neutral) × Size (Medium 48, Large 64), property `Icon`. See §8. |

## 2. Brand colors

- Official brand blue, sampled from the logo files: **`#00639C`** (`blue/600`). Earlier docs said "about #0A5C9B"; `#00639C` supersedes it.
- Light brand blue, sampled from the Infy image background: **`#D4E9FD`** (`blue/100`).
- WhatsApp actions use a darker green (`whatsapp/700` `#0F7A3F`) so white text passes WCAG AA; the bright `#25D366` stays available for icons only.

## 3. Variables

| Collection | Modes | Contents | Code syntax |
|---|---|---|---|
| Primitives | Value | 63 raw colors: `blue/50–950`, `neutral/0–950`, `navy/50–950` (dark theme), `green`, `amber`, `red`, `whatsapp`, `cyan` (Infy eyes). Hidden from pickers (empty scopes). | `var(--color-blue-600)` |
| Color | **Light, Dark** | 70 semantic aliases: `bg/*`, `text/*`, `border/*`, `icon/*`, `infy/*`. Every value is an alias to a primitive. | `var(--color-bg-brand)` |
| Icon tone | Default, Brand, On solid, On danger, Inverse, WhatsApp, Disabled, On overlay, Overlay selected, Solar | One variable, `icon/current`, aliased to the matching semantic color in each mode. Every icon slot sets its mode, so an icon keeps the right color after an instance swap. | `currentColor` |
| Dimensions | Value | `space/0…20` (0–80 px, 4 px grid), `radius/none…full` (0, 6, 10, 14, 20, 28, 9999) | `var(--spacing-4)`, `var(--radius-lg)` |

Semantic groups:

- `bg`: page, surface, surface-raised, subtle, brand, brand-hover, brand-pressed, brand-subtle, brand-muted, solar-subtle, success-subtle, warning-subtle, danger, danger-hover, danger-pressed, danger-subtle, whatsapp, whatsapp-hover, whatsapp-pressed, whatsapp-subtle, whatsapp-muted, action-inverse, action-inverse-hover, action-inverse-pressed, success, overlay, overlay-hover, overlay-pressed, disabled, inverse, focus, media, masthead
- `text`: primary, secondary, tertiary, disabled, brand, on-brand, on-whatsapp, whatsapp, action-inverse, on-success, inverse, success, warning, danger, on-danger, masthead, accent
- `border`: default, strong, brand, focus, danger, control, success, whatsapp
- `icon`: primary, secondary, brand, solar, on-brand, on-overlay, overlay-selected
- `infy`: visor, eye, eye-glow, body, accent

The dark palette is designed, not inverted. Brand colors are protected from browser forced-dark modes in code (see [14](14-i18n-and-theming.md)).

### Dark theme rules (v0.3)

- **Navy, not grey.** Surfaces use the `navy` scale, which carries the hue of the brand blue: page `navy/950` `#06121D`, surface `navy/900` `#0B1C2C`, raised `navy/800`, borders `navy/700` and `navy/600`, secondary text `navy/300`. A generic grey dark theme loses the brand.
- **Primary actions keep the brand look.** `bg/brand` is `blue/500` `#0E77B8` with **white** text (4.8:1), hover `blue/600`, pressed `blue/700`. Never a light blue button with dark text.
- **The masthead is the official blue** (`blue/600` `#00639C`) at night too. An action placed on the masthead uses a white button with brand-blue text, because `bg/brand` on the masthead has too little separation.
- **Status backgrounds** use the deep `green/950`, `amber/950` and `red/950` tints; status chips add a thin border in the status color at about 35% opacity.
- **Product photos** sit in an inset tile (`bg/media`, `neutral/50`) with `radius/lg`, never edge to edge, so white-background photos read as a deliberate display card instead of a glowing rectangle.
- `packages/ui/src/tokens.test.mjs` checks every text, border and state pair for WCAG AA and guards these rules.

## 4. Typography

Fonts (both cover Arabic and Latin, both on Google Fonts, self-hosted in production):

- **Alexandria**: display, headings, prices
- **Readex Pro**: body, labels, captions

| Style | Font / weight | Size / line height |
|---|---|---|
| Display/Cover | Alexandria Bold | 80 / 108 |
| Display/XL | Alexandria Bold | 56 / 76 |
| Heading/H1 | Alexandria Bold | 40 / 56 |
| Heading/H2 | Alexandria SemiBold | 30 / 44 |
| Heading/H3 | Alexandria SemiBold | 23 / 34 |
| Heading/H4 | Alexandria SemiBold | 18 / 28 |
| Price/Large · Medium · Small | Alexandria Bold / Bold / SemiBold | 32/42 · 22/30 · 16/24 |
| Price/Previous | Readex Pro Regular, strikethrough | 14 / 22 |
| Body/Large · Medium · Small | Readex Pro Regular | 18/30 · 16/26 · 14/22 |
| Label/Large · Medium · Small | Readex Pro Medium | 16/24 · 14/20 · 13/20 |
| Button/Medium · Large | Readex Pro Medium | 15/22 · 17/26 (Small buttons use Label/Medium) |
| Caption | Readex Pro Regular | 12 / 18 |

Tailwind size utilities include line height and weight. Pair `font-heading` with `text-heading-h2` or `text-price-medium`. Use `font-sans` for body, label, caption and `text-price-previous` with `line-through`. Sizes use rem units at a 16 px baseline.

## 5. Effects

`Shadow/Card`, `Shadow/Raised`, `Shadow/Overlay` (two-layer, tinted navy), and `Glow/Infy` (cyan outer glow for Infy's eyes).

## 6. Component notes

- **Direction**. Use the card’s `Direction` variant and the corresponding localized title and specs. Use logical spacing in code and isolate phone numbers and currency strings from surrounding RTL text.
- **Sizes**. Small, medium and large buttons are 36, 44 and 56 px high; small is for dense admin UI and keeps a 44 px touch target in code. Inputs keep a 52 px field and 110 px total height with one line of helper copy. Use `border/control` for fields and `border/default` for dividers.
- **Price Tag** renders the four price display modes from [05](05-currency-and-pricing.md). The secondary line is the converted price in the second currency. Values always come from `packages/pricing`; prices are never hard-coded in UI.
- **Product Card** photo sits in an inset tile: the card has `space/2` padding on top and sides, the `media` frame uses `radius/lg`, and the body uses `space/3` side padding (20 px from the card edge in total).
- **Product Card** "Ask Price" pairs the hidden-price mode with the WhatsApp request button (the WhatsApp flow itself is in [10](10-whatsapp-integration.md)).
- **Badges mark exceptions only**: offer (with the discount, e.g. "2% off"), coming soon and sold out. In-stock products carry no badge, so the exceptions stand out.
- **Offer price** uses `text/brand` with the previous price struck through. Red stays reserved for errors.
- **Sold Out and Coming Soon** never end in a dead button: the action is a Secondary "Notify me" button with the bell icon, which feeds the back-in-stock and launch lists on WhatsApp. A sold-out photo drops to 50% opacity.
- **Starting From** is for products sold in several capacities; its Secondary button opens the capacity choice.
- **Compact** cards (about 172 px) fill the two-column phone grid. The title always gets two lines so the capacity stays visible; the round action is the cart, WhatsApp or the bell.
- **Featured** cards (one or two per screen) put the photo on a brand-tinted tile with thumbnails and two highlight chips with Duotone icons.
- **Skeleton** cards keep the exact footprint of the real card so the grid never jumps on slow connections.
- Cards have a border and no resting shadow. In code, hover on pointer devices raises the card with the card shadow.
- **Card examples** use six catalog models at 344 px (Arabic) and 288 px (English). Two title lines are reserved. Keep price and stock independent. The source variants use one product to compare states. The example board uses the seeded prices and currency settings.
- **Infy Face** retains the seven full-body images and their original states. Animation is planned separately in [21](21-tech-stack.md).

## 7. Buttons (v0.3)

- **One primary action per view or card.** Secondary and Ghost for the rest. Danger only for destructive actions, behind a confirmation.
- **Inverse** is the white button for brand-blue surfaces such as the masthead. Never on light backgrounds.
- **WhatsApp Secondary** (green outline) is for pages that repeat the WhatsApp request, so green blocks do not compete with the cart button.
- **Loading** keeps the button width (content turns transparent, a spinner sits in the center) and blocks repeated taps. **Success** (Primary only) shows a check and "added to cart" for about 1.5 s, then returns.
- **Focus** keeps the state's fill and adds a 2 px gap in `bg/surface` and a 2 px `border/focus` ring. In code it shows on `:focus-visible` only.
- **Icons** sit in leading and trailing slots. Leading and trailing follow the text direction, and directional arrows mirror between Arabic and English. Icon color comes from the slot's `Icon tone` mode, never from overrides on the swapped icon.
- **Icon Button** is circular. Overlay is for controls on product photos and stays light in both themes because photo tiles do. Selected marks a toggled control (wishlist, compare). Every icon button needs an Arabic and English accessible label.
- **Motion** (code): pressed buttons scale to 98%, the spinner rotates, and both stop under `prefers-reduced-motion`.
- The product cards use `Button` and `Icon Button` instances for their actions and shortcuts.

## 8. Icons (v0.4)

- **Library:** Solar by 480 Design, CC BY 4.0 (D-39). Geometry is used as published on a 24 grid with a 1.5 px stroke; credit 480 Design on the About page.
- **Linear** for every interface icon: header, buttons, inputs, icon buttons.
- **Filled (Solar Bold)** only for active or selected states: the saved heart, the selected bottom-tab, the applied filter. The switch from line to fill is the state change.
- **Duotone (Solar Bold Duotone)** only inside `Feature Icon` tiles and highlight chips: categories (fridge, washer, air conditioner, TV, solar panel, battery, inverter), trust points (warranty, delivery, governorates, payment, support) and the solar calculator. The secondary shape is the icon color at 50%.
- **Tone:** `Feature Icon` Brand for appliances and trust points, Solar (amber, `icon/solar`) for solar-energy products and the sizing calculator, Neutral for secondary lists. The tone is an `Icon tone` mode, so it follows Light and Dark and survives icon swaps.
- **WhatsApp** keeps its own glyph. Directional icons (arrows, chevrons) mirror between Arabic and English.
- **Code:** icons are vendored SVG components with `currentColor`; no runtime CDN.

## 9. Next in the design system (later stages add as needed)

Header and navigation, currency and language switchers, theme toggle, select, checkbox, radio, quantity stepper, tabs, dialog and sheet, toast, skeletons for other screens, empty states, Infy chat bubble and composer, more Solar icons as screens need them (Linear, Filled and Duotone sets follow §8). Each is added in the stage whose screens first need it.
