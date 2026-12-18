# 14: Languages & Theming

## 1. Languages

[DECIDED D-09] Arabic is the primary language, English is there from day one, and more languages can be added later.

- **Arabic (default, RTL)** and **English (LTR)** at launch. Layout mirroring is complete, including icons with a direction (arrows), sliders, carousels, number alignment and the 360° drag direction.
- **Adding a language must not need code changes**: the admin adds a language (code, name, direction, default currency, digit style). Missing translations fall back to Arabic and are listed in a "missing translations" report.
- Everything is translatable: UI strings, products, categories, specs, pages, articles, FAQs, policies, jobs, WhatsApp, email and push templates, Infy's welcome and suggested questions, and SEO fields.
- AI-suggested translations in the admin, which a human reviews.
- **URLs per language** (for example `/ar/...` and `/en/...`), with `hreflang` ([15](15-seo-and-geo.md)).
- Language detection on the first visit (browser language), and the choice is remembered. Language and currency are independent settings.
- The customer's preferred language is stored and used for WhatsApp, email and push.
- Infy answers in the active language, or in the language the customer writes in.
- Fonts: a high-quality Arabic typeface that pairs with a Latin one. Both must render well at small sizes on low-end phones.

## 2. Dark mode (professional)

[DECIDED D-12]

- Three options in the header or menu: **light / dark / auto (follow the system)**. The choice is remembered per device and per account.
- **A purpose-designed dark palette built around the brand blue.** It is not an inversion: surfaces, text, borders, shadows, charts, maps and form fields all have proper dark variants, with WCAG AA contrast in both themes.
- Product images on white backgrounds get a subtle rounded light "card" in dark mode so they do not look like glowing rectangles. Transparent PNGs render correctly on both backgrounds.
- Logos: a white version of the infinity logo for dark backgrounds (the official banner already shows the white version on blue).
- Infy's mascot works on both backgrounds.
- No flash of the wrong theme on load: the theme is applied before the first paint.
- The admin panel has light and dark themes as well.

## 3. Protect brand colors from browser forced dark mode

[DECIDED D-13] The goal is **not** dark mode itself. When a phone is in dark mode, some browsers (for example Samsung Internet's dark-mode-for-websites, Chrome on Android with auto dark for web content, some Xiaomi, Opera and other built-in browsers) **automatically recolor or invert websites**. **Our colors must stay exactly as designed in every case.**

Requirements:

- The site declares that it supports both color schemes and manages them itself, so browsers that respect that declaration do not apply automatic darkening. (Known approach: the standard `color-scheme` declaration in the page and in CSS, plus a proper `prefers-color-scheme` dark theme. This must be verified in the technology phase.)
- When the phone is dark and the user's choice is "auto", the site shows **its own** dark theme, so a browser has no reason to recolor it.
- When the user picked "light", the site stays light even if the phone is dark, and browsers must not force-darken it.
- Brand colors (the logo blue, button colors) are defined as tokens and must look identical before and after.
- **A real-device test matrix is required before launch**: Samsung Internet (dark mode on and off), Chrome Android with auto-dark enabled, Xiaomi/MIUI browser, Opera Mobile, Huawei browser, iOS Safari and Chrome with system dark mode, and desktop Chrome, Edge and Firefox. A known-gap list is kept for browsers that ignore the standard declarations, with per-browser mitigations.
