import { describe, expect, it } from 'vitest';
import { getDirection, localizeDigits, messages, pickTranslation } from './index.js';

describe('i18n', () => {
  it('knows directions', () => {
    expect(getDirection('ar')).toBe('rtl');
    expect(getDirection('en')).toBe('ltr');
  });
  it('falls back to Arabic', () => {
    expect(pickTranslation({ ar: 'انفرتر' }, 'en')).toBe('انفرتر');
    expect(pickTranslation({ ar: 'انفرتر', en: 'Inverter' }, 'en')).toBe('Inverter');
  });
  it('localizes digits', () => expect(localizeDigits('2026', 'arab')).toBe('٢٠٢٦'));
  it('has the same keys in every language', () => {
    const keys = (o: object, p = ''): string[] =>
      Object.entries(o).flatMap(([k, v]) =>
        typeof v === 'object' ? keys(v, `${p}${k}.`) : [`${p}${k}`],
      );
    expect(keys(messages.en).sort()).toEqual(keys(messages.ar).sort());
  });
});
