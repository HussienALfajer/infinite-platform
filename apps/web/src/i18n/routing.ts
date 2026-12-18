import { defaultLocale, localeCodes } from '@infinite/i18n';
import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: localeCodes,
  defaultLocale,
  localePrefix: 'always',
});
