import { getLocales } from 'expo-localization';
import { createContext, useContext, useMemo, type ReactNode } from 'react';

import { bn } from '@/src/ui/i18n/bn';
import { en } from '@/src/ui/i18n/en';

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
  t: (path: MessagePath) => string;
};

const I18nContext = createContext<I18nContextValue | null>(null);

type I18nProviderProps = {
  locale?: Locale;
  children: ReactNode;
};

export function I18nProvider({ locale, children }: I18nProviderProps) {
  const resolved = locale ?? deviceLocale();
  const value = useMemo<I18nContextValue>(
    () => ({
      locale: resolved,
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
