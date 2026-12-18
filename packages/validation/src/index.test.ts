import { describe, expect, it } from 'vitest';
import { decimalString, translatable } from './index.js';

describe('validation', () => {
  it('rejects float-looking garbage but accepts decimal strings', () => {
    expect(decimalString.safeParse('315.50').success).toBe(true);
    expect(decimalString.safeParse('1e3').success).toBe(false);
  });
  it('requires Arabic', () => {
    expect(translatable.safeParse({ en: 'x' }).success).toBe(false);
    expect(translatable.safeParse({ ar: 'س', en: 'x' }).success).toBe(true);
  });
});
