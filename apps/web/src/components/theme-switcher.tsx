'use client';

import { useTranslations } from 'next-intl';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

const order = ['system', 'light', 'dark'] as const;
const icons = { system: '◐', light: '☀', dark: '☾' } as const;

/** Cycles auto → light → dark. The choice is remembered on the device. */
export function ThemeSwitcher() {
  const { theme = 'system', setTheme } = useTheme();
  const t = useTranslations('common');
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const current = (mounted ? theme : 'system') as (typeof order)[number];
  const label = { system: t('themeSystem'), light: t('themeLight'), dark: t('themeDark') }[current];
  return (
    <button
      type="button"
      onClick={() => setTheme(order[(order.indexOf(current) + 1) % order.length]!)}
      aria-label={`${t('theme')}: ${label}`}
      title={label}
      className="grid size-9 place-items-center rounded-md border border-border-default text-text-secondary hover:bg-bg-subtle"
    >
      <span aria-hidden>{icons[current]}</span>
    </button>
  );
}
