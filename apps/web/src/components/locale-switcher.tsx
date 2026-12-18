'use client';

import { locales } from '@infinite/i18n';
import { useLocale, useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';

export function LocaleSwitcher() {
  const current = useLocale();
  const pathname = usePathname();
  const t = useTranslations('common');
  const other = locales.find((l) => l.code !== current) ?? locales[0];
  return (
    <Link
      href={pathname}
      locale={other.code}
      aria-label={t('language')}
      className="rounded-md border border-border-default px-3 py-1.5 text-sm hover:bg-bg-subtle"
    >
      {other.name}
    </Link>
  );
}
