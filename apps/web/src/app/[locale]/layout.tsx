import { getLocale as getLocaleDef } from '@infinite/i18n';
import type { Metadata, Viewport } from 'next';
import { Alexandria, Readex_Pro } from 'next/font/google';
import { notFound } from 'next/navigation';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ThemeProvider } from 'next-themes';
import type { ReactNode } from 'react';
import { DemoBanner } from '@/components/demo-banner';
import { SiteHeader } from '@/components/site-header';
import { routing } from '@/i18n/routing';
import '../globals.css';

const heading = Alexandria({
  subsets: ['arabic', 'latin'],
  variable: '--font-alexandria',
  display: 'swap',
});
const body = Readex_Pro({
  subsets: ['arabic', 'latin'],
  variable: '--font-readex',
  display: 'swap',
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta' });
  const noindex = process.env.NEXT_PUBLIC_NOINDEX !== 'false';
  return {
    title: t('title'),
    description: t('description'),
    robots: noindex ? { index: false, follow: false } : undefined,
    alternates: { languages: Object.fromEntries(routing.locales.map((l) => [l, `/${l}`])) },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#00639c' },
    { media: '(prefers-color-scheme: dark)', color: '#0b1017' },
  ],
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const def = getLocaleDef(locale);

  return (
    <html
      lang={def.bcp47}
      dir={def.dir}
      className={`${heading.variable} ${body.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Declared before first paint so browsers do not apply forced dark mode (docs/14 §3). */}
        <meta name="color-scheme" content="light dark" />
      </head>
      <body className="min-h-dvh bg-bg-page text-text-primary antialiased">
        <ThemeProvider
          attribute="data-theme"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <NextIntlClientProvider>
            <DemoBanner />
            <SiteHeader />
            <main>{children}</main>
          </NextIntlClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
