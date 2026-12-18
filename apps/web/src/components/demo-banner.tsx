import { useTranslations } from 'next-intl';

/** Visible on the demo track so demo data is never mistaken for real store data. */
export function DemoBanner() {
  const t = useTranslations('common');
  if (process.env.NEXT_PUBLIC_NOINDEX === 'false') return null;
  return (
    <div className="bg-bg-warning-subtle px-4 py-1.5 text-center text-xs text-text-warning">
      {t('demoBanner')}
    </div>
  );
}
