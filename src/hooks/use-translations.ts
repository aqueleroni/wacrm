'use client';

import { useMemo } from 'react';

import { useI18n, useT } from '@/hooks/use-i18n';

type Params = Record<string, string | number>;

/**
 * Thin compatibility shim for upstream components that still call
 * `useTranslations("Namespace.path")` (next-intl style).
 *
 * Maps `Inbox.bubble` → `inbox.bubble.*` keys in our catalogs.
 */
export function useTranslations(namespace: string) {
  const t = useT();
  const prefix = namespace
    .split('.')
    .map((part, index) =>
      index === 0 ? part.charAt(0).toLowerCase() + part.slice(1) : part,
    )
    .join('.');

  return useMemo(
    () =>
      Object.assign(
        (key: string, values?: Params): string => t(`${prefix}.${key}`, values),
        { raw: (key: string): string => t.raw(`${prefix}.${key}`) },
      ),
    [t, prefix],
  );
}

/** next-intl `useFormatter` subset (`number`, `dateTime`) on the active locale. */
export function useFormatter() {
  const { locale } = useI18n();
  return useMemo(
    () => ({
      number: (value: number, options?: Intl.NumberFormatOptions) =>
        new Intl.NumberFormat(locale, options).format(value),
      dateTime: (value: Date | number, options?: Intl.DateTimeFormatOptions) =>
        new Intl.DateTimeFormat(locale, options).format(value),
    }),
    [locale],
  );
}
