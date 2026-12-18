import { useLocale, useTranslations } from 'next-intl';
import Image from 'next/image';
import { Link } from '@/i18n/navigation';
import { LocaleSwitcher } from './locale-switcher';
import { ThemeSwitcher } from './theme-switcher';

export function SiteHeader() {
  const t = useTranslations('nav');
  const locale = useLocale();
  return (
    <header className="sticky top-0 z-30 border-b border-border-default bg-bg-surface/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-4">
        <Link href="/" className="flex items-center gap-2" aria-label={t('home')}>
          <Image
            src="/brand/logo-blue.webp"
            alt=""
            width={44}
            height={32}
            className="dark:hidden"
            priority
          />
          <Image
            src="/brand/logo-white.webp"
            alt=""
            width={44}
            height={32}
            className="hidden dark:block"
            priority
          />
          <span className="font-heading text-lg font-bold text-text-brand">
            {locale === 'ar' ? 'انفنيت' : 'INFINITE'}
          </span>
        </Link>
        <nav className="ms-6 hidden gap-5 text-sm text-text-secondary md:flex">
          <Link href="/">{t('products')}</Link>
          <Link href="/">{t('solar')}</Link>
          <Link href="/">{t('warranty')}</Link>
        </nav>
        <div className="ms-auto flex items-center gap-2">
          <ThemeSwitcher />
          <LocaleSwitcher />
        </div>
      </div>
    </header>
  );
}
