import { catalogs, resolveLocale, translate, type Locale } from '@/src/ui/i18n';

function keyPaths(value: unknown, prefix = ''): string[] {
  if (typeof value === 'string') {
    return [prefix];
  }
  if (typeof value !== 'object' || value === null) {
    return [];
  }
  return Object.entries(value).flatMap(([key, child]) =>
    keyPaths(child, prefix ? `${prefix}.${key}` : key),
  );
}

describe('i18n catalogs', () => {
  it('gives English and Bangla the same keys', () => {
    expect(keyPaths(catalogs.bn).sort()).toEqual(keyPaths(catalogs.en).sort());
  });

  it('resolves Bangla language codes and falls back to English', () => {
    expect(resolveLocale('bn')).toBe('bn');
    expect(resolveLocale('bn-BD')).toBe('bn');
    expect(resolveLocale('en')).toBe('en');
    expect(resolveLocale(null)).toBe('en');
  });

  it.each(['en', 'bn'] as const)('translates the home tab in %s', (locale: Locale) => {
    expect(translate(locale, 'tabs.home')).toBe(catalogs[locale].tabs.home);
  });
});
