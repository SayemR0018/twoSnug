import { getLocales } from 'expo-localization';
import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';

import { bn } from '@/src/ui/i18n/bn';
import { en } from '@/src/ui/i18n/en';
import { useHydrated } from '@/src/ui/useHydrated';

export const catalogs = { en, bn } as const;

export type Locale = keyof typeof catalogs;
export type Messages = typeof en;

const locales: readonly Locale[] = ['en', 'bn'];

export function isLocale(value: string | null | undefined): value is Locale {
  return locales.some((locale) => locale === value);
}

export function resolveLocale(languageCode: string | null | undefined): Locale {
  const normalized = languageCode?.toLowerCase();
  if (normalized?.startsWith('bn')) {
    return 'bn';
  }
  return 'en';
}

export function formatNumber(value: number, locale: Locale) {
  return new Intl.NumberFormat(locale === 'bn' ? 'bn-BD' : 'en-US').format(value);
}

export function deviceLocale(): Locale {
  const [locale] = getLocales();
  return resolveLocale(locale?.languageCode);
}

type MessagePath = {
  [Group in keyof Messages]: `${Group & string}.${keyof Messages[Group] & string}`;
}[keyof Messages];

export function translate(locale: Locale, path: MessagePath): string {
  const [group, leaf] = path.split('.') as [keyof Messages, string];
  const table = catalogs[locale][group];
  return table[leaf as keyof typeof table];
}

type I18nContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (path: MessagePath) => string;
};

const I18nContext = createContext<I18nContextValue | null>(null);

type I18nProviderProps = {
  locale?: Locale;
  children: ReactNode;
};

export function I18nProvider({ locale, children }: I18nProviderProps) {
  const [selected, updateLocale] = useState<Locale | undefined>(locale);
  const hydrated = useHydrated();
  const resolved = selected ?? (hydrated ? deviceLocale() : 'en');
  const value = useMemo<I18nContextValue>(
    () => ({
      locale: resolved,
      setLocale: updateLocale,
      t: (path) => translate(resolved, path),
    }),
    [resolved],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const value = useContext(I18nContext);
  if (!value) {
    throw new Error('useI18n must be used within I18nProvider');
  }
  return value;
}
