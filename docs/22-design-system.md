# 22: Design System (Stage 0, v0.1 draft for owner review)

The single source of design truth is the Figma file **Infinite — Design System**:
<https://www.figma.com/design/DyXgfseE28ojrSA86lVDxl>

Status: **v0.1 draft, awaiting the owner's review.** Once approved, its variables map 1:1 to the CSS tokens in `packages/ui` (Tailwind v4 `@theme`), and every stage designs its screens from these components (see [19 §4](19-roadmap.md#4-workflow-inside-every-stage-design-first-confirmed)).

## 1. File structure

| Page | Contents |
|---|---|
| Cover | Title, version, Infy greeting |
| Foundations | Semantic color swatches in Light and Dark mode, type ramp specimen |
| Button | `Button` set: Variant (Primary, Secondary, Ghost, WhatsApp) × Size (Medium, Large) × State (Default, Disabled) = 16 |
| Badge | `Badge` set: Tone (Success, Brand, Neutral, Danger, Warning), text `Label`, boolean `Show dot` |
| Input | `Input` set: State (Default, Focus, Error, Disabled), text `Label` / `Value` / `Helper`, boolean `Show helper` |
| Price Tag | `Price Tag` set: Mode (Visible, Starting From, Offer, Hidden), text `Price` / `Secondary currency`, boolean `Show secondary` |
| Product Card | `Product Card` set: Type (Priced, Ask Price), composed of Badge, Price Tag and Button instances |
| Infy | `Infy Face` set: State (Idle, Greeting, Listening, Thinking, Answering, Success, Error) |

## 2. Brand colors

- Official brand blue, sampled from the logo files: **`#00639C`** (`blue/600`). Earlier docs said "about #0A5C9B"; `#00639C` supersedes it.
- Light brand blue, sampled from the Infy image background: **`#D4E9FD`** (`blue/100`).
- WhatsApp actions use a darker green (`whatsapp/700` `#0F7A3F`) so white text passes WCAG AA; the bright `#25D366` stays available for icons only.

## 3. Variables

| Collection | Modes | Contents | Code syntax |
|---|---|---|---|
| Primitives | Value | 39 raw colors: `blue/50–950`, `neutral/0–950`, `green`, `amber`, `red`, `whatsapp`, `cyan` (Infy eyes). Hidden from pickers (empty scopes). | `var(--color-blue-600)` |
| Color | **Light, Dark** | 43 semantic aliases: `bg/*`, `text/*`, `border/*`, `icon/*`, `infy/*`. Every value is an alias to a primitive. | `var(--color-bg-brand)` |
| Dimensions | Value | `space/0…20` (0–80 px, 4 px grid), `radius/none…full` (0, 6, 10, 14, 20, 28, 9999) | `var(--spacing-4)`, `var(--radius-lg)` |

Semantic groups:

- `bg`: page, surface, surface-raised, subtle, brand, brand-hover, brand-subtle, brand-muted, solar-subtle, success-subtle, warning-subtle, danger, danger-subtle, whatsapp, disabled, inverse
- `text`: primary, secondary, tertiary, disabled, brand, on-brand, on-whatsapp, inverse, success, warning, danger, on-danger
- `border`: default, strong, brand, focus, danger
- `icon`: primary, secondary, brand, solar, on-brand
- `infy`: visor, eye, eye-glow, body, accent

The dark palette is designed, not inverted. Brand colors are protected from browser forced-dark modes in code (see [14](14-i18n-and-theming.md)).

## 4. Typography

Fonts (both cover Arabic and Latin, both on Google Fonts, self-hosted in production):

- **Alexandria**: display, headings, prices
- **Readex Pro**: body, labels, captions

| Style | Font / weight | Size / line height |
|---|---|---|
| Display/XL | Alexandria Bold | 48 / 64 |
| Heading/H1 | Alexandria Bold | 36 / 50 |
| Heading/H2 | Alexandria SemiBold | 28 / 40 |
| Heading/H3 | Alexandria SemiBold | 22 / 32 |
| Heading/H4 | Alexandria Medium | 18 / 28 |
| Price/Large · Medium · Small | Alexandria Bold / Bold / SemiBold | 28/36 · 20/28 · 16/24 |
| Body/Large · Medium · Small | Readex Pro Regular | 18/30 · 16/26 · 14/22 |
| Label/Large · Medium · Small | Readex Pro Medium | 16/24 · 14/20 · 12/16 |
| Caption | Readex Pro Regular | 12 / 18 |

Line heights are generous on purpose: Arabic glyphs need more vertical room than Latin.

## 5. Effects

`Shadow/Card`, `Shadow/Raised`, `Shadow/Overlay` (two-layer, tinted navy), and `Glow/Infy` (cyan outer glow for Infy's eyes).

## 6. Component notes

- **RTL**: components are drawn in Arabic, right-aligned. Figma auto-layout has no RTL mode, so icon order is set for RTL (WhatsApp icon on the right of its label). In code, use logical properties (`ps-*`, `me-*`, `text-start`) so the same component flips for English.
- **Price Tag** renders the four price display modes from [05](05-currency-and-pricing.md). The secondary line is the converted price in the second currency. Values always come from `packages/pricing`; prices are never hard-coded in UI.
- **Product Card** "Ask Price" pairs the hidden-price mode with the WhatsApp request button (the WhatsApp flow itself is in [10](10-whatsapp-integration.md)).
- **Infy Face** states are the visor expressions only. In code they are SVG animated with Motion and layered over the official pose images ([21](21-tech-stack.md)); no Rive.

## 7. Next in the design system (later stages add as needed)

Header and navigation, currency and language switchers, theme toggle, select, checkbox, radio, quantity stepper, tabs, dialog and sheet, toast, skeleton loaders, empty states, Infy chat bubble and composer, icon set. Each is added in the stage whose screens first need it.
