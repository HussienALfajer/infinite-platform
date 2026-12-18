import { pickTranslation } from '@infinite/i18n';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { getCategories } from '@/lib/api';

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('home');
  const categories = await getCategories();

  return (
    <>
      <section className="bg-bg-brand text-text-on-brand">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-14 md:py-20">
          <h1 className="text-4xl leading-tight font-bold md:text-5xl">{t('heroTitle')}</h1>
          <p className="max-w-xl text-lg opacity-90">{t('heroSubtitle')}</p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/"
              className="rounded-lg bg-bg-surface px-6 py-3 font-medium text-text-brand shadow-card transition hover:opacity-90"
            >
              {t('browseProducts')}
            </Link>
            <Link
              href="/"
              className="rounded-lg border border-current px-6 py-3 font-medium transition hover:bg-white/10"
            >
              {t('designSystem')}
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10">
        <h2 className="mb-6 text-2xl font-semibold">{t('categories')}</h2>
        {categories ? (
          <ul className="grid grid-cols-2 gap-4 md:grid-cols-5">
            {categories.map((c) => (
              <li
                key={c.slug}
                className="rounded-xl border border-border-default bg-bg-surface p-5 shadow-card"
              >
                <p className="font-heading text-lg font-medium">
                  {pickTranslation(c.name, locale)}
                </p>
                <p className="mt-1 text-sm text-text-secondary">{c.productCount}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="rounded-lg bg-bg-subtle p-4 text-text-secondary">API offline</p>
        )}
      </section>
    </>
  );
}
