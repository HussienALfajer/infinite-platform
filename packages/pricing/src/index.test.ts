import { describe, expect, it } from 'vitest';
import {
  applyPercentOff,
  formatMoney,
  resolvePrice,
  roundToCurrency,
  sum,
  toBase,
  type CurrencyDef,
} from './index.js';

const USD: CurrencyDef = {
  code: 'USD',
  decimals: 0,
  roundingStep: '1',
  roundingMode: 'nearest',
  symbol: '$',
  symbolPosition: 'before',
};
const SYP: CurrencyDef = {
  code: 'SYP',
  decimals: 0,
  roundingStep: '1000',
  roundingMode: 'up',
  symbol: 'ل.س',
  symbolPosition: 'after',
};

describe('resolvePrice', () => {
  it('returns the base price for the base currency', () => {
    expect(resolvePrice({ basePrice: '315', baseCurrency: 'USD', target: USD })).toEqual({
      currency: 'USD',
      amount: '315',
      source: 'base',
    });
  });
  it('prefers an explicit per-currency price', () => {
    const r = resolvePrice({
      basePrice: '315',
      baseCurrency: 'USD',
      target: SYP,
      rate: '12000',
      explicitPrices: [{ currency: 'SYP', amount: '3700000' }],
    });
    expect(r).toEqual({ currency: 'SYP', amount: '3700000', source: 'manual' });
  });
  it('converts with the rate and rounds up to the step', () => {
    const r = resolvePrice({ basePrice: '185.5', baseCurrency: 'USD', target: SYP, rate: '11950' });
    // 185.5 * 11950 = 2,216,725 → up to 2,217,000
    expect(r).toEqual({ currency: 'SYP', amount: '2217000', source: 'auto' });
  });
  it('fails loudly without a rate', () => {
    expect(() => resolvePrice({ basePrice: '1', baseCurrency: 'USD', target: SYP })).toThrow();
  });
  it('has no float drift', () => {
    expect(sum(['0.1', '0.2'])).toBe('0.3');
  });
});

describe('helpers', () => {
  it('rounds to nearest', () => expect(roundToCurrency('314.5', USD)).toBe('315'));
  it('converts back to base', () => expect(toBase('3780000', '12000')).toBe('315.0000'));
  it('applies a percent discount', () =>
    expect(applyPercentOff('3780000', '10', SYP)).toBe('3402000'));
  it('formats in both directions', () => {
    expect(formatMoney('3780000', SYP, { locale: 'ar' })).toBe('3,780,000 ل.س');
    expect(formatMoney('315', USD, { locale: 'en' })).toBe('$315');
    expect(formatMoney('315', USD, { locale: 'ar', digits: 'arab' })).toBe('$٣١٥');
  });
});
