/**
 * Locale registry and helpers. Arabic is the default and the fallback for missing strings.
 * New languages are added by registering a locale and a messages file; storefront code
 * reads only this registry (docs/14-i18n-and-theming.md).
 */
import ar from './messages/ar.js';
import en from './messages/en.js';
import type { Messages } from './messages/ar.js';

export type { Messages };

export type Direction = 'rtl' | 'ltr';
export type DigitStyle = 'latn' | 'arab';

export interface LocaleDef {
  code: string;
  name: string;
  dir: Direction;
  digits: DigitStyle;
  defaultCurrency: string;
  /** BCP 47 tag used for Intl APIs and hreflang. */
  bcp47: string;
}

export const locales = [
  {
    code: 'ar',
    name: 'العربية',
    dir: 'rtl',
    digits: 'latn',
    defaultCurrency: 'USD',
    bcp47: 'ar-SY',
  },
  { code: 'en', name: 'English', dir: 'ltr', digits: 'latn', defaultCurrency: 'USD', bcp47: 'en' },
] as const satisfies readonly LocaleDef[];

export type Locale = (typeof locales)[number]['code'];
export const localeCodes = locales.map((l) => l.code) as Locale[];
export const defaultLocale: Locale = 'ar';

export const messages: Record<Locale, Messages> = { ar, en };

export function isLocale(value: string): value is Locale {
  return (localeCodes as string[]).includes(value);
}

export function getLocale(code: string): LocaleDef {
  return locales.find((l) => l.code === code) ?? locales[0];
}

export function getDirection(code: string): Direction {
  return getLocale(code).dir;
}

/** Pick a translation from a translatable field ({ ar: "...", en: "..." }), falling back to Arabic. */
export function pickTranslation(
  field: Partial<Record<string, string>> | null | undefined,
  locale: string,
): string {
  if (!field) return '';
  return field[locale] || field[defaultLocale] || Object.values(field).find(Boolean) || '';
}

/** Convert Western digits to Arabic-Indic when the locale's digit style asks for it. */
export function localizeDigits(text: string, style: DigitStyle): string {
  return style === 'arab'
    ? text.replace(/\d/g, (d) => String.fromCharCode(0x0660 + Number(d)))
    : text;
}
