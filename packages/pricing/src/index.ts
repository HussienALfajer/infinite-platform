/**
 * Money math and price resolution shared by web, api and mobile.
 * Amounts are decimal strings; floats are never used (see docs/05-currency-and-pricing.md).
 */
import { Decimal } from 'decimal.js';

export type DecimalString = string;

export type RoundingMode = 'nearest' | 'up' | 'down';

export interface CurrencyDef {
  code: string;
  /** Decimal places shown and stored for this currency. */
  decimals: number;
  /** Prices are rounded to a multiple of `step` (e.g. "1000" for SYP, "1" or "0.01" for USD). */
  roundingStep: DecimalString;
  roundingMode: RoundingMode;
  symbol: string;
  symbolPosition: 'before' | 'after';
}

export interface ExplicitPrice {
  currency: string;
  amount: DecimalString;
}

export interface ResolveInput {
  /** Price in the base currency. */
  basePrice: DecimalString;
  baseCurrency: string;
  target: CurrencyDef;
  /** Units of `target` per one unit of the base currency. Ignored when target is the base. */
  rate?: DecimalString | undefined;
  explicitPrices?: readonly ExplicitPrice[];
}

export interface ResolvedPrice {
  currency: string;
  amount: DecimalString;
  source: 'base' | 'manual' | 'auto';
}

export class PricingError extends Error {}

const D = Decimal.clone({ precision: 40, rounding: Decimal.ROUND_HALF_UP });

function dec(value: DecimalString, label: string): Decimal {
  try {
    const d = new D(value);
    if (!d.isFinite()) throw new Error('not finite');
    return d;
  } catch {
    throw new PricingError(`Invalid decimal for ${label}: ${String(value)}`);
  }
}

/** Round an amount to the currency's step using its rounding mode. */
export function roundToCurrency(amount: DecimalString, currency: CurrencyDef): DecimalString {
  const value = dec(amount, 'amount');
  const step = dec(currency.roundingStep, 'roundingStep');
  if (step.lte(0)) throw new PricingError(`roundingStep must be > 0 for ${currency.code}`);
  const units = value.div(step);
  const mode =
    currency.roundingMode === 'up'
      ? Decimal.ROUND_CEIL
      : currency.roundingMode === 'down'
        ? Decimal.ROUND_FLOOR
        : Decimal.ROUND_HALF_UP;
  const rounded = units.toDecimalPlaces(0, mode).mul(step);
  return rounded.toFixed(currency.decimals);
}

/**
 * Resolve a product price in a target currency:
 * 1. explicit price in that currency (manual), else
 * 2. base price × rate, rounded by the currency's rule (auto).
 */
export function resolvePrice(input: ResolveInput): ResolvedPrice {
  const { target } = input;
  const explicit = input.explicitPrices?.find((p) => p.currency === target.code);
  if (explicit) {
    return {
      currency: target.code,
      amount: dec(explicit.amount, 'explicit price').toFixed(target.decimals),
      source: 'manual',
    };
  }
  const base = dec(input.basePrice, 'basePrice');
  if (target.code === input.baseCurrency) {
    return { currency: target.code, amount: base.toFixed(target.decimals), source: 'base' };
  }
  if (input.rate === undefined) {
    throw new PricingError(`No exchange rate for ${target.code}`);
  }
  const rate = dec(input.rate, 'rate');
  if (rate.lte(0)) throw new PricingError(`Exchange rate for ${target.code} must be > 0`);
  return {
    currency: target.code,
    amount: roundToCurrency(base.mul(rate).toString(), target),
    source: 'auto',
  };
}

/** Convert an amount in some currency back to the base currency (for order snapshots). */
export function toBase(amount: DecimalString, rate: DecimalString, decimals = 4): DecimalString {
  const r = dec(rate, 'rate');
  if (r.lte(0)) throw new PricingError('rate must be > 0');
  return dec(amount, 'amount').div(r).toFixed(decimals);
}

export function multiply(amount: DecimalString, qty: number | DecimalString): DecimalString {
  return dec(amount, 'amount')
    .mul(dec(String(qty), 'qty'))
    .toString();
}

export function sum(amounts: readonly DecimalString[]): DecimalString {
  return amounts.reduce((acc, a) => acc.add(dec(a, 'amount')), new D(0)).toString();
}

/** Apply a percentage discount (after conversion), then round by the currency rule. */
export function applyPercentOff(
  amount: DecimalString,
  percent: DecimalString,
  currency: CurrencyDef,
): DecimalString {
  const p = dec(percent, 'percent');
  if (p.lt(0) || p.gt(100)) throw new PricingError('percent must be between 0 and 100');
  const result = dec(amount, 'amount').mul(new D(100).sub(p)).div(100);
  return roundToCurrency(result.toString(), currency);
}

export type DigitStyle = 'latn' | 'arab';

/** Format money for display. Symbol position follows the currency, digits follow the locale setting. */
export function formatMoney(
  amount: DecimalString,
  currency: CurrencyDef,
  opts: { locale: string; digits?: DigitStyle } = { locale: 'ar' },
): string {
  const value = dec(amount, 'amount');
  const fixed = value.toFixed(currency.decimals);
  const [intPart = '0', frac] = fixed.replace('-', '').split('.');
  const grouped = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  let text = (value.isNegative() ? '-' : '') + grouped + (frac ? `.${frac}` : '');
  if (opts.digits === 'arab') {
    text = text
      .replace(/\d/g, (d) => String.fromCharCode(0x0660 + Number(d)))
      .replace(/,/g, '٬')
      .replace(/\./g, '٫');
  }
  return currency.symbolPosition === 'before'
    ? `${currency.symbol}${text}`
    : `${text} ${currency.symbol}`;
}
